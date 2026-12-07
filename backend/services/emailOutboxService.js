import crypto from 'node:crypto'
import emailOutboxModel from '../models/emailOutboxModel.js'
import { isEmailConfigured, sendOutboxEmail } from '../utils/emailService.js'

const RETAIN_SENT_DAYS = 30
const DEFAULT_LEASE_MS = 60_000
const DEFAULT_INTERVAL_MS = 10_000
const DEFAULT_BATCH_SIZE = 5

const numberFromEnv = (name, fallback, min, max) => {
  const value = Number(process.env[name])
  if (!Number.isFinite(value)) return fallback
  return Math.min(max, Math.max(min, Math.floor(value)))
}

export const emailOutboxConfig = () => ({
  intervalMs: numberFromEnv('EMAIL_OUTBOX_INTERVAL_MS', DEFAULT_INTERVAL_MS, 1000, 300_000),
  maxAttempts: numberFromEnv('EMAIL_OUTBOX_MAX_ATTEMPTS', 5, 1, 20),
  batchSize: numberFromEnv('EMAIL_OUTBOX_BATCH_SIZE', DEFAULT_BATCH_SIZE, 1, 50),
  leaseMs: numberFromEnv('EMAIL_OUTBOX_LEASE_MS', DEFAULT_LEASE_MS, 10_000, 600_000)
})

const retentionDate = (now = new Date()) =>
  new Date(now.getTime() + RETAIN_SENT_DAYS * 24 * 60 * 60 * 1000)

/**
 * Write the email intent as part of the same unit of work as the order or
 * account change. A duplicate dedupe key returns the existing message instead
 * of creating a second email.
 */
export async function enqueueEmail({ type, to, payload = {}, dedupeKey, session, maxAttempts }) {
  if (!type || !to || !dedupeKey) {
    throw new Error('Email type, recipient and dedupe key are required')
  }

  const now = new Date()
  const update = {
    $setOnInsert: {
      type,
      to,
      dedupeKey,
      payload,
      status: 'pending',
      attempts: 0,
      maxAttempts: maxAttempts || emailOutboxConfig().maxAttempts,
      nextAttemptAt: now,
      lockedAt: null,
      lockedBy: '',
      lastError: '',
      sentAt: null
    }
  }

  try {
    return await emailOutboxModel.findOneAndUpdate({ dedupeKey }, update, {
      upsert: true,
      new: true,
      session,
      setDefaultsOnInsert: true
    })
  } catch (error) {
    if (error?.code !== 11000) throw error
    const query = emailOutboxModel.findOne({ dedupeKey })
    if (session) query.session(session)
    const existing = await query
    if (existing) return existing
    throw error
  }
}

/**
 * Claim one due message. A processing message whose lease elapsed can be
 * reclaimed by another worker. The increment makes attempts durable before the
 * provider call.
 */
export async function claimNextEmail({
  workerId,
  now = new Date(),
  leaseMs = emailOutboxConfig().leaseMs
}) {
  const staleBefore = new Date(now.getTime() - leaseMs)
  return emailOutboxModel.findOneAndUpdate(
    {
      $and: [
        {
          $or: [
            { status: 'pending' },
            { status: 'processing', lockedAt: { $lt: staleBefore } }
          ]
        },
        { nextAttemptAt: { $lte: now } }
      ]
    },
    {
      $set: { status: 'processing', lockedAt: now, lockedBy: workerId },
      $inc: { attempts: 1 }
    },
    {
      new: true,
      sort: { nextAttemptAt: 1, createdAt: 1 }
    }
  )
}

/**
 * Deliver one claimed message. The caller can inject a fake delivery for tests.
 */
export async function processNextEmail({
  workerId = `worker:${process.pid}:${crypto.randomUUID().slice(0, 8)}`,
  now = new Date(),
  deliver = sendOutboxEmail,
  leaseMs,
  maxAttempts
} = {}) {
  const message = await claimNextEmail({ workerId, now, leaseMs })
  if (!message) return { processed: false }

  try {
    await deliver(message)
    await emailOutboxModel.updateOne(
      { _id: message._id, lockedBy: workerId },
      {
        $set: {
          status: 'sent',
          sentAt: new Date(),
          nextAttemptAt: new Date(),
          lastError: '',
          expiresAt: retentionDate()
        },
        $unset: { lockedAt: 1, lockedBy: 1 }
      }
    )
    return { processed: true, id: String(message._id), status: 'sent' }
  } catch (error) {
    const limit = message.maxAttempts || maxAttempts || emailOutboxConfig().maxAttempts
    const failed = message.attempts >= limit
    const backoffMs = Math.min(
      15 * 60 * 1000,
      15 * 1000 * 2 ** Math.max(0, message.attempts - 1)
    )
    const jitterMs = Math.floor(Math.random() * 5_000)

    await emailOutboxModel.updateOne(
      { _id: message._id, lockedBy: workerId },
      {
        $set: {
          status: failed ? 'failed' : 'pending',
          nextAttemptAt: new Date(Date.now() + backoffMs + jitterMs),
          lastError: String(error?.message || error).slice(0, 500),
          ...(failed ? { expiresAt: retentionDate() } : {})
        },
        $unset: { lockedAt: 1, lockedBy: 1 }
      }
    )

    return {
      processed: true,
      id: String(message._id),
      status: failed ? 'failed' : 'retrying',
      error: String(error?.message || error)
    }
  }
}

/**
 * Background worker. It stays quiet and leaves messages pending when SMTP is
 * not configured, so enabling mail later delivers the backlog.
 */
export function startEmailOutboxWorker() {
  const { intervalMs, batchSize } = emailOutboxConfig()
  const workerId = `worker:${process.pid}:${crypto.randomUUID().slice(0, 8)}`

  if (!isEmailConfigured()) {
    console.warn('Email outbox paused: SMTP is not configured')
    return () => {}
  }

  let running = false
  const tick = async () => {
    if (running) return
    running = true
    try {
      for (let index = 0; index < batchSize; index += 1) {
        const result = await processNextEmail({ workerId })
        if (!result.processed) break
        if (result.status === 'retrying' || result.status === 'failed') {
          console.error(`Email outbox ${result.status}: ${result.error}`)
        }
      }
    } catch (error) {
      console.error('Email outbox tick failed:', error.message)
    } finally {
      running = false
    }
  }

  void tick()
  const timer = setInterval(tick, intervalMs)
  timer.unref?.()

  return () => clearInterval(timer)
}
