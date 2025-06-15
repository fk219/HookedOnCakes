import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaHome, FaTruck, FaInfoCircle, FaLock, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles with animations and interactivity
const STYLES = {
  container: 'flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 mx-4 my-10 mt-20 text-sm',
  logo: 'mb-5 w-32',
  description: 'w-full md:w-2/3 text-gray-600',
  companyTitle: 'text-xl font-medium mb-3 text-dark-choco',
  companyList: 'flex flex-col gap-1 text-light-choco',
  companyLink: 'flex items-center gap-2',
  contactTitle: 'text-xl font-medium mb-3 text-dark-choco',
  contactList: 'flex flex-col gap-1 text-light-choco',
  contactItem: 'flex items-center gap-2',
  divider: 'border-t border-gray-300',
  copyright: 'py-2 text-sm text-center text-gray-600',
  craftedLink: 'text-blue-600'
};

// Constants for content
const COMPANY_LINKS = [
  { to: '/', icon: FaHome, label: 'Home' },
  { to: '/', icon: FaTruck, label: 'Delivery' },
  { to: '/', icon: FaInfoCircle, label: 'About Us' },
  { to: '/', icon: FaLock, label: 'Privacy Policy' }
];

const CONTACT_ITEMS = [
  { icon: FaEnvelope, label: 'hookedoncakes@gmail.com' },
  { icon: FaPhone, label: '+911234567890' },
  { icon: FaMapMarkerAlt, label: 'Only In Mumbai' }
];

const DESCRIPTION_TEXT = 'Hooked on Cakes is a home-based bakery dedicated to creating delicious, handcrafted cakes made with love and the finest ingredients. Every cake is baked fresh and designed to make your special moments even sweeter. Whether it’s a small gathering or a big celebration, we bring the homemade touch to every bite!';

const Footer = () => {
  // Refs for GSAP animations
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const companyLinksRef = useRef([]);
  const contactItemsRef = useRef([]);
  const craftedLinkRef = useRef(null);

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !logoRef.current || !craftedLinkRef.current) return;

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

    // Logo animation
    gsap.fromTo(
      logoRef.current,
      { scale: 0.8, rotate: 0, opacity: 0 },
      { 
        scale: 1, 
        rotate: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'elastic.out(1, 0.5)',
        scrollTrigger: {
          trigger: logoRef.current,
          start: 'top 90%'
        },
        onStart: () => {
          // Hover animation for logo
          const handleMouseEnter = () => {
            gsap.to(logoRef.current, { 
              scale: 1.1, 
              rotate: 6, 
              duration: 0.3, 
              ease: 'power2.out' 
            });
          };
          const handleMouseLeave = () => {
            gsap.to(logoRef.current, { 
              scale: 1, 
              rotate: 0, 
              duration: 0.3, 
              ease: 'power2.in' 
            });
          };
          logoRef.current.addEventListener('mouseenter', handleMouseEnter);
          logoRef.current.addEventListener('mouseleave', handleMouseLeave);
        }
      }
    );

    // Company links animation
    companyLinksRef.current.forEach((link, index) => {
      if (!link) return;
      gsap.fromTo(
        link,
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.6, 
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: link,
            start: 'top 90%'
          },
          onStart: () => {
            // Hover animation for company links
            const handleMouseEnter = () => {
              gsap.to(link, { 
                x: 8, 
                color: '#543A14', // dark-choco
                duration: 0.3, 
                ease: 'power2.out' 
              });
              gsap.to(link, { 
                textDecoration: 'underline', 
                duration: 0.3 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(link, { 
                x: 0, 
                color: '#6B4F4F', // light-choco
                duration: 0.3, 
                ease: 'power2.in' 
              });
              gsap.to(link, { 
                textDecoration: 'none', 
                duration: 0.3 
              });
            };
            link.addEventListener('mouseenter', handleMouseEnter);
            link.addEventListener('mouseleave', handleMouseLeave);
          }
        }
      );
    });

    // Contact items animation
    contactItemsRef.current.forEach((item, index) => {
      if (!item) return;
      gsap.fromTo(
        item,
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.6, 
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%'
          },
          onStart: () => {
            // Hover animation for contact items
            const handleMouseEnter = () => {
              gsap.to(item, { 
                x: 4, 
                color: '#543A14', // dark-choco
                duration: 0.3, 
                ease: 'power2.out' 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(item, { 
                x: 0, 
                color: '#6B4F4F', // light-choco
                duration: 0.3, 
                ease: 'power2.in' 
              });
            };
            item.addEventListener('mouseenter', handleMouseEnter);
            item.addEventListener('mouseleave', handleMouseLeave);
          }
        }
      );
    });

    // Crafted link glow animation
    gsap.fromTo(
      craftedLinkRef.current,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: craftedLinkRef.current,
          start: 'top 90%'
        },
        onStart: () => {
          // Hover animation for crafted link
          const handleMouseEnter = () => {
            gsap.to(craftedLinkRef.current, { 
              color: '#22C55E', // green-500
              textShadow: '0 0 8px rgba(34, 197, 94, 0.8)',
              duration: 0.3, 
              ease: 'power2.out' 
            });
            gsap.to(craftedLinkRef.current, { 
              textDecoration: 'underline', 
              duration: 0.3 
            });
          };
          const handleMouseLeave = () => {
            gsap.to(craftedLinkRef.current, { 
              color: '#2563EB', // blue-600
              textShadow: 'none',
              duration: 0.3, 
              ease: 'power2.in' 
            });
            gsap.to(craftedLinkRef.current, { 
              textDecoration: 'none', 
              duration: 0.3 
            });
          };
          craftedLinkRef.current.addEventListener('mouseenter', handleMouseEnter);
          craftedLinkRef.current.addEventListener('mouseleave', handleMouseLeave);
        }
      }
    );
  }, []);

  return (
    <div>
      <div ref={containerRef} className={STYLES.container}>
        {/* LEFT - Footer */}
        <div>
          {/* <img src={assets.logo} className='mb-5 w-32' alt="HOK_Logo" /> */} {/* Your original comment preserved */}
          <img 
            ref={logoRef} 
            src="/#" 
            className={STYLES.logo} 
            alt="HOK_Logo" 
            onError={() => console.error('Failed to load logo image')}
          />
          <p className={STYLES.description}>{DESCRIPTION_TEXT}</p>
        </div>

        {/* MIDDLE - Footer */}
        <div>
          <p className={STYLES.companyTitle}>COMPANY</p>
          <ul className={STYLES.companyList}>
            {COMPANY_LINKS.map((link, index) => (
              <Link key={link.label} to={link.to}>
                <li 
                  ref={el => companyLinksRef.current[index] = el}
                  className={STYLES.companyLink}
                >
                  <link.icon /> {link.label}
                </li>
              </Link>
            ))}
          </ul>
        </div>

        {/* RIGHT - Footer */}
        <div>
          <p className={STYLES.contactTitle}>GET IN TOUCH</p>
          <ul className={STYLES.contactList}>
            {CONTACT_ITEMS.map((item, index) => (
              <li 
                key={item.label} 
                ref={el => contactItemsRef.current[index] = el}
                className={STYLES.contactItem}
              >
                <item.icon /> {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <hr className={STYLES.divider} />
        <p className={STYLES.copyright}>
          © {new Date().getFullYear()} Hooked On Cakes | All Rights Reserved.
          <br />
          Crafted with 💖 by{' '}
          <a ref={craftedLinkRef} href="#" className={STYLES.craftedLink}>
            FKodeLabs
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;