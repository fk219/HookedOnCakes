import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Title from './Title';
import { assets } from '../assets/assets';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'py-16 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto',
  titleWrapper: 'flex justify-center mb-16',
  grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto',
  card: 'flex flex-col items-center text-center p-10 bg-white rounded-[2.5rem] border border-ink/5 shadow-[0_6px_30px_rgba(0,0,0,0.01)] transition-all duration-500',
  image: 'w-16 h-16 mb-8 object-contain opacity-95 transition-transform duration-500',
  cardTitle: 'font-serif text-2xl tracking-tight text-ink mb-4',
  cardDescription: 'text-ink/50 font-light text-sm sm:text-base leading-relaxed',
};

// Data for the section
const FEATURES = [
  {
    imageSrc: assets.quality_icon,
    imageAlt: 'Fresh Baked Icon',
    title: 'Baked Fresh to Order',
    description: 'No pre-made or frozen cakes, only fresh goodness!',
  },
  {
    imageSrc: assets.star_icon,
    imageAlt: 'Affordable Luxury Icon',
    title: 'Affordable Luxury',
    description: 'Because indulgence should be within everyone’s reach!',
  },
  {
    imageSrc: assets.profile_icon,
    imageAlt: 'Customizable Icon',
    title: 'Completely Customizable',
    description:
      'From classic designs to creative themes, we bring your cake vision to life.',
  },
  {
    imageSrc: assets.search_icon,
    imageAlt: 'Flavors Icon',
    title: 'Irresistible Flavors',
    description:
      'Whether you love rich chocolate, creamy vanilla, or something exotic, we’ve got your taste buds covered.',
  },
];

const WhyChooseUs = () => {
  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !cardRefs.current.length)
      return;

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
          start: 'top 80%',
        },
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
          start: 'top 90%',
        },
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
          delay: index * 0.15,
          ease: 'elastic.out(1, 0.75)',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
          },
          onStart: () => {
            // Hover animation for card
            const handleMouseEnter = () => {
              gsap.to(card, {
                y: -5,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.06)',
                backgroundColor: 'rgba(255, 255, 255, 1)',
                duration: 0.4,
                ease: 'power2.out',
              });
              gsap.to(card.querySelector('.feature-image'), {
                scale: 1.1,
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out',
              });
            };
            const handleMouseLeave = () => {
              gsap.to(card, {
                y: 0,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                backgroundColor: '#FFFFFF',
                duration: 0.4,
                ease: 'power2.in',
              });
              gsap.to(card.querySelector('.feature-image'), {
                scale: 1,
                opacity: 0.8,
                duration: 0.4,
                ease: 'power2.in',
              });
            };
            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className={STYLES.container}
      aria-label="What Makes Us Irresistible"
    >
      <div ref={titleRef} className={STYLES.titleWrapper}>
        <Title text1={'What Makes Us'} text2={'IRRESISTIBLE'} />
      </div>
      <div className={STYLES.grid}>
        {FEATURES.map((item, index) => (
          <div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            className={STYLES.card}
          >
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              className={`${STYLES.image} feature-image`}
              loading="lazy"
            />
            <p className={STYLES.cardTitle}>{item.title}</p>
            <p className={STYLES.cardDescription}>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
