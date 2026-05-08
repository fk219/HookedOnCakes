import React, { useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';

const STYLES = {
  container: 'min-h-screen bg-gray-50 flex items-center justify-center p-4',
  card: 'bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center',
  icon: 'w-20 h-20 mx-auto mb-6 text-green-500',
  title: 'text-2xl font-bold text-gray-800 mb-2',
  subtitle: 'text-gray-600 mb-6',
  orderId: 'bg-gray-100 rounded-lg p-3 mb-6',
  orderIdLabel: 'text-sm text-gray-500',
  orderIdValue: 'text-lg font-mono font-semibold text-gray-800',
  button: 'bg-dark-choco text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all duration-300 w-full mb-3',
  buttonSecondary: 'bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-all duration-300 w-full'
};

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setCartItems } = useContext(ShopContext);

  // Get order details from navigation state
  const orderId = location.state?.orderId;
  const orderTotal = location.state?.total;

  useEffect(() => {
    // Clear cart on successful payment
    setCartItems({});
    
    // Show success toast
    toast.success('Payment successful! Order confirmed.');

    // If no order data, redirect to orders page after delay
    if (!orderId) {
      const timer = setTimeout(() => {
        navigate('/orders');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [orderId, navigate, setCartItems]);

  return (
    <div className={STYLES.container}>
      <div className={STYLES.card}>
        {/* Success Icon */}
        <svg 
          className={STYLES.icon} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
          />
        </svg>

        <h1 className={STYLES.title}>Payment Successful!</h1>
        <p className={STYLES.subtitle}>
          Thank you for your order. We've received your payment and are preparing your delicious treats!
        </p>

        {orderId && (
          <div className={STYLES.orderId}>
            <p className={STYLES.orderIdLabel}>Order ID</p>
            <p className={STYLES.orderIdValue}>#{orderId.slice(-8).toUpperCase()}</p>
          </div>
        )}

        {orderTotal && (
          <p className="text-lg font-semibold text-gray-800 mb-6">
            Total Paid: ₹{orderTotal}
          </p>
        )}

        <p className="text-sm text-gray-500 mb-6">
          A confirmation email has been sent to your registered email address.
        </p>

        <button
          className={STYLES.button}
          onClick={() => navigate('/orders')}
        >
          View My Orders
        </button>

        <button
          className={STYLES.buttonSecondary}
          onClick={() => navigate('/shop')}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
