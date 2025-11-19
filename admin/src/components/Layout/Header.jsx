import React from 'react';
import { FiMenu, FiBell, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom'; // Import Link for navigation

const Header = ({ toggleSidebar }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <button 
            onClick={toggleSidebar}
            className="mr-4 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 lg:hidden"
          >
            <FiMenu size={24} />
          </button>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Admin Dashboard
          </h2>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
            <FiBell size={20} />
          </button>

          <div className="relative flex items-center space-x-2 group"> {/* Added relative positioning */}
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <FiUser className="text-white" size={16} />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Admin</span>

            {/* Dropdown content */}
            <div className="absolute right-0 top-10 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out"> {/* Added absolute positioning, opacity, visibility, and transition */}
              <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                Settings
              </Link>
              {/* Add more dropdown links here */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
