import { useEffect, useState } from 'react'
import { FiPackage, FiRefreshCw, FiSave } from 'react-icons/fi'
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
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Inventory could not be loaded')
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
      setItems((current) => current.map((row) => (rowKey(row) === key ? { ...row, stock: updated.stock } : row)))
      toast.success(`${item.productName} · ${item.size} set to ${updated.stock}`)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Stock could not be saved')
    } finally {
      setSaving('')
    }
  }

  const lowStock = items.filter((item) => item.stock <= 3).length

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-ink/45">Stock ledger</p>
            <h1 className="mt-2 text-2xl font-bold text-ink">Inventory</h1>
            <p className="mt-2 max-w-xl text-sm text-ink/60">
              Every order reserves stock atomically. Cancellations and refunds before delivery return it.
              A low-stock row is three units or fewer.
            </p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center rounded-xl border border-ink/10 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            <FiRefreshCw className="mr-2" size={15} />
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[2rem] border border-ink/5 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-ink/60">Size rows</p>
          <p className="mt-1 text-2xl font-bold text-ink">{items.length}</p>
        </div>
        <div className="rounded-[2rem] border border-ink/5 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-ink/60">Low stock</p>
          <p className="mt-1 text-2xl font-bold text-[#B45309]">{lowStock}</p>
        </div>
        <div className="rounded-[2rem] border border-ink/5 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-ink/60">Units on hand</p>
          <p className="mt-1 text-2xl font-bold text-ink">{items.reduce((sum, item) => sum + item.stock, 0)}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-ink/5 bg-white shadow-sm">
        <div className="hidden grid-cols-[1.4fr_0.8fr_0.6fr_0.8fr] gap-4 border-b border-ink/5 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45 md:grid">
          <span>Product</span>
          <span>Size</span>
          <span>Stock</span>
          <span>Save</span>
        </div>

        {loading ? (
          <p className="px-6 py-12 text-sm text-ink/60">Loading the stock ledger…</p>
        ) : items.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <FiPackage className="mx-auto text-ink/30" size={28} />
            <p className="mt-3 text-sm text-ink/60">No inventory rows yet. Add a product first.</p>
          </div>
        ) : (
          items.map((item) => {
            const key = rowKey(item)
            return (
              <div key={key} className="grid gap-3 border-b border-ink/5 px-6 py-4 last:border-b-0 md:grid-cols-[1.4fr_0.8fr_0.6fr_0.8fr] md:items-center md:gap-4">
                <div>
                  <p className="font-semibold text-ink">{item.productName}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">{item.productId}</p>
                </div>
                <p className="text-sm text-ink/70">{item.size}</p>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={drafts[key] ?? item.stock}
                  onChange={(event) => setDrafts((current) => ({ ...current, [key]: event.target.value }))}
                  className={`w-24 rounded-xl border px-3 py-2 text-sm font-semibold outline-none focus:ring-2 ${
                    item.stock <= 3
                      ? 'border-[#FBE3CC] bg-[#FDF6ED] text-[#B45309] focus:ring-[#FBE3CC]'
                      : 'border-ink/10 bg-white text-ink focus:ring-accent'
                  }`}
                  aria-label={`Stock for ${item.productName} ${item.size}`}
                />
                <button
                  type="button"
                  onClick={() => save(item)}
                  disabled={saving === key || Number(drafts[key]) === item.stock}
                  className="inline-flex w-fit items-center rounded-xl bg-dark-choco px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent disabled:opacity-40"
                >
                  <FiSave className="mr-2" size={14} />
                  {saving === key ? 'Saving…' : 'Save'}
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
