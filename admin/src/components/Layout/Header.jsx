import React from 'react';
import { FiMenu, FiUser, FiExternalLink } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header = ({ toggleSidebar, sidebarOpen }) => {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <header className="sticky top-0 z-30 border-b border-[#f8e9d8]/10 bakebook-topbar">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={sidebarOpen}
            aria-controls="owner-navigation"
            className="flex h-10 w-10 items-center justify-center border border-[#f8e9d8]/10 text-[#b39a8f] transition-colors hover:border-[#f8e9d8]/30 hover:text-[#f8e9d8] lg:hidden"
          >
            <FiMenu size={19} aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a7370]">
              Service ledger
            </p>
            <p className="truncate font-serif text-lg leading-tight text-[#f8e9d8]">{today}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="https://hookedoncakes.furqankhan.dev"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#b39a8f] transition-colors hover:text-[#f8e9d8] sm:inline-flex"
          >
            Storefront
            <FiExternalLink size={12} aria-hidden="true" />
          </a>

          <Link
            to="/settings"
            className="flex min-h-10 items-center gap-2 border border-[#f8e9d8]/10 px-2.5 text-[#b39a8f] transition-colors hover:border-[#e7b45e]/50 hover:text-[#f8e9d8]"
            aria-label="Owner settings"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-warm-rose text-[#160d0f]">
              <FiUser size={13} aria-hidden="true" />
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] sm:inline">
              Owner
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
