import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaSearch, FaShoppingBag, FaTimes, FaUser } from 'react-icons/fa';
import { ShopContext } from '../context/ShopContext';

const navItems = [
  { label: 'Collection', to: '/shop' },
  { label: 'Atelier', to: '/#atelier' },
  { label: 'The House', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const { getCartCount, setShowSearch, token, navigate } = useContext(ShopContext);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const dialog = menuRef.current;
    if (!dialog) return undefined;

    if (menuOpen) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const openSearch = () => {
    setShowSearch(true);
    if (location.pathname !== '/shop') navigate('/shop');
  };

  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-xl">
      <div className="announcement-bar py-2 text-center">
        <strong>Midnight commissions</strong> · Mumbai studio
      </div>
      <div className="container-editorial">
        <div className="flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-6">
          <Link to="/" className="group flex min-w-0 shrink-0 flex-col leading-none" aria-label="Hooked on Cakes home">
            <span className="font-serif text-xl tracking-tight text-ink sm:text-2xl lg:text-[1.7rem]">
              Hooked <span className="italic text-berry">on</span> Cakes
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.22em] text-muted sm:block">
              Couture patisserie · Mumbai
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `link-line font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-berry' : 'text-muted hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-0 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-berry sm:h-11 sm:w-11"
              aria-label="Search the collection"
            >
              <FaSearch className="h-4 w-4" />
            </button>

            <Link
              to={token ? '/profile' : '/login'}
              className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-berry sm:h-11 sm:w-11"
              aria-label={token ? 'Your account' : 'Sign in'}
            >
              <FaUser className="h-4 w-4" />
            </Link>

            <Link
              to="/cart"
              className="relative flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-berry sm:h-11 sm:w-11"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <FaShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-berry px-1 font-mono text-[9px] text-paper">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-berry sm:h-11 sm:w-11 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <FaBars className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        className="m-0 h-full w-full max-w-none border-0 bg-paper p-0 text-ink backdrop:bg-paper lg:hidden"
      >
        <div className="flex h-full flex-col bg-paper">
          <div className="container-editorial flex h-16 items-center justify-between border-b border-line">
            <span className="font-serif text-2xl tracking-tight">
              Hooked <span className="italic text-berry">on</span> Cakes
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center text-ink"
              aria-label="Close menu"
            >
              <FaTimes className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="container-editorial flex flex-1 flex-col justify-center gap-2 py-10">
            {navItems.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-baseline gap-4 border-b border-line py-5 font-serif text-4xl tracking-tight text-ink transition-colors hover:text-berry sm:text-5xl"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="container-editorial border-t border-line py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Made to order · Mumbai</p>
            <a className="link-line mt-3 inline-block text-sm" href="mailto:hookedoncakes@gmail.com">
              hookedoncakes@gmail.com
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
