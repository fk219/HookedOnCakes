import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiChevronRight,
  FiCornerUpLeft,
  FiList,
  FiShoppingCart,
  FiUsers,
} from 'react-icons/fi';
import RecentOrders from '../components/Dashboard/RecentOrders';
import PopularProducts from '../components/Dashboard/PopularProducts';
import SalesChart from '../components/Dashboard/SalesChart';
import OrderStatusChart from '../components/Dashboard/OrderStatusChart';
import { api } from '../lib/api';

const partOfDay = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
};

const readOwner = () => {
  try {
    return JSON.parse(localStorage.getItem('hoc_admin_profile') || '{}');
  } catch {
    return {};
  }
};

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
  const owner = readOwner();
  const firstName = owner.name?.trim().split(/\s+/)[0] || null;

  if (loading) {
    return (
      <div className="ledger-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="h-9 w-64 animate-pulse rounded-xl bg-[var(--bb-line-soft)] motion-reduce:animate-none" />
            <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--bb-line-soft)] motion-reduce:animate-none" />
          </div>
          <div className="h-9 w-44 animate-pulse rounded-xl bg-[var(--bb-line-soft)] motion-reduce:animate-none" />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[68px] animate-pulse rounded-2xl border border-[var(--bb-line)] bg-[var(--bb-line-soft)] motion-reduce:animate-none"
            />
          ))}
        </div>
        <div className="ledger-figures mt-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[92px] animate-pulse rounded-2xl border border-[var(--bb-line)] bg-[var(--bb-line-soft)] motion-reduce:animate-none"
            />
          ))}
        </div>
        <div className="mt-6 grid gap-4 xl:grid-cols-12">
          <div className="h-72 animate-pulse rounded-2xl border border-[var(--bb-line)] bg-[var(--bb-line-soft)] motion-reduce:animate-none xl:col-span-7" />
          <div className="h-72 animate-pulse rounded-2xl border border-[var(--bb-line)] bg-[var(--bb-line-soft)] motion-reduce:animate-none xl:col-span-5" />
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bb-muted)]">
          Reading the service ledger…
        </p>
      </div>
    );
  }

  const context = overview.openOrders
    ? `${formatNumber(overview.openOrders)} ${
        overview.openOrders === 1 ? 'order is' : 'orders are'
      } still open. ${formatNumber(weeklyOrders)} ${
        weeklyOrders === 1 ? 'order was' : 'orders were'
      } taken in the last seven days.`
    : `The pass is clear. ${formatNumber(weeklyOrders)} ${
        weeklyOrders === 1 ? 'order was' : 'orders were'
      } taken in the last seven days.`;

  return (
    <div className="ledger-page">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-serif text-[32px] font-normal leading-[1.02] tracking-[-0.01em] text-balance text-[var(--bb-ink)] sm:text-[38px]">
            Good {partOfDay()}
            {firstName ? `, ${firstName}` : ''}.
          </h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[var(--bb-muted)]">
            {context}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/orders" className="ledger-button ledger-button--solid">
            Open the service floor
            <FiArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <Link to="/inventory" className="ledger-button">
            Check stock
          </Link>
        </div>
      </header>

      {error && (
        <p className="mt-4 text-sm text-[#ff9aae]" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        <Link to="/orders" className="attention-tile">
          <span className="attention-tile__icon tone-honey">
            <FiShoppingCart size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--bb-ink)]">
                {formatNumber(overview.openOrders)}
              </span>
              <span className="truncate text-[13px] text-[var(--bb-ink)]/90">open orders</span>
            </span>
            <span className="mt-1.5 block truncate text-[11.5px] text-[var(--bb-muted)]">
              placed to out for delivery
            </span>
          </span>
          <FiChevronRight className="attention-tile__chevron" size={16} aria-hidden="true" />
        </Link>

        <Link to="/orders" className="attention-tile">
          <span className="attention-tile__icon tone-berry">
            <FiCornerUpLeft size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--bb-ink)]">
                {formatNumber(overview.refundedOrders)}
              </span>
              <span className="truncate text-[13px] text-[var(--bb-ink)]/90">refunded</span>
            </span>
            <span className="mt-1.5 block truncate text-[11.5px] text-[var(--bb-muted)]">
              payment refunds on record
            </span>
          </span>
          <FiChevronRight className="attention-tile__chevron" size={16} aria-hidden="true" />
        </Link>

        <Link to="/products" className="attention-tile">
          <span className="attention-tile__icon tone-pistachio">
            <FiList size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--bb-ink)]">
                {formatNumber(overview.totalProducts)}
              </span>
              <span className="truncate text-[13px] text-[var(--bb-ink)]/90">products</span>
            </span>
            <span className="mt-1.5 block truncate text-[11.5px] text-[var(--bb-muted)]">
              live in the catalogue
            </span>
          </span>
          <FiChevronRight className="attention-tile__chevron" size={16} aria-hidden="true" />
        </Link>

        <Link to="/users" className="attention-tile">
          <span className="attention-tile__icon tone-neutral">
            <FiUsers size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--bb-ink)]">
                {formatNumber(overview.totalUsers)}
              </span>
              <span className="truncate text-[13px] text-[var(--bb-ink)]/90">customers</span>
            </span>
            <span className="mt-1.5 block truncate text-[11.5px] text-[var(--bb-muted)]">
              storefront accounts
            </span>
          </span>
          <FiChevronRight className="attention-tile__chevron" size={16} aria-hidden="true" />
        </Link>
      </div>

      <dl className="ledger-figures" aria-label="House totals">
        <div className="ledger-figure">
          <dt>This week</dt>
          <dd>{formatCurrency(overview.weeklyRevenue)}</dd>
          <span>
            {formatNumber(weeklyOrders)} {weeklyOrders === 1 ? 'order' : 'orders'} in seven days
          </span>
        </div>
        <div className="ledger-figure">
          <dt>This month</dt>
          <dd>{formatCurrency(overview.monthlyRevenue)}</dd>
          <span>{formatNumber(overview.totalOrders)} orders all time</span>
        </div>
        <div className="ledger-figure">
          <dt>All time</dt>
          <dd>{formatCurrency(overview.totalRevenue)}</dd>
          <span>cancelled orders excluded</span>
        </div>
        <div className="ledger-figure">
          <dt>Open orders</dt>
          <dd>{formatNumber(overview.openOrders)}</dd>
          <span>on the pass right now</span>
        </div>
      </dl>

      <div className="mt-6 grid gap-4 xl:grid-cols-12">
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
