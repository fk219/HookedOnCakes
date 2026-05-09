import React, { useContext, useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles to improve maintainability
const STYLES = {
  container: 'my-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto', 
  titleSection: 'text-center py-8',
  description: 'max-w-2xl m-auto text-sm sm:text-base text-ink/60 font-light',
  grid: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10 place-items-center',
  emptyMessage: 'text-center text-ink/50 py-10 text-lg font-light'
};

// Constants for content
const DESCRIPTION_TEXT = 'Freshly baked with love and the finest ingredients. Savor our irresistible best-sellers!';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);
  const [error, setError] = useState(null);

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  // Filter and set the top 5 best-selling products
  useEffect(() => {
    try {
      if (!products || !Array.isArray(products)) {
        throw new Error('Products data is not available or invalid.');
      }
      const bestProduct = products.filter((item) => item.bestseller);
      setBestSeller(bestProduct.slice(0, 5));
    } catch (err) {
      console.error('Error in BestSeller:', err.message);
      setError(err.message);
    }
  }, [products]);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !gridRef.current) return;

    // Container fade-in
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

    // Title animation with a slight bounce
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

    // Grid items animation
    if (bestSeller.length > 0) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: 'elastic.out(1, 0.75)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%'
          }
        }
      );
    }
  }, [bestSeller]);

  // Handle rendering based on state
  if (error) {
    return (
      <section className={STYLES.container} aria-label="Best Sellers">
        <div className={STYLES.titleSection}>
          <Title text1={'BEST'} text2={'Seller'} />
        </div>
        <div className={STYLES.emptyMessage}>
          Unable to load best sellers: {error}
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className={STYLES.container} aria-label="Best Sellers">
      {/* Title with Description */}
      <div ref={titleRef} className={STYLES.titleSection}>
        <Title text1={'BEST'} text2={'Seller'} />
        <p className={STYLES.description}>{DESCRIPTION_TEXT}</p>
      </div>

      {/* Rendering Products */}
      {bestSeller.length > 0 ? (
        <div ref={gridRef} className={STYLES.grid} role="list">
          {/* {bestSeller.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))} */} {/* Your original commented code preserved */}
          {bestSeller.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image || ''} // Pass image prop with fallback
            />
          ))}
        </div>
      ) : (
        <div className={STYLES.emptyMessage}>
          No best-selling products available at the moment.
        </div>
      )}
    </section>
  );
};

export default BestSeller;