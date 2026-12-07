import React, { useContext, useEffect, useState } from 'react';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

// Constants for styles
const STYLES = {
  container: 'py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto',
  titleSection: 'mb-8',
  panel: 'rounded-3xl border border-ink/5 bg-white shadow-sm p-10 text-center',
  empty: 'flex flex-col items-center justify-center min-h-[30vh]',
  ctaButton: 'mt-6 inline-flex items-center justify-center rounded-full bg-ink px-8 py-3 text-sm font-medium tracking-wide text-white hover:shadow-lg hover:-translate-y-0.5 transition-all',
  orderCard: 'rounded-3xl border border-ink/5 bg-white shadow-sm p-6 hover:shadow-md transition-all',
  metaRow: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-ink/5 mb-6',
  orderTitle: 'font-serif text-xl sm:text-2xl text-ink tracking-tight',
  pills: 'flex flex-wrap items-center gap-2 mt-3',
  pill: 'rounded-full border border-ink/10 bg-mist/30 px-3 py-1 text-xs font-medium text-ink/70',
  status: 'rounded-full bg-ink text-white px-4 py-1.5 text-xs font-medium tracking-widest uppercase shadow-sm',
  line: 'flex items-start gap-4',
  thumb: 'h-20 w-20 rounded-2xl object-cover border border-ink/5',
  amount: 'text-lg font-medium text-ink',
  muted: 'text-sm font-light text-ink/60 mt-1'
};

const Orders = () => {
  const { currency, backendURL, token, navigate } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cancellingId, setCancellingId] = useState('');
  const [actionError, setActionError] = useState('');

  const cancelOrder = async (orderId) => {
    setCancellingId(orderId);
    setActionError('');
    try {
      const res = await fetch(`${backendURL}/api/order/${orderId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({}),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'The order could not be cancelled.');
      }
      setOrders((current) =>
        current.map((order) => (order._id === orderId ? data.order : order))
      );
    } catch (error) {
      setActionError(error.message || 'The order could not be cancelled.');
    } finally {
      setCancellingId('');
    }
  };

  useEffect(() => {
    const load = async () => {
      if (!token) {
        setOrders([]);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${backendURL}/api/order/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json().catch(() => null);
        if (data && data.success && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [backendURL, token]);

  return (
    <div className={STYLES.container}>
      <div className={STYLES.titleSection}>
        <Title text1={'My'} text2={'ORDERS'} />
      </div>
      {!token ? (
        <div className={`${STYLES.panel} ${STYLES.empty}`}>
          <div className="w-16 h-16 bg-mist rounded-full flex items-center justify-center mb-4 mx-auto text-ink">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
          <p className="text-xl font-serif text-ink tracking-tight mb-2">Sign in to view your orders</p>
          <p className="text-sm font-light text-ink/60 max-w-md mx-auto">Track your past purchases, view order details, and manage your account by logging in.</p>
          <button type="button" className={STYLES.ctaButton} onClick={() => navigate('/login')}>
            Log In
          </button>
        </div>
      ) : loading ? (
        <div className={`${STYLES.panel} ${STYLES.empty}`}>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ink mb-4 mx-auto"></div>
          <p className="text-sm font-light text-ink/60">Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className={`${STYLES.panel} ${STYLES.empty}`}>
          <div className="w-16 h-16 bg-mist rounded-full flex items-center justify-center mb-4 mx-auto text-ink">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
          <p className="text-xl font-serif text-ink tracking-tight mb-2">No orders yet</p>
          <p className="text-sm font-light text-ink/60 max-w-md mx-auto">You haven't placed any orders yet. Browse our shop to find something delicious!</p>
          <button type="button" className={STYLES.ctaButton} onClick={() => navigate('/shop')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {actionError && (
            <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600" role="alert">
              {actionError}
            </p>
          )}
          {orders.map((order) => (
            <div key={order._id} className={STYLES.orderCard}>
              <div className={STYLES.metaRow}>
                <div>
                  <div className={STYLES.orderTitle}>Order #{String(order._id).slice(-6).toUpperCase()}</div>
                  <div className={STYLES.muted}>{new Date(order.createdAt).toLocaleString()}</div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <div className={STYLES.amount}>
                    {currency} {order.total}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className={STYLES.status}>{order.status}</div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
                      {order.paymentStatus || 'pending'}
                    </span>
                  </div>
                </div>
              </div>

              <div className={STYLES.line}>
                <img className={STYLES.thumb} src={assets.product_placeholder} alt="" />
                <div className="flex-1">
                  <div className={STYLES.pills}>
                    <span className={STYLES.pill}>{order.items?.length || 0} item(s)</span>
                    {Array.isArray(order.items) && order.items[0]?.size ? (
                      <span className={STYLES.pill}>
                        Sizes: {order.items.map((i) => i.size).filter(Boolean).slice(0, 4).join(', ')}
                      </span>
                    ) : null}
                  </div>
                  {(order.status === 'placed' || order.status === 'confirmed') && order.paymentStatus !== 'paid' ? (
                    <button
                      type="button"
                      onClick={() => cancelOrder(order._id)}
                      disabled={cancellingId === order._id}
                      className="mt-4 rounded-full border border-ink/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink disabled:opacity-50"
                    >
                      {cancellingId === order._id ? 'Cancelling…' : 'Cancel order'}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
