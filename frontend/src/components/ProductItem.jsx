import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const imageUrl = Array.isArray(image) ? image[0] : image || assets.product_placeholder;

  return (
    <Link className="group block text-ink cursor-pointer product-card" to={`/product/${id}`}>
      <div className="relative overflow-hidden rounded-3xl border border-ink/5 bg-mist/20 transition-all duration-500 group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] group-hover:-translate-y-2">
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-500 z-10"></div>
        
        <img
          src={imageUrl}
          alt={name}
          className="w-full aspect-[4/5] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Quick View / Hover Button indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20">
          <span className="bg-white/90 backdrop-blur-sm text-ink text-xs font-medium uppercase tracking-widest px-6 py-2.5 rounded-full shadow-lg">
            View Details
          </span>
        </div>
      </div>
      
      <div className="pt-5 pb-2 text-center">
        <h3 className="text-lg md:text-xl font-serif tracking-tight text-ink mb-1 group-hover:text-ink/70 transition-colors">{name}</h3>
        <p className="text-base font-medium text-ink/80">
          {currency} {price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
