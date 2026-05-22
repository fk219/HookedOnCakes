import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { 
  FiUsers, 
  FiPackage, 
  FiShoppingCart, 
  FiDollarSign,
} from 'react-icons/fi';
import StatsCard from '../components/Dashboard/StatsCard';
import RecentOrders from '../components/Dashboard/RecentOrders';
import PopularProducts from '../components/Dashboard/PopularProducts';
import SalesChart from '../components/Dashboard/SalesChart';
import OrderStatusChart from '../components/Dashboard/OrderStatusChart';
import { api } from '../lib/api';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    gsap.fromTo('.dashboard-card', 
      { opacity: 0, y: 30, stagger: 0.1 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );

    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/api/admin/analytics');
      const data = response.data;

      if (data.success) {
        setAnalytics(data.analytics);
      } else {
        setError('Failed to load analytics');
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Format currency
  const formatCurrency = (value) => {
    return '₹' + (value || 0).toLocaleString('en-IN');
  };

  // Format number
  const formatNumber = (value) => {
    return (value || 0).toLocaleString('en-IN');
  };

  // Build stats from API data
  const stats = analytics ? [
    {
      title: 'Total Users',
      value: formatNumber(analytics.overview?.totalUsers),
      change: '+12%',
      changeType: 'increase',
      icon: FiUsers,
      color: 'blue'
    },
    {
      title: 'Total Products',
      value: formatNumber(analytics.overview?.totalProducts),
      change: '+3%',
      changeType: 'increase',
      icon: FiPackage,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: formatNumber(analytics.overview?.totalOrders),
      change: '+18%',
      changeType: 'increase',
      icon: FiShoppingCart,
      color: 'purple'
    },
    {
      title: 'Revenue',
      value: formatCurrency(analytics.overview?.totalRevenue),
      change: '+8%',
      changeType: 'increase',
      icon: FiDollarSign,
      color: 'yellow'
    }
  ] : [
    { title: 'Total Users', value: '-', change: '-', changeType: 'increase', icon: FiUsers, color: 'blue' },
    { title: 'Total Products', value: '-', change: '-', changeType: 'increase', icon: FiPackage, color: 'green' },
    { title: 'Total Orders', value: '-', change: '-', changeType: 'increase', icon: FiShoppingCart, color: 'purple' },
    { title: 'Revenue', value: '-', change: '-', changeType: 'increase', icon: FiDollarSign, color: 'yellow' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="dashboard-card bg-[#FAF8F5]/80 backdrop-blur-md rounded-2xl p-6 border border-[#EEDCC6]/50 shadow-[0_4px_20px_rgba(217,160,91,0.03)]">
        <h1 className="text-3xl font-extrabold text-stone-900 font-serif mb-2 tracking-tight">
          Bakery Operations Dashboard
        </h1>
        <p className="text-stone-600 font-light">
          Welcome back! Manage orders, monitor sales, and refine your artisan product selections.
        </p>
        {error && <p className="text-red-500 mt-2 font-medium">{error}</p>}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={stat.title} className="dashboard-card">
            <StatsCard {...stat} />
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <SalesChart salesTrend={analytics?.salesTrend || []} />
        </div>
        <div className="dashboard-card">
          <OrderStatusChart orderStatusBreakdown={analytics?.orderStatusBreakdown || []} />
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <RecentOrders orders={analytics?.recentOrders || []} />
        </div>
        <div className="dashboard-card">
          <PopularProducts products={analytics?.popularProducts || []} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
