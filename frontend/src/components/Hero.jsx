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
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.fromTo(
        imageRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0 0)', duration: 0.9, ease: 'power3.inOut', delay: 0.15 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="container-editorial pb-14 pt-10 lg:pb-24 lg:pt-16" aria-labelledby="hero-title">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div ref={copyRef} className="lg:col-span-7 lg:pt-6">
          <p className="eyebrow">Patisserie No. 01 / Mumbai</p>

          <h1 id="hero-title" className="mt-6 max-w-[11ch] font-serif text-[clamp(3.6rem,9vw,8.2rem)] leading-[0.86] tracking-[-0.045em] text-ink">
            Couture,
            <span className="block italic text-honey">in layers.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Made-to-order cakes for celebrations that deserve their own lookbook. Choose the size, flavour,
            finish, and inscription. The studio does the rest.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#atelier" className="btn btn-primary">
              Commission a cake
            </a>
            <Link to="/shop" className="btn btn-outline">
              View the collection
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
            {['Made to order', 'Small batch', 'Mumbai'].map((item) => (
              <span key={item} className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="relative">
            <div ref={imageRef} className="overflow-hidden rounded-[2rem] bg-cocoa">
              <img
                src={optimizeImage(HERO_IMAGE, 1200)}
                alt="Dark chocolate truffle cake with a slice removed, finished with chocolate curls"
                width="1200"
                height="1200"
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <span className="joy-badge" aria-hidden="true">
              baked with joy
            </span>
            <figcaption className="flex items-start justify-between gap-4 border-b border-line py-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Signature No. 01 / Dark chocolate truffle
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-honey">Serves 8–10</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
