import React from 'react';

const PopularProducts = () => {
  const products = [
    {
      name: 'Chocolate Fudge Cake',
      sales: 156,
      revenue: '$2,340',
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
    },
    {
      name: 'Red Velvet Cupcakes',
      sales: 142,
      revenue: '$1,988',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
    },
    {
      name: 'Vanilla Birthday Cake',
      sales: 128,
      revenue: '$2,816',
      image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
    },
    {
      name: 'Strawberry Donuts',
      sales: 95,
      revenue: '$1,425',
      image: 'https://images.pexels.com/photos/2955819/pexels-photo-2955819.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1'
    }
  ];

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
        {products.map((product, index) => (
          <div key={product.name} className="flex items-center space-x-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                {product.name}
              </h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {product.sales} sales
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.revenue}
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
      </div>
    </div>
  );
};

export default PopularProducts;