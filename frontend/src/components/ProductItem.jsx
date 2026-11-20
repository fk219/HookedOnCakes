import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { optimizeImage } from '../utils/images';

const ProductItem = ({
  id,
  image,
  name,
  price,
  category,
  isEggless,
  bestseller,
  large = false,
  priority = false,
}) => {
  const { currency } = useContext(ShopContext);
  const initialImage = Array.isArray(image) ? image[0] : image;
  const [imageSrc, setImageSrc] = useState(initialImage || assets.product_placeholder);

  const imageUrl = optimizeImage(imageSrc, large ? 1200 : 800);

  return (
    <Link className="group block" to={`/product/${id}`}>
      <div
        className={`relative overflow-hidden border border-line bg-paper-deep ${
          large ? 'aspect-[4/5]' : 'aspect-[3/4]'
        }`}
      >
        <img
          src={imageUrl}
          alt={name}
          width={large ? 1200 : 800}
          height={large ? 1500 : 1000}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onError={() => setImageSrc(assets.product_placeholder)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {(bestseller || isEggless) && (
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1">
            {bestseller && (
              <span className="bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
                Best seller
              </span>
            )}
            {isEggless && (
              <span className="bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-pistachio">
                Eggless
              </span>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-b border-line pb-4">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {category || 'Patisserie'}
          </p>
          <h3
            className={`mt-1 leading-tight text-ink transition-colors group-hover:text-honey ${
              large ? 'font-serif text-3xl sm:text-4xl' : 'font-serif text-2xl'
            }`}
          >
            {name}
          </h3>
        </div>
        <p className="shrink-0 pt-4 font-mono text-xs text-muted">
          {currency}
          {Number(price).toLocaleString('en-IN')}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
