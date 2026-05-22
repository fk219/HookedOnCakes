import { React, useContext, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { FaSearch, FaUser, FaShoppingCart, FaBars, FaHome, FaShoppingBag, FaInfoCircle, FaPhone, FaArrowLeft, FaUserCircle, FaBox, FaSignOutAlt } from 'react-icons/fa';
import { assets } from '../assets/assets';
// Constants for styles (kept simple)
const STYLES = {
  container: 'fixed left-1/2 top-6 -translate-x-1/2 z-40 w-[95%] max-w-[1400px] rounded-full border border-white/20 bg-white/60 px-8 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-xl transition-all duration-300 hover:bg-white/80 flex items-center justify-between',
  logo: 'h-8 w-auto transition-transform duration-300 hover:scale-[1.02]',
  navList: 'hidden sm:flex items-center gap-1 text-sm font-medium text-ink/70',
  navLinkBase: 'px-4 py-2 rounded-full transition-all duration-300',
  rightSection: 'flex items-center gap-1 sm:gap-2',
  iconBtn: 'rounded-full p-2.5 transition-colors hover:bg-ink/5 active:scale-95 text-ink',
  icon: 'h-4 w-4 sm:h-5 sm:w-5',
  cartCount: 'absolute -right-0 -bottom-0 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-ink text-white rounded-full text-[10px] font-medium shadow-sm border-2 border-white',
  // Fullscreen sidebar with interactive elements
  sidebar: 'fixed inset-0 h-screen w-screen z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
  sidebarContent: 'h-full w-full bg-white/95 backdrop-blur-xl flex flex-col',
  sidebarBack: 'flex items-center gap-3 p-6 cursor-pointer transition-all duration-300 hover:opacity-70 text-ink',
  // Interactive sidebar link
  sidebarLink: 'py-5 px-8 text-2xl font-serif tracking-tight flex items-center gap-6 transition-all duration-500 relative overflow-hidden hover:bg-ink/5 hover:translate-x-2',
};
function Navbar() {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, backendStatus, token, setAuthToken, navigate } = useContext(ShopContext);
  const statusColor =
    backendStatus === 'online'
      ? 'bg-green-500'
      : backendStatus === 'offline'
        ? 'bg-red-500'
        : 'bg-gray-400';
  return (
    <div className={STYLES.container}>
      {/* LEFT - Image */}
      <Link to="/">
        {/* <img src={assets.logo} alt="HOC Logo" /> */} {/* Your original comment preserved */}
        <img src={assets.logo} className={STYLES.logo} alt="HOCLogo" />
      </Link>
      {/* MIDDLE - Navigation Links */}
      <ul className={STYLES.navList}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${STYLES.navLinkBase} ${isActive ? 'bg-ink text-white shadow-sm' : 'hover:bg-ink/5 hover:text-ink'}`
          }
        >
          HOME
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `${STYLES.navLinkBase} ${isActive ? 'bg-ink text-white shadow-sm' : 'hover:bg-ink/5 hover:text-ink'}`
          }
        >
          SHOP
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `${STYLES.navLinkBase} ${isActive ? 'bg-ink text-white shadow-sm' : 'hover:bg-ink/5 hover:text-ink'}`
          }
        >
          ABOUT
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `${STYLES.navLinkBase} ${isActive ? 'bg-ink text-white shadow-sm' : 'hover:bg-ink/5 hover:text-ink'}`
          }
        >
          CONTACT
        </NavLink>
      </ul>
      {/* RIGHT - Search, Cart, Login */}
      <div className={STYLES.rightSection}>
        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
          <span className={`h-2 w-2 rounded-full ${statusColor}`} />
          <span>{backendStatus === 'online' ? 'Backend Online' : backendStatus === 'offline' ? 'Backend Offline' : 'Backend'}</span>
        </div>
        {/* Search ICON */}
        <button type="button" onClick={() => setShowSearch(true)} className={STYLES.iconBtn} aria-label="Search">
          <FaSearch className={STYLES.icon} />
        </button>
        {/* Profile ICON with DropDown */}
        <div className="group relative">
          <Link to={token ? '/profile' : '/login'}>
            {/* <img className="w-5 cursor-pointer" src="{assets.profile_icon}" alt="ProfileIcon" /> */}
            <div className={STYLES.iconBtn} aria-label="Account">
              <FaUser className={STYLES.icon} />
            </div>
          </Link>
          {token ? (
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-2">
              <div className="flex flex-col gap-1 w-44 p-2 bg-white/90 backdrop-blur-md border border-white/60 shadow-lg rounded-2xl text-slate-700">
                <button
                  type="button"
                  onClick={() => navigate('/profile')}
                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-cream/70 transition text-left"
                >
                  <FaUserCircle /> My Profile
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/orders')}
                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-cream/70 transition text-left"
                >
                  <FaBox /> Orders
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthToken('');
                    navigate('/login');
                  }}
                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-cream/70 transition text-left"
                >
                  <FaSignOutAlt /> Log Out
                </button>
              </div>
            </div>
          ) : null}
        </div>
        {/* Cart ICON */}
        <Link to="/cart" className="relative">
          {/* <img src={assets.profile_icon} className='w-5 min-w-5' alt="CartIcon" /> */}
          <div className={STYLES.iconBtn} aria-label="Cart">
            <FaShoppingCart className={STYLES.icon} />
          </div>
          <p className={STYLES.cartCount}>{getCartCount()}</p>
        </Link>
        {/* Hamburger ICON */}
        {/* <img onClick={()=>setVisible(true)} className='w-5 cursor-pointer sm:hidden' src={assets.menu_icon} alt="MenuIcon"/> */}
        <button type="button" onClick={() => setVisible(true)} className={`${STYLES.iconBtn} sm:hidden`} aria-label="Menu">
          <FaBars className={STYLES.icon} />
        </button>
      </div>
      {/* Fullscreen SideBar Menu for MOBILE - FIXED */}
      <div 
        className={`${STYLES.sidebar} ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className={`${STYLES.sidebarContent} ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Back Button */}
          <div
            onClick={() => setVisible(false)}
            className={`${STYLES.sidebarBack} sticky top-0 z-10 bg-dark-choco text-white`}
          >
            <FaArrowLeft className="h-4" />
            <p className="font-medium">Back</p>
          </div>
          {/* NavLinks with interactive hover effects */}
          <div className="flex-1 overflow-y-auto">
            <NavLink
              onClick={() => setVisible(false)}
              className={({isActive}) => 
                `${STYLES.sidebarLink} 
                ${isActive ? 'bg-dark-choco/10 text-dark-choco font-medium' : 'text-gray-700'}
                group`
              }
              to="/"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-dark-choco/10 text-dark-choco group-hover:bg-dark-choco group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  <FaHome />
                </div>
                <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">HOME</span>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-dark-choco group-hover:w-full transition-all duration-300"></div>
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className={({isActive}) => 
                `${STYLES.sidebarLink} 
                ${isActive ? 'bg-dark-choco/10 text-dark-choco font-medium' : 'text-gray-700'}
                group`
              }
              to="/shop"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-dark-choco/10 text-dark-choco group-hover:bg-dark-choco group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  <FaShoppingBag />
                </div>
                <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">SHOP</span>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-dark-choco group-hover:w-full transition-all duration-300"></div>
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className={({isActive}) => 
                `${STYLES.sidebarLink} 
                ${isActive ? 'bg-dark-choco/10 text-dark-choco font-medium' : 'text-gray-700'}
                group`
              }
              to="/about"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-dark-choco/10 text-dark-choco group-hover:bg-dark-choco group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  <FaInfoCircle />
                </div>
                <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">ABOUT</span>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-dark-choco group-hover:w-full transition-all duration-300"></div>
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className={({isActive}) => 
                `${STYLES.sidebarLink} 
                ${isActive ? 'bg-dark-choco/10 text-dark-choco font-medium' : 'text-gray-700'}
                group`
              }
              to="/contact"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-dark-choco/10 text-dark-choco group-hover:bg-dark-choco group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  <FaPhone />
                </div>
                <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">CONTACT</span>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-dark-choco group-hover:w-full transition-all duration-300"></div>
            </NavLink>
          </div>
          {/* Footer section */}
          <div className="mt-auto p-6 text-center text-gray-500 text-sm">
            <p>© 2025 HOC Shop</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
