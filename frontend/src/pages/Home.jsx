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
      <Atelier />
      <Collection />
      <HouseStory />
      <FinalCta />
    </div>
  );
};

export default Home;
