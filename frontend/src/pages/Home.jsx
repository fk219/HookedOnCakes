import React from 'react';
import Hero from '../components/Hero';
import SeasonalSpecials from '../components/SeasonalSpecials';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';
import WhyChooseUs from '../components/WhyChooseUs';

function Home() {
  return (
    <div className="flex flex-col gap-8 sm:gap-16 pb-20">
      <Hero />
      <SeasonalSpecials />
      <BestSeller />
      <div className="bg-mist/30 py-10 my-10 rounded-[3rem] mx-4 sm:mx-8">
        <WhyChooseUs />
        <OurPolicy />
      </div>
      <NewsletterBox />
    </div>
  );
}

export default Home;
