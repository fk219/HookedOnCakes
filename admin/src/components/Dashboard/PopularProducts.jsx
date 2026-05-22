import React from 'react';

const PopularProducts = ({ products = [] }) => {
  // Use provided products or fallback to empty array
  const displayProducts = products.length > 0 ? products : [
    {
      name: 'No products yet',
      count: 0,
      revenue: 0,
      image: 'https://via.placeholder.com/100?text=No+Image'
    }
  ];

  // Format currency
  const formatCurrency = (value) => {
    return '₹' + (value || 0).toLocaleString('en-IN');
  };

  return (
    <div className="bg-[#FAF8F5]/80 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(217,160,91,0.03)] border border-[#EEDCC6]/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(217,160,91,0.06)]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-extrabold text-stone-900 font-serif">
          Popular Products
        </h3>
        <button className="text-amber-600 hover:text-amber-700 text-sm font-semibold tracking-wider uppercase text-xs">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {displayProducts.slice(0, 5).map((product, index) => (
          <div key={product.name || index} className="flex items-center space-x-4 p-2 rounded-xl hover:bg-[#FAF8F5] transition-colors duration-300">
            <img 
              src={product.image || product.productId?.image?.[0] || 'https://via.placeholder.com/100?text=No+Image'} 
              alt={product.name || product.productId?.name}
              className="w-12 h-12 rounded-lg object-cover shadow-sm border border-stone-100"
            />
            <div className="flex-1">
              <h4 className="text-sm font-bold text-stone-800">
                {product.name || product.productId?.name || 'Unknown Product'}
              </h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-stone-500 font-light">
                  {product.count || product.sales || 0} sales
                </span>
                <span className="text-sm font-semibold text-stone-900 font-serif">
                  {formatCurrency(product.revenue)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-stone-400">
                #{index + 1}
              </span>
            </div>
          </div>
        ))}
        {displayProducts.length === 0 && (
          <p className="text-stone-500 text-center py-4 font-light text-sm">No product data available</p>
        )}
      </div>
    </div>
  );
};

export default PopularProducts;