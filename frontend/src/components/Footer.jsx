import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="w-full bg-[#1c120a] text-[#FAF8F5]/70 mt-32">
      {/* Top decorative gold line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-[2.5fr_1fr_1fr_1.5fr] gap-12 md:gap-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <img
              src={assets.logo}
              className="w-36 brightness-0 invert opacity-80 hover:opacity-100 transition-opacity duration-500"
              alt="Hooked On Cakes"
            />
            <p className="text-sm font-light leading-relaxed text-[#FAF8F5]/50 max-w-xs">
              Bespoke couture cakes crafted for life's most exquisite celebrations. 
              Every creation is a handcrafted masterpiece.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4 mt-2">
              {[
                { label: 'Instagram', icon: '📸', href: '#' },
                { label: 'Facebook', icon: '💙', href: '#' },
                { label: 'WhatsApp', icon: '💬', href: '#' },
              ].map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-base hover:border-[#C9A96E]/50 hover:bg-white/5 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-7 text-[#C9A96E]">
              Navigate
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop', to: '/shop' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-sm font-light hover:text-[#FAF8F5] hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-[#C9A96E] transition-all duration-300" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Policies */}
          <div>
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-7 text-[#C9A96E]">
              Policies
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Privacy Policy', to: '/contact' },
                { label: 'Refund Policy', to: '/contact' },
                { label: 'Delivery Info', to: '/contact' },
                { label: 'FAQ', to: '/contact' },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-sm font-light hover:text-[#FAF8F5] hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-[#C9A96E] transition-all duration-300" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-7 text-[#C9A96E]">
              Get in Touch
            </div>
            <div className="flex flex-col gap-5">
              {[
                { icon: '✉', text: 'hookedoncakes@gmail.com' },
                { icon: '☎', text: '+91 12345 67890' },
                { icon: '📍', text: 'Mumbai, India' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-sm font-light">
                  <span className="text-[#C9A96E] mt-0.5">{icon}</span>
                  <span className="leading-relaxed">{text}</span>
                </div>
              ))}

              {/* Patisserie hours */}
              <div className="mt-2 border border-white/8 rounded-2xl p-4 bg-white/3">
                <p className="text-[10px] uppercase tracking-widest text-[#C9A96E] mb-3 font-semibold">Patisserie Hours</p>
                <div className="flex flex-col gap-1.5 text-sm font-light">
                  <div className="flex justify-between">
                    <span className="text-[#FAF8F5]/40">Mon – Sat</span>
                    <span>9 AM – 9 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#FAF8F5]/40">Sunday</span>
                    <span>10 AM – 6 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs font-light text-[#FAF8F5]/30">
            © {new Date().getFullYear()} Hooked On Cakes. All rights reserved.
          </p>
          <p className="text-xs font-light text-[#FAF8F5]/20 italic">
            Handcrafted with love · Baked fresh daily
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
