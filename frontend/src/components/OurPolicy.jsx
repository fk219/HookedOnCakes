import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'px-4 sm:px-6 md:px-8 py-20 bg-gray-50 flex flex-col sm:flex-row justify-around gap-12 sm:gap-5',
  card: 'flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm',
  image: 'w-12 mb-5',
  title: 'font-semibold text-base sm:text-sm md:text-base text-dark-choco pb-2',
  description: 'text-gray-400 text-xs sm:text-sm md:text-base'
};

// Policy data
const POLICIES = [
  {
    imageSrc: '/#',
    imageAlt: 'Quality',
    title: 'Fresh & High-Quality Products',
    description: 'Indulge in our fresh, premium-quality baked delights.'
  },
  {
    imageSrc: '/#',
    imageAlt: 'SupportImg',
    title: 'Customer Support',
    description: 'Have a question? Our team is here to help!'
  },
  {
    imageSrc: '/#',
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
                scale: 1.05, 
                boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                duration: 0.3, 
                ease: 'power2.out' 
              });
              gsap.to(card.querySelector('.policy-image'), { 
                rotate: 12, 
                duration: 0.3, 
                ease: 'power2.out' 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(card, { 
                scale: 1, 
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#FFFFFF',
                duration: 0.3, 
                ease: 'power2.in' 
              });
              gsap.to(card.querySelector('.policy-image'), { 
                rotate: 0, 
                duration: 0.3, 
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
            onError={() => console.error(`Failed to load image for ${policy.title}`)}
          />
          <p className={STYLES.title}>{policy.title}</p>
          <p className={STYLES.description}>{policy.description}</p>
        </div>
      ))}
    </div>
  );
};

export default OurPolicy;