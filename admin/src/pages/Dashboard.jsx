import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { 
  FiUsers, 
  FiPackage, 
  FiShoppingCart, 
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown
} from 'react-icons/fi';
import StatsCard from '../components/Dashboard/StatsCard';
import RecentOrders from '../components/Dashboard/RecentOrders';
import PopularProducts from '../components/Dashboard/PopularProducts';

const Dashboard = () => {
  useEffect(() => {
    gsap.fromTo('.dashboard-card', 
      { opacity: 0, y: 30, stagger: 0.1 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      change: '+12%',
      changeType: 'increase',
      icon: FiUsers,
      color: 'blue'
    },
    {
      title: 'Total Products',
      value: '147',
      change: '+3%',
      changeType: 'increase',
      icon: FiPackage,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: '1,825',
      change: '+18%',
      changeType: 'increase',
      icon: FiShoppingCart,
      color: 'purple'
    },
    {
      title: 'Revenue',
      value: '$45,231',
      change: '-2%',
      changeType: 'decrease',
      icon: FiDollarSign,
      color: 'yellow'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-card">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your cake store.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={stat.title} className="dashboard-card">
            <StatsCard {...stat} />
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <RecentOrders />
        </div>
        <div className="dashboard-card">
          <PopularProducts />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;