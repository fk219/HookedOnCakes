import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const DEMO_SHOPPER = {
  email: 'demo@hookedoncakes.example',
  password: 'CakeDemo123!',
};

const STYLES = {
  container: 'min-h-[70vh] flex items-center justify-center py-10 px-4',
  panel: 'w-full max-w-[420px] rounded-[2rem] border border-ink/5 bg-white/80 backdrop-blur-xl shadow-2xl p-10 relative overflow-hidden',
  decorativeCircle: 'absolute top-0 right-0 w-64 h-64 bg-mist rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4 pointer-events-none',
  title: 'text-4xl font-serif tracking-tight text-ink relative z-10',
  subtitle: 'mt-3 text-base text-ink/60 font-light relative z-10',
  field: 'w-full rounded-xl border border-ink/10 bg-white/50 px-4 py-3.5 text-base text-ink placeholder-ink/30 outline-none focus:ring-2 focus:ring-ink/20 focus:border-ink/20 transition-all font-light',
  row: 'grid grid-cols-1 gap-4 relative z-10',
  error: 'text-sm text-red-500 font-medium bg-red-50 p-3 rounded-lg',
  links: 'flex items-center justify-between text-sm mt-2',
  link: 'font-medium text-ink/70 hover:text-ink transition-colors',
  button: 'w-full rounded-full bg-ink mt-6 py-4 text-sm tracking-widest uppercase font-medium text-[#0C0708] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all'
};

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [demoLoading, setDemoLoading] = useState(false);
  const navigate = useNavigate();
  const { backendURL, setAuthToken } = useContext(ShopContext);

  const loginWith = async (email, password) => {
    const res = await fetch(backendURL + '/api/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data?.success && data.token) {
      setAuthToken(data.token);
      navigate('/');
      return true;
    }
    setError(data?.message || 'Login failed');
    return false;
  };

  const demoLogin = async () => {
    setError('');
    setDemoLoading(true);
    try {
      await loginWith(DEMO_SHOPPER.email, DEMO_SHOPPER.password);
    } catch (e) {
      setError(e.message || 'Request failed. Is the backend running?');
    } finally {
      setDemoLoading(false);
    }
  };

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
        const signedIn = await loginWith(formData.email, formData.password)
        if (!signedIn) return
      }
      setFormData({ name: '', email: '', password: '' })
    }catch(e){
      console.error("Auth error:", e);
      setError(e.message || 'Request failed. Is the backend running?');
    }
  };

  return (
    <div className={STYLES.container}>
      <form onSubmit={onSubmitHandler} className={STYLES.panel}>
        <div className={STYLES.decorativeCircle}></div>
        
        <div className="mb-8">
          <div className={STYLES.title}>{currentState === 'Sign Up' ? 'Create Account' : 'Welcome Back'}</div>
          <div className={STYLES.subtitle}>
            {currentState === 'Sign Up' ? 'Sign up to start ordering.' : 'Log in to continue.'}
          </div>
        </div>

        <div className={STYLES.row}>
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
          placeholder="Email address"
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
        
        {currentState === 'Sign Up' && (
          <div className="bg-mist/30 border border-ink/5 p-4 rounded-xl mt-2">
            <p className="text-xs font-bold uppercase tracking-widest text-ink/70 mb-2">Password Rules</p>
            <ul className="text-xs text-ink/60 space-y-1.5 font-light list-disc pl-4">
              <li>At least 8 characters long</li>
              <li>At least one uppercase letter (A-Z)</li>
              <li>At least one lowercase letter (a-z)</li>
              <li>At least one number (0-9)</li>
              <li>At least one special character (@, !, etc.)</li>
            </ul>
          </div>
        )}

        <div className={STYLES.links}>
          {currentState === 'Login' && (
            <button type="button" className={STYLES.link} onClick={() => navigate('/forgot-password')}>
              Forgot password?
            </button>
          )}
          <button
            type="button"
            className={`${STYLES.link} ${currentState === 'Sign Up' ? 'w-full text-center' : ''}`}
            onClick={() => setCurrentState(currentState === 'Login' ? 'Sign Up' : 'Login')}
          >
            {currentState === 'Login' ? 'Create account' : 'Already have an account? Log in'}
          </button>
        </div>

        <button type="submit" className={STYLES.button}>
          {currentState === 'Login' ? 'Log in' : 'Sign up'}
        </button>

        <div className="relative z-10 mt-6 border-t border-ink/10 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Demo shopper</p>
          <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">
            Review the cart, checkout, and order history with a seeded customer account. No signup
            required.
          </p>
          <button
            type="button"
            onClick={demoLogin}
            disabled={demoLoading}
            className="mt-4 w-full rounded-full border border-ink/20 py-3 text-xs font-medium uppercase tracking-widest text-ink transition-colors hover:border-ink hover:bg-ink hover:text-[#0C0708] disabled:opacity-50"
          >
            {demoLoading ? 'Opening the storefront…' : 'Enter as demo shopper'}
          </button>
          <dl className="mt-4 space-y-1 font-mono text-[10px] text-ink/55">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-ink/35">Email</dt>
              <dd>{DEMO_SHOPPER.email}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-ink/35">Password</dt>
              <dd>{DEMO_SHOPPER.password}</dd>
            </div>
          </dl>
        </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
