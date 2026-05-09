import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WhyChooseUs from '../components/WhyChooseUs';
import NewsletterBox from '../components/NewsletterBox';
import { assets } from '../assets/assets';
import Title from '../components/Title';

// Register ScrollTrigger with GSAP to enable scroll-based animations
gsap.registerPlugin(ScrollTrigger);

// Centralized Styles Object
const STYLES = {
  container:
    'py-8 font-serif text-dark-choco',
  titleContainer: 'flex justify-center text-4xl mt-12 mb-2',
  heroSection: 'text-center mb-7',
  heroTitle: 'text-3xl md:text-5xl font-bold mb-2 text-dark-choco',
  heroSubtitle: 'max-w-2xl mx-auto text-lg text-light-choco',
  gridContainer: 'grid md:grid-cols-2 gap-12 items-center',
  imageContainer:
    'rounded-xl overflow-hidden shadow-2xl shadow-dark-choco/30 relative group',
  image: 'w-full h-[500px] object-cover',
  imageOverlay:
    'absolute inset-0 bg-dark-choco/70 flex items-center justify-center',
  imageOverlayText: 'text-[#F5E8C7] text-4xl font-bold tracking-wider',
  contentSection: '',
  contentTitle: 'text-3xl font-bold mb-6 text-dark-choco',
  paragraphSection: 'space-y-4 text-dark-choco/80',
  scrollSection: '',
  blockquote:
    'italic border-l-4 border-light-choco pl-4 py-2 my-4 text-dark-choco/70',
  promiseSection: 'mt-8',
  promiseTitle: 'text-2xl font-semibold mb-4 text-dark-choco',
  promiseList: 'list-disc list-inside text-dark-choco/90 space-y-2',
  promiseItem: '',
  ctaSection: 'text-center mt-16 mb-5 bg-light-choco/20 p-12 rounded-xl',
  ctaTitle: 'text-3xl font-bold mb-4 text-dark-choco',
  ctaText: 'text-dark-choco/80 mb-6',
  ctaButton: 'bg-dark-choco text-[#F5E8C7] px-8 py-3 rounded-full',
};

// Content Constants
const PARAGRAPHS = [
  "Rooted in family traditions and a love for rich, indulgent flavors, our bakery is more than just a business—it's a delicious narrative of passion, creativity, and love.",
  'Every cake is a carefully crafted experience: hand-mixed with premium ingredients, baked to perfection, and decorated with the kind of attention that turns ordinary moments into extraordinary memories.',
];

const PROMISES = [
  'Handcrafted with Premium Chocolate',
  'Local, Sustainable Ingredients',
  'Custom Designs that Tell Your Story',
  'Baked with Passion, Served with Warmth',
];

const About = () => {
  // Refs for GSAP animations
  const heroRef = useRef(null);
  const heroTitleRef = useRef(null);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const paragraphsRef = useRef([]);
  const promisesRef = useRef([]);
  const ctaRef = useRef(null);
  const ctaButtonRef = useRef(null);

  useEffect(() => {
    // Typewriter effect for hero title
    const heroTitleText = 'Sweet Stories, Baked with Passion';
    const chars = heroTitleText.split('');
    heroTitleRef.current.innerHTML = ''; // Clear initial text
    chars.forEach((char, index) => {
      const span = document.createElement('span');
      span.innerText = char;
      span.style.opacity = '0';
      heroTitleRef.current.appendChild(span);
      gsap.to(span, {
        opacity: 1,
        duration: 0.05,
        delay: index * 0.05,
        ease: 'power1.in',
      });
    });

    // Hero section animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    // Image scale animation on scroll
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
          scrub: true, // Smooth scrubbing effect
        },
      }
    );

    // Overlay hover animation
    const handleMouseEnter = () => {
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.in',
      });
      gsap.fromTo(
        overlayRef.current.children[0],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
      );
    };
    const handleMouseLeave = () => {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    imageRef.current.parentElement.addEventListener(
      'mouseenter',
      handleMouseEnter
    );
    imageRef.current.parentElement.addEventListener(
      'mouseleave',
      handleMouseLeave
    );

    // Content section animation
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        },
      }
    );

    // Paragraph animations
    paragraphsRef.current.forEach((paragraph, index) => {
      gsap.fromTo(
        paragraph,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: paragraph,
            start: 'top 90%',
          },
        }
      );
    });

    // Promise list animations
    promisesRef.current.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
        }
      );
    });

    // CTA section animation
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
        },
      }
    );

    // CTA button hover animation
    const handleButtonHover = () => {
      gsap.to(ctaButtonRef.current, {
        scale: 1.05,
        backgroundColor: '#D2B48C', // light-choco
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    const handleButtonLeave = () => {
      gsap.to(ctaButtonRef.current, {
        scale: 1,
        backgroundColor: '#4A2C2A', // dark-choco
        duration: 0.3,
        ease: 'power2.in',
      });
    };
    const handleButtonClick = () => {
      gsap.to(ctaButtonRef.current, {
        scale: 0.95,
        duration: 0.2,
        ease: 'power1.in',
      });
    };
    ctaButtonRef.current.addEventListener('mouseenter', handleButtonHover);
    ctaButtonRef.current.addEventListener('mouseleave', handleButtonLeave);
    ctaButtonRef.current.addEventListener('click', handleButtonClick);

    // Cleanup function to remove event listeners when the component unmounts
    return () => {
      imageRef.current?.parentElement.removeEventListener(
        'mouseenter',
        handleMouseEnter
      );
      imageRef.current?.parentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
      ctaButtonRef.current?.removeEventListener(
        'mouseenter',
        handleButtonHover
      );
      ctaButtonRef.current?.removeEventListener(
        'mouseleave',
        handleButtonLeave
      );
      ctaButtonRef.current?.removeEventListener('click', handleButtonClick);
    };
  }, []);

  return (
    <div className={STYLES.container}>
      {/* Centered Title */}
      <div className={STYLES.titleContainer}>
        <Title text1={'About'} text2={'US'} />
      </div>

      {/* Hero Section */}
      <div ref={heroRef} className={STYLES.heroSection}>
        <h1 ref={heroTitleRef} className={STYLES.heroTitle}></h1>
        <p className={STYLES.heroSubtitle}>
          Crafting delectable memories, one slice at a time
        </p>
      </div>

      {/* Content Grid */}
      <div className={STYLES.gridContainer}>
        {/* Baker's Portrait with Hover Overlay */}
        <div className={STYLES.imageContainer}>
          <img
            ref={imageRef}
            src={assets.baker_portrait}
            alt="Baker in her kitchen"
            className={STYLES.image}
          />
          <div
            ref={overlayRef}
            className={STYLES.imageOverlay}
            style={{ opacity: 0 }}
          >
            <span className={STYLES.imageOverlayText}>Since 2020</span>
          </div>
        </div>

        {/* Content Section */}
        <div ref={contentRef} className={STYLES.contentSection}>
          <h2 className={STYLES.contentTitle}>Our Chocolate-Infused Journey</h2>
          <div className={STYLES.paragraphSection}>
            {PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                ref={(el) => (paragraphsRef.current[index] = el)}
                className={STYLES.scrollSection}
              >
                {paragraph}
              </p>
            ))}
            <blockquote className={STYLES.blockquote}>
              "Baking is an art, chocolate is our canvas, and love is our secret
              ingredient."
            </blockquote>
          </div>
          <div className={STYLES.promiseSection}>
            <h3 className={STYLES.promiseTitle}>Our Sweet Promise</h3>
            <ul className={STYLES.promiseList}>
              {PROMISES.map((promise, index) => (
                <li
                  key={index}
                  ref={(el) => (promisesRef.current[index] = el)}
                  className={STYLES.promiseItem}
                >
                  {promise}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div ref={ctaRef} className={STYLES.ctaSection}>
        <h2 className={STYLES.ctaTitle}>Let's Create Your Sweet Moment</h2>
        <p className={STYLES.ctaText}>
          From birthdays to weddings, every occasion deserves a
          chocolate-inspired masterpiece that captures your unique story.
        </p>
        <button ref={ctaButtonRef} className={STYLES.ctaButton}>
          Order Your Dream Cake Now
        </button>
      </div>

      <WhyChooseUs />
      <NewsletterBox />
    </div>
  );
};

export default About;
