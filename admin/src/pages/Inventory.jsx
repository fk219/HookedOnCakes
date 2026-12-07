import { useEffect, useState } from 'react'
import { FiRefreshCw, FiSave } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { api } from '../lib/api'

const rowKey = (item) => `${item.productId}:${item.size}`

export default function Inventory() {
  const [items, setItems] = useState([])
  const [drafts, setDrafts] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/inventory')
      const rows = response.data?.items || []
      setItems(rows)
      setDrafts(Object.fromEntries(rows.map((row) => [rowKey(row), row.stock])))
    } catch {
      toast.error('The stock ledger could not be loaded')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const save = async (item) => {
    const key = rowKey(item)
    const stock = Number(drafts[key])
    if (!Number.isInteger(stock) || stock < 0) {
      toast.error('Stock must be a whole number of zero or more')
      return
    }

    setSaving(key)
    try {
      const response = await api.patch('/api/admin/inventory', {
        productId: item.productId,
        size: item.size,
        stock,
      })
      const updated = response.data?.item
      setItems((current) =>
        current.map((row) => (rowKey(row) === key ? { ...row, stock: updated.stock } : row))
      )
      toast.success(`${item.productName} · ${item.size} set to ${updated.stock}`)
    } catch {
      toast.error('Stock could not be saved')
    } finally {
      setSaving('')
    }
  }

  const lowStock = items.filter((item) => item.stock <= 3).length
  const units = items.reduce((sum, item) => sum + item.stock, 0)

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">Catalogue / stock ledger</p>
          <h1 className="ledger-title mt-4">
            On the <em>shelf.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Every order reserves stock atomically. Cancellations and pre-delivery
            refunds return it. A row at three units or fewer is flagged.
          </p>
          <button type="button" onClick={load} className="ledger-button mt-6">
            <FiRefreshCw size={12} aria-hidden="true" />
            Refresh the count
          </button>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>Units on hand</dt>
            <dd>{units}</dd>
            <span>across {items.length} size rows</span>
          </div>
          <div>
            <dt>Low stock</dt>
            <dd>{lowStock}</dd>
            <span>three units or fewer</span>
          </div>
        </dl>
      </header>

      <section className="ledger-panel mt-8" aria-labelledby="stock-title">
        <div className="ledger-panel__head">
          <h2 id="stock-title">Stock rows</h2>
          <span className="ledger-panel__meta">One row per product size</span>
        </div>

        <div className="ledger-panel__body">
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-14 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="ledger-empty">
              <p>No stock rows yet.</p>
              <p className="mt-2">Add a product and its sizes to open the shelf.</p>
            </div>
          ) : (
            <div>
              <div className="hidden grid-cols-[1.4fr_0.7fr_0.5fr_0.6fr] gap-4 border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 md:grid">
                <span>Product</span>
                <span>Size</span>
                <span>On hand</span>
                <span>Save</span>
              </div>
              {items.map((item) => {
                const key = rowKey(item)
                const low = item.stock <= 3
                return (
                  <div
                    key={key}
                    className="grid gap-2 border-b border-ink/10 py-3 last:border-b-0 md:grid-cols-[1.4fr_0.7fr_0.5fr_0.6fr] md:items-center md:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm text-ink">{item.productName}</p>
                      <p className="truncate font-mono text-[9px] uppercase tracking-[0.08em] text-ink/35">
                        {item.productId}
                      </p>
                    </div>
                    <p className="text-sm text-ink/60">{item.size}</p>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={drafts[key] ?? item.stock}
                      onChange={(event) =>
                        setDrafts((current) => ({ ...current, [key]: event.target.value }))
                      }
                      className={`w-24 border px-2 py-1.5 text-sm font-mono outline-none focus:border-warm-rose ${
                        low
                          ? 'border-[#ff9aae]/50 bg-[#ff9aae]/5 text-[#ffb4c2]'
                          : 'border-ink/15 bg-transparent text-ink'
                      }`}
                      aria-label={`Stock for ${item.productName} ${item.size}`}
                    />
                    <button
                      type="button"
                      onClick={() => save(item)}
                      disabled={saving === key || Number(drafts[key]) === item.stock}
                      className="ledger-button w-fit disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <FiSave size={12} aria-hidden="true" />
                      {saving === key ? 'Saving…' : 'Save'}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
