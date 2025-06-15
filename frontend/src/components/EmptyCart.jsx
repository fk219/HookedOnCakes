import React from 'react';

const EmptyCart = ({ onStartShopping }) => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
    <img src="/empty-cart.svg" alt="Empty Cart" className="w-64 mb-6" />
    <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
    <p className="mb-6 text-gray-600">
      Looks like you haven't added any items yet
    </p>
    <button
      onClick={onStartShopping}
      className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
    >
      Start Shopping
    </button>
  </div>
);

export default EmptyCart;
