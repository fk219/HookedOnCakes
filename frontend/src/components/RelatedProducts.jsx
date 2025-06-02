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

  // If no related products, return null or a placeholder
  if (related.length === 0) {
    return null;
  }

  return (
    <div className="my-20">
      {/* Related Products - TITLE */}
      <div className="text-center text-2xl py-3">
        <Title text1={'RELATED'} text2={'Products'} />
      </div>

      {/* Related Products - GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 gap-y-5 place-items-center">
        {related.map((item) => (
          <ProductItem
            key={item._id}
            index={item._id}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
