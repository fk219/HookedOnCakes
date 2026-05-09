import React from 'react';
import { assets } from '../assets/assets';

const EmptyCart = ({ onStartShopping }) => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
    <img src={assets.empty_cart} alt="Empty Cart" className="w-64 mb-6" />
    <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
    <p className="mb-6 text-gray-600">
      Looks like you haven't added any items yet
    </p>
    <button
      onClick={onStartShopping}
      className="rounded-full border-2 border-dark-choco px-7 py-3 font-semibold text-dark-choco transition hover:bg-dark-choco hover:text-white active:scale-[0.98]"
    >
      Start Shopping
    </button>
  </div>
);

export default EmptyCart;
