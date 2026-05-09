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
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'placed':
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'confirmed':
      case 'baking':
      case 'out_for_delivery':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Recent Orders
        </h3>
        <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 text-sm font-medium">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {displayOrders.slice(0, 5).map((order) => (
          <div key={order._id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatOrderId(order._id)}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {getCustomerName(order)} • {getProductName(order)}
              </p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(order.total)}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDate(order.createdAt)}
                </span>
              </div>
            </div>
            <button className="ml-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <FiEye size={16} />
            </button>
          </div>
        ))}
        {displayOrders.length === 0 && (
          <p className="text-gray-500 text-center py-4">No recent orders</p>
        )}
      </div>
    </div>
  );
};

export default RecentOrders;