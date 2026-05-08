import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';

const OrderStatusChart = ({ orderStatusBreakdown = [] }) => {
  // Colors for different statuses
  const COLORS = {
    placed: '#fbbf24',      // yellow
    confirmed: '#3b82f6',   // blue
    baking: '#8b5cf6',      // purple
    out_for_delivery: '#f59e0b', // amber
    delivered: '#10b981',   // green
    cancelled: '#ef4444'    // red
  };

  // Format data for chart
  const chartData = orderStatusBreakdown.map(item => ({
    name: item._id.charAt(0).toUpperCase() + item._id.slice(1).replace(/_/g, ' '),
    value: item.count,
    color: COLORS[item._id] || '#6b7280'
  }));

  // If no data, show empty state
  if (chartData.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Order Status Breakdown
        </h3>
        <div className="h-48 flex items-center justify-center text-gray-500">
          No order data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Order Status Breakdown
      </h3>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend 
              verticalAlign="middle" 
              align="right"
              layout="vertical"
              iconType="circle"
              wrapperStyle={{ fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OrderStatusChart;
