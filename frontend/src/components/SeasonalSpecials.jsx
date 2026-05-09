import React, { useContext, useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'my-20 px-5 sm:px-6 md:px-8',
  titleSection: 'text-center py-8',
  description: 'max-w-2xl m-auto text-sm sm:text-base text-ink/60 font-light',
  grid: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 place-items-center justify-center max-w-5xl mx-auto',
  emptyMessage: 'text-center text-ink/50 py-10 text-lg font-light'
};

// Constants for content
const CONTENT = {
  title1: 'Seasonal',
  title2: 'Specials',
  description: 'Limited-time delights made with the freshest seasonal ingredients.'
};

const SeasonalSpecials = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);
  const [error, setError] = useState(null);

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleSectionRef = useRef(null);
  const descriptionRef = useRef(null);
  const gridRef = useRef(null);

  // Fetch the latest 3 products when products change
  useEffect(() => {
    try {
      if (!products || !Array.isArray(products)) {
        throw new Error('Products data is not available or invalid.');
      }
      setLatestProducts(products.slice(0, 3));
    } catch (err) {
      console.error('Error in SeasonalSpecials:', err.message);
      setError(err.message);
    }
  }, [products]);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleSectionRef.current || !descriptionRef.current || !gridRef.current) return;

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

    // Title section animation
    gsap.fromTo(
      titleSectionRef.current,
      { scale: 0.95, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1, 
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: titleSectionRef.current,
          start: 'top 90%'
        }
      }
    );

    // Description animation
    gsap.fromTo(
      descriptionRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: descriptionRef.current,
          start: 'top 90%'
        }
      }
    );

    // Grid items animation
    if (latestProducts.length > 0) {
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
  }, [latestProducts]);

  // Handle error state
  if (error) {
    return (
      <section className={STYLES.container} aria-label="Seasonal Specials" ref={containerRef}>
        <div className={STYLES.titleSection}>
          <Title text1={CONTENT.title1} text2={CONTENT.title2} />
        </div>
        <div className={STYLES.emptyMessage}>
          Unable to load seasonal specials: {error}
        </div>
      </section>
    );
  }

  // Handle empty state
  if (latestProducts.length === 0) {
    return (
      <section className={STYLES.container} aria-label="Seasonal Specials" ref={containerRef}>
        <div className={STYLES.titleSection}>
          <Title text1={CONTENT.title1} text2={CONTENT.title2} />
        </div>
        <div className={STYLES.emptyMessage}>
          No seasonal specials available at the moment.
        </div>
      </section>
    );
  }

  return (
    <section className={STYLES.container} aria-label="Seasonal Specials" ref={containerRef}>
      {/* Title with Description */}
      <div ref={titleSectionRef} className={STYLES.titleSection}>
        <Title text1={CONTENT.title1} text2={CONTENT.title2} />
        <p ref={descriptionRef} className={STYLES.description}>
          {CONTENT.description}
        </p>
      </div>

      {/* Rendering Products */}
      <div ref={gridRef} className={STYLES.grid} role="list">
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image || ''} // Pass image prop with fallback
          />
        ))}
      </div>
    </section>
  );
};

export default SeasonalSpecials;