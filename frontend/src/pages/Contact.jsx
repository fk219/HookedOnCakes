import React, { useEffect, useRef, useCallback, useState } from 'react';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Centralized Styles Object
const STYLES = {
  container: 'p-4 min-h-screen',
  titleSection: 'text-center text-4xl pt-10 border-t mt-12',
  contactContainer: 'my-10 flex flex-col justify-center md:flex-row gap-10 mb-28',
  contactImage: 'w-full md:max-w-[480px] rounded-lg shadow-lg',
  sectionTitle: 'font-semibold text-xl text-dark-choco',
  contactText: 'text-light-choco',
  feedbackButton: 'relative text-dark-choco mt-2 px-7 py-3 text-sm border-2 border-dark-choco rounded',
  modalOverlay: 'fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50',
  modalContent: 'bg-white p-8 rounded-xl shadow-2xl max-w-md w-full relative',
  modalInput: 'w-full p-3 border-2 border-dark-choco rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-dark-choco',
  modalButton: 'w-full bg-dark-choco text-white py-3 rounded-lg',
  socialIconContainer: 'flex space-x-6 items-center justify-center',
  socialIcon: 'relative',
  glowEffect: 'absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full opacity-50 blur-xl'
};

// Social Media Links Constant
const SOCIAL_LINKS = [
  { name: 'WhatsApp', icon: FaWhatsapp, link: 'https://wa.me/1234567890', color: 'text-green-500' },
  { name: 'Instagram', icon: FaInstagram, link: 'https://instagram.com', color: 'text-pink-500' },
  { name: 'Facebook', icon: FaFacebook, link: 'https://facebook.com', color: 'text-blue-600' }
];

// Contact Information Constant
const CONTACT_INFO = {
  store: 'Home kitchen crafting fresh, custom cakes with love. <br /> No physical store for now—order online!',
  whatsapp: '+91 12345 67890',
  email: 'hookedoncakes@gmail.com'
};

const Contact = () => {
  // State for modal and form inputs
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  // Refs for GSAP animations
  const titleRef = useRef(null);
  const contactContainerRef = useRef(null);
  const contactImageRef = useRef(null);
  const socialIconsRef = useRef([]);
  const feedbackButtonRef = useRef(null);
  const modalOverlayRef = useRef(null);
  const modalContentRef = useRef(null);

  // GSAP Animations
  useEffect(() => {
    // Ensure refs are available
    if (!titleRef.current || !contactContainerRef.current || !contactImageRef.current || !feedbackButtonRef.current) {
      console.warn('One or more refs are not assigned properly.');
      return;
    }

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%'
        }
      }
    );

    // Contact container animation
    gsap.fromTo(
      contactContainerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactContainerRef.current,
          start: 'top 80%'
        }
      }
    );

    // Contact image animation
    gsap.fromTo(
      contactImageRef.current,
      { scale: 0.95, rotate: 0 },
      {
        scale: 1,
        rotate: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
        scrollTrigger: {
          trigger: contactImageRef.current,
          start: 'top 80%'
        }
      }
    );

    // Image hover animation
    const handleImageMouseEnter = () => {
      gsap.to(contactImageRef.current, {
        scale: 1.05,
        rotate: 2,
        duration: 0.5,
        ease: 'power2.out'
      });
    };
    const handleImageMouseLeave = () => {
      gsap.to(contactImageRef.current, {
        scale: 1,
        rotate: 0,
        duration: 0.5,
        ease: 'power2.in'
      });
    };
    contactImageRef.current.addEventListener('mouseenter', handleImageMouseEnter);
    contactImageRef.current.addEventListener('mouseleave', handleImageMouseLeave);

    // Social icons animation
    socialIconsRef.current.forEach((icon, index) => {
      if (!icon) return; // Skip if ref is not assigned
      gsap.fromTo(
        icon,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: icon,
            start: 'top 90%'
          }
        }
      );
      // Hover animation for social icons
      const handleIconMouseEnter = () => {
        gsap.to(icon, {
          scale: 1.25,
          rotate: 6,
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(icon.querySelector('.glow-effect'), {
          opacity: 0.75,
          duration: 0.3,
          ease: 'power2.out'
        });
      };
      const handleIconMouseLeave = () => {
        gsap.to(icon, {
          scale: 1,
          rotate: 0,
          duration: 0.3,
          ease: 'power2.in'
        });
        gsap.to(icon.querySelector('.glow-effect'), {
          opacity: 0.5,
          duration: 0.3,
          ease: 'power2.in'
        });
      };
      icon.addEventListener('mouseenter', handleIconMouseEnter);
      icon.addEventListener('mouseleave', handleIconMouseLeave);
    });

    // Feedback button pulse animation
    gsap.to(feedbackButtonRef.current, {
      scale: 1.02,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    // Hover animation for feedback button
    const handleButtonMouseEnter = () => {
      gsap.to(feedbackButtonRef.current, {
        backgroundColor: '#543A14',
        color: '#FFFFFF',
        duration: 0.3,
        ease: 'power2.out'
      });
    };
    const handleButtonMouseLeave = () => {
      gsap.to(feedbackButtonRef.current, {
        backgroundColor: 'transparent',
        color: '#594545',
        duration: 0.3,
        ease: 'power2.in'
      });
    };
    feedbackButtonRef.current.addEventListener('mouseenter', handleButtonMouseEnter);
    feedbackButtonRef.current.addEventListener('mouseleave', handleButtonMouseLeave);

    // Cleanup
    return () => {
      if (contactImageRef.current) {
        contactImageRef.current.removeEventListener('mouseenter', handleImageMouseEnter);
        contactImageRef.current.removeEventListener('mouseleave', handleImageMouseLeave);
      }
      socialIconsRef.current.forEach(icon => {
        if (icon) {
          icon.removeEventListener('mouseenter', handleIconMouseEnter);
          icon.removeEventListener('mouseleave', handleIconMouseLeave);
        }
      });
      if (feedbackButtonRef.current) {
        feedbackButtonRef.current.removeEventListener('mouseenter', handleButtonMouseEnter);
        feedbackButtonRef.current.removeEventListener('mouseleave', handleButtonMouseLeave);
      }
    };
  }, []);

  // Modal animation
  useEffect(() => {
    if (showFeedbackModal && modalOverlayRef.current && modalContentRef.current) {
      gsap.fromTo(
        modalOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
      gsap.fromTo(
        modalContentRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
      );
    }
  }, [showFeedbackModal]);

  // Feedback submission handler
  const handleFeedbackSubmit = useCallback((e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      alert('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (!feedback.trim()) {
      alert('Please write your feedback before submitting.');
      return;
    }

    console.log('Feedback Submitted:', { email, feedback });
    alert('Thank you for your feedback!');

    setEmail('');
    setFeedback('');
    setShowFeedbackModal(false);
  }, [email, feedback]);

  return (
    <div className={STYLES.container}>
      {/* Title Section */}
      <div ref={titleRef} className={STYLES.titleSection}>
        <Title text1={"CONTACT"} text2={"Us"} />
      </div>

      {/* Contact Info Section */}
      <div ref={contactContainerRef} className={STYLES.contactContainer}>
        <img
          ref={contactImageRef}
          className={STYLES.contactImage}
          src="/placeholder-contact.jpg"
          alt="ContactImage"
          onError={(e) => {
            console.error('Failed to load contact image');
            e.target.src = '/fallback-contact.jpg'; // Fallback image
          }}
        />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className={STYLES.sectionTitle}>Our Store</p>
          <p className={STYLES.contactText} dangerouslySetInnerHTML={{ __html: CONTACT_INFO.store }} />

          {/* Social Media Icons */}
          <div className={STYLES.socialIconContainer}>
            {SOCIAL_LINKS.map((social, index) => (
              <div
                key={social.name}
                ref={el => socialIconsRef.current[index] = el}
                className={STYLES.socialIcon}
              >
                <div className={STYLES.glowEffect + ' glow-effect'}></div>
                <a
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10"
                  aria-label={`Visit our ${social.name} page`}
                >
                  <social.icon
                    size={36}
                    className={`${social.color} drop-shadow-lg`}
                  />
                </a>
              </div>
            ))}
          </div>

          <p className={STYLES.contactText}>
            WhatsApp: {CONTACT_INFO.whatsapp} <br />
            Email: {CONTACT_INFO.email}
          </p>

          <p className={STYLES.sectionTitle}>Feedback</p>
          <p className={STYLES.contactText}>Got suggestions? We'd love to hear them!</p>

          <button
            ref={feedbackButtonRef}
            onClick={() => setShowFeedbackModal(true)}
            className={STYLES.feedbackButton}
            aria-label="Send Feedback"
          >
            Send Feedback
          </button>
        </div>
      </div>

      {/* Newsletter Section */}
      <NewsletterBox />

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div
          ref={modalOverlayRef}
          className={STYLES.modalOverlay}
          onClick={() => setShowFeedbackModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            ref={modalContentRef}
            className={STYLES.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className={`${STYLES.sectionTitle} mb-6 text-center`}>Send Us Feedback</h2>
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <input
                type="email"
                className={STYLES.modalInput}
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Your Email"
              />
              <textarea
                className={STYLES.modalInput}
                rows="4"
                placeholder="Share your thoughts..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                required
                aria-label="Your Feedback"
              />
              <button
                type="submit"
                className={STYLES.modalButton}
              >
                Submit Feedback
              </button>
            </form>
            <button
              onClick={() => setShowFeedbackModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl"
              aria-label="Close Modal"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
