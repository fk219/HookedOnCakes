import { useCallback, useEffect, useState } from 'react'
import { FiRefreshCw, FiRotateCcw } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { api } from '../lib/api'

const filters = [
  { id: '', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'processing', label: 'Sending' },
  { id: 'sent', label: 'Sent' },
  { id: 'failed', label: 'Failed' },
]

const typeLabels = {
  welcome: 'Welcome',
  order_confirmation: 'Order confirmation',
  order_status: 'Status update',
  order_refund: 'Refund',
  password_reset: 'Password reset',
}

const when = (value) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export default function EmailQueue() {
  const [emails, setEmails] = useState([])
  const [counts, setCounts] = useState({ pending: 0, processing: 0, sent: 0, failed: 0 })
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [retrying, setRetrying] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/emails', {
        params: { ...(filter ? { status: filter } : {}), limit: 100 },
      })
      setEmails(response.data?.emails || [])
      setCounts(response.data?.counts || { pending: 0, processing: 0, sent: 0, failed: 0 })
    } catch {
      toast.error('The email outbox could not be loaded')
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    load()
  }, [load])

  const retry = async (email) => {
    setRetrying(email.id)
    try {
      const response = await api.post(`/api/admin/emails/${email.id}/retry`)
      toast.success(`Queued ${typeLabels[email.type] || email.type} for retry`)
      setEmails((current) =>
        current.map((row) => (row.id === email.id ? response.data.email : row))
      )
      await load()
    } catch {
      toast.error('That email could not be retried')
    } finally {
      setRetrying('')
    }
  }

  const total = counts.pending + counts.processing + counts.sent + counts.failed

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">Service / email outbox</p>
          <h1 className="ledger-title mt-4">
            The <em>post bag.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Every transactional email is written to MongoDB before a worker sends it.
            Failed messages back off, stay visible here, and can be queued again.
          </p>
          <button type="button" onClick={load} className="ledger-button mt-6">
            <FiRefreshCw size={12} aria-hidden="true" />
            Refresh the outbox
          </button>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>Pending</dt>
            <dd>{counts.pending}</dd>
            <span>waiting for the worker</span>
          </div>
          <div>
            <dt>Failed</dt>
            <dd>{counts.failed}</dd>
            <span>needs a retry</span>
          </div>
          <div>
            <dt>Sent</dt>
            <dd>{counts.sent}</dd>
            <span>kept for 30 days</span>
          </div>
        </dl>
      </header>

      <section className="ledger-panel mt-8" aria-labelledby="outbox-title">
        <div className="ledger-panel__head">
          <h2 id="outbox-title">Messages</h2>
          <span className="ledger-panel__meta">{total} total</span>
        </div>

        <div className="flex flex-wrap gap-1 border-b border-ink/10 px-4 py-3">
          {filters.map((item) => (
            <button
              key={item.id || 'all'}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                filter === item.id
                  ? 'border-ink bg-ink text-cream'
                  : 'border-ink/15 text-ink/55 hover:border-ink/40 hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="ledger-panel__body">
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-16 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]"
                />
              ))}
            </div>
          ) : emails.length === 0 ? (
            <div className="ledger-empty">
              <p>No email messages in this view.</p>
              <p className="mt-2">New orders, welcome mail and password resets appear here.</p>
            </div>
          ) : (
            <div>
              <div className="hidden grid-cols-[1.3fr_1.2fr_0.7fr_0.5fr_0.9fr] gap-4 border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 lg:grid">
                <span>Message</span>
                <span>Recipient</span>
                <span>Status</span>
                <span>Attempts</span>
                <span>Next / sent</span>
              </div>
              {emails.map((email) => (
                <div
                  key={email.id}
                  className="grid gap-2 border-b border-ink/10 py-4 last:border-b-0 lg:grid-cols-[1.3fr_1.2fr_0.7fr_0.5fr_0.9fr] lg:items-start lg:gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-ink">
                      {typeLabels[email.type] || email.type}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/35">
                      {when(email.createdAt)}
                    </p>
                  </div>
                  <p className="truncate text-sm text-ink/65">{email.to}</p>
                  <p>
                    <span
                      className={`inline-block border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${
                        email.status === 'failed'
                          ? 'border-[#ff9aae]/50 bg-[#ff9aae]/10 text-[#b4233a]'
                          : email.status === 'sent'
                            ? 'border-emerald-700/25 bg-emerald-700/5 text-emerald-800'
                            : 'border-ink/15 text-ink/60'
                      }`}
                    >
                      {email.status}
                    </span>
                  </p>
                  <p className="text-sm text-ink/60">
                    {email.attempts}/{email.maxAttempts}
                  </p>
                  <div>
                    <p className="text-sm text-ink/60">
                      {when(email.sentAt || email.nextAttemptAt)}
                    </p>
                    {email.lastError && (
                      <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#b4233a]">
                        {email.lastError}
                      </p>
                    )}
                    {email.status === 'failed' && (
                      <button
                        type="button"
                        onClick={() => retry(email)}
                        disabled={retrying === email.id}
                        className="ledger-button mt-2 disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <FiRotateCcw size={12} aria-hidden="true" />
                        {retrying === email.id ? 'Queueing…' : 'Retry'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
