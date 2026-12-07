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
  container: 'py-28 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-ink/5', 
  titleSection: 'text-center py-12',
  description: 'max-w-2xl m-auto text-base text-ink/50 font-light mt-4',
  grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 justify-center max-w-7xl mx-auto px-4 sm:px-6',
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
      setBestSeller(bestProduct.slice(0, 6));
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
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%'
        }
      }
    );

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { scale: 0.97, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.5, 
        ease: 'power3.out',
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
        { opacity: 0, y: 15, scale: 0.97 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.5, 
          stagger: 0.05, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%'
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
              image={item.image || ''}
              isEggless={item.isEggless}
              bestseller={item.bestseller}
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