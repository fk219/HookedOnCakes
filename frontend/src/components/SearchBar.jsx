import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useLocation } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa'; // Importing React Icons

// Constants for styles
const STYLES = {
  container:
    'fixed left-1/2 top-20 z-30 w-[92%] max-w-3xl -translate-x-1/2 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.12)] backdrop-blur-md',
  searchWrapper: 'flex items-center gap-3',
  input: 'flex-1 outline-none bg-transparent text-sm text-slate-800 placeholder-slate-400',
  searchIcon: 'w-5 h-5 text-dark-choco',
  closeButton: 'rounded-full p-2 text-dark-choco transition hover:bg-cream/70 active:scale-95',
  closeIcon: 'w-5 h-5',
};

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/shop') {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location, showSearch]);

  return showSearch && visible ? (
    <div className={STYLES.container}>
      <div className={STYLES.searchWrapper}>
        <FaSearch className={STYLES.searchIcon} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={STYLES.input}
          type="text"
          placeholder="Search products…"
          autoFocus
        />
        <button
          type="button"
          onClick={() => setShowSearch(false)}
          className={STYLES.closeButton}
          aria-label="Close search"
        >
          <FaTimes className={STYLES.closeIcon} />
        </button>
      </div>
    </div>
  ) : null;
};

export default SearchBar;
