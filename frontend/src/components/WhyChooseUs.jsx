import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Title from './Title';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'py-20 px-4 sm:px-6 md:px-8 bg-gray-50',
  titleWrapper: 'flex justify-center mb-5',
  grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto',
  card: 'flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm',
  image: 'w-16 h-16 mb-5 object-cover rounded-full',
  cardTitle: 'font-semibold text-lg text-dark-choco mb-2',
  cardDescription: 'text-gray-600 text-sm md:text-base',
};

// Data for the section
const FEATURES = [
  {
    imageSrc: '/#',
    imageAlt: 'Fresh Baked Icon',
    title: 'Baked Fresh to Order',
    description: 'No pre-made or frozen cakes, only fresh goodness!',
  },
  {
    imageSrc: '/#',
    imageAlt: 'Affordable Luxury Icon',
    title: 'Affordable Luxury',
    description: 'Because indulgence should be within everyone’s reach!',
  },
  {
    imageSrc: '/#',
    imageAlt: 'Customizable Icon',
    title: 'Completely Customizable',
    description:
      'From classic designs to creative themes, we bring your cake vision to life.',
  },
  {
    imageSrc: '/#',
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
                scale: 1.05,
                boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                duration: 0.3,
                ease: 'power2.out',
              });
              gsap.to(card.querySelector('.feature-image'), {
                rotate: 12,
                duration: 0.3,
                ease: 'power2.out',
              });
            };
            const handleMouseLeave = () => {
              gsap.to(card, {
                scale: 1,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#FFFFFF',
                duration: 0.3,
                ease: 'power2.in',
              });
              gsap.to(card.querySelector('.feature-image'), {
                rotate: 0,
                duration: 0.3,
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
              onError={() =>
                console.error(`Failed to load image for ${item.title}`)
              }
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
