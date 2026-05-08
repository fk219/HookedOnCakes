import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { ShopContext } from '../context/ShopContext';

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
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t mt-[9vh]">
      {/* LEFT SIDE */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="tex-xl sm:text-2xl my-3">
          <Title text1={'DELIVERY'} text2={'Information'} />
        </div>
        <div className="flex gap-3">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="First Name"
            type="text"
            value={firstName}
            onChange={e=>setFirstName(e.target.value)}
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="Last Name"
            type="text"
            value={lastName}
            onChange={e=>setLastName(e.target.value)}
          />
        </div>
        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          placeholder="Email Address"
          type="email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
        />
        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          placeholder="Street"
          type="text"
          value={street}
          onChange={e=>setStreet(e.target.value)}
        />
        <div className="flex gap-3">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="City"
            type="text"
            value={city}
            onChange={e=>setCity(e.target.value)}
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="State"
            type="text"
            value={state}
            onChange={e=>setState(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="Zip-Code"
            type="number"
            value={zip}
            onChange={e=>setZip(e.target.value)}
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            placeholder="Country"
            type="text"
            value={country}
            onChange={e=>setCountry(e.target.value)}
          />
        </div>
        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          placeholder="Phone"
          type="number"
          value={phone}
          onChange={e=>setPhone(e.target.value)}
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1={'PAYMENT'} text2={'Method'} />

          {/* Payment Method Selection */}
          <div className="flex gap-3 flex-col lg:flex-row">
            <div
              onClick={() => setMethod('stripe')}
              className="flex item-center gap-3 border p-2 px-3 cursor-pointer rounded"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === 'stripe' ? 'bg-green-400' : ''
                }`}
              ></p>
              {/* <img className='h-5 mx-4' src={assets.stripe_logo} alt="StripeLogo" /> */}
              <img className="h-5 mx-4" src="/#" alt="StripeLogo" />
            </div>
            <div
              onClick={() => setMethod('razorpay')}
              className="flex item-center gap-3 border p-2 px-3 cursor-pointer rounded"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === 'razorpay' ? 'bg-green-400' : ''
                }`}
              ></p>
              {/* <img className='h-5 mx-4' src={assets.razorpay_logo} alt="StripeLogo" /> */}
              <img className="h-5 mx-4" src="/#" alt="RazorPayLogo" />
            </div>
            {/* <div onClick={()=>(setMethod('cod'))} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium '>Cash On Delivery</p>
            </div> */}
          </div>
          <div className="w-full text-end mt-8">
            <button
              onClick={place}
              className="bg-black text-white px-16 py-3 text-sm rounded"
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
