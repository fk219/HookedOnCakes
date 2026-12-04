import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { FiSearch, FiFilter, FiEye, FiEdit, FiPackage, FiTruck, FiCheck, FiClock, FiDollarSign, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='800'%20height='600'%20viewBox='0%200%20800%20600'%3E%3Cdefs%3E%3ClinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3E%3Cstop%20offset='0'%20stop-color='%23EEF2FF'/%3E%3Cstop%20offset='1'%20stop-color='%23FDF2F8'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width='800'%20height='600'%20rx='28'%20fill='url(%23g)'/%3E%3Ccircle%20cx='400'%20cy='280'%20r='120'%20fill='%23FFFFFF'/%3E%3Ctext%20x='400'%20y='305'%20text-anchor='middle'%20font-family='ui-sans-serif,system-ui,-apple-system,Segoe%20UI,Roboto'%20font-size='44'%20font-weight='800'%20fill='%230F172A'%3EHOC%3C/text%3E%3Ctext%20x='400'%20y='365'%20text-anchor='middle'%20font-family='ui-sans-serif,system-ui,-apple-system,Segoe%20UI,Roboto'%20font-size='18'%20font-weight='600'%20fill='%23475569'%3EItem%3C/text%3E%3C/svg%3E";

const resolveImageUrl = (value) => {
  const raw =
    value?.image ??
    value?.images ??
    value?.productImage ??
    value?.productImages ??
    value?.thumbnail ??
    value?.thumb;

  if (Array.isArray(raw)) return raw[0] || PLACEHOLDER_IMAGE;
  if (typeof raw === 'string' && raw) return raw;
  return PLACEHOLDER_IMAGE;
};

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPayment, setFilterPayment] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);

  const orderStatuses = ['Order Placed', 'Confirmed', 'Packing', 'Out for delivery', 'Delivered', 'Cancelled'];
  const paymentStatuses = ['Pending', 'Paid', 'Failed', 'Refunded'];

  useEffect(() => {
    gsap.fromTo('.order-management-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
    const load = async () => {
      try {
        const response = await api.get('/api/order/admin/list');
        const d = response.data;
        if (d && d.success && Array.isArray(d.orders)) {
          const mapped = d.orders.map((o) => ({
            id: '#' + o._id.slice(-6).toUpperCase(),
            rawId: o._id,
            customerName: (o.address?.name) || o.userId?.name || 'Customer',
            customerEmail: o.userId?.email || '—',
            customerAddress: `${o.address?.city || ''}, ${o.address?.state || ''}, ${o.address?.pincode || ''}`,
            items: o.items.map((i) => ({
              name: i.name || i.productName || String(i.productId || 'Item'),
              quantity: Number(i.qty) || 0,
              size: i.size || '',
              price: Number(i.unitPrice) || 0,
              image: resolveImageUrl(i),
            })),
            totalAmount: o.total,
            paymentMethod: o.paymentMethod || o.gateway || 'N/A',
            paymentStatus: (o.paymentStatus === 'paid' ? 'Paid' : o.paymentStatus === 'failed' ? 'Failed' : o.paymentStatus === 'refunded' ? 'Refunded' : 'Pending'),
            rawPaymentStatus: o.paymentStatus || 'pending',
            rawStatus: o.status,
            orderStatus: ({
              placed: 'Order Placed',
              confirmed: 'Confirmed',
              baking: 'Packing',
              out_for_delivery: 'Out for delivery',
              delivered: 'Delivered',
              cancelled: 'Cancelled'
            })[o.status] || 'Order Placed',
            orderDate: new Date(o.createdAt).toLocaleDateString(),
            deliveryDate: ''
          }));
          setOrders(mapped);
        }
      } catch {}
    };
    load();
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || order.orderStatus === filterStatus;
    const matchesPayment = !filterPayment || order.paymentStatus === filterPayment;
    
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const updateOrderStatus = async (orderId, newStatus) => {
    const order = orders.find((o) => o.id === orderId);
    const rawId = order?.rawId;
    if (!rawId) {
      toast.error('Unable to update order: missing order id');
      return;
    }

    try {
      const response = await api.patch(`/api/order/admin/${rawId}/status`, { status: mapStatusToBackend(newStatus) });
      const data = response.data;
      if (data && data.success) {
        setOrders(orders.map(order =>
          order.id === orderId
            ? { ...order, orderStatus: newStatus }
            : order
        ));
        toast.success(`Order ${orderId} status updated to ${newStatus}`);
      } else {
        toast.error('Failed to update status')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update status')
    }
  };

  const markPaid = async (order) => {
    try {
      const response = await api.post(`/api/order/admin/${order.rawId}/mark-paid`, { note: 'Marked paid in the admin ledger' });
      const data = response.data;
      if (!data?.success) throw new Error(data?.message || 'Could not mark the order paid');
      setOrders((current) => current.map((row) => row.id === order.id
        ? { ...row, paymentStatus: 'Paid', rawPaymentStatus: 'paid' }
        : row));
      toast.success(`Order ${order.id} marked paid`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not mark the order paid');
    }
  };

  const refundOrder = async (order) => {
    try {
      const response = await api.post(`/api/order/admin/${order.rawId}/refund`, { reason: 'Refunded in the admin ledger' });
      const data = response.data;
      if (!data?.success) throw new Error(data?.message || 'Could not refund the order');
      setOrders((current) => current.map((row) => row.id === order.id
        ? { ...row, paymentStatus: 'Refunded', rawPaymentStatus: 'refunded' }
        : row));
      toast.success(data.idempotentReplay ? `Order ${order.id} was already refunded` : `Order ${order.id} refunded`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not refund the order');
    }
  };

  const mapStatusToBackend = (uiStatus) => {    if(uiStatus === 'Order Placed') return 'placed'
    if(uiStatus === 'Confirmed') return 'confirmed'
    if(uiStatus === 'Packing') return 'baking'
    if(uiStatus === 'Out for delivery') return 'out_for_delivery'
    if(uiStatus === 'Delivered') return 'delivered'
    if(uiStatus === 'Cancelled') return 'cancelled'
    return 'placed'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Order Placed':
        return 'bg-[#EAF2EE] text-[#15803D] border border-[#D1E7DD] font-semibold rounded-full';
      case 'Packing':
        return 'bg-[#FDF6ED] text-[#B45309] border border-[#FBE3CC] font-semibold rounded-full';
      case 'Confirmed':
        return 'bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold rounded-full';
      case 'Out for delivery':
        return 'bg-orange-50 text-orange-700 border border-orange-100 font-semibold rounded-full';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold rounded-full';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border border-red-200/50 font-semibold rounded-full';
      default:
        return 'bg-mist/50 text-ink/60 border border-ink/5 font-semibold rounded-full';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-[#EAF2EE] text-[#15803D] border border-[#D1E7DD] font-semibold rounded-full';
      case 'Pending':
        return 'bg-[#FDF6ED] text-[#B45309] border border-[#FBE3CC] font-semibold rounded-full';
      case 'Failed':
        return 'bg-red-50 text-red-700 border border-red-200/50 font-semibold rounded-full';
      case 'Refunded':
        return 'bg-mist text-ink/60 border border-ink/5 font-semibold rounded-full';
      default:
        return 'bg-mist text-ink/60 border border-ink/5 font-semibold rounded-full';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Order Placed':
        return <FiClock className="w-3.5 h-3.5" />;
      case 'Packing':
        return <FiPackage className="w-3.5 h-3.5" />;
      case 'Confirmed':
        return <FiCheck className="w-3.5 h-3.5" />;
      case 'Out for delivery':
        return <FiTruck className="w-3.5 h-3.5" />;
      case 'Delivered':
        return <FiCheck className="w-3.5 h-3.5" />;
      case 'Cancelled':
        return <FiX className="w-3.5 h-3.5" />;
      default:
        return <FiClock className="w-3.5 h-3.5" />;
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <h1 className="text-2xl font-bold text-ink mb-2">
          Order Management
        </h1>
        <p className="text-ink/60">
          Manage and track all customer orders
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink/60">Total Orders</p>
              <p className="text-2xl font-bold text-ink mt-1">{orders.length}</p>
            </div>
            <div className="p-3 rounded-xl bg-accent/10 text-accent">
              <FiPackage size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink/60">Pending Orders</p>
              <p className="text-2xl font-bold text-ink mt-1 font-serif text-dark-choco">
                {orders.filter(o => o.orderStatus !== 'Delivered').length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#FDF6ED] text-[#B45309]">
              <FiClock size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink/60">Delivered</p>
              <p className="text-2xl font-bold text-ink mt-1">
                {orders.filter(o => o.orderStatus === 'Delivered').length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#EAF2EE] text-[#15803D]">
              <FiCheck size={24} />
            </div>
          </div>
        </div>

        <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink/60">Total Revenue</p>
              <p className="text-2xl font-bold text-ink mt-1 font-serif text-dark-choco">
                ₹{orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-warm-rose/10 text-warm-rose">
              <FiDollarSign size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ink/40" />
            <input
              type="text"
              placeholder="Search orders by ID, customer name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink placeholder-ink/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2.5 border border-ink/10 rounded-xl bg-white text-ink hover:bg-mist/30 transition-all duration-300 flex items-center shadow-sm font-medium"
          >
            <FiFilter className="mr-2 text-accent" size={16} />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-ink/5">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
            >
              <option value="">All Order Status</option>
              {orderStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="px-3 py-2.5 border border-ink/10 rounded-xl bg-white text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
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
          <div key={order.id} className="order-management-card bg-white rounded-[2rem] p-6 shadow-sm border border-ink/5 overflow-hidden transition-all duration-300 hover:shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Order Info */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-mist/30 text-accent rounded-xl">
                  <FiPackage size={24} />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-ink font-serif">
                      {order.id}
                    </h3>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border shadow-sm flex items-center gap-1.5 ${getStatusColor(order.orderStatus)}`}>
                      {getStatusIcon(order.orderStatus)}
                      {order.orderStatus}
                    </span>
                  </div>
                  
                  <div className="space-y-1 text-sm text-ink/75 font-medium">
                    <p><strong className="text-ink">Customer:</strong> {order.customerName}</p>
                    <p><strong className="text-ink">Email:</strong> {order.customerEmail}</p>
                    <p><strong className="text-ink">Address:</strong> {order.customerAddress}</p>
                    <p><strong className="text-ink">Items:</strong> {order.items.length} item(s)</p>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="lg:text-right space-y-2">
                <div className="flex lg:flex-col items-center lg:items-end gap-2 lg:gap-1">
                  <span className="text-2xl font-bold text-dark-choco font-serif">
                    ₹{order.totalAmount.toFixed(2)}
                  </span>
                  <span className={`px-3 py-1 text-xs font-bold border shadow-sm ${getPaymentStatusColor(order.paymentStatus)}`}>
                    {order.paymentStatus}
                  </span>
                </div>
                
                <div className="text-sm text-ink/70">
                  <p><strong className="text-ink font-semibold">Method:</strong> {order.paymentMethod}</p>
                  <p><strong className="text-ink font-semibold">Date:</strong> {order.orderDate}</p>
                  <p><strong className="text-ink font-semibold">Delivery:</strong> {order.deliveryDate}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex lg:flex-col gap-2">
                <select
                  value={order.orderStatus}
                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  className="px-3 py-2 border border-ink/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent bg-white text-ink text-sm transition-all duration-300 shadow-sm font-semibold"
                >
                  {orderStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                
                <button
                  onClick={() => viewOrderDetails(order)}
                  className="px-4 py-2 bg-dark-choco hover:bg-accent text-white font-semibold rounded-xl flex items-center justify-center text-sm transition-all duration-300 shadow-sm shadow-dark-choco/10 hover:shadow-accent/20"
                >
                  <FiEye className="mr-1.5" size={14} />
                  View Details
                </button>

                {order.rawPaymentStatus === 'pending' && (
                  <button
                    onClick={() => markPaid(order)}
                    className="px-4 py-2 bg-[#EAF2EE] text-[#15803D] font-semibold rounded-xl flex items-center justify-center text-sm transition-all duration-300 hover:bg-[#D1E7DD]"
                  >
                    <FiCheck className="mr-1.5" size={14} />
                    Mark paid
                  </button>
                )}

                {order.rawPaymentStatus === 'paid' && (
                  <button
                    onClick={() => refundOrder(order)}
                    className="px-4 py-2 bg-red-50 text-red-700 font-semibold rounded-xl flex items-center justify-center text-sm transition-all duration-300 hover:bg-red-100"
                  >
                    <FiDollarSign className="mr-1.5" size={14} />
                    Refund
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="order-management-card text-center py-12 bg-white rounded-[2rem] border border-ink/5 shadow-sm">
          <p className="text-ink/60 text-lg">
            No orders found matching your criteria.
          </p>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-ink/5 shadow-2xl product-list-card">
            <div className="p-6 border-b border-ink/5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-ink font-serif">
                  Order Details - {selectedOrder.id}
                </h3>
                <button
                  onClick={() => setShowOrderDetails(false)}
                  className="text-ink/50 hover:text-ink w-8 h-8 rounded-full hover:bg-mist/30 transition-all duration-300 flex items-center justify-center text-lg font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-lg font-bold text-ink font-serif mb-3">Customer Information</h4>
                <div className="bg-mist/20 p-5 rounded-[1.5rem] border border-ink/5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-ink/50">Name</p>
                      <p className="font-bold text-ink">{selectedOrder.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-ink/50">Email</p>
                      <p className="font-bold text-ink">{selectedOrder.customerEmail}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-ink/50">Address</p>
                      <p className="font-bold text-ink">{selectedOrder.customerAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="text-lg font-bold text-ink font-serif mb-3">Order Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-mist/20 rounded-[1.5rem] border border-ink/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl border border-ink/5"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = PLACEHOLDER_IMAGE;
                        }}
                      />
                      <div className="flex-1">
                        <h5 className="font-bold text-ink">{item.name}</h5>
                        <p className="text-sm text-ink/60 font-semibold">
                          Size: {item.size} • Quantity: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-dark-choco">₹{item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <h4 className="text-lg font-bold text-ink font-serif mb-3">Order Summary</h4>
                <div className="bg-mist/20 p-5 rounded-[1.5rem] border border-ink/5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-ink/50">Order Date</p>
                      <p className="font-bold text-ink">{selectedOrder.orderDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-ink/50">Delivery Date</p>
                      <p className="font-bold text-ink">{selectedOrder.deliveryDate || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-ink/50">Payment Method</p>
                      <p className="font-bold text-ink">{selectedOrder.paymentMethod}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-ink/10">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-ink">Total Amount</span>
                      <span className="text-2xl font-bold text-dark-choco font-serif">₹{selectedOrder.totalAmount.toFixed(2)}</span>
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
