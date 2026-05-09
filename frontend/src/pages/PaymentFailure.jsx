import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const STYLES = {
  container: 'min-h-screen bg-gray-50 flex items-center justify-center p-4',
  card: 'bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center',
  icon: 'w-20 h-20 mx-auto mb-6 text-red-500',
  title: 'text-2xl font-bold text-gray-800 mb-2',
  subtitle: 'text-gray-600 mb-6',
  errorBox: 'bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left',
  errorTitle: 'text-red-800 font-semibold mb-1',
  errorText: 'text-red-600 text-sm',
  button: 'bg-dark-choco text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all duration-300 w-full mb-3',
  buttonSecondary: 'bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-all duration-300 w-full',
  helpText: 'text-sm text-gray-500 mt-4'
};

const PaymentFailure = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get error details from navigation state
  const errorMessage = location.state?.error || 'Your payment could not be processed.';
  const orderId = location.state?.orderId;

  useEffect(() => {
    toast.error('Payment failed. Please try again.');
  }, []);

  const handleRetry = () => {
    // Navigate back to place order page to retry
    navigate('/place-order');
  };

  const handleContactSupport = () => {
    // Navigate to contact page or open support chat
    navigate('/contact');
  };

  return (
    <div className={STYLES.container}>
      <div className={STYLES.card}>
        {/* Error Icon */}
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
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
          />
        </svg>

        <h1 className={STYLES.title}>Payment Failed</h1>
        <p className={STYLES.subtitle}>
          We couldn't process your payment. Don't worry, your cart items are still saved.
        </p>

        <div className={STYLES.errorBox}>
          <p className={STYLES.errorTitle}>Error Details</p>
          <p className={STYLES.errorText}>{errorMessage}</p>
        </div>

        {orderId && (
          <p className="text-sm text-gray-500 mb-4">
            Order Reference: #{orderId.slice(-8).toUpperCase()}
          </p>
        )}

        <button
          className={STYLES.button}
          onClick={handleRetry}
        >
          Try Again
        </button>

        <button
          className={STYLES.buttonSecondary}
          onClick={() => navigate('/cart')}
        >
          Review Cart
        </button>

        <p className={STYLES.helpText}>
          Need help?{' '}
          <button 
            onClick={handleContactSupport}
            className="text-dark-choco hover:underline font-medium"
          >
            Contact Support
          </button>
        </p>

        <div className="mt-6 pt-4 border-t text-left">
          <p className="text-xs text-gray-400 mb-2">Common issues:</p>
          <ul className="text-xs text-gray-500 list-disc list-inside">
            <li>Insufficient funds</li>
            <li>Card expired or blocked</li>
            <li>Network connectivity issues</li>
            <li>Bank declined the transaction</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
