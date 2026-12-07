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
  FiUser,
  FiShoppingBag,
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

  let owner = {};
  try {
    owner = JSON.parse(localStorage.getItem('hoc_admin_profile') || '{}');
  } catch {
    owner = {};
  }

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
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#f8e9d8]/10
          bakebook-sidebar transition-transform duration-300 ease-out
          lg:static lg:z-auto lg:h-[calc(100dvh-1.5rem)] lg:w-[244px] lg:translate-x-0
          lg:rounded-[28px] lg:border lg:border-[#f8e9d8]/10 lg:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.75)]
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          ${isOpen ? '' : 'invisible lg:visible'}
        `}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between gap-2 border-b border-[#f8e9d8]/10 px-4">
          <NavLink to="/dashboard" className="flex items-center gap-2.5" onClick={close}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#f4cf8a,#e7b45e)] text-[#160d0f] shadow-[0_10px_24px_-12px_rgba(231,180,94,0.8)]">
              <FiShoppingBag size={16} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-serif text-[20px] leading-none tracking-[-0.01em] text-[#f8e9d8]">
                Hooked on Cakes
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-[#f8e9d8]/50">
                Owner&apos;s ledger
              </span>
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
                        `group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'bg-[linear-gradient(135deg,#f4cf8a,#e7b45e)] font-semibold text-[#160d0f] shadow-[0_12px_30px_-16px_rgba(231,180,94,0.7)]'
                            : 'text-[#b39a8f] hover:bg-[#f8e9d8]/5 hover:text-[#f8e9d8]'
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
          <div className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f8e9d8]/10 text-[#f8e9d8]">
              <FiUser size={14} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-[#f8e9d8]">
                {owner.name || 'Owner'}
              </p>
              <p className="truncate text-[11px] text-[#f8e9d8]/55">
                {owner.email || 'Owner account'}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#e7b45e]/30 bg-[#e7b45e]/10 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[#e7b45e]">
              Owner
            </span>
          </div>
          <a
            href={storefrontUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-[#b39a8f] transition-colors hover:bg-[#f8e9d8]/5 hover:text-[#f8e9d8]"
          >
            View storefront
            <FiExternalLink size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#b39a8f] transition-colors hover:bg-[#f8e9d8]/5 hover:text-[#ff9aae]"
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
