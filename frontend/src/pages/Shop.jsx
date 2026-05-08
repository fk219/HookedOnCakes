import React, { useContext, useEffect, useState, useRef, useMemo, useCallback } from 'react';
import { ShopContext } from '../context/ShopContext';
import { gsap } from 'gsap';
import { 
  FaFilter, 
  FaChevronDown, 
  FaSort, 
  FaSlidersH, 
  FaSortAmountDownAlt, // For Relevant
  FaSortNumericUp,    // For Low-High
  FaSortNumericDown,  // For High-Low
  FaCaretDown         // For dropdown toggle
} from 'react-icons/fa';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { ProductGridSkeleton } from '../components/LoadingSkeletons';

// Centralized styles with Tailwind and custom colors
const STYLES = {
  container: 'flex flex-col sm:flex-row gap-1 sm:gap-10 pt-6 border-t mx-2 p-3 mt-[9vh]',
  mobileFilterToggle: 'flex items-center justify-between cursor-pointer sm:hidden p-2 hover:bg-gray-100 rounded',
  filterIcon: 'flex items-center gap-2 text-xl text-dark-choco',
  chevronIcon: (isOpen) => `w-5 h-5 text-dark-choco transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`,
  filterSection: 'border border-dark-choco pl-5 py-3 mt-4 rounded-lg bg-white shadow-sm',
  filterSubSection: 'border border-dark-choco pl-5 py-3 my-5 rounded-lg bg-white shadow-sm',
  filterTitle: 'mb-3 text-sm font-medium flex items-center gap-2 text-dark-choco',
  filterLabel: 'flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded transition-colors duration-200',
  sortContainer: 'relative text-sm sm:text-base text-dark-choco',
  sortButton: 'border border-dark-choco px-3 py-2 rounded-lg bg-white flex items-center gap-2 cursor-pointer hover:bg-gray-100', // Thinner border
  sortDropdown: 'absolute top-full mt-1 w-full bg-white border border-dark-choco rounded-lg shadow-lg z-10',
  sortOption: 'flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer',
  productGrid: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6',
  noProductsMessage: 'text-center text-gray-500 py-10 text-lg',
  checkbox: 'form-checkbox text-dark-choco focus:ring-dark-choco h-4 w-4'
};

// Constants for filter and sort options
const CATEGORIES = ['Cakes', 'Donuts', 'Brownies'];
const FLAVOURS = ['Chocolate', 'Vanilla', 'Fruit', 'Strawberry', 'Butterscotch'];
const SHAPES = ['Round', 'Heart', 'Square', 'Rectangle'];
const SORT_OPTIONS = [
  { value: 'relevant', label: 'Relevant', icon: <FaSortAmountDownAlt /> },
  { value: 'low-high', label: 'Price: Low - High', icon: <FaSortNumericUp /> },
  { value: 'high-low', label: 'Price: High - Low', icon: <FaSortNumericDown /> },
  { value: 'newest', label: 'Newest First', icon: <FaSort /> },
  { value: 'rating', label: 'Highest Rated', icon: <FaSort /> },
];

// Memoized FilterSection component to prevent re-renders
const FilterSection = React.memo(({ 
  showFilter, 
  isLargeScreen, 
  category, 
  subCategory, 
  shape,
  isEggless,
  priceRange,
  searchQuery,
  toggleCategory, 
  toggleSubCategory,
  toggleShape,
  toggleEggless,
  setPriceRange,
  setSearchQuery,
  clearFilters
}) => {
  const filterRef = useRef(null);

  // GSAP animation for filter section
  useEffect(() => {
    if (filterRef.current && (isLargeScreen || showFilter)) {
      gsap.fromTo(
        filterRef.current,
        { height: 0, opacity: 0 },
        { 
          height: 'auto', 
          opacity: 1, 
          duration: 0.6, 
          ease: 'power3.out' 
        }
      );
    }
  }, [showFilter, isLargeScreen]);

  return (
    (isLargeScreen || showFilter) && (
      <div ref={filterRef} className="overflow-hidden">
        {/* Search Input */}
        <div className={STYLES.filterSection}>
          <p className={STYLES.filterTitle}>
            <FaFilter className="w-4 h-4" /> SEARCH
          </p>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-dark-choco"
          />
        </div>

        {/* Category Filter */}
        <div className={STYLES.filterSection}>
          <p className={STYLES.filterTitle}>
            <FaFilter className="w-4 h-4" /> CATEGORIES
          </p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {CATEGORIES.map((cat) => (
              <label key={cat} className={STYLES.filterLabel}>
                <input
                  type="checkbox"
                  value={cat}
                  checked={category.includes(cat)}
                  onChange={toggleCategory}
                  className={STYLES.checkbox}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Flavour Filter */}
        <div className={STYLES.filterSubSection}>
          <p className={STYLES.filterTitle}>
            <FaSort className="w-4 h-4" /> FLAVOURS
          </p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {FLAVOURS.map((flavour) => (
              <label key={flavour} className={STYLES.filterLabel}>
                <input
                  type="checkbox"
                  value={flavour}
                  checked={subCategory.includes(flavour)}
                  onChange={toggleSubCategory}
                  className={STYLES.checkbox}
                />
                {flavour}
              </label>
            ))}
          </div>
        </div>

        {/* Shape Filter */}
        <div className={STYLES.filterSubSection}>
          <p className={STYLES.filterTitle}>
            <FaSort className="w-4 h-4" /> SHAPE
          </p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {SHAPES.map((s) => (
              <label key={s} className={STYLES.filterLabel}>
                <input
                  type="checkbox"
                  value={s}
                  checked={shape.includes(s)}
                  onChange={toggleShape}
                  className={STYLES.checkbox}
                />
                {s}
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className={STYLES.filterSubSection}>
          <p className={STYLES.filterTitle}>
            <FaSort className="w-4 h-4" /> PRICE RANGE
          </p>
          <div className="flex flex-col gap-2 px-1">
            <div className="flex items-center gap-2">
              <span className="text-sm">₹</span>
              <input
                type="number"
                placeholder="Min"
                value={priceRange.min || ''}
                onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">₹</span>
              <input
                type="number"
                placeholder="Max"
                value={priceRange.max || ''}
                onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
        </div>

        {/* Eggless Toggle */}
        <div className={STYLES.filterSubSection}>
          <label className={STYLES.filterLabel}>
            <input
              type="checkbox"
              checked={isEggless}
              onChange={toggleEggless}
              className={STYLES.checkbox}
            />
            <span className="font-medium">Eggless Only</span>
          </label>
        </div>

        {/* Clear Filters */}
        <button
          onClick={clearFilters}
          className="w-full mt-4 py-2 text-sm text-dark-choco border border-dark-choco rounded hover:bg-dark-choco hover:text-white transition-all"
        >
          Clear All Filters
        </button>
      </div>
    )
  );
});

// Custom SortDropdown component
const SortDropdown = ({ sortType, setSortType }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // GSAP animation for dropdown
  useEffect(() => {
    if (dropdownRef.current && isOpen) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, scaleY: 0, transformOrigin: 'top' },
        { opacity: 1, scaleY: 1, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.parentElement.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = SORT_OPTIONS.find(opt => opt.value === sortType);

  return (
    <div className={STYLES.sortContainer}>
      <div 
        className={STYLES.sortButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex items-center gap-2">
          {selectedOption.icon} {selectedOption.label}
        </span>
        <FaCaretDown className={`ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      {isOpen && (
        <ul ref={dropdownRef} className={STYLES.sortDropdown}>
          {SORT_OPTIONS.map(option => (
            <li
              key={option.value}
              className={STYLES.sortOption}
              onClick={() => {
                setSortType(option.value);
                setIsOpen(false);
              }}
            >
              {option.icon} {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Shop = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 640);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [shape, setShape] = useState([]);
  const [isEggless, setIsEggless] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('relevant');

  const productGridRef = useRef(null);

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => {
      const largeScreen = window.innerWidth >= 640;
      setIsLargeScreen(largeScreen);
      if (largeScreen) setShowFilter(false);
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Memoized filter logic
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter (from context or local)
    const searchTerm = searchQuery || (showSearch ? search : '');
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (category.length > 0) {
      filtered = filtered.filter(item => category.includes(item.category));
    }

    // Flavour/Subcategory filter
    if (subCategory.length > 0) {
      filtered = filtered.filter(item => subCategory.includes(item.subCategory));
    }

    // Shape filter
    if (shape.length > 0) {
      filtered = filtered.filter(item => shape.includes(item.shape));
    }

    // Eggless filter
    if (isEggless) {
      filtered = filtered.filter(item => item.isEggless === true);
    }

    // Price range filter
    if (priceRange.min) {
      filtered = filtered.filter(item => (item.price || item.sizes?.[0]?.price || 0) >= Number(priceRange.min));
    }
    if (priceRange.max) {
      filtered = filtered.filter(item => (item.price || item.sizes?.[0]?.price || 0) <= Number(priceRange.max));
    }

    // Sorting
    switch (sortType) {
      case 'low-high':
        return filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'high-low':
        return filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'newest':
        return filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      case 'rating':
        return filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      default:
        return filtered;
    }
  }, [products, search, showSearch, category, subCategory, shape, isEggless, priceRange, searchQuery, sortType]);

  // Memoized toggle handlers
  const toggleCategory = useCallback((e) => {
    const value = e.target.value;
    setCategory(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  }, []);

  const toggleSubCategory = useCallback((e) => {
    const value = e.target.value;
    setSubCategory(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  }, []);

  const toggleShape = useCallback((e) => {
    const value = e.target.value;
    setShape(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  }, []);

  const toggleEggless = useCallback(() => {
    setIsEggless(prev => !prev);
  }, []);

  const clearFilters = useCallback(() => {
    setCategory([]);
    setSubCategory([]);
    setShape([]);
    setIsEggless(false);
    setPriceRange({ min: '', max: '' });
    setSearchQuery('');
    setSortType('relevant');
  }, []);

  // GSAP animation for product grid
  useEffect(() => {
    if (productGridRef.current && filteredProducts.length > 0) {
      gsap.fromTo(
        productGridRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: 'elastic.out(1, 0.75)' 
        }
      );
    }
  }, [filteredProducts]);

  return (
    <div className={STYLES.container}>
      {/* Left Sidebar - Filters */}
      <div className="min-w-40">
        {/* Mobile Filter Toggle */}
        <div 
          onClick={() => setShowFilter(!showFilter)}
          className={STYLES.mobileFilterToggle}
        >
          <div className={STYLES.filterIcon}>
            <FaSlidersH className="w-5 h-5" />
            FILTERS
          </div>
          <FaChevronDown className={STYLES.chevronIcon(showFilter)} />
        </div>
        {/* Filter Section */}
        <FilterSection 
          showFilter={showFilter}
          isLargeScreen={isLargeScreen}
          category={category}
          subCategory={subCategory}
          shape={shape}
          isEggless={isEggless}
          priceRange={priceRange}
          searchQuery={searchQuery}
          toggleCategory={toggleCategory}
          toggleSubCategory={toggleSubCategory}
          toggleShape={toggleShape}
          toggleEggless={toggleEggless}
          setPriceRange={setPriceRange}
          setSearchQuery={setSearchQuery}
          clearFilters={clearFilters}
        />
      </div>

      {/* Right Side - Product Listing */}
      <div className="flex-1">
        <div className="flex justify-between items-center text-base sm:text-2xl mb-6">
          <Title text1={'SWEET'} text2={'SELECTION'} />
          <SortDropdown sortType={sortType} setSortType={setSortType} />
        </div>
        {/* Product Grid */}
        {products.length === 0 ? (
          <ProductGridSkeleton />
        ) : filteredProducts.length > 0 ? (
          <div ref={productGridRef} className={STYLES.productGrid}>
            {filteredProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                name={item.name}
                image={item.image}
                price={item.price}
              />
            ))}
          </div>
        ) : (
          <div className={STYLES.noProductsMessage}>
            No products found
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;