import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const STYLES = {
  container: 'py-10 flex justify-center',
  panel: 'w-full max-w-md rounded-3xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.12)] p-8',
  title: 'text-2xl font-extrabold text-slate-900',
  subtitle: 'mt-1 text-sm text-slate-600',
  field: 'w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-light-choco/40',
  row: 'grid grid-cols-1 gap-3',
  error: 'text-sm text-red-600',
  links: 'flex items-center justify-between text-sm text-slate-600',
  link: 'font-semibold text-dark-choco hover:opacity-80 transition',
  button: 'w-full rounded-xl bg-dark-choco py-2.5 text-sm font-semibold text-white shadow hover:bg-dark-choco/90 transition'
};

const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { backendURL, setAuthToken } = useContext(ShopContext);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Form submission handler
  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');

    // Basic validation
    if (currentState === 'Sign Up' && !formData.name) {
      setError('Name is required for sign up.');
      return;
    }
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      setError('A valid email is required.');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try{
      if(currentState === 'Sign Up'){
        const res = await fetch(backendURL + '/api/user/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password })
        })
        const data = await res.json()
        if(data && data.success && data.token){
          setAuthToken(data.token)
          navigate('/')
        } else {
          setError(data?.message || 'Sign up failed')
          return
        }
      } else {
        const res = await fetch(backendURL + '/api/user/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, password: formData.password })
        })
        const data = await res.json()
        if(data && data.success && data.token){
          setAuthToken(data.token)
          navigate('/')
        } else {
          setError(data?.message || 'Login failed')
          return
        }
      }
      setFormData({ name: '', email: '', password: '' })
    }catch(e){
      setError('Request failed')
    }
  };

  return (
    <div className={STYLES.container}>
      <form onSubmit={onSubmitHandler} className={STYLES.panel}>
        <div>
          <div className={STYLES.title}>{currentState === 'Sign Up' ? 'Create account' : 'Welcome back'}</div>
          <div className={STYLES.subtitle}>
            {currentState === 'Sign Up' ? 'Sign up to start ordering.' : 'Log in to continue.'}
          </div>
        </div>

        <div className={`mt-6 ${STYLES.row}`}>
        {currentState === 'Login' ? null : (
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={STYLES.field}
            placeholder="Name"
            required
          />
        )}
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={STYLES.field}
          placeholder="Email"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          className={STYLES.field}
          placeholder="Password"
          required
        />
        {error ? <p className={STYLES.error}>{error}</p> : null}

        <div className={STYLES.links}>
          <button type="button" className={STYLES.link} onClick={() => navigate('/forgot-password')}>
            Forgot password?
          </button>
          <button
            type="button"
            className={STYLES.link}
            onClick={() => setCurrentState(currentState === 'Login' ? 'Sign Up' : 'Login')}
          >
            {currentState === 'Login' ? 'Create account' : 'Log in'}
          </button>
        </div>

        <button type="submit" className={STYLES.button}>
          {currentState === 'Login' ? 'Log in' : 'Sign up'}
        </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
