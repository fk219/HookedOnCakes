import React from 'react';
import { FiMenu, FiUser, FiExternalLink } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

const titles = [
  ['/dashboard', 'Dashboard'],
  ['/orders', 'Orders'],
  ['/products', 'Products'],
  ['/inventory', 'Inventory'],
  ['/emails', 'Email outbox'],
  ['/users', 'Customers'],
  ['/settings', 'Settings'],
];

const Header = ({ toggleSidebar, sidebarOpen }) => {
  const { pathname } = useLocation();
  const title = titles.find(([path]) => pathname.startsWith(path))?.[1] || 'Dashboard';

  return (
    <header className="bakebook-topbar glass-bar sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#f8e9d8]/10 px-4 lg:px-7">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={sidebarOpen}
          aria-controls="owner-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--bb-muted)] transition-colors hover:bg-[var(--bb-line-soft)] hover:text-[var(--bb-ink)] lg:hidden"
        >
          <FiMenu size={19} aria-hidden="true" />
        </button>
        <p className="truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--bb-ink)] sm:text-base">
          {title}
        </p>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <a
          href="https://hookedoncakes.furqankhan.dev"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-xl px-3 py-2 text-[12px] text-[var(--bb-muted)] transition-colors hover:bg-[var(--bb-line-soft)] hover:text-[var(--bb-ink)] sm:inline-flex"
        >
          Storefront
          <FiExternalLink size={12} aria-hidden="true" />
        </a>

        <Link
          to="/settings"
          className="flex items-center gap-2 rounded-full border border-[var(--bb-line)] bg-[var(--bb-line-soft)] p-1 pr-3 transition-colors hover:border-[var(--bb-honey)]/40"
          aria-label="Owner settings"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bb-line-soft)] text-[var(--bb-honey)]">
            <FiUser size={14} aria-hidden="true" />
          </span>
          <span className="hidden text-[13px] font-medium text-[var(--bb-ink)] sm:inline">Owner</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
