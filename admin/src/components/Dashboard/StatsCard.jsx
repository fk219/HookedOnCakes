import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'bg-[#ff3f6f] text-white',
    green: 'bg-[#9bb27b] text-[#1a0f11]',
    purple: 'bg-[#e7b45e] text-[#1a0f11]',
    yellow: 'bg-[#ff7a45] text-white'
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
        <div className={`p-3.5 rounded-2xl shadow-inner ${colorClasses[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;