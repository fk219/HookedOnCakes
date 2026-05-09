import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Define constants for reused styles
const STYLES = {
  container: 'relative w-full min-h-[85vh] overflow-hidden flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 rounded-[2.5rem] bg-mist/40 border border-ink/5 shadow-sm',
  leftSection: 'w-full md:w-1/2 flex flex-col items-start z-20 space-y-8',
  line: 'w-16 h-[1px] bg-ink/40',
  brand: 'text-6xl md:text-8xl font-medium text-ink leading-[1.1] font-serif tracking-tight',
  button: 'mt-8 px-12 py-4 bg-ink text-white rounded-full text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:translate-y-0',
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
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.15, duration: 0.8 }, 
      "-=0.4"
    )
    .fromTo(imageRef.current,
      { scale: 1.05, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2 },
      "-=0.8"
    );
  }, []);

  return (
    <div ref={containerRef} className={STYLES.container}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-mist via-white to-transparent rounded-full blur-3xl opacity-60 -translate-y-1/4 translate-x-1/4 z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cream via-white to-transparent rounded-full blur-3xl opacity-40 translate-y-1/4 -translate-x-1/4 z-0 pointer-events-none"></div>

      {/* Content Section */}
      <div ref={contentRef} className={STYLES.leftSection}>
        <div className="flex items-center space-x-6">
          <div className={STYLES.line}></div>
          <p className="text-ink/50 font-medium tracking-[0.3em] uppercase text-xs">Artisanal Bakery</p>
        </div>
        
        <h1 className={STYLES.brand}>
          Hooked <span className="font-light italic text-ink/80">On</span><br />
          Cakes.
        </h1>
        
        <p className="text-ink/60 text-lg md:text-xl max-w-md leading-relaxed font-light mt-4">
          Turning sweet moments into masterpieces with our freshly baked, handcrafted delights.
        </p>
        
        <button 
          ref={buttonRef}
          onClick={() => navigate('/shop')}
          className={STYLES.button}
        >
          Explore Menu
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 relative mt-16 md:mt-0 flex justify-end items-center z-10">
        <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
          {/* Subtle glow behind cake */}
          <div className="absolute inset-0 bg-white/40 rounded-full blur-2xl scale-75"></div>
          
          <img 
            ref={imageRef}
            src="https://res.cloudinary.com/djbqlocu0/image/upload/v1763578012/hooked-on-cakes/fvrjnggvzqadtpz5uy1e.png" 
            alt="Royal Chocolate Truffle Cake" 
            className="relative w-[110%] h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.15)] z-20"
          />

          {/* Floating badge */}
          <div className="absolute top-1/4 -left-8 md:-left-12 bg-white/80 backdrop-blur-md border border-ink/5 shadow-xl rounded-2xl p-4 flex items-center gap-4 z-30 animate-bounce" style={{ animationDuration: '3s' }}>
            <div className="w-10 h-10 rounded-full bg-ink/5 flex items-center justify-center text-xl">✨</div>
            <div>
              <p className="text-xs text-ink/50 font-medium uppercase tracking-wider">Bestseller</p>
              <p className="text-sm font-serif font-medium text-ink">Royal Truffle</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
