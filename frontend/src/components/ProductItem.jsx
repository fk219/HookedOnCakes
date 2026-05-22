import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const ProductItem = ({ id, image, name, price, isEggless, bestseller }) => {
  const { currency } = useContext(ShopContext);
  const imageUrl = Array.isArray(image) ? image[0] : image || assets.product_placeholder;

  return (
    <Link className="group block text-ink cursor-pointer w-full" to={`/product/${id}`}>
      {/* Immersive Image Frame */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-ink/5 bg-[#FAF8F5] shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-500 group-hover:shadow-[0_24px_50px_rgba(38,28,20,0.06)] group-hover:-translate-y-3">
        
        {/* Floating Luxury Patisserie Ribbon Badges */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 z-20 pointer-events-none">
          {bestseller && (
            <span className="bg-[#FAF8F5]/90 backdrop-blur-md text-accent border border-accent/20 text-[9px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-sm">
              ★ Signature Best
            </span>
          )}
          {isEggless && (
            <span className="bg-[#FAF8F5]/90 backdrop-blur-md text-[#15803D] border border-[#15803D]/20 text-[9px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-ping"></span> Eggless
            </span>
          )}
        </div>

        {/* Ambient Dark Curtain Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        
        {/* The Product Artwork (Image) */}
        <div className="w-full aspect-[4/5] bg-mist/10 flex items-center justify-center overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-[1.2s] cubic-bezier(0.25, 1, 0.5, 1) group-hover:scale-[1.05]"
            loading="lazy"
          />
        </div>
        
        {/* Fine Floating CTA indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20">
          <span className="bg-[#261C14] text-[#FAF8F5] text-[10px] font-bold uppercase tracking-[0.25em] px-8 py-3 rounded-full shadow-lg">
            View Creation
          </span>
        </div>
      </div>
      
      {/* Large Bespoke Typographic Labels */}
      <div className="pt-6 pb-2 px-2 text-center sm:text-left flex flex-col items-center sm:items-start">
        <span className="text-[10px] uppercase tracking-[0.3em] text-ink/40 font-semibold mb-1.5">
          Signature Collection
        </span>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-light tracking-tight text-ink leading-tight mb-2 group-hover:text-accent transition-colors duration-300">
          {name}
        </h3>
        <p className="text-lg md:text-xl font-medium text-accent">
          {currency} {price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
