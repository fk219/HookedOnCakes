import React, { useCallback, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome,
  FiUsers,
  FiPlus,
  FiSettings,
  FiLogOut,
  FiX,
  FiList,
  FiShoppingCart,
  FiBox,
  FiMail,
  FiExternalLink
} from 'react-icons/fi';
import { toast } from 'react-toastify';

const groups = [
  {
    label: 'Service',
    items: [
      { name: 'The counter', path: '/dashboard', icon: FiHome },
      { name: 'Orders', path: '/orders', icon: FiShoppingCart },
      { name: 'Email outbox', path: '/emails', icon: FiMail },
    ],
  },
  {
    label: 'Catalogue',
    items: [
      { name: 'Products', path: '/products', icon: FiList },
      { name: 'Add a product', path: '/products/add', icon: FiPlus },
      { name: 'Inventory', path: '/inventory', icon: FiBox },
    ],
  },
  {
    label: 'House',
    items: [
      { name: 'Customers', path: '/users', icon: FiUsers },
      { name: 'Settings', path: '/settings', icon: FiSettings },
    ],
  },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const closeRef = useRef(null);

  const close = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => {
      document.querySelector('[aria-controls="owner-navigation"]')?.focus();
    });
  }, [setIsOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  const handleLogout = () => {
    localStorage.removeItem('hoc_admin_token');
    toast.success('Logged out');
    navigate('/login');
  };

  const storefrontUrl =
    import.meta.env.VITE_STOREFRONT_URL || 'https://hookedoncakes.furqankhan.dev';

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="sidebar-scrim lg:hidden"
          aria-label="Close navigation"
          onClick={close}
        />
      )}

      <aside
        id="owner-navigation"
        aria-label="Owner navigation"
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[17.5rem] flex-col border-r border-[#f8e9d8]/10
          bakebook-sidebar transition-transform duration-300 ease-out
          lg:static lg:z-auto lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          ${isOpen ? '' : 'invisible lg:visible'}
        `}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#f8e9d8]/10 px-5 py-6">
          <NavLink to="/dashboard" className="block" onClick={close}>
            <span className="ledger-kicker text-warm-rose/80">Hooked on Cakes</span>
            <span className="mt-2 block font-serif text-[1.65rem] leading-none tracking-[-0.04em] text-[#f8e9d8]">
              The bake book
            </span>
            <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.16em] text-[#b39a8f]">
              Owner&apos;s ledger
            </span>
          </NavLink>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="rounded-full p-2 text-[#b39a8f] transition-colors hover:text-[#f8e9d8] lg:hidden"
            aria-label="Close navigation"
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Primary">
          {groups.map((group) => (
            <div key={group.label} className="mb-6 last:mb-0">
              <p className="ledger-kicker px-3 pb-2 text-[9px] text-[#f8e9d8]/35">{group.label}</p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={close}
                      className={({ isActive }) =>
                        `group flex min-h-11 items-center gap-3 border-l-2 px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'border-warm-rose bg-warm-rose/10 font-medium text-[#f4cf8a]'
                            : 'border-transparent text-[#b39a8f] hover:border-[#f8e9d8]/25 hover:bg-[#f8e9d8]/5 hover:text-[#f8e9d8]'
                        }`
                      }
                    >
                      <item.icon size={17} aria-hidden="true" />
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#f8e9d8]/10 px-3 py-4">
          <a
            href={storefrontUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-between gap-3 px-3 py-2.5 text-sm text-[#b39a8f] transition-colors hover:text-[#f8e9d8]"
          >
            View storefront
            <FiExternalLink size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-sm text-[#b39a8f] transition-colors hover:text-[#ff9aae]"
          >
            <FiLogOut size={17} aria-hidden="true" />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
