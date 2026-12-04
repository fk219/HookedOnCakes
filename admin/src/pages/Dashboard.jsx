import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import RecentOrders from '../components/Dashboard/RecentOrders';
import PopularProducts from '../components/Dashboard/PopularProducts';
import SalesChart from '../components/Dashboard/SalesChart';
import OrderStatusChart from '../components/Dashboard/OrderStatusChart';
import { api } from '../lib/api';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get('/api/admin/analytics');
        if (response.data?.success) {
          setAnalytics(response.data.analytics);
        } else {
          setError('The analytics ledger did not return a result.');
        }
      } catch {
        setError('The analytics ledger is unavailable. Check the API and try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const formatCurrency = (value) =>
    '₹' + Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  const formatNumber = (value) => Number(value || 0).toLocaleString('en-IN');

  const overview = analytics?.overview || {};
  const salesTrend = analytics?.salesTrend || [];
  const weeklyOrders = salesTrend.reduce((sum, day) => sum + Number(day.orders || 0), 0);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  if (loading) {
    return (
      <div className="ledger-page">
        <div className="h-4 w-40 animate-pulse motion-reduce:animate-none bg-[var(--bb-line-soft)]" />
        <div className="mt-6 h-20 w-2/3 animate-pulse motion-reduce:animate-none bg-[var(--bb-line-soft)]" />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="h-64 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)] lg:col-span-2" />
          <div className="h-64 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]" />
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
          Reading the service ledger…
        </p>
      </div>
    );
  }

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">Hooked on Cakes / owner&apos;s bake book</p>
          <h1 className="ledger-title mt-4">
            The morning
            <br />
            <em>count.</em>
          </h1>
          <p className="ledger-lede mt-5">
            {today}. The cakes, orders, and money recorded by the same API the
            storefront uses. No sample figures.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/orders" className="ledger-button ledger-button--solid">
              Open the service floor
              <FiArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link to="/inventory" className="ledger-button">
              Check stock
            </Link>
          </div>
          {error && (
            <p className="mt-4 text-sm text-[#ff9aae]" role="alert">
              {error}
            </p>
          )}
        </div>

        <dl className="ledger-totals" aria-label="Current trading totals">
          <div>
            <dt>This week</dt>
            <dd>{formatCurrency(overview.weeklyRevenue)}</dd>
            <span>
              {formatNumber(weeklyOrders)} orders recorded · {formatNumber(overview.openOrders)} still open
            </span>
          </div>
          <div>
            <dt>This month</dt>
            <dd>{formatCurrency(overview.monthlyRevenue)}</dd>
            <span>{formatNumber(overview.totalOrders)} orders all time</span>
          </div>
        </dl>
      </header>

      <dl className="ledger-figures" aria-label="House totals">
        <div className="ledger-figure">
          <dt>Customers</dt>
          <dd>{formatNumber(overview.totalUsers)}</dd>
          <span>storefront accounts</span>
        </div>
        <div className="ledger-figure">
          <dt>Catalogue</dt>
          <dd>{formatNumber(overview.totalProducts)}</dd>
          <span>live products</span>
        </div>
        <div className="ledger-figure">
          <dt>Open orders</dt>
          <dd>{formatNumber(overview.openOrders)}</dd>
          <span>placed to out for delivery</span>
        </div>
        <div className="ledger-figure">
          <dt>Refunded</dt>
          <dd>{formatNumber(overview.refundedOrders)}</dd>
          <span>payment refunds on record</span>
        </div>
      </dl>

      <div className="mt-8 grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <SalesChart salesTrend={salesTrend} />
        </div>
        <div className="xl:col-span-5">
          <OrderStatusChart orderStatusBreakdown={analytics?.orderStatusBreakdown || []} />
        </div>
        <div className="xl:col-span-7">
          <RecentOrders orders={analytics?.recentOrders || []} />
        </div>
        <div className="xl:col-span-5">
          <PopularProducts products={analytics?.popularProducts || []} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
