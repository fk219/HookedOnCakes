import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiLock, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const DEMO_OWNER = {
  email: 'admin@hookedoncakes.example',
  password: 'CakeDemo123!',
};

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const signIn = async (emailValue, passwordValue) => {
    try {
      setLoading(true);
      const response = await api.post('/api/user/owner', {
        email: emailValue,
        password: passwordValue,
      });
      const { data } = response;
      if (data?.success && data.token) {
        localStorage.setItem('hoc_admin_token', data.token);
        try {
          const saved = JSON.parse(localStorage.getItem('hoc_admin_profile') || '{}');
          localStorage.setItem(
            'hoc_admin_profile',
            JSON.stringify({ ...saved, email: emailValue })
          );
        } catch {
          localStorage.setItem('hoc_admin_profile', JSON.stringify({ email: emailValue }));
        }
        setToken(data.token);
        navigate('/dashboard');
      } else {
        toast.error(data?.message || 'Sign-in failed');
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    signIn(email, password);
  };

  return (
    <div className="admin-shell min-h-screen">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative flex flex-col justify-between overflow-hidden border-b border-[#f8e9d8]/10 bg-[#120a0c] p-7 text-[#f8e9d8] sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
          <div>
            <p className="ledger-kicker text-[#e7b45e]">Hooked on Cakes</p>
            <p className="mt-6 max-w-md font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.88] tracking-[-0.055em]">
              The bake
              <br />
              <em className="text-[#e7b45e]">book.</em>
            </p>
            <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-[#b39a8f]">
              The owner&apos;s ledger for the cakes, orders, stock, and money behind
              the storefront. One account, one book, no shared demo data.
            </p>
          </div>

          <dl className="mt-16 grid max-w-md grid-cols-2 gap-x-6 gap-y-5 border-t border-[#f8e9d8]/10 pt-6">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a7370]">Service</dt>
              <dd className="mt-1 font-serif text-2xl">Orders &amp; refunds</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a7370]">Shelf</dt>
              <dd className="mt-1 font-serif text-2xl">Stock by size</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a7370]">Menu</dt>
              <dd className="mt-1 font-serif text-2xl">Catalogue</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a7370]">Book</dt>
              <dd className="mt-1 font-serif text-2xl">Paid revenue</dd>
            </div>
          </dl>

          <p className="mt-10 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#8a7370]">
            Owner access only · the same API the storefront uses
          </p>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <p className="ledger-kicker">Owner sign in</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-ink">
              Open the ledger.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              Use the owner account to manage the service floor. The demo account
              below is pre-filled.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="ledger-kicker">Email address</span>
                <span className="relative mt-1.5 block">
                  <FiUser
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full border border-ink/15 bg-transparent py-3 pl-9 pr-3 text-sm text-ink placeholder:text-ink/35 focus:border-warm-rose focus:outline-none"
                    placeholder="owner@example.com"
                    required
                  />
                </span>
              </label>

              <label className="block">
                <span className="ledger-kicker">Password</span>
                <span className="relative mt-1.5 block">
                  <FiLock
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40"
                    aria-hidden="true"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full border border-ink/15 bg-transparent py-3 pl-9 pr-11 text-sm text-ink placeholder:text-ink/35 focus:border-warm-rose focus:outline-none"
                    placeholder="Your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-ink/40 transition-colors hover:text-ink"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="ledger-button ledger-button--solid mt-2 w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <div className="mt-8 border-t border-ink/10 pt-5">
              <p className="ledger-kicker">Demo owner</p>
              <p className="mt-2 text-xs leading-relaxed text-ink/55">
                Review the full ledger with seeded menu data. No card or customer
                information is collected.
              </p>
              <button
                type="button"
                onClick={() => signIn(DEMO_OWNER.email, DEMO_OWNER.password)}
                disabled={loading}
                className="ledger-button mt-4 w-full disabled:opacity-50"
              >
                {loading ? 'Opening the ledger…' : 'Enter demo dashboard'}
              </button>
              <dl className="mt-4 space-y-1 font-mono text-[10px] text-ink/50">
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

            <p className="mt-5 text-[11px] leading-relaxed text-ink/40">
              The API sleeps when idle. The first sign-in can take up to 30 seconds
              while the kitchen wakes.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
