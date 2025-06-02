import React, { useContext, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'w-full',
  titleSection: 'text-2xl',
  totalsWrapper: 'flex flex-col gap-2 mt-2 text-sm bg-white p-4 rounded-lg shadow-sm', // Added background, padding, and shadow
  row: 'flex justify-between items-center',
  label: 'text-gray-600', // For Subtotal and Shipping Fee
  value: 'text-gray-800 font-medium', // For values
  divider: 'border-t border-gray-200', // Styled divider
  totalRow: 'flex justify-between items-center text-lg',
  totalLabel: 'text-dark-choco font-bold', // Styled total label with dark-choco
  totalValue: 'text-dark-choco font-bold' // Styled total value with dark-choco
};

const CartTotal = () => {
  const context = useContext(ShopContext);
  const delivery_fee = context?.delivery_fee || 0;
  const currency = context?.currency || '₹'; // Default to ₹ to match Cart theme
  const getCartAmount = context?.getCartAmount || (() => 0);
  const getCartCount = context?.getCartCount || (() => 0);

  // Calculate the total amount including shipping fee
  const subtotal = getCartAmount();
  const shippingFee = getCartCount() > 0 ? delivery_fee : 0;
  const totalAmount = subtotal + shippingFee;

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const totalsWrapperRef = useRef(null);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !totalsWrapperRef.current) return;

    // Container animation
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 20 },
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

    // Totals wrapper animation
    gsap.fromTo(
      totalsWrapperRef.current,
      { opacity: 0, scale: 0.98 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        ease: 'elastic.out(1, 0.75)',
        scrollTrigger: {
          trigger: totalsWrapperRef.current,
          start: 'top 80%'
        },
        onStart: () => {
          // Animate each row individually
          const rows = totalsWrapperRef.current.children;
          gsap.fromTo(
            rows,
            { opacity: 0, y: 10 },
            { 
              opacity: 1, 
              y: 0, 
              duration: 0.5, 
              stagger: 0.1,
              ease: 'power3.out'
            }
          );

          // Hover animation for total row
          const totalRow = totalsWrapperRef.current.querySelector('.total-row');
          if (totalRow) {
            const handleMouseEnter = () => {
              gsap.to(totalRow, { 
                scale: 1.02, 
                color: '#3B82F6', // Blue highlight on hover
                duration: 0.3, 
                ease: 'power2.out' 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(totalRow, { 
                scale: 1, 
                color: '#543A14', // dark-choco
                duration: 0.3, 
                ease: 'power2.in' 
              });
            };
            totalRow.addEventListener('mouseenter', handleMouseEnter);
            totalRow.addEventListener('mouseleave', handleMouseLeave);
          }
        }
      }
    );
  }, []);

  return (
    <div ref={containerRef} className={STYLES.container}>
      <div ref={titleRef} className={STYLES.titleSection}>
        <Title text1={'CART'} text2={'Totals'} />
      </div>

      <div ref={totalsWrapperRef} className={STYLES.totalsWrapper}>
        <div className={STYLES.row}>
          <p className={STYLES.label}>Subtotal</p>
          <p className={STYLES.value}>
            {currency} {subtotal.toFixed(2)}
          </p>
        </div>
        <hr className={STYLES.divider} />
        <div className={STYLES.row}>
          <p className={STYLES.label}>Shipping Fee</p>
          <p className={STYLES.value}>
            {currency} {shippingFee.toFixed(2)}
          </p>
        </div>
        <hr className={STYLES.divider} />
        <div className={`${STYLES.totalRow} total-row`}>
          <b className={STYLES.totalLabel}>Total</b>
          <b className={STYLES.totalValue}>
            {currency} {totalAmount.toFixed(2)}
          </b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;