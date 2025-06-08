import React from 'react';
import { NavLink } from 'react-router-dom'; // useNavigate is removed as logout logic is simplified
import {
  FiHome,
  FiUsers,
  FiPlus,
  FiSettings,
  FiLogOut,
  FiX,
  FiList,
  FiShoppingCart
} from 'react-icons/fi';
// Removed: gsap, useAuth, toast as they are no longer needed for a simpler UI

const Sidebar = ({ isOpen, setIsOpen }) => {

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: FiHome },
    { name: 'User Management', path: '/users', icon: FiUsers },
    { name: 'Add Product', path: '/products/add', icon: FiPlus },
    { name: 'View Products', path: '/products', icon: FiList },
    { name: 'Order Management', path: '/orders', icon: FiShoppingCart },
    { name: 'Settings', path: '/settings', icon: FiSettings },
  ];

  // Removed: useEffect hook for GSAP animation

  const handleLogout = () => {
    // Simplified logout handler - no actual logout logic here
    console.log('Logout clicked (functionality removed for simplicity)');
    // Removed: toast.success('Logged out successfully');
    // Removed: navigate('/login');
    setIsOpen(false); // Close sidebar on logout click
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white
        shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="sidebar-content h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-800">
              Cake Admin
            </h1>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="mr-3" size={20} />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <FiLogOut className="mr-3" size={20} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
