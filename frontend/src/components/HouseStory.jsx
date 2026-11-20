import React from 'react';
import { Link } from 'react-router-dom';

const NOTES = [
  {
    title: 'Made to order',
    text: 'Every cake is baked after the order is confirmed. Nothing is pre-made for the shelf.',
  },
  {
    title: 'One studio',
    text: 'Based in Mumbai, working with a small team on a limited number of commissions each week.',
  },
  {
    title: 'Allergens, confirmed',
    text: 'Allergen details and the final serving size are confirmed with every commission.',
  },
];

const HouseStory = () => {
  return (
    <section className="border-t border-line bg-paper-deep/40 py-20 lg:py-28" aria-labelledby="house-title">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">The House</p>
          <h2
            id="house-title"
            className="mt-5 max-w-[12ch] font-serif text-[clamp(2.6rem,4.5vw,4.6rem)] leading-[0.95] tracking-[-0.035em] text-ink"
          >
            A cake should be made for the room it enters.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Not pulled from a freezer and decorated at the last minute. The size, flavour, and finish are chosen
            first; the cake is built around that decision.
          </p>
          <Link to="/about" className="link-line mt-8 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
            Read the house story
          </Link>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="border-t border-line">
            {NOTES.map((note, index) => (
              <div key={note.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                <span className="font-mono text-[10px] tracking-[0.16em] text-honey">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-ink">{note.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{note.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HouseStory;
