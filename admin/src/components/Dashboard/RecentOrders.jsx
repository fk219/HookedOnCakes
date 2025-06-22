import React from 'react';
import { FiEye } from 'react-icons/fi';

const RecentOrders = () => {
  const orders = [
    {
      id: '#1234',
      customer: 'John Doe',
      product: 'Chocolate Cake',
      amount: '$45.00',
      status: 'completed',
      date: '2024-01-15'
    },
    {
      id: '#1235',
      customer: 'Jane Smith',
      product: 'Vanilla Cupcakes',
      amount: '$28.50',
      status: 'pending',
      date: '2024-01-15'
    },
    {
      id: '#1236',
      customer: 'Mike Johnson',
      product: 'Red Velvet Cake',
      amount: '$65.00',
      status: 'processing',
      date: '2024-01-14'
    },
    {
      id: '#1237',
      customer: 'Sarah Wilson',
      product: 'Birthday Cake',
      amount: '$85.00',
      status: 'completed',
      date: '2024-01-14'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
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
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {order.id}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {order.customer} • {order.product}
              </p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {order.amount}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {order.date}
                </span>
              </div>
            </div>
            <button className="ml-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <FiEye size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentOrders;