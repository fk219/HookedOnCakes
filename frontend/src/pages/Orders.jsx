import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Title from '../components/Title';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'border-t pt-16 mt-[9vh] px-4 sm:px-6 md:px-8 py-8', // Increased padding for border space
  titleSection: 'text-2xl mb-4 sm:mb-6',
  orderItem: 'py-4 border-t border-b text-gray-700 flex flex-col gap-4 bg-white rounded-lg shadow-sm', // Simplified for mobile
  productInfo: 'flex items-start gap-4 sm:gap-6 text-sm',
  productImage: 'w-14 sm:w-16 md:w-20 rounded-full object-cover', // Adjusted for mobile
  productDetailsWrapper: 'flex-1',
  productDetails: 'text-base sm:text-lg font-medium text-gray-800',
  productOptions: 'flex items-center gap-2 sm:gap-3 mt-2 text-base text-gray-700 flex-wrap', // Added flex-wrap for mobile
  price: 'text-lg sm:text-xl',
  optionTag: 'text-xs sm:text-sm px-2 sm:px-3 py-1 border bg-slate-50 rounded-full', // Adjusted padding for mobile
  date: 'mt-2 sm:mt-3 text-gray-700 text-sm sm:text-base',
  dateValue: 'text-gray-400',
  statusWrapper: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0', // Stack on mobile
  status: 'flex items-center gap-2',
  statusDot: 'min-w-2 h-2 rounded-full bg-green-500',
  statusText: 'text-sm sm:text-base',
  trackButton: 'border px-4 py-2 text-sm font-medium rounded-sm bg-dark-choco text-white hover:bg-opacity-90 transition-all duration-300 w-full sm:w-auto', // Full width on mobile
  emptyMessage: 'text-center text-gray-500 py-10 text-base sm:text-lg'
};

const Orders = () => {
  const [orders, setOrders] = useState([])
  const currency = '₹'
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
  useEffect(() => {
    const token = localStorage.getItem('hoc_user_token') || ''
    if(!token) return
    fetch(backendURL + '/api/order/my', { headers: { Authorization: `Bearer ${token}` }})
      .then(r => r.json())
      .then(d => { if(d && d.success) setOrders(d.orders) })
      .catch(()=>{})
  }, [])

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const orderItemsRef = useRef([]);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !orderItemsRef.current.length) return;

    // Container animation
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%'
        }
      }
    );

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { scale: 0.95, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1, 
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%'
        }
      }
    );

    // Order items animation
    orderItemsRef.current.forEach((item, index) => {
      if (!item) return;
      gsap.fromTo(
        item,
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.8, 
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%'
          },
          onStart: () => {
            // Hover animation for track button
            const trackButton = item.querySelector('.track-button');
            if (trackButton) {
              const handleMouseEnter = () => {
                gsap.to(trackButton, { 
                  scale: 1.05, 
                  backgroundColor: 'rgba(84, 58, 20, 0.9)', // dark-choco with opacity
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                  duration: 0.3, 
                  ease: 'power2.out' 
                });
              };
              const handleMouseLeave = () => {
                gsap.to(trackButton, { 
                  scale: 1, 
                  backgroundColor: '#543A14', // dark-choco
                  boxShadow: 'none',
                  duration: 0.3, 
                  ease: 'power2.in' 
                });
              };
              trackButton.addEventListener('mouseenter', handleMouseEnter);
              trackButton.addEventListener('mouseleave', handleMouseLeave);
            }
          }
        }
      );
    });
  }, [orders]);

  // Handle empty state
  if (!orders || orders.length === 0) {
    return (
      <div className={STYLES.container} ref={containerRef}>
        <div className={STYLES.titleSection}>
          <Title text1={'My'} text2={'ORDERS'} />
        </div>
        <div className={STYLES.emptyMessage}>
          No orders found.
        </div>
      </div>
    );
  }

  return (
    <div className={STYLES.container} ref={containerRef}>
      <div ref={titleRef} className={STYLES.titleSection}>
        <Title text1={'My'} text2={'ORDERS'} />
      </div>
      <div>
        {orders.map((order, index) => (
          <div
            key={index}
            ref={el => orderItemsRef.current[index] = el}
            className={STYLES.orderItem}
          >
            <div className={STYLES.productInfo}>
              <img
                className={STYLES.productImage}
                src="/#"
                alt="ProductImage"
                onError={() => console.error(`Failed to load image for ${item.name}`)}
              />
              <div className={STYLES.productDetailsWrapper}>
                <p className={STYLES.productDetails}>Order #{order._id.slice(-6).toUpperCase()}</p>
                <div className={STYLES.productOptions}>
                  <p className={STYLES.price}>{currency} {order.total}</p>
                  <p className={STYLES.optionTag}>{order.items.map(i=>i.size).join(', ')}</p>
                </div>
                <p className={STYLES.date}>
                  Date: <span className={STYLES.dateValue}>{new Date(order.createdAt).toLocaleString()}</span>
                </p>
              </div>
            </div>
            <div className={STYLES.statusWrapper}>
              <div className={STYLES.status}>
                <p className={STYLES.statusDot}></p>
                <p className={STYLES.statusText}>{order.status}</p>
              </div>
              <button className={`${STYLES.trackButton} track-button`}>
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
