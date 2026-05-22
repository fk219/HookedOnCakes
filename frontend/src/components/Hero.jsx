import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const leftContentRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Entrance animations
    tl.fromTo(containerRef.current, 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.8 }
    )
    .fromTo(leftContentRef.current.children, 
      { y: 40, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.7 }, 
      "-=0.4"
    )
    .fromTo(imageWrapperRef.current,
      { scale: 1.05, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.9 },
      "-=0.6"
    )
    .fromTo(scrollIndicatorRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      "-=0.3"
    );

    // Subtle continuous floating animation for the cake image
    gsap.to(imageWrapperRef.current.querySelector('.main-cake-image'), {
      y: -15,
      rotation: 0.5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#1c120a] text-[#FAF8F5] overflow-hidden flex flex-col lg:flex-row items-center justify-between px-6 sm:px-12 md:px-24 py-20 z-20"
    >
      {/* Cinematic Ambient Glow Backdrops */}
      <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-gradient-to-bl from-accent/20 via-warm-rose/5 to-transparent rounded-full blur-3xl opacity-70 -translate-y-1/3 translate-x-1/3 z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-gradient-to-tr from-accent/10 via-cream/5 to-transparent rounded-full blur-3xl opacity-40 translate-y-1/3 -translate-x-1/3 z-0 pointer-events-none"></div>
 
      {/* Left Text Column */}
      <div ref={leftContentRef} className="w-full lg:w-[55%] flex flex-col items-start z-20 space-y-6 mt-12 lg:mt-0">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-[1px] bg-accent/60"></div>
          <p className="text-accent font-semibold tracking-[0.35em] uppercase text-[10px] sm:text-xs">
            Artisan Patisserie & Couture Cakes
          </p>
        </div>
        
        <h1 className="text-[3.2rem] sm:text-6xl md:text-[5.5rem] lg:text-[6.8rem] font-serif font-light leading-[0.9] tracking-tight text-white">
          Bespoke <span className="font-serif italic text-accent font-normal">Couture</span><br />
          Cakes.
        </h1>
        
        <p className="text-[#FAF8F5]/70 text-base sm:text-lg md:text-xl max-w-lg leading-relaxed font-light pt-2">
          Handcrafted masterpieces designed to elevate life’s most exquisite celebrations. Indulge in sweet creations tailored exclusively for you.
        </p>
        
        <div className="flex flex-wrap gap-4 pt-4">
          <button 
            onClick={() => navigate('/shop')}
            className="px-10 py-4.5 bg-accent text-[#261C14] hover:bg-[#FAF8F5] hover:text-[#261C14] transition-all duration-300 rounded-full tracking-widest text-[11px] font-bold uppercase shadow-lg shadow-accent/10 hover:shadow-white/10 hover:-translate-y-0.5"
          >
            Explore the Menu
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="px-10 py-4.5 border border-white/20 text-[#FAF8F5] hover:bg-white/10 transition-all duration-300 rounded-full tracking-widest text-[11px] font-bold uppercase"
          >
            Consultation Request
          </button>
        </div>
      </div>

      {/* Right Column with Floating Cake and 3D effects */}
      <div ref={imageWrapperRef} className="w-full lg:w-[45%] relative flex justify-center lg:justify-end items-center z-10 h-full">
        <div className="relative w-full max-w-[520px] lg:max-w-[620px] aspect-square flex items-center justify-center">
          {/* Subtle warm halo backdrop */}
          <div className="absolute inset-0 bg-white/5 rounded-full blur-3xl scale-75"></div>
          
          <img 
            src="https://res.cloudinary.com/djbqlocu0/image/upload/v1763578012/hooked-on-cakes/fvrjnggvzqadtpz5uy1e.png" 
            alt="Signature Chocolate Truffle Cake" 
            className="relative w-[105%] h-auto object-contain drop-shadow-[0_45px_70px_rgba(0,0,0,0.5)] z-20 main-cake-image transition-transform duration-700 ease-out hover:scale-105"
          />

          {/* Floating Premium Badges */}
          <div className="absolute top-1/4 -left-6 md:-left-12 bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-4 flex items-center gap-4.5 z-30 animate-pulse" style={{ animationDuration: '4s' }}>
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent text-lg">✨</div>
            <div>
              <p className="text-[9px] text-accent font-bold uppercase tracking-widest">Patisserie</p>
              <p className="text-xs font-serif font-medium text-white">100% Handmade</p>
            </div>
          </div>

          <div className="absolute bottom-1/4 right-0 lg:-right-6 bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-4 flex items-center gap-4.5 z-30 animate-pulse" style={{ animationDuration: '6s' }}>
            <div className="w-10 h-10 rounded-full bg-warm-rose/20 flex items-center justify-center text-warm-rose text-lg">👑</div>
            <div>
              <p className="text-[9px] text-warm-rose font-bold uppercase tracking-widest">Award Winning</p>
              <p className="text-xs font-serif font-medium text-white">Royal Chocolate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 cursor-pointer z-30 group"
      >
        <span className="text-[9px] font-semibold tracking-[0.35em] uppercase text-[#FAF8F5]/30 group-hover:text-accent transition-colors duration-300">
          Scroll Down
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#FAF8F5]/30 to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent rounded-full animate-bounce" style={{ animationDuration: '2.5s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
