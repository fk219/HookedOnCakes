import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Atelier from '../components/atelier/Atelier';
import Collection from '../components/Collection';
import HouseStory from '../components/HouseStory';
import FinalCta from '../components/FinalCta';

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash !== '#atelier') return undefined;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById('atelier');
      if (!target) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="bg-paper">
      <Hero />
      <div className="joy-marquee" aria-hidden="true">
        <div className="joy-marquee-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <React.Fragment key={index}>
              <span>baked with joy</span>
              <i>✦</i>
              <span>small batch</span>
              <i>✦</i>
              <span>real butter</span>
              <i>✦</i>
              <span>mumbai studio</span>
              <i>✦</i>
              <span>edible flowers</span>
              <i>✦</i>
              <span>made to order</span>
              <i>✦</i>
            </React.Fragment>
          ))}
        </div>
      </div>
      <Atelier />
      <Collection />
      <HouseStory />
      <FinalCta />
    </div>
  );
};

export default Home;
