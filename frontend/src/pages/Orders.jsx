import React, { useContext, useEffect, useState } from 'react';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

// Constants for styles
const STYLES = {
  container: 'py-8',
  titleSection: 'mb-6',
  panel: 'rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)]',
  empty: 'text-center text-slate-600 py-10',
  ctaButton: 'mt-4 inline-flex items-center justify-center rounded-xl bg-dark-choco px-5 py-2.5 text-sm font-semibold text-white hover:bg-dark-choco/90 transition',
  orderCard: 'rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-5',
  metaRow: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3',
  orderTitle: 'text-base sm:text-lg font-semibold text-slate-900',
  pills: 'flex flex-wrap items-center gap-2',
  pill: 'rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700',
  status: 'rounded-full bg-cream/70 px-3 py-1 text-xs font-semibold text-dark-choco border border-dark-choco/20',
  line: 'mt-4 flex items-start gap-4',
  thumb: 'h-14 w-14 rounded-xl object-cover',
  amount: 'text-sm font-semibold text-slate-900',
  muted: 'text-xs text-slate-500'
};

const Orders = () => {
  const { currency, backendURL, token, navigate } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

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
        <div className={`${STYLES.panel} p-6 ${STYLES.empty}`}>
          <p className="text-sm font-semibold text-slate-800">Sign in to view your orders.</p>
          <button type="button" className={STYLES.ctaButton} onClick={() => navigate('/login')}>
            Go to Login
          </button>
        </div>
      ) : loading ? (
        <div className={`${STYLES.panel} p-6 ${STYLES.empty}`}>
          <p className="text-sm text-slate-600">Loading orders…</p>
        </div>
      ) : orders.length === 0 ? (
        <div className={`${STYLES.panel} p-6 ${STYLES.empty}`}>
          <p className="text-sm text-slate-600">No orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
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
                  <div className={STYLES.status}>{order.status}</div>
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
