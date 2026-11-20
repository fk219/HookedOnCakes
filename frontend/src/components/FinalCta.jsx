import React from 'react';
import { Link } from 'react-router-dom';

const FinalCta = () => {
  return (
    <section className="bg-cocoa py-20 text-paper lg:py-28">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-honey">Commissions</p>
            <h2 className="mt-5 max-w-[14ch] font-serif text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.04em]">
              Have a celebration in mind?
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
              Tell us the date, the room, and the feeling. We will build the cake around it.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a href="#atelier" className="btn bg-paper text-ink hover:bg-paper-deep">
              Start a commission
            </a>
            <Link to="/contact" className="btn border border-paper/30 text-paper hover:border-paper">
              Contact the studio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
