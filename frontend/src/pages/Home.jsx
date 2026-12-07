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
      <div className="midnight-strip" aria-hidden="true">
        <div className="midnight-strip-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <React.Fragment key={index}>
              <span>Midnight commissions</span>
              <i>✺</i>
              <span>Baked after order</span>
              <i>✺</i>
              <span>Small batch / Mumbai</span>
              <i>✺</i>
              <span>Couture patisserie</span>
              <i>✺</i>
              <span>No freezer shortcuts</span>
              <i>✺</i>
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
