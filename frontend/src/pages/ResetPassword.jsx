import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  success: 'text-green-600 text-sm w-full text-center',
  requirements: 'text-xs text-gray-500 w-full'
};

const ResetPassword = () => {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  useEffect(() => {
    if (!token) {
      setError('Invalid or missing reset token.');
    }
  }, [token]);

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isLongEnough = password.length >= 8;

    return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar && isLongEnough;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Invalid reset token.');
      return;
    }

    if (!validatePassword(newPassword)) {
      setError('Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${backendURL}/api/user/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        toast.success('Password reset successfully!');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(data.message || 'Failed to reset password. The link may have expired.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Reset password error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className={STYLES.container}>
        <div className={STYLES.form}>
          <h2 className={STYLES.title}>Invalid Link</h2>
          <p className={STYLES.error}>This password reset link is invalid or has expired.</p>
          <button
            className={STYLES.button}
            onClick={() => navigate('/forgot-password')}
          >
            Request New Link
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container}>
      <form onSubmit={handleSubmit} className={STYLES.form}>
        <h2 className={STYLES.title}>Reset Password</h2>
        <p className={STYLES.description}>
          Enter your new password below.
        </p>

        {error && <p className={STYLES.error}>{error}</p>}
        {success && (
          <p className={STYLES.success}>
            Password reset successfully! Redirecting to login...
          </p>
        )}

        <input
          type="password"
          placeholder="New password"
          className={STYLES.input}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          disabled={loading || success}
        />

        <input
          type="password"
          placeholder="Confirm new password"
          className={STYLES.input}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading || success}
        />

        <p className={STYLES.requirements}>
          Password must be at least 8 characters with uppercase, lowercase, number, and special character.
        </p>

        <button
          type="submit"
          className={STYLES.button}
          disabled={loading || success}
        >
          {loading ? 'Resetting...' : success ? 'Success!' : 'Reset Password'}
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

export default ResetPassword;
