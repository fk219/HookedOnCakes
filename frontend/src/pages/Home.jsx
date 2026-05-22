import React from 'react';
import Hero from '../components/Hero';
import SeasonalSpecials from '../components/SeasonalSpecials';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';
import WhyChooseUs from '../components/WhyChooseUs';

function Home() {
  return (
    <div className="flex flex-col pb-28 bg-[#FAF8F5]">
      {/* Cinematic Full-Bleed Hero */}
      <Hero />

      {/* Seasonal & Best Seller Shelves */}
      <SeasonalSpecials />
      <BestSeller />

      {/* Unified Luxury Brand Grid Section */}
      <div className="bg-mist/30 border-y border-ink/5 py-16 my-24 w-full">
        <WhyChooseUs />
        <div className="max-w-6xl mx-auto border-t border-ink/5 my-8 opacity-60"></div>
        <OurPolicy />
      </div>

      {/* Newsletter */}
      <NewsletterBox />
    </div>
  );
}

export default Home;
