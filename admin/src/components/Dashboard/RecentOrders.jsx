import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

const STATUS_CLASS = {
  delivered: 'ledger-stamp--pistachio',
  completed: 'ledger-stamp--pistachio',
  out_for_delivery: 'ledger-stamp--pistachio',
  placed: 'ledger-stamp--honey',
  pending: 'ledger-stamp--honey',
  confirmed: 'ledger-stamp--honey',
  baking: 'ledger-stamp--honey',
  cancelled: 'ledger-stamp--berry',
  refunded: 'ledger-stamp--berry'
};

const LABELS = {
  placed: 'Placed',
  confirmed: 'Confirmed',
  baking: 'Baking',
  out_for_delivery: 'On the way',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

const RecentOrders = ({ orders = [] }) => {
  const formatOrderId = (id) => (id ? '#' + String(id).slice(-6).toUpperCase() : '#------');
  const formatCurrency = (value) => '₹' + Number(value || 0).toLocaleString('en-IN');
  const formatDate = (value) =>
    value
      ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
      : '';

  const customerName = (order) =>
    order.userId?.name || order.userId?.email || 'Unknown customer';

  const itemCount = (order) =>
    (order.items || []).reduce((sum, item) => sum + Number(item.qty || 0), 0);

  return (
    <section className="ledger-panel" aria-labelledby="recent-orders-title">
      <div className="ledger-panel__head">
        <h2 id="recent-orders-title">Latest dockets</h2>
        <Link to="/orders" className="ledger-panel__link">
          All orders
        </Link>
      </div>
      <div className="ledger-panel__body">
        {orders.length === 0 ? (
          <div className="ledger-empty">
            <p>No orders have come through yet.</p>
            <p className="mt-2">A new checkout will appear here as a docket.</p>
          </div>
        ) : (
          <div>
            {orders.slice(0, 6).map((order) => (
              <Link
                key={order._id}
                to="/orders"
                className="ledger-docket group"
                aria-label={`Open order ${formatOrderId(order._id)} for ${customerName(order)}`}
              >
                <span className="ledger-docket__id">{formatOrderId(order._id)}</span>
                <span className="ledger-docket__who">
                  {customerName(order)} · {itemCount(order)} item{itemCount(order) === 1 ? '' : 's'} ·{' '}
                  {formatDate(order.createdAt)}
                </span>
                <span className="ledger-docket__total">{formatCurrency(order.total)}</span>
                <span className="flex items-center gap-2 justify-self-start sm:justify-self-end">
                  <span
                    className={`ledger-stamp ${STATUS_CLASS[order.status] || 'ledger-stamp--muted'}`}
                  >
                    {LABELS[order.status] || order.status}
                  </span>
                  <FiArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="text-ink/30 transition-colors group-hover:text-warm-rose"
                  />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default RecentOrders;
