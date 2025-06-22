import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiSearch, FiFilter, FiEye, FiEdit, FiPackage, FiTruck, FiCheck, FiClock, FiDollarSign } from 'react-icons/fi';
import { toast } from 'react-toastify';

const OrderManagement = () => {
  const [orders, setOrders] = useState([
    {
      id: '#ORD-001',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah@example.com',
      customerAddress: 'New York, NY, 10001',
      items: [
        {
          name: 'Chocolate Fudge Cake',
          quantity: 1,
          size: '1 Kg',
          price: 45.00,
          image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        }
      ],
      totalAmount: 45.00,
      paymentMethod: 'Credit Card',
      paymentStatus: 'Paid',
      orderStatus: 'Order Placed',
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-17'
    },
    {
      id: '#ORD-002',
      customerName: 'Mike Chen',
      customerEmail: 'mike@example.com',
      customerAddress: 'Los Angeles, CA, 90210',
      items: [
        {
          name: 'Red Velvet Cupcakes',
          quantity: 12,
          size: 'Regular',
          price: 36.00,
          image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        },
        {
          name: 'Vanilla Birthday Cake',
          quantity: 1,
          size: '2 Kg',
          price: 65.00,
          image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        }
      ],
      totalAmount: 101.00,
      paymentMethod: 'PayPal',
      paymentStatus: 'Paid',
      orderStatus: 'Packing',
      orderDate: '2024-01-14',
      deliveryDate: '2024-01-16'
    },
    {
      id: '#ORD-003',
      customerName: 'Emma Wilson',
      customerEmail: 'emma@example.com',
      customerAddress: 'Chicago, IL, 60601',
      items: [
        {
          name: 'Strawberry Donuts',
          quantity: 6,
          size: 'Regular',
          price: 18.00,
          image: 'https://images.pexels.com/photos/2955819/pexels-photo-2955819.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        }
      ],
      totalAmount: 18.00,
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      orderStatus: 'Shipped',
      orderDate: '2024-01-13',
      deliveryDate: '2024-01-15'
    },
    {
      id: '#ORD-004',
      customerName: 'David Brown',
      customerEmail: 'david@example.com',
      customerAddress: 'Houston, TX, 77001',
      items: [
        {
          name: 'Chocolate Brownies',
          quantity: 8,
          size: 'Large',
          price: 32.00,
          image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        }
      ],
      totalAmount: 32.00,
      paymentMethod: 'Credit Card',
      paymentStatus: 'Paid',
      orderStatus: 'Out for delivery',
      orderDate: '2024-01-12',
      deliveryDate: '2024-01-14'
    },
    {
      id: '#ORD-005',
      customerName: 'Lisa Garcia',
      customerEmail: 'lisa@example.com',
      customerAddress: 'Phoenix, AZ, 85001',
      items: [
        {
          name: 'Vanilla Cupcakes',
          quantity: 24,
          size: 'Mini',
          price: 48.00,
          image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
        }
      ],
      totalAmount: 48.00,
      paymentMethod: 'Debit Card',
      paymentStatus: 'Paid',
      orderStatus: 'Delivered',
      orderDate: '2024-01-10',
      deliveryDate: '2024-01-12'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPayment, setFilterPayment] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);

  const orderStatuses = ['Order Placed', 'Packing', 'Shipped', 'Out for delivery', 'Delivered'];
  const paymentStatuses = ['Pending', 'Paid', 'Failed', 'Refunded'];

  useEffect(() => {
    gsap.fromTo('.order-management-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || order.orderStatus === filterStatus;
    const matchesPayment = !filterPayment || order.paymentStatus === filterPayment;
    
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { ...order, orderStatus: newStatus }
        : order
    ));
    toast.success(`Order ${orderId} status updated to ${newStatus}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Order Placed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Packing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'Out for delivery':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'Delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Refunded':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Order Placed':
        return <FiClock className="w-4 h-4" />;
      case 'Packing':
        return <FiPackage className="w-4 h-4" />;
      case 'Shipped':
        return <FiTruck className="w-4 h-4" />;
      case 'Out for delivery':
        return <FiTruck className="w-4 h-4" />;
      case 'Delivered':
        return <FiCheck className="w-4 h-4" />;
      default:
        return <FiClock className="w-4 h-4" />;
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="order-management-card">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Order Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and track all customer orders
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <FiPackage className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Orders</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {orders.filter(o => o.orderStatus !== 'Delivered').length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-yellow-500">
              <FiClock className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Delivered</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {orders.filter(o => o.orderStatus === 'Delivered').length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-green-500">
              <FiCheck className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
              </p>
            </div>
            <div className="p-3 rounded-full bg-purple-500">
              <FiDollarSign className="text-white" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders by ID, customer name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center"
          >
            <FiFilter className="mr-2" size={16} />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">All Order Status</option>
              {orderStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">All Payment Status</option>
              {paymentStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div key={order.id} className="order-management-card bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Order Info */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <FiPackage className="text-gray-600 dark:text-gray-400" size={24} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                      {order.id}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1 ${getStatusColor(order.orderStatus)}`}>
                      {getStatusIcon(order.orderStatus)}
                      {order.orderStatus}
                    </span>
                  </div>
                  
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <p><strong>Customer:</strong> {order.customerName}</p>
                    <p><strong>Email:</strong> {order.customerEmail}</p>
                    <p><strong>Address:</strong> {order.customerAddress}</p>
                    <p><strong>Items:</strong> {order.items.length} item(s)</p>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="lg:text-right space-y-2">
                <div className="flex lg:flex-col gap-2 lg:gap-1">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPaymentStatusColor(order.paymentStatus)}`}>
                    {order.paymentStatus}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p><strong>Method:</strong> {order.paymentMethod}</p>
                  <p><strong>Date:</strong> {order.orderDate}</p>
                  <p><strong>Delivery:</strong> {order.deliveryDate}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex lg:flex-col gap-2">
                <select
                  value={order.orderStatus}
                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                >
                  {orderStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                
                <button
                  onClick={() => viewOrderDetails(order)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center text-sm"
                >
                  <FiEye className="mr-1" size={14} />
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="order-management-card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No orders found matching your criteria.
          </p>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  Order Details - {selectedOrder.id}
                </h3>
                <button
                  onClick={() => setShowOrderDetails(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-3">Customer Information</h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.customerEmail}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Address</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.customerAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-3">Order Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900 dark:text-white">{item.name}</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Size: {item.size} • Quantity: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-white">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-3">Order Summary</h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Order Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.orderDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Delivery Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.deliveryDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Payment Method</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.paymentMethod}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-gray-900 dark:text-white">Total Amount</span>
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">${selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;