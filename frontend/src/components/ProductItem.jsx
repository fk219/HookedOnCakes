import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

// const ProductItem = ({id, image, name, price}) => {
const ProductItem = ({ id, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link className="text-gray-700 cursor-pointer product-card" to={`/product/${id}`}>
      <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
        {/* <img src={image[0]} alt="CakeImg" className='hover:scale-110 transition ease-in-out' /> */}
        <img
          src="/#"
          alt="CakeImg"
          className="w-full h-48 object-cover image-hover"
        />
      </div>
      <div className="pt-3 pb-1 text-sm font-medium fade-in">{name}</div>
      <p className="text-sm font-semibold text-dark-choco">
        {currency} {price}
      </p>
    </Link>
  );
};

export default ProductItem;
