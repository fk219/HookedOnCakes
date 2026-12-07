import request from 'supertest'
import jwt from 'jsonwebtoken'
import { jest } from '@jest/globals'
import app from '../server.js'
import emailOutboxModel from '../models/emailOutboxModel.js'
import productModel from '../models/productModel.js'
import { ensureInventoryForProduct } from '../services/inventoryService.js'
import { enqueueEmail, processNextEmail } from '../services/emailOutboxService.js'

const adminToken = jwt.sign(
  { id: 'outbox-admin', role: 'admin' },
  process.env.JWT_SECRET || 'hookedoncakes-test-secret'
)

const address = {
  name: 'Outbox Tester',
  phone: '9876543210',
  addressLine1: '12 Test Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001'
}

const makeProduct = () =>
  productModel.create({
    name: `Outbox Cake ${Math.random().toString(36).slice(2, 7)}`,
    description: 'A cake used by the outbox test.',
    images: ['https://example.test/cake.jpg'],
    category: 'Cakes',
    sizes: {
      '1 Kg': { price: 500, portion: 6, weight: '1 kg', serves: '6' }
    },
    date: Date.now()
  })

describe('transactional email outbox', () => {
  beforeEach(async () => {
    await emailOutboxModel.deleteMany({})
  })

  test('enqueueEmail deduplicates by key', async () => {
    const first = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:test',
      payload: { name: 'Reader' }
    })
    const second = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:test',
      payload: { name: 'Reader' }
    })

    expect(String(second._id)).toBe(String(first._id))
    expect(await emailOutboxModel.countDocuments()).toBe(1)
  })

  test('a due message is claimed, delivered and marked sent', async () => {
    const message = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:send',
      payload: { name: 'Reader' }
    })
    const deliver = jest.fn().mockResolvedValue({ success: true })

    const result = await processNextEmail({ workerId: 'test-worker', deliver })
    expect(result.status).toBe('sent')
    expect(deliver).toHaveBeenCalledTimes(1)
    expect(deliver.mock.calls[0][0].dedupeKey).toBe(message.dedupeKey)

    const stored = await emailOutboxModel.findById(message._id).lean()
    expect(stored.status).toBe('sent')
    expect(stored.attempts).toBe(1)
    expect(stored.sentAt).toBeTruthy()
  })

  test('a failed delivery backs off and then becomes failed', async () => {
    const message = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:retry',
      payload: { name: 'Reader' },
      maxAttempts: 2
    })
    const deliver = jest.fn().mockRejectedValue(new Error('SMTP down'))

    const first = await processNextEmail({ workerId: 'test-worker', deliver })
    expect(first.status).toBe('retrying')

    await emailOutboxModel.updateOne(
      { _id: message._id },
      { $set: { nextAttemptAt: new Date(Date.now() - 1000) } }
    )

    const second = await processNextEmail({ workerId: 'test-worker', deliver })
    expect(second.status).toBe('failed')

    const stored = await emailOutboxModel.findById(message._id).lean()
    expect(stored.status).toBe('failed')
    expect(stored.attempts).toBe(2)
    expect(stored.lastError).toMatch(/SMTP down/)
  })

  test('an expired processing lease can be reclaimed', async () => {
    const message = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:lease',
      payload: { name: 'Reader' }
    })
    await emailOutboxModel.updateOne(
      { _id: message._id },
      {
        $set: {
          status: 'processing',
          attempts: 1,
          lockedAt: new Date(Date.now() - 120_000),
          lockedBy: 'dead-worker',
          nextAttemptAt: new Date(Date.now() - 1000)
        }
      }
    )

    const result = await processNextEmail({
      workerId: 'new-worker',
      deliver: jest.fn().mockResolvedValue({ success: true })
    })
    expect(result.status).toBe('sent')
  })

  test('creating an order writes the confirmation intent in the outbox', async () => {
    const email = `outbox-order-${Date.now()}@example.com`
    const register = await request(app).post('/api/user/register').send({
      name: 'Outbox Order',
      email,
      password: 'StrongPass123!'
    })
    const token = register.body.token
    const product = await makeProduct()
    await ensureInventoryForProduct(product)

    const response = await request(app)
      .post('/api/order/create')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: String(product._id), size: '1 Kg', qty: 1 }],
        address,
        paymentMethod: 'cod'
      })

    expect(response.status).toBe(200)
    const queued = await emailOutboxModel.findOne({
      dedupeKey: `order-confirmation:${response.body.order._id}`
    }).lean()
    expect(queued).toBeTruthy()
    expect(queued.type).toBe('order_confirmation')
    expect(queued.to).toBe(email)
    expect(queued.payload.order.items[0].productId.name).toBe(product.name)
    expect(queued.status).toBe('pending')
  })

  test('forgot password queues the reset mail instead of blocking on SMTP', async () => {
    const email = `outbox-reset-${Date.now()}@example.com`
    await request(app).post('/api/user/register').send({
      name: 'Outbox Reset',
      email,
      password: 'StrongPass123!'
    })
    await emailOutboxModel.deleteMany({})

    const response = await request(app)
      .post('/api/user/forgot-password')
      .send({ email })

    expect(response.status).toBe(200)
    const queued = await emailOutboxModel.findOne({ type: 'password_reset' }).lean()
    expect(queued).toBeTruthy()
    expect(queued.to).toBe(email)
    expect(queued.payload.token).toHaveLength(64)
    expect(queued.maxAttempts).toBe(3)
  })

  test('the admin can list and retry a failed message', async () => {
    const message = await enqueueEmail({
      type: 'welcome',
      to: 'reader@example.com',
      dedupeKey: 'welcome:admin',
      payload: { name: 'Reader' }
    })
    await emailOutboxModel.updateOne(
      { _id: message._id },
      { $set: { status: 'failed', attempts: 5, lastError: 'SMTP down' } }
    )

    const list = await request(app)
      .get('/api/admin/emails?status=failed')
      .set('Authorization', `Bearer ${adminToken}`)
    expect(list.status).toBe(200)
    expect(list.body.emails).toHaveLength(1)
    expect(list.body.counts.failed).toBe(1)
    expect(list.body.emails[0].payload).toBeUndefined()

    const retry = await request(app)
      .post(`/api/admin/emails/${message._id}/retry`)
      .set('Authorization', `Bearer ${adminToken}`)
    expect(retry.status).toBe(200)
    expect(retry.body.email.status).toBe('pending')
    expect(retry.body.email.attempts).toBe(0)

    const stored = await emailOutboxModel.findById(message._id).lean()
    expect(stored.status).toBe('pending')
    expect(stored.lastError).toBe('')
  })
})
