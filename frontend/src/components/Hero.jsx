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
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(containerRef.current, 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.8 }
    )
    .fromTo(contentRef.current.children, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.2, duration: 0.8 }, 
      "-=0.4"
    )
    .fromTo(imageRef.current,
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2 },
      "-=0.8"
    );

    // Hover effect for button
    const btn = buttonRef.current;
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { scale: 1.05, backgroundColor: '#3E2723', color: '#fff', duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { scale: 1, backgroundColor: 'transparent', color: '#3E2723', duration: 0.3 });
    });

  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-[80vh] bg-[#FDFBF7] overflow-hidden flex flex-col md:flex-row items-center justify-center px-6 md:px-16 py-12">
      {/* Content Section */}
      <div ref={contentRef} className="w-full md:w-1/2 flex flex-col items-start z-10 space-y-6 md:pr-12">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-[2px] bg-[#3E2723]"></div>
          <p className="text-[#3E2723] font-medium tracking-widest uppercase text-sm">Artisanal Bakery</p>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-[#3E2723] leading-tight mystery-quest-regular">
          Hooked On <br />
          <span className="text-[#D4A373]">Cakes</span>
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl max-w-md leading-relaxed">
          Turning sweet moments into masterpieces with our freshly baked, handcrafted delights.
        </p>
        
        <button 
          ref={buttonRef}
          onClick={() => navigate('/shop')}
          className="mt-8 px-10 py-4 border-2 border-[#3E2723] text-[#3E2723] rounded-full font-semibold tracking-wide transition-all shadow-lg hover:shadow-xl"
        >
          EXPLORE MENU
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 relative mt-12 md:mt-0 flex justify-center">
        <div className="relative w-full max-w-lg aspect-square">
          <div className="absolute inset-0 bg-[#D4A373] rounded-full opacity-20 blur-3xl transform translate-y-10"></div>
          <img 
            ref={imageRef}
            src="https://res.cloudinary.com/djbqlocu0/image/upload/v1763578012/hooked-on-cakes/fvrjnggvzqadtpz5uy1e.png" 
            alt="Royal Chocolate Truffle Cake" 
            className="relative w-full h-full object-contain drop-shadow-2xl z-10"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;