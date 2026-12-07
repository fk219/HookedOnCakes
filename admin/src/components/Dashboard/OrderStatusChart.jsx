import React from 'react';

const ORDER = ['placed', 'confirmed', 'baking', 'out_for_delivery', 'delivered', 'cancelled'];

const LABELS = {
  placed: 'Placed',
  confirmed: 'Confirmed',
  baking: 'In the oven',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

const OrderStatusChart = ({ orderStatusBreakdown = [] }) => {
  const counts = Object.fromEntries(
    orderStatusBreakdown.map((item) => [item._id, Number(item.count) || 0])
  );
  const rows = ORDER.filter((status) => counts[status]).map((status) => ({
    status,
    label: LABELS[status] || status,
    count: counts[status]
  }));
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <section className="ledger-panel" aria-labelledby="status-title">
      <div className="ledger-panel__head">
        <h2 id="status-title">The pass</h2>
        <p className="ledger-panel__meta">{total} orders in the book</p>
      </div>
      <div className="ledger-panel__body">
        {rows.length === 0 ? (
          <div className="ledger-empty">
            <p>No orders have been recorded yet.</p>
            <p className="mt-2">The pass fills as customers check out.</p>
          </div>
        ) : (
          <div className="ledger-tally">
            {rows.map((row) => (
              <div key={row.status} className="ledger-tally__row">
                <span className="ledger-tally__label">{row.label}</span>
                <span
                  className="ledger-tally__track"
                  role="img"
                  aria-label={`${row.label}: ${row.count} of ${total} orders`}
                >
                  <span
                    className="ledger-tally__fill"
                    style={{ width: `${Math.max(4, (row.count / max) * 100)}%` }}
                  />
                </span>
                <span className="ledger-tally__count">{row.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderStatusChart;
