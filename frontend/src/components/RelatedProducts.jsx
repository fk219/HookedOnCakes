import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const relatedProducts = products.filter(
        (item) => item.category === category && item.subCategory === subCategory
      );

      // Shuffle and take first 3 related products
      const shuffledRelated = relatedProducts
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      setRelated(shuffledRelated);
    }
  }, [products, category, subCategory]);

  if (related.length === 0) {
    return null;
  }

  return (
    <div className="mt-28 border-t border-ink/5 pt-16">
      {/* Title */}
      <div className="text-center mb-12">
        <Title text1={'You May'} text2={'Also Like'} />
        <p className="text-sm font-light text-ink/40 mt-3 tracking-wide">
          Selected from our bespoke collection
        </p>
      </div>

      {/* Grid — max 3 columns bespoke */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 max-w-7xl mx-auto">
        {related.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image || ''}
            isEggless={item.isEggless}
            bestseller={item.bestseller}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
