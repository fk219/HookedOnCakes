import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatsCard = ({ title, value, change, changeType, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'bg-amber-500', // Amber
    green: 'bg-emerald-600', // Premium Mint
    purple: 'bg-stone-700', // Deep Cocoa
    yellow: 'bg-amber-600' // Golden Caramel
  };

  return (
    <div className="bg-[#FAF8F5]/80 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(217,160,91,0.05)] border border-[#EEDCC6]/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(217,160,91,0.1)] hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-3xl font-extrabold text-stone-900 mt-1 font-serif">
            {value}
          </p>
        </div>
        <div className={`p-3.5 rounded-2xl shadow-inner ${colorClasses[color]} text-white`}>
          <Icon size={22} />
        </div>
      </div>
      
      <div className="flex items-center mt-4">
        {changeType === 'increase' ? (
          <FiTrendingUp className="text-emerald-600 mr-1" size={16} />
        ) : (
          <FiTrendingDown className="text-rose-500 mr-1" size={16} />
        )}
        <span className={`text-xs font-bold ${
          changeType === 'increase' ? 'text-emerald-600' : 'text-rose-500'
        }`}>
          {change}
        </span>
        <span className="text-xs text-stone-500 ml-1.5 font-light">
          from last month
        </span>
      </div>
    </div>
  );
};

export default StatsCard;