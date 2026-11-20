import React from 'react';
import { Link } from 'react-router-dom';

const exploreLinks = [
  { label: 'Collection', to: '/shop' },
  { label: 'Atelier', to: '/#atelier' },
  { label: 'The House', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Footer = () => {
  return (
    <footer className="bg-cocoa-deep text-paper/70">
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="flex flex-col leading-none" aria-label="Hooked on Cakes home">
              <span className="font-serif text-3xl tracking-tight text-paper">
                Hooked <span className="italic text-honey">on</span> Cakes
              </span>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-paper/45">
                Couture patisserie · Mumbai
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
              Made-to-order cakes and small-batch patisserie. Commissions are confirmed by the studio before
              baking begins.
            </p>

            <a href="mailto:hookedoncakes@gmail.com" className="link-line mt-6 inline-block text-sm text-paper">
              hookedoncakes@gmail.com
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-honey">Explore</p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="link-line text-sm text-paper/70 hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-honey">The studio</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/60">
              <li>Mumbai, India</li>
              <li>Commissions only</li>
              <li>Allergens confirmed per order</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-paper/10 pt-6 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/35">
            © {new Date().getFullYear()} Hooked on Cakes
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/35">
            Made to order · Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
