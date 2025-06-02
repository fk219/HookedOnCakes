import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useLocation } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa'; // Importing React Icons

// Constants for styles
const STYLES = {
  container: 'border-t border-b bg-gray-50 text-center mt-[9vh] transition-all duration-300 ease-in-out',
  searchWrapper: 'inline-flex items-center justify-center border border-dark-choco px-5 py-2 my-4 mx-3 rounded-full w-3/4 sm:w-1/2 transition-all duration-300 ease-in-out hover:border-dark-choco hover:shadow-md',
  input: 'flex-1 outline-none bg-inherit text-sm placeholder-gray-400 focus:ring-0',
  searchIcon: 'w-5 h- text-dark-choco transition-transform duration-300 ease-in-out hover:scale-125', // Increased size, added dark-choco
  closeIcon: 'inline w-6 h-6 text-dark-choco cursor-pointer transition-transform duration-300 ease-in-out hover:scale-125 hover:rotate-90 hover:opacity-80', // Increased size, added dark-choco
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
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={STYLES.input}
          type="text"
          placeholder="Search"
        />
        <FaSearch className={STYLES.searchIcon} />
      </div>
      <FaTimes
        onClick={() => setShowSearch(false)}
        className={STYLES.closeIcon}
      />
    </div>
  ) : null;
};

export default SearchBar;