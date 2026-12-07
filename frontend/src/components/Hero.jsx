import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { optimizeImage } from '../utils/images';

const HERO_IMAGE =
  'https://res.cloudinary.com/djbqlocu0/image/upload/v1763578012/hooked-on-cakes/fvrjnggvzqadtpz5uy1e.png';

const Hero = () => {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(copyRef.current?.children ?? [], {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
      });

      gsap.fromTo(
        imageRef.current,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.2 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="midnight-hero" aria-labelledby="hero-title">
      <div className="container-editorial hero-grid">
        <div ref={copyRef}>
          <p className="eyebrow">Midnight patisserie / Mumbai</p>
          <span className="hero-kicker">December commissions open</span>

          <h1 id="hero-title" className="hero-title">
            Cake,
            <em>after dark.</em>
          </h1>

          <p className="hero-lede">
            Couture cakes for the hour when the room gets quieter and the candles come out.
            Choose the size, crumb, finish, and inscription. The studio builds the rest around
            your night.
          </p>

          <div className="hero-actions">
            <a href="#atelier" className="btn btn-primary">
              Commission a cake
            </a>
            <Link to="/shop" className="btn btn-outline">
              Enter the collection
            </Link>
          </div>

          <div className="hero-notes">
            <span>Baked after order</span>
            <span>Small batch</span>
            <span>Mumbai studio</span>
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-seal">HOC<br />No. 01<br />Midnight</span>
          <div ref={imageRef} className="hero-arch">
            <img
              src={optimizeImage(HERO_IMAGE, 1200)}
              alt="Dark chocolate truffle cake with a slice removed, finished with chocolate curls"
              width="1200"
              height="1200"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero-caption">
            <span>Signature No. 01 / dark chocolate truffle</span>
            <strong>Serves 8–10</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
