import React from 'react';
import { FiEye } from 'react-icons/fi';

const RecentOrders = ({ orders = [] }) => {
  // Use mock data if no orders provided (for backwards compatibility)
  const displayOrders = orders.length > 0 ? orders : [
    {
      _id: '#1234',
      userId: { name: 'John Doe' },
      items: [{ productId: { name: 'Chocolate Cake' } }],
      total: 4500,
      status: 'delivered',
      createdAt: '2024-01-15'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
      case 'completed':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/50';
      case 'placed':
      case 'pending':
        return 'bg-amber-50 text-amber-700 border border-amber-200/50';
      case 'confirmed':
      case 'baking':
      case 'out_for_delivery':
        return 'bg-sky-50 text-sky-700 border border-sky-200/50';
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border border-rose-200/50';
      default:
        return 'bg-stone-50 text-stone-700 border border-stone-200/50';
    }
  };

  // Format order ID
  const formatOrderId = (id) => {
    if (!id) return '#----';
    return '#' + id.toString().slice(-8).toUpperCase();
  };

  // Format currency
  const formatCurrency = (value) => {
    return '₹' + (value || 0).toLocaleString('en-IN');
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get customer name
  const getCustomerName = (order) => {
    if (order.userId?.name) return order.userId.name;
    if (order.userId?.email) return order.userId.email;
    return 'Unknown Customer';
  };

  // Get first product name
  const getProductName = (order) => {
    if (order.items?.[0]?.productId?.name) {
      const name = order.items[0].productId.name;
      const count = order.items.length;
      return count > 1 ? `${name} +${count - 1} more` : name;
    }
    return 'Unknown Product';
  };

  return (
    <div className="bg-[#FAF8F5]/80 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(217,160,91,0.03)] border border-[#EEDCC6]/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(217,160,91,0.06)]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-extrabold text-stone-900 font-serif">
          Recent Orders
        </h3>
        <button className="text-amber-600 hover:text-amber-700 text-sm font-semibold tracking-wider uppercase text-xs">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {displayOrders.slice(0, 5).map((order) => (
          <div key={order._id} className="flex items-center justify-between p-4 bg-white/50 border border-[#EEDCC6]/20 rounded-xl hover:bg-white/80 transition-colors duration-300">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-stone-800">
                  {formatOrderId(order._id)}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-stone-600 font-medium">
                {getCustomerName(order)} • <span className="font-light italic">{getProductName(order)}</span>
              </p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed border-[#EEDCC6]/30">
                <span className="text-sm font-semibold text-stone-900 font-serif">
                  {formatCurrency(order.total)}
                </span>
                <span className="text-xs text-stone-400 font-light">
                  {formatDate(order.createdAt)}
                </span>
              </div>
            </div>
            <button className="ml-4 p-2 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
              <FiEye size={16} />
            </button>
          </div>
        ))}
        {displayOrders.length === 0 && (
          <p className="text-stone-500 text-center py-4 font-light text-sm">No recent orders</p>
        )}
      </div>
    </div>
  );
};

export default RecentOrders;