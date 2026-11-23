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
    imageAlt: 'Fresh baked icon',
    title: 'Baked after order',
    description: 'The cake starts after the commission is confirmed. Nothing waits in a freezer.',
  },
  {
    imageSrc: assets.star_icon,
    imageAlt: 'Studio icon',
    title: 'One studio',
    description: 'Small-batch work from a Mumbai kitchen, with a limited number of commissions each week.',
  },
  {
    imageSrc: assets.profile_icon,
    imageAlt: 'Customisation icon',
    title: 'Built around the room',
    description: 'Size, crumb, finish, and inscription are chosen first. The cake follows from there.',
  },
  {
    imageSrc: assets.search_icon,
    imageAlt: 'Allergen icon',
    title: 'Allergens confirmed',
    description: 'Allergen details and the final serving size are confirmed before baking begins.',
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
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.28)',
                backgroundColor: '#211315',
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
                boxShadow: '0 6px 30px rgba(0, 0, 0, 0.01)',
                backgroundColor: '#1A0F11',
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
      aria-label="How the studio works"
    >
      <div ref={titleRef} className={STYLES.titleWrapper}>
        <Title text1={'The house'} text2={'RULES'} />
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
