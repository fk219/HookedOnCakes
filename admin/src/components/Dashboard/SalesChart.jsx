import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const SalesChart = ({ salesTrend = [] }) => {
  const chartData = salesTrend.map((day) => ({
    date: day.date,
    revenue: day.revenue || 0,
    orders: day.orders || 0
  }));

  const formatCurrency = (value) => '₹' + Number(value || 0).toLocaleString('en-IN');
  const total = chartData.reduce((sum, day) => sum + day.revenue, 0);
  const orders = chartData.reduce((sum, day) => sum + day.orders, 0);

  const head = (
    <div className="ledger-panel__head">
      <h2>Seven-day take</h2>
      <p className="ledger-panel__meta">
        {orders} orders · {formatCurrency(total)}
      </p>
    </div>
  );

  if (!chartData.some((day) => day.revenue > 0 || day.orders > 0)) {
    return (
      <section className="ledger-panel" aria-labelledby="sales-chart-title">
        {head}
        <div className="ledger-empty">
          <p id="sales-chart-title">No sales have been recorded in the last seven days.</p>
          <p className="mt-2">When an order is placed, its takings appear here against the day.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="ledger-panel" aria-labelledby="sales-chart-title">
      <div className="ledger-panel__head">
        <h2 id="sales-chart-title">Seven-day take</h2>
        <p className="ledger-panel__meta">
          {orders} orders · {formatCurrency(total)}
        </p>
      </div>
      <figure className="ledger-panel__body">
        <div className="h-64" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="bakebookRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--bb-honey)" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="var(--bb-honey)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--bb-line-soft)" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="var(--bb-muted)"
                fontSize={10}
                tickLine={false}
                axisLine={{ stroke: 'var(--bb-line)' }}
                tickFormatter={(value) => String(value).slice(5)}
              />
              <YAxis
                stroke="var(--bb-muted)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={48}
                tickFormatter={(value) => `₹${Math.round(value / 1000)}k`}
              />
              <Tooltip
                cursor={{ stroke: 'var(--bb-line)' }}
                contentStyle={{
                  backgroundColor: '#160d0f',
                  border: '1px solid rgba(248,233,216,0.2)',
                  borderRadius: 2,
                  color: '#f8e9d8',
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontSize: 11
                }}
                labelStyle={{ color: '#b39a8f' }}
                formatter={(value) => [formatCurrency(value), 'Revenue']}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--bb-honey)"
                strokeWidth={1.6}
                fillOpacity={1}
                fill="url(#bakebookRevenue)"
                activeDot={{ r: 3, fill: 'var(--bb-honey)', stroke: 'var(--bb-paper)' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <figcaption className="sr-only">
          Revenue for the last seven recorded days. {orders} orders, {formatCurrency(total)} total.
        </figcaption>
      </figure>
    </section>
  );
};

export default SalesChart;
