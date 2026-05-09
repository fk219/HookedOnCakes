import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

const PlaceOrder = () => {
  const [method, setMethod] = useState('');
  const { navigate, cartItems } = useContext(ShopContext);
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [zip, setZip] = useState('')
  const [country, setCountry] = useState('')
  const [phone, setPhone] = useState('')
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
  const place = async () => {
    const token = localStorage.getItem('hoc_user_token') || ''
    if(!token) { navigate('/login'); return }
    if(!method) { toast.error('Please select a payment method'); return }
    if(method === 'stripe') { toast.info('Stripe payment coming soon'); return }
    
    const items = Object.values(cartItems).map(x => ({ productId: x.itemId, size: x.size, isEggless: x.isEggless, crumbFlavor: x.crumbFlavor, shape: x.shape, qty: x.qty }))
    const address = { name: firstName + ' ' + lastName, phone, addressLine1: street, addressLine2: '', city, state, pincode: zip }
    
    try {
      const res = await fetch(backendURL + '/api/order/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ items, address, paymentMethod: method })
      })
      const data = await res.json()
      if(data && data.success){
        if(method === 'razorpay'){
          const rpRes = await fetch(backendURL + '/api/payment/razorpay/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ orderId: data.order._id })
          })
          const rpData = await rpRes.json()
          if(rpData.success){
            const options = {
              key: rpData.keyId,
              amount: rpData.rpOrder.amount,
              currency: rpData.rpOrder.currency,
              name: 'Hooked On Cakes',
              description: 'Order Payment',
              order_id: rpData.rpOrder.id,
              handler: async (response) => {
                // Payment successful - navigate to success page
                navigate('/order/success', {
                  state: {
                    orderId: data.order._id,
                    total: data.order.total
                  }
                });
              },
              prefill: {
                name: firstName + ' ' + lastName,
                email: email,
                contact: phone
              },
              theme: {
                color: '#543A14'
              }
            }
            const rzp = new window.Razorpay(options)
            
            // Handle payment failure/close
            rzp.on('payment.failed', (response) => {
              navigate('/order/failed', {
                state: {
                  orderId: data.order._id,
                  error: response.error?.description || 'Payment was cancelled or failed'
                }
              });
            });
            
            rzp.open()
          } else {
            toast.error('Razorpay init failed')
            navigate('/order/failed', {
              state: {
                error: 'Payment gateway initialization failed'
              }
            });
          }
        } else {
          // COD or other methods - direct success
          navigate('/order/success', {
            state: {
              orderId: data.order._id,
              total: data.order.total
            }
          });
        }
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
            placeholder="First Name"
            type="text"
            value={firstName}
            onChange={e=>setFirstName(e.target.value)}
            />
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
            placeholder="Last Name"
            type="text"
            value={lastName}
            onChange={e=>setLastName(e.target.value)}
            />
          </div>
          <div className="mt-3 space-y-3">
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
              placeholder="Email Address"
              type="email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
            />
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
              placeholder="Street"
              type="text"
              value={street}
              onChange={e=>setStreet(e.target.value)}
            />
            <div className="flex gap-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="City"
                type="text"
                value={city}
                onChange={e=>setCity(e.target.value)}
              />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="State"
                type="text"
                value={state}
                onChange={e=>setState(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="Zip Code"
                type="text"
                value={zip}
                onChange={e=>setZip(e.target.value)}
              />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
                placeholder="Country"
                type="text"
                value={country}
                onChange={e=>setCountry(e.target.value)}
              />
            </div>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-light-choco/40"
              placeholder="Phone"
              type="text"
              value={phone}
              onChange={e=>setPhone(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-6">
          <CartTotal />
        </div>

        <div className="mt-6 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)] p-6">
          <Title text1={'PAYMENT'} text2={'Method'} />

          {/* Payment Method Selection */}
          <div className="mt-4 flex gap-3 flex-col">
            <div
              onClick={() => setMethod('stripe')}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 cursor-pointer transition ${
                method === 'stripe' ? 'border-dark-choco bg-cream/60' : 'border-slate-200 bg-white/70 hover:bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`h-4 w-4 rounded-full border ${method === 'stripe' ? 'bg-green-400 border-green-400' : 'border-slate-300'}`} />
                <span className="text-sm font-semibold text-slate-800">Stripe</span>
              </div>
              <img className="h-5" src={assets.stripe_logo} alt="Stripe" />
            </div>
            <div
              onClick={() => setMethod('razorpay')}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 cursor-pointer transition ${
                method === 'razorpay' ? 'border-dark-choco bg-cream/60' : 'border-slate-200 bg-white/70 hover:bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`h-4 w-4 rounded-full border ${method === 'razorpay' ? 'bg-green-400 border-green-400' : 'border-slate-300'}`} />
                <span className="text-sm font-semibold text-slate-800">Razorpay</span>
              </div>
              <img className="h-5" src={assets.razorpay_logo} alt="Razorpay" />
            </div>
            {/* <div onClick={()=>(setMethod('cod'))} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium '>Cash On Delivery</p>
            </div> */}
          </div>
          <div className="w-full text-end mt-8">
            <button
              onClick={place}
              className="rounded-xl bg-dark-choco px-10 py-3 text-sm font-semibold text-white shadow hover:bg-dark-choco/90 transition"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
