import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="mt-20 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-ink/5 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-8 py-12 sm:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 text-sm">
            <div>
              <img src={assets.logo} className="mb-6 w-32 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500" alt="Hooked On Cakes" />
              <p className="w-full md:w-4/5 text-ink/60 leading-relaxed font-light">
                Handcrafted cakes and desserts, baked fresh and made for celebrations.
              </p>
            </div>

            <div>
              <div className="text-xs font-bold tracking-widest uppercase mb-6 text-ink">PAGES</div>
              <div className="flex flex-col gap-4 text-ink/70">
                <Link className="flex items-center gap-3 hover:text-ink hover:translate-x-1 transition-all duration-300 font-light" to="/">Home</Link>
                <Link className="flex items-center gap-3 hover:text-ink hover:translate-x-1 transition-all duration-300 font-light" to="/shop">Shop</Link>
                <Link className="flex items-center gap-3 hover:text-ink hover:translate-x-1 transition-all duration-300 font-light" to="/about">About</Link>
                <Link className="flex items-center gap-3 hover:text-ink hover:translate-x-1 transition-all duration-300 font-light" to="/contact">Contact</Link>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold tracking-widest uppercase mb-6 text-ink">CONTACT</div>
              <div className="flex flex-col gap-4 text-ink/70">
                <div className="flex items-center gap-3 font-light">hookedoncakes@gmail.com</div>
                <div className="flex items-center gap-3 font-light">+91 12345 67890</div>
                <div className="flex items-center gap-3 font-light">Mumbai, India</div>
              </div>
            </div>
          </div>

          <div className="border-t border-ink/10 mt-12 pt-8 text-xs text-center text-ink/40 font-light">
            © {new Date().getFullYear()} Hooked On Cakes. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
