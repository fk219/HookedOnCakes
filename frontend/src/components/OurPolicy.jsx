import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assets } from '../assets/assets';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'px-4 sm:px-6 md:px-8 py-16 flex flex-col sm:flex-row justify-center gap-10 max-w-7xl mx-auto',
  card: 'flex flex-col items-center text-center p-10 bg-white rounded-[2.5rem] border border-ink/5 shadow-[0_6px_30px_rgba(0,0,0,0.01)] transition-all duration-500 flex-1 max-w-sm',
  image: 'w-16 h-16 mb-8 object-contain opacity-95 transition-transform duration-500',
  title: 'font-serif text-2xl tracking-tight text-ink mb-4',
  description: 'text-ink/50 font-light text-sm sm:text-base leading-relaxed'
};

// Policy data
const POLICIES = [
  {
    imageSrc: assets.quality_icon,
    imageAlt: 'Quality',
    title: 'Fresh & High-Quality Products',
    description: 'Indulge in our fresh, premium-quality baked delights.'
  },
  {
    imageSrc: assets.support_img,
    imageAlt: 'SupportImg',
    title: 'Customer Support',
    description: 'Have a question? Our team is here to help!'
  },
  {
    imageSrc: assets.exchange_icon,
    imageAlt: 'ExchangeIcon',
    title: 'No Exchange or Refund Policy',
    description: 'Please double-check your order before purchasing.'
  }
];

const OurPolicy = () => {
  // Refs for GSAP animations
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !cardRefs.current.length) return;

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

    // Cards animation
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.95, y: 20 },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0, 
          duration: 0.8, 
          delay: index * 0.2,
          ease: 'elastic.out(1, 0.75)',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%'
          },
          onStart: () => {
            // Hover animation for card
            const handleMouseEnter = () => {
              gsap.to(card, { 
                y: -5, 
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.06)',
                backgroundColor: 'rgba(255, 255, 255, 1)',
                duration: 0.4, 
                ease: 'power2.out' 
              });
              gsap.to(card.querySelector('.policy-image'), { 
                scale: 1.1,
                opacity: 1,
                duration: 0.4, 
                ease: 'power2.out' 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(card, { 
                y: 0, 
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                backgroundColor: '#FFFFFF',
                duration: 0.4, 
                ease: 'power2.in' 
              });
              gsap.to(card.querySelector('.policy-image'), { 
                scale: 1,
                opacity: 0.8,
                duration: 0.4, 
                ease: 'power2.in' 
              });
            };
            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);
          }
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className={STYLES.container}>
      {POLICIES.map((policy, index) => (
        <div 
          key={index} 
          ref={el => cardRefs.current[index] = el}
          className={STYLES.card}
        >
          <img
            src={policy.imageSrc}
            alt={policy.imageAlt}
            className={`${STYLES.image} policy-image`}
            loading="lazy"
          />
          <p className={STYLES.title}>{policy.title}</p>
          <p className={STYLES.description}>{policy.description}</p>
        </div>
      ))}
    </div>
  );
};

export default OurPolicy;
