import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  FiHome, 
  FiUsers, 
  FiPlus, 
  FiSettings, 
  FiLogOut,
  FiX,
  FiList,
  FiShoppingCart,
  FiBox
} from 'react-icons/fi';
import { toast } from 'react-toastify';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: FiHome },
    { name: 'User Management', path: '/users', icon: FiUsers },
    { name: 'Add Product', path: '/products/add', icon: FiPlus },
    { name: 'View Products', path: '/products', icon: FiList },
    { name: 'Order Management', path: '/orders', icon: FiShoppingCart },
    { name: 'Inventory', path: '/inventory', icon: FiBox },
    { name: 'Settings', path: '/settings', icon: FiSettings },
  ];

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo('.sidebar-content', 
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  const handleLogout = () => {
    localStorage.removeItem('hoc_admin_token');
    toast.success('Logged out successfully');
    window.location.href = '/login';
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
        border-r border-ink/5 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="sidebar-content h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-ink/5">
            <h1 className="text-xl font-serif font-extrabold text-ink tracking-tight">
              Hooked <span className="text-accent italic font-normal">on</span> Cakes
            </h1>
            <button 
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-ink/50 hover:text-ink transition-colors"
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
                  flex items-center py-3 text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'bg-accent/15 text-dark-choco border-l-4 border-accent font-semibold rounded-r-xl pl-3 shadow-[2px_2px_10px_rgba(217,160,91,0.03)]' 
                    : 'text-ink/70 hover:bg-cream hover:text-ink pl-4 rounded-lg'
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
          <div className="p-4 border-t border-ink/5">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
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