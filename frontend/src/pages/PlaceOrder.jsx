import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { ShopContext } from '../context/ShopContext';
import { backendURL } from '../config/backend';

const PlaceOrder = () => {
  const { navigate, cartItems } = useContext(ShopContext);
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [zip, setZip] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const place = async () => {
    const token = localStorage.getItem('hoc_user_token') || ''
    if(!token) { toast.info('Sign in to place your order'); navigate('/login'); return }
    if(Object.keys(cartItems).length === 0) { toast.error('Your cart is empty'); navigate('/cart'); return }
    if(!firstName.trim() || !phone.trim() || !street.trim() || !city.trim() || !state.trim() || !zip.trim()) {
      toast.error('Complete the delivery details before placing the order')
      return
    }
    if(!/^\d{5,6}$/.test(zip.trim())) { toast.error('Enter a valid 5–6 digit pincode'); return }

    const items = Object.values(cartItems).map(x => ({ productId: x.itemId, size: x.size, isEggless: x.isEggless, crumbFlavor: x.crumbFlavor, shape: x.shape, qty: x.qty }))
    const address = {
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),
      phone: phone.trim(),
      addressLine1: street.trim(),
      addressLine2: '',
      city: city.trim(),
      state: state.trim(),
      pincode: zip.trim()
    }

    setSubmitting(true)
    try {
      const res = await fetch(backendURL + '/api/order/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ items, address, paymentMethod: 'cod' })
      })
      const data = await res.json()
      if(data && data.success){
        navigate('/order/success', {
          state: {
            orderId: data.order._id,
            total: data.order.total,
            method: 'Cash on delivery'
          }
        });
      } else {
        toast.error(data.message || 'Order failed')
        navigate('/order/failed', {
          state: {
            error: data.message || 'Order creation failed'
          }
        });
      }
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong')
      navigate('/order/failed', {
        state: {
          error: 'An unexpected error occurred. Please try again.'
        }
      });
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8">
      {/* LEFT SIDE */}
      <div className="lg:col-span-7">
        <div className="text-xl sm:text-2xl mb-4">
          <Title text1={'DELIVERY'} text2={'Information'} />
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-6">
          <div className="flex gap-3">
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
            placeholder="First name"
            type="text"
            autoComplete="given-name"
            required
            value={firstName}
            onChange={e=>setFirstName(e.target.value)}
            />
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
            placeholder="Last name (optional)"
            type="text"
            autoComplete="family-name"
            value={lastName}
            onChange={e=>setLastName(e.target.value)}
            />
          </div>
          <div className="mt-3 space-y-3">
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
              placeholder="Street address"
              type="text"
              autoComplete="street-address"
              required
              value={street}
              onChange={e=>setStreet(e.target.value)}
            />
            <div className="flex gap-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="City"
                type="text"
                autoComplete="address-level2"
                required
                value={city}
                onChange={e=>setCity(e.target.value)}
              />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="State"
                type="text"
                autoComplete="address-level1"
                required
                value={state}
                onChange={e=>setState(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="Pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                required
                value={zip}
                onChange={e=>setZip(e.target.value.replace(/\D/g,'').slice(0,6))}
              />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="Phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={e=>setPhone(e.target.value)}
              />
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/45">
            Delivery details are only used to arrange this order. No card data is collected.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-6">
          <CartTotal />
        </div>

        <div className="mt-6 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-6">
          <Title text1={'PAYMENT'} text2={'Method'} />

          <div className="mt-4 rounded-xl border border-dark-choco bg-cream/60 px-4 py-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-green-500 bg-green-400">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Cash on delivery</p>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">
                  Pay the studio when the cake is handed over. This is a portfolio checkout, so no
                  card or UPI payment is taken.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-ink/40">
            Demo checkout · the order is recorded in the studio ledger
          </p>
          <div className="w-full text-end mt-8">
            <button
              onClick={place}
              disabled={submitting}
              className="rounded-xl bg-dark-choco px-10 py-3 text-sm font-semibold text-white shadow transition hover:bg-dark-choco/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'PLACING ORDER…' : 'PLACE ORDER'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
