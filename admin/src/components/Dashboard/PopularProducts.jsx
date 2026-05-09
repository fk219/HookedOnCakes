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
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Popular Products
        </h3>
        <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 text-sm font-medium">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {displayProducts.slice(0, 5).map((product, index) => (
          <div key={product.name || index} className="flex items-center space-x-4">
            <img 
              src={product.image || product.productId?.image?.[0] || 'https://via.placeholder.com/100?text=No+Image'} 
              alt={product.name || product.productId?.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                {product.name || product.productId?.name || 'Unknown Product'}
              </h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {product.count || product.sales || 0} sales
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(product.revenue)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                #{index + 1}
              </span>
            </div>
          </div>
        ))}
        {displayProducts.length === 0 && (
          <p className="text-gray-500 text-center py-4">No product data available</p>
        )}
      </div>
    </div>
  );
};

export default PopularProducts;