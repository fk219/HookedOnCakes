import React from 'react';
import Hero from '../components/Hero';
import SeasonalSpecials from '../components/SeasonalSpecials';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';
import WhyChooseUs from '../components/WhyChooseUs';

function Home() {
  return (
    <div className="">
      <Hero />
      <SeasonalSpecials />
      <BestSeller />
      <WhyChooseUs />
      <NewsletterBox />
      <OurPolicy />
    </div>
  );
}

export default Home;
