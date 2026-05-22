import React from 'react';
import { FiMenu, FiBell, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom'; // Import Link for navigation

const Header = ({ toggleSidebar }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-ink/5 shadow-sm sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <button 
            onClick={toggleSidebar}
            className="mr-4 p-2 text-ink/60 hover:text-ink hover:bg-cream rounded-full transition-colors lg:hidden"
          >
            <FiMenu size={24} />
          </button>
          <h2 className="text-xl font-serif font-bold text-ink tracking-tight">
            Admin Panel
          </h2>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2.5 text-ink/60 hover:text-ink hover:bg-cream rounded-full transition-colors">
            <FiBell size={20} />
          </button>

          <div className="relative flex items-center space-x-2 group cursor-pointer py-1">
            <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center shadow-sm">
              <FiUser size={16} />
            </div>
            <span className="text-sm font-semibold text-ink/80 group-hover:text-ink transition-colors">Admin</span>

            {/* Dropdown content */}
            <div className="absolute right-0 top-full mt-2 w-44 bg-white/95 backdrop-blur-md border border-ink/5 rounded-2xl shadow-xl p-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out">
              <Link to="/settings" className="block px-3 py-2 text-sm text-ink/80 hover:text-ink hover:bg-cream transition-colors rounded-xl font-medium">
                Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
