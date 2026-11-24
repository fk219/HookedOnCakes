import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { FiEye, FiEyeOff, FiUser, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const DEMO_OWNER = {
  email: 'admin@hookedoncakes.example',
  password: 'CakeDemo123!',
};

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate(); // Added navigate hook

  useEffect(() => {
    gsap.fromTo('.login-form', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
  }, []);

  const signIn = async (emailValue, passwordValue) => {
    try{
      setLoading(true)
      const response = await api.post('/api/user/owner', {email: emailValue, password: passwordValue})
      const { data } = response
      if(data && data.success && data.token){
        localStorage.setItem('hoc_admin_token', data.token)
        setToken(data.token)
        navigate('/dashboard')
      } else {
          toast.error(data.message)
      }
    }catch(err){
      console.error(err)
      toast.error(err.message)
    }finally{
      setLoading(false)
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    signIn(email, password)
  };

  const handleDemo = () => signIn(DEMO_OWNER.email, DEMO_OWNER.password);

  //08:05:33

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-mist to-accent/15 px-4">
      <div className="login-form max-w-md w-full space-y-8">
        <div className="bg-white border border-ink/5 rounded-[2.5rem] shadow-[0_15px_40px_rgba(38,28,20,0.06)] p-8 sm:p-10">
          <div className="text-center mb-8">
            <div className="h-24 w-24 mx-auto mb-4 shadow-inner rounded-full border border-ink bg-ink flex items-center justify-center text-cream text-3xl font-serif font-extrabold tracking-tight">
              HOC
            </div>
            <h2 className="text-3xl font-serif font-bold text-ink tracking-tight">
              Owner Dashboard
            </h2>
            <p className="text-ink/60 font-light mt-1 text-sm">
              Enter credentials to access admin panel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-ink/80 mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ink/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-ink/10 rounded-xl focus:ring-2 focus:ring-accent/25 focus:border-accent bg-cream/40 text-ink placeholder-ink/30 focus:outline-none transition-all text-sm"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink/80 mb-2">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ink/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-ink/10 rounded-xl focus:ring-2 focus:ring-accent/25 focus:border-accent bg-cream/40 text-ink placeholder-ink/30 focus:outline-none transition-all text-sm"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-ink/40 hover:text-ink transition-colors"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ff3f6f] hover:bg-[#ff6289] text-[#fff4e8] font-semibold py-3.5 px-4 rounded-full shadow-[0_14px_36px_rgba(255,63,111,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-xs mt-4"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-7 border-t border-ink/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">Demo owner</p>
            <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
              Review orders, products, customers, and store settings without creating an account.
            </p>
            <button
              type="button"
              onClick={handleDemo}
              disabled={loading}
              className="mt-4 w-full rounded-full border border-ink/20 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:opacity-50"
            >
              {loading ? 'Opening the dashboard…' : 'Enter demo dashboard'}
            </button>
            <dl className="mt-4 space-y-1 font-mono text-[10px] text-ink/55">
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-ink/35">Email</dt>
                <dd>{DEMO_OWNER.email}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-ink/35">Password</dt>
                <dd>{DEMO_OWNER.password}</dd>
              </div>
            </dl>
          </div>

          <p className="mt-5 text-center text-[11px] leading-relaxed text-ink/45">
            The demo API sleeps when idle. The first sign-in can take up to 30 seconds while the
            kitchen wakes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
