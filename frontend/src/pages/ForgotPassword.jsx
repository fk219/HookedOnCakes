import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const STYLES = {
  container: 'min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex items-center justify-center p-4',
  form: 'flex flex-col items-center w-[90%] sm:w-full sm:max-w-md m-auto gap-4 text-gray-800 font-Gabriela bg-white p-6 rounded-lg shadow-md',
  title: 'prata-regular text-2xl text-light-choco mb-2',
  description: 'text-sm text-gray-600 text-center mb-4',
  input: 'w-full px-3 py-2 border border-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-dark-choco transition-all duration-300',
  button: 'bg-dark-choco text-white font-light px-8 py-2 mt-4 rounded hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed',
  link: 'cursor-pointer text-gray-600 hover:text-dark-choco transition-colors duration-300 text-sm mt-4',
  error: 'text-red-500 text-sm w-full',
  success: 'text-green-600 text-sm w-full text-center'
};

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${backendURL}/api/user/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        toast.success('Password reset link sent! Check your email.');
      } else {
        setError(data.message || 'Failed to send reset link. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Forgot password error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={STYLES.container}>
      <form onSubmit={handleSubmit} className={STYLES.form}>
        <h2 className={STYLES.title}>Forgot Password?</h2>
        <p className={STYLES.description}>
          Enter your email address and we'll send you a link to reset your password.
        </p>

        {error && <p className={STYLES.error}>{error}</p>}
        {success && (
          <p className={STYLES.success}>
            If an account exists with this email, a password reset link has been sent.
          </p>
        )}

        <input
          type="email"
          placeholder="Enter your email"
          className={STYLES.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading || success}
        />

        <button
          type="submit"
          className={STYLES.button}
          disabled={loading || success}
        >
          {loading ? 'Sending...' : success ? 'Email Sent' : 'Send Reset Link'}
        </button>

        <p
          className={STYLES.link}
          onClick={() => navigate('/login')}
        >
          Back to Login
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword;
