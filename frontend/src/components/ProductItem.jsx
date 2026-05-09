import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const imageUrl = Array.isArray(image) ? image[0] : image || assets.product_placeholder;

  return (
    <Link className="group block text-ink cursor-pointer product-card" to={`/product/${id}`}>
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-500 group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <img
          src={imageUrl}
          alt={name}
          className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="pt-4 pb-1">
        <h3 className="text-base font-medium tracking-tight text-ink mb-1">{name}</h3>
        <p className="text-sm font-semibold text-accent">
          {currency} {price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
