import React, { useEffect, useMemo, useState } from 'react';
import { FiEye, FiSearch, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='800'%20height='600'%3E%3Crect%20width='800'%20height='600'%20fill='%23211417'/%3E%3Ctext%20x='400'%20y='310'%20text-anchor='middle'%20font-family='Georgia'%20font-size='42'%20fill='%23e7b45e'%3EHOC%3C/text%3E%3C/svg%3E";

const ORDER_STATUSES = ['Order Placed', 'Confirmed', 'Packing', 'Out for delivery', 'Delivered', 'Cancelled'];
const PAYMENT_STATUSES = ['Pending', 'Paid', 'Failed', 'Refunded'];

const STATUS_LABEL = {
  placed: 'Order Placed',
  confirmed: 'Confirmed',
  baking: 'Packing',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const STATUS_CLASS = {
  'Order Placed': 'ledger-stamp--honey',
  Confirmed: 'ledger-stamp--honey',
  Packing: 'ledger-stamp--honey',
  'Out for delivery': 'ledger-stamp--pistachio',
  Delivered: 'ledger-stamp--pistachio',
  Cancelled: 'ledger-stamp--berry',
};

const PAYMENT_LABEL = {
  paid: 'Paid',
  failed: 'Failed',
  refunded: 'Refunded',
  pending: 'Pending',
};

const mapStatusToBackend = (uiStatus) => ({
  'Order Placed': 'placed',
  Confirmed: 'confirmed',
  Packing: 'baking',
  'Out for delivery': 'out_for_delivery',
  Delivered: 'delivered',
  Cancelled: 'cancelled',
}[uiStatus] || 'placed');

const resolveImageUrl = (value) => {
  const raw = value?.image ?? value?.images ?? value?.productImage ?? value?.thumbnail;
  if (Array.isArray(raw)) return raw[0] || PLACEHOLDER_IMAGE;
  if (typeof raw === 'string' && raw) return raw;
  return PLACEHOLDER_IMAGE;
};

const money = (value) => '₹' + Number(value || 0).toLocaleString('en-IN');

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPayment, setFilterPayment] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get('/api/order/admin/list');
        const data = response.data;
        if (!data?.success || !Array.isArray(data.orders)) {
          throw new Error('The order ledger returned no rows.');
        }
        setOrders(
          data.orders.map((order) => ({
            id: '#' + String(order._id).slice(-6).toUpperCase(),
            rawId: order._id,
            customerName: order.address?.name || order.userId?.name || 'Customer',
            customerEmail: order.userId?.email || '—',
            customerAddress: [order.address?.city, order.address?.state, order.address?.pincode]
              .filter(Boolean)
              .join(', '),
            items: (order.items || []).map((item) => ({
              name: item.productId?.name || item.name || 'Cake',
              quantity: Number(item.qty) || 0,
              size: item.size || '',
              price: Number(item.unitPrice) || 0,
              image: resolveImageUrl(item.productId || item),
            })),
            totalAmount: Number(order.total) || 0,
            paymentMethod: order.paymentMethod || order.gateway || 'COD',
            rawPaymentStatus: order.paymentStatus || 'pending',
            paymentStatus: PAYMENT_LABEL[order.paymentStatus] || 'Pending',
            rawStatus: order.status,
            orderStatus: STATUS_LABEL[order.status] || 'Order Placed',
            orderDate: order.createdAt
              ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
              : '',
            note: order.note || '',
            history: order.history || order.auditTrail || [],
          }))
        );
        setError('');
      } catch {
        setError('The order ledger could not be loaded. Check the API and try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const stats = useMemo(() => {
    const open = orders.filter((order) => !['Delivered', 'Cancelled'].includes(order.orderStatus)).length;
    const delivered = orders.filter((order) => order.orderStatus === 'Delivered').length;
    const paidRevenue = orders
      .filter((order) => order.paymentStatus === 'Paid')
      .reduce((sum, order) => sum + order.totalAmount, 0);
    return { total: orders.length, open, delivered, paidRevenue };
  }, [orders]);

  useEffect(() => {
    if (!selectedOrder) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedOrder(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedOrder]);

  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !term ||
      order.id.toLowerCase().includes(term) ||
      order.customerName.toLowerCase().includes(term) ||
      order.customerEmail.toLowerCase().includes(term);
    const matchesStatus = !filterStatus || order.orderStatus === filterStatus;
    const matchesPayment = !filterPayment || order.paymentStatus === filterPayment;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const updateOrderStatus = async (order, newStatus) => {
    try {
      const response = await api.patch(`/api/order/admin/${order.rawId}/status`, {
        status: mapStatusToBackend(newStatus),
      });
      if (!response.data?.success) throw new Error(response.data?.message || 'Update failed');
      setOrders((current) =>
        current.map((row) =>
          row.id === order.id
            ? { ...row, orderStatus: newStatus, rawStatus: mapStatusToBackend(newStatus) }
            : row
        )
      );
      toast.success(`${order.id} moved to ${newStatus}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not update the order');
    }
  };

  const markPaid = async (order) => {
    try {
      const response = await api.post(`/api/order/admin/${order.rawId}/mark-paid`, {
        note: 'Marked paid in the owner ledger',
      });
      if (!response.data?.success) throw new Error(response.data?.message || 'Could not mark paid');
      setOrders((current) =>
        current.map((row) =>
          row.id === order.id ? { ...row, paymentStatus: 'Paid', rawPaymentStatus: 'paid' } : row
        )
      );
      toast.success(`${order.id} marked paid`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not mark the order paid');
    }
  };

  const refundOrder = async (order) => {
    try {
      const response = await api.post(`/api/order/admin/${order.rawId}/refund`, {
        reason: 'Refunded in the owner ledger',
      });
      if (!response.data?.success) throw new Error(response.data?.message || 'Refund failed');
      setOrders((current) =>
        current.map((row) =>
          row.id === order.id
            ? { ...row, paymentStatus: 'Refunded', rawPaymentStatus: 'refunded' }
            : row
        )
      );
      toast.success(
        response.data.idempotentReplay ? `${order.id} was already refunded` : `${order.id} refunded`
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not refund the order');
    }
  };

  const getStatusColor = (status) => STATUS_CLASS[status] || 'ledger-stamp--muted';
  const getPaymentColor = (status) =>
    status === 'Paid'
      ? 'ledger-stamp--pistachio'
      : status === 'Refunded' || status === 'Failed'
        ? 'ledger-stamp--berry'
        : 'ledger-stamp--honey';

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">Service floor / orders</p>
          <h1 className="ledger-title mt-4">
            The <em>pass.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Every docket in the book, from the first confirmation to the handover.
            Move one forward, mark cash paid, or refund it without leaving the ledger.
          </p>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>Open in the kitchen</dt>
            <dd>{stats.open}</dd>
            <span>{stats.total} dockets all time</span>
          </div>
          <div>
            <dt>Paid revenue</dt>
            <dd>{money(stats.paidRevenue)}</dd>
            <span>only orders marked paid</span>
          </div>
        </dl>
      </header>

      <dl className="ledger-figures" aria-label="Order totals">
        <div className="ledger-figure">
          <dt>Dockets</dt>
          <dd>{stats.total}</dd>
          <span>all orders</span>
        </div>
        <div className="ledger-figure">
          <dt>Open</dt>
          <dd>{stats.open}</dd>
          <span>placed to out for delivery</span>
        </div>
        <div className="ledger-figure">
          <dt>Delivered</dt>
          <dd>{stats.delivered}</dd>
          <span>handed over</span>
        </div>
        <div className="ledger-figure">
          <dt>Paid</dt>
          <dd>{money(stats.paidRevenue)}</dd>
          <span>cash and gateway</span>
        </div>
      </dl>

      <section className="ledger-panel mt-6" aria-labelledby="dockets-title">
        <div className="ledger-panel__head">
          <h2 id="dockets-title">Dockets</h2>
          <span className="ledger-panel__meta">
            {filteredOrders.length} of {orders.length}
          </span>
        </div>

        <div className="ledger-panel__body">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search orders</span>
              <FiSearch
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by docket, customer, or email"
                className="w-full border border-ink/15 bg-transparent py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink/35 focus:border-warm-rose focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              aria-expanded={showFilters}
              className="ledger-button"
            >
              <FiSearch size={12} aria-hidden="true" />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="mt-3 grid gap-3 border-t border-ink/10 pt-3 sm:grid-cols-2">
              <label className="block">
                <span className="ledger-kicker">Order status</span>
                <select
                  value={filterStatus}
                  onChange={(event) => setFilterStatus(event.target.value)}
                  className="mt-1 w-full border border-ink/15 bg-transparent px-3 py-2 text-sm text-ink focus:border-warm-rose focus:outline-none"
                >
                  <option value="">All order statuses</option>
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="ledger-kicker">Payment</span>
                <select
                  value={filterPayment}
                  onChange={(event) => setFilterPayment(event.target.value)}
                  className="mt-1 w-full border border-ink/15 bg-transparent px-3 py-2 text-sm text-ink focus:border-warm-rose focus:outline-none"
                >
                  <option value="">All payments</option>
                  {PAYMENT_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {error && (
            <p className="mt-4 text-sm text-[#ff9aae]" role="alert">{error}</p>
          )}

          {loading ? (
            <div className="mt-4 space-y-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-20 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]" />
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="ledger-empty">
              <p>
                {orders.length === 0
                  ? 'No dockets in the book yet.'
                  : 'No dockets match this view.'}
              </p>
              <p className="mt-2">
                {orders.length === 0
                  ? 'The first storefront checkout will appear here as a docket.'
                  : 'Clear the filters, or wait for the next checkout to land in the book.'}
              </p>
              {(searchTerm || filterStatus || filterPayment) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setFilterStatus('');
                    setFilterPayment('');
                  }}
                  className="ledger-button mt-4"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="mt-2">
              {filteredOrders.map((order) => (
                <article
                  key={order.id}
                  className="grid gap-3 border-b border-ink/10 py-4 last:border-b-0 lg:grid-cols-[8rem_minmax(0,1fr)_auto] lg:items-start"
                >
                  <div>
                    <p className="ledger-docket__id">{order.id}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
                      {order.orderDate}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className={`ledger-stamp ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                      <span className={`ledger-stamp ${getPaymentColor(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-ink">{order.customerName}</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-ink/45">
                      {order.customerEmail}
                    </p>
                    <p className="mt-1 text-xs text-ink/55">{order.customerAddress || 'No address on file'}</p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
                      {order.items.length} item{order.items.length === 1 ? '' : 's'} · {order.paymentMethod}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 lg:items-end">
                    <p className="ledger-docket__total">{money(order.totalAmount)}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="sr-only" htmlFor={`status-${order.rawId}`}>
                        Order status for {order.id}
                      </label>
                      <select
                        id={`status-${order.rawId}`}
                        value={order.orderStatus}
                        onChange={(event) => updateOrderStatus(order, event.target.value)}
                        className="border border-ink/15 bg-transparent px-2 py-1.5 text-xs text-ink focus:border-warm-rose focus:outline-none"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="ledger-button px-2.5 py-1.5"
                      >
                        <FiEye size={12} aria-hidden="true" />
                        View
                      </button>
                      {order.rawPaymentStatus === 'pending' && (
                        <button
                          type="button"
                          onClick={() => markPaid(order)}
                          className="ledger-button px-2.5 py-1.5"
                        >
                          Mark paid
                        </button>
                      )}
                      {order.rawPaymentStatus === 'paid' && (
                        <button
                          type="button"
                          onClick={() => refundOrder(order)}
                          className="ledger-button px-2.5 py-1.5 text-[#ff9aae]"
                        >
                          Refund
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-detail-title"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-ink/15 bg-[#160d0f]">
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-5">
              <div>
                <p className="ledger-kicker">Docket</p>
                <h2 id="order-detail-title" className="mt-1 font-serif text-3xl text-ink">
                  {selectedOrder.id}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-2 text-ink/60 transition-colors hover:text-ink"
                aria-label="Close order details"
                autoFocus
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-2">
              <div>
                <p className="ledger-kicker">Customer</p>
                <p className="mt-2 text-sm text-ink">{selectedOrder.customerName}</p>
                <p className="font-mono text-[10px] text-ink/50">{selectedOrder.customerEmail}</p>
                <p className="mt-1 text-sm text-ink/60">{selectedOrder.customerAddress}</p>
                <p className="mt-3 ledger-kicker">Payment</p>
                <p className="mt-1 text-sm text-ink">
                  {selectedOrder.paymentStatus} · {selectedOrder.paymentMethod}
                </p>
              </div>
              <div>
                <p className="ledger-kicker">Notes</p>
                <p className="mt-2 text-sm text-ink/60">{selectedOrder.note || 'No note on this docket.'}</p>
                <p className="mt-3 ledger-kicker">History</p>
                <p className="mt-1 font-mono text-[10px] text-ink/50">
                  {selectedOrder.history.length} recorded event{selectedOrder.history.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <div className="border-t border-ink/10 p-5">
              <p className="ledger-kicker">Items</p>
              <div className="mt-3">
                {selectedOrder.items.map((item, index) => (
                  <div
                    key={`${item.name}-${index}`}
                    className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink/10 py-3 last:border-b-0"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-12 w-12 border border-ink/10 object-cover"
                      onError={(event) => {
                        event.currentTarget.src = PLACEHOLDER_IMAGE;
                      }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm text-ink">{item.name}</p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
                        {item.size} · qty {item.quantity}
                      </p>
                    </div>
                    <p className="ledger-menu__meta">{money(item.price)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="ledger-kicker">Total</span>
                <span className="font-serif text-2xl text-ink">{money(selectedOrder.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
