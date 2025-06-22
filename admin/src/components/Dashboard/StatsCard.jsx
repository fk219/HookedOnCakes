import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatsCard = ({ title, value, change, changeType, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          <Icon className="text-white" size={24} />
        </div>
      </div>
      
      <div className="flex items-center mt-4">
        {changeType === 'increase' ? (
          <FiTrendingUp className="text-green-500 mr-1\" size={16} />
        ) : (
          <FiTrendingDown className="text-red-500 mr-1" size={16} />
        )}
        <span className={`text-sm font-medium ${
          changeType === 'increase' ? 'text-green-500' : 'text-red-500'
        }`}>
          {change}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
          from last month
        </span>
      </div>
    </div>
  );
};

export default StatsCard;