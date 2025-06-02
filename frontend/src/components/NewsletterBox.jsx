import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { toast } from 'react-toastify';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'text-center px-4 my-20 sm:px-6 md:px-8',
  title: 'text-3xl font-medium text-dark-choco',
  description: 'text-gray-600 mt-4 text-lg',
  form: 'w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 rounded',
  input: 'w-full sm:flex-1 outline-none',
  button: 'text-xs sm:text-base bg-dark-choco text-white px-6 py-3 rounded'
};

// Constants for content
const CONTENT = {
  title: 'Subscribe & Get Your 1st Delivery FREE!',
  description: 'SUBSCRIBE & Get the latest offers, exclusive deals, and fresh baked goods delivered straight to your inbox!'
};

// Toastify configuration
const TOAST_CONFIG = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "light"
};

const NewsletterBox = () => {
  // Refs for GSAP animations
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const formRef = useRef(null);
  const buttonRef = useRef(null);

  // Form submission handler with Toastify notifications
  const onSubmitHandler = (event) => {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;

    // Check if email is empty
    if (!email) {
      toast.error('Please enter your email address.', TOAST_CONFIG);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.warn('Please enter a valid email address.', TOAST_CONFIG);
      return;
    }

    // Simulate a successful subscription (replace with actual API call if needed)
    setTimeout(() => {
      toast.success('Thank you for subscribing! Email sent successfully.', TOAST_CONFIG);
      event.target.reset(); // Reset the form after successful submission
    }, 500);
  };

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !descriptionRef.current || !formRef.current || !buttonRef.current) return;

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
          start: 'top 90%'
        }
      }
    );

    // Description animation
    gsap.fromTo(
      descriptionRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: descriptionRef.current,
          start: 'top 90%'
        }
      }
    );

    // Form animation
    gsap.fromTo(
      formRef.current,
      { opacity: 0, scale: 0.95 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 1, 
        ease: 'elastic.out(1, 0.75)',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%'
        }
      }
    );

    // Button animation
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
              scale: 1.05, 
              backgroundColor: 'rgba(84, 58, 20, 0.8)', // dark-choco with opacity
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              duration: 0.3, 
              ease: 'power2.out' 
            });
          };
          const handleMouseLeave = () => {
            gsap.to(buttonRef.current, { 
              scale: 1, 
              backgroundColor: '#543A14', // dark-choco
              boxShadow: 'none',
              duration: 0.3, 
              ease: 'power2.in' 
            });
          };
          buttonRef.current.addEventListener('mouseenter', handleMouseEnter);
          buttonRef.current.addEventListener('mouseleave', handleMouseLeave);
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className={STYLES.container} aria-label="Newsletter Subscription">
      <p ref={titleRef} className={STYLES.title}>
        {CONTENT.title}
      </p>
      <p ref={descriptionRef} className={STYLES.description}>
        {CONTENT.description}
      </p>
      <form
        ref={formRef}
        onSubmit={onSubmitHandler}
        className={STYLES.form}
        noValidate
      >
        <input
          className={STYLES.input}
          type="email"
          placeholder="Enter Your Email"
          required
          aria-label="Email address for newsletter"
        />
        <button
          ref={buttonRef}
          type="submit"
          className={STYLES.button}
          aria-label="Subscribe to newsletter"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default NewsletterBox;