import { React, useContext, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { FaSearch, FaUser, FaShoppingCart, FaBars, FaHome, FaShoppingBag, FaInfoCircle, FaPhone, FaArrowLeft, FaUserCircle, FaBox, FaSignOutAlt } from 'react-icons/fa';
// import { assets } from '../assets/assets'
// Constants for styles (kept simple)
const STYLES = {
  container: 'w-[90%] flex items-center justify-between px-6 py-1 font-medium border rounded-full fixed left-1/2 top-3 -translate-x-1/2 bg-white shadow-xl z-40 transition-all duration-300 hover:shadow-2xl',
  logo: 'w-36 h-11 transition-transform duration-300 hover:scale-105',
  navList: 'hidden sm:flex gap-5 text-sm text-gray-700',
  navLink: 'flex flex-col gap-1 items-center transition-all duration-300 hover:text-light-choco hover:scale-105 relative group',
  navHr: 'hidden h-[1.5px] w-1/2 border-none bg-gray-700 transition-all duration-300 group-hover:w-full',
  rightSection: 'flex items-center gap-4 sm:gap-8',
  icon: 'w-5 h-5 sm:w-6 sm:h-6 cursor-pointer fill-dark-choco transition-all duration-300 hover:fill-dark-choco/80 hover:scale-110 hover:rotate-12 active:fill-dark-choco/60 active:scale-95',
  cartCount: 'absolute right-[-8px] bottom-[-10px] w-4 text-center leading-4 bg-dark-choco text-white aspect-square rounded-full text-[10px] border border-white animate-pulse',
  // Fullscreen sidebar with interactive elements - FIXED
  sidebar: 'fixed inset-0 h-screen w-screen z-50 transition-all duration-300 ease-out',
  sidebarContent: 'h-full w-full bg-gray-50 flex flex-col',
  sidebarBack: 'flex items-center gap-4 p-4 cursor-pointer transition-all duration-200 hover:bg-dark-choco/2',
  // Interactive sidebar link
  sidebarLink: 'py-4 px-6 border-b border-gray-100 flex items-center gap-4 transition-all duration-200 relative overflow-hidden hover:bg-gray-100 hover:translate-x-2',
};
function Navbar() {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);
  return (
    <div className={STYLES.container}>
      {/* LEFT - Image */}
      <Link to="/">
        {/* <img src={assets.logo} alt="HOC Logo" /> */} {/* Your original comment preserved */}
        <img src="/#" className={STYLES.logo} alt="HOCLogo" />
      </Link>
      {/* MIDDLE - Navigation Links */}
      <ul className={STYLES.navList}>
        <NavLink to="/" className={STYLES.navLink}>
          <p>HOME</p>
          <hr className={STYLES.navHr} />
        </NavLink>
        <NavLink to="/shop" className={STYLES.navLink}>
          <p>SHOP</p>
          <hr className={STYLES.navHr} />
        </NavLink>
        <NavLink to="/about" className={STYLES.navLink}>
          <p>ABOUT</p>
          <hr className={STYLES.navHr} />
        </NavLink>
        <NavLink to="/contact" className={STYLES.navLink}>
          <p>CONTACT</p>
          <hr className={STYLES.navHr} />
        </NavLink>
      </ul>
      {/* RIGHT - Search, Cart, Login */}
      <div className={STYLES.rightSection}>
        {/* Search ICON */}
        <FaSearch
          onClick={() => setShowSearch(true)}
          className={STYLES.icon}
        />
        {/* Profile ICON with DropDown */}
        <div className="group relative">
          <Link to="/login">
            {/* <img className="w-5 cursor-pointer" src="{assets.profile_icon}" alt="ProfileIcon" /> */}
            <FaUser className={STYLES.icon} />
          </Link>
          <div className="group-hover:block hidden absolute dropdown-menu right-3 pt-2">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
              <p className="cursor-pointer hover:text-black border-b flex items-center gap-2">
                <FaUserCircle /> My Profile
              </p>
              <p className="cursor-pointer hover:text-black border-b flex items-center gap-2">
                <FaBox /> Orders
              </p>
              <p className="cursor-pointer hover:text-black border-b flex items-center gap-2">
                <FaSignOutAlt /> Log Out
              </p>
            </div>
          </div>
        </div>
        {/* Cart ICON */}
        <Link to="/cart" className="relative">
          {/* <img src={assets.profile_icon} className='w-5 min-w-5' alt="CartIcon" /> */}
          <FaShoppingCart className={STYLES.icon} />
          <p className={STYLES.cartCount}>{getCartCount()}</p>
        </Link>
        {/* Hamburger ICON */}
        {/* <img onClick={()=>setVisible(true)} className='w-5 cursor-pointer sm:hidden' src={assets.menu_icon} alt="MenuIcon"/> */}
        <FaBars
          onClick={() => setVisible(true)}
          className={`${STYLES.icon} sm:hidden`}
        />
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