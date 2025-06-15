import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Define constants for reused styles
const STYLES = {
  container: 'flex flex-col sm:flex-row border border-gray-400 h-screen w-full m-0 p-0 box-border bg-gray-50',
  leftSection: 'w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0',
  content: 'text-[#414141] my-[20vw] flex flex-col items-center',
  line: 'w-8 sm:w-12 h-[1px] sm:h-[2px] bg-[#414141]',
  slogan: 'font-semibold text-xs text-[#414141] sm:text-sm md:text-base',
  brand: 'text-3xl text-black pt-1 sm:py-3 md:text-4xl lg:text-5xl leading-relaxed mystery-quest-regular',
  button: 'border-[1.5px] border-dark-choco my-5 py-3 px-20 text-dark-choco text-xs sm:text-sm md:text-base rounded-full shadow-sm', // Added shadow-sm
  image: 'w-full sm:w-1/2 border block object-cover'
};

// Constants for content
const CONTENT = {
  topSlogan: 'Freshly Baked Cakes for Every Occasion!',
  brandName: 'HOOKED ON CAKES',
  bottomSlogan: 'Turning Sweet Moments into Masterpieces!'
};

const Hero = () => {
  const navigate = useNavigate(); // Hook for navigation

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const topSloganRef = useRef(null);
  const brandRef = useRef(null);
  const bottomSloganRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !contentRef.current || !topSloganRef.current || !brandRef.current || !bottomSloganRef.current || !buttonRef.current || !imageRef.current) return;

    // Container fade-in
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%'
        }
      }
    );

    // Content animation (staggered)
    gsap.fromTo(
      [topSloganRef.current, brandRef.current, bottomSloganRef.current],
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%'
        }
      }
    );

    // Button animation with bounce
    gsap.fromTo(
      buttonRef.current,
      { scale: 0.8, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1, 
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 90%'
        },
        onStart: () => {
          // Hover animation for button
          const handleMouseEnter = () => {
            gsap.to(buttonRef.current, { 
              scale: 1.1, 
              backgroundColor: '#543A14', // dark-choco
              color: '#FFFFFF',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              duration: 0.4, 
              ease: 'power2.out' 
            });
          };
          const handleMouseLeave = () => {
            gsap.to(buttonRef.current, { 
              scale: 1, 
              backgroundColor: 'transparent',
              color: '#543A14', // dark-choco
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              duration: 0.4, 
              ease: 'power2.in' 
            });
          };
          buttonRef.current.addEventListener('mouseenter', handleMouseEnter);
          buttonRef.current.addEventListener('mouseleave', handleMouseLeave);
        }
      }
    );

    // Image animation with parallax
    gsap.fromTo(
      imageRef.current,
      { scale: 1.2 },
      { 
        scale: 1, 
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true // Parallax effect
        }
      }
    );
  }, []);

  // Handle button click to redirect to /shop
  const handleShopNowClick = () => {
    navigate('/shop');
  };

  return (
    <section ref={containerRef} className={STYLES.container} aria-label="Hero Section">
      {/* Hero Left Section */}
      <div className={STYLES.leftSection}>
        <div ref={contentRef} className={STYLES.content}>
          {/* Top Slogan */}
          <div ref={topSloganRef} className="flex items-center gap-2">
            <span className={STYLES.line} aria-hidden="true" />
            <p className={STYLES.slogan}>{CONTENT.topSlogan}</p>
          </div>

          {/* Brand Name */}
          <h1 ref={brandRef} className={STYLES.brand}>{CONTENT.brandName}</h1>

          {/* Bottom Slogan */}
          <div ref={bottomSloganRef} className="flex items-center gap-1">
            <p className={STYLES.slogan}>{CONTENT.bottomSlogan}</p>
            <span className={STYLES.line} aria-hidden="true" />
          </div>

          {/* Shop Now Button */}
          <button
            ref={buttonRef}
            onClick={handleShopNowClick} // Added onClick handler
            className={STYLES.button}
            type="button"
            aria-label="Shop now for cakes"
          >
            SHOP NOW
          </button>
        </div>
      </div>

      {/* Hero Right Section */}
      <img
        ref={imageRef}
        src="/#"
        alt="Delicious cake display"
        className={STYLES.image}
        loading="eager"
        onError={() => console.error('Failed to load hero image')}
      />
    </section>
  );
};

export default Hero;