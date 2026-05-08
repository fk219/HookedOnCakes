import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const SalesChart = ({ salesTrend = [] }) => {
  // Format data for chart
  const chartData = salesTrend.map(day => ({
    date: day.date,
    revenue: day.revenue || 0,
    orders: day.orders || 0
  }));

  // If no data, show sample data
  const displayData = chartData.length > 0 ? chartData : [
    { date: 'Mon', revenue: 0, orders: 0 },
    { date: 'Tue', revenue: 0, orders: 0 },
    { date: 'Wed', revenue: 0, orders: 0 },
    { date: 'Thu', revenue: 0, orders: 0 },
    { date: 'Fri', revenue: 0, orders: 0 },
    { date: 'Sat', revenue: 0, orders: 0 },
    { date: 'Sun', revenue: 0, orders: 0 }
  ];

  const formatCurrency = (value) => {
    return '₹' + value.toLocaleString('en-IN');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Sales Trend (7 Days)
        </h3>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={displayData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#543A14" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#543A14" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              tickFormatter={(value) => `₹${value/1000}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value) => [formatCurrency(value), 'Revenue']}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#543A14" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
