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
  container: 'pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12',
  filterToggleBtn: 'flex items-center gap-2 px-6 py-2.5 rounded-full border border-ink/10 bg-white hover:bg-ink/5 transition shadow-sm font-light text-sm sm:text-base text-ink',
  
  // Drawer styles
  drawerOverlay: 'fixed inset-0 bg-ink/20 backdrop-blur-sm z-40 transition-opacity duration-300',
  drawer: 'fixed top-0 left-0 h-full w-[280px] sm:w-[320px] bg-white z-50 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col',
  drawerHeader: 'flex items-center justify-between p-6 border-b border-ink/5',
  drawerContent: 'flex-1 overflow-y-auto p-6 space-y-6',
  
  filterSection: 'bg-mist/10 rounded-2xl p-5 border border-ink/5',
  filterTitle: 'mb-4 text-xs font-bold uppercase tracking-widest text-ink/70 flex items-center gap-2',
  filterLabel: 'flex items-center gap-3 cursor-pointer rounded-lg px-2 py-2 text-ink/80 hover:bg-ink/5 hover:text-ink transition font-light',
  
  sortContainer: 'relative text-sm sm:text-base text-ink',
  sortButton: 'rounded-full border border-ink/10 bg-white px-6 py-2.5 flex items-center gap-3 cursor-pointer hover:border-ink/30 transition shadow-sm font-light',
  sortDropdown: 'absolute top-full right-0 mt-2 w-48 rounded-xl border border-ink/10 bg-white shadow-lg z-10 overflow-hidden',
  sortOption: 'flex items-center gap-2 px-4 py-3 hover:bg-ink/5 cursor-pointer transition font-light text-sm',
  
  productGrid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16',
  noProductsMessage: 'text-center text-ink/50 py-20 text-lg font-light',
  checkbox: 'form-checkbox text-ink border-ink/20 focus:ring-ink h-4 w-4 rounded transition-colors'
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
const FilterDrawer = React.memo(({ 
  isOpen,
  onClose,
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
  return (
    <>
      {/* Overlay */}
      <div 
        className={`${STYLES.drawerOverlay} ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`${STYLES.drawer} ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className={STYLES.drawerHeader}>
          <h2 className="text-lg font-serif font-medium text-ink">Filters</h2>
          <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition text-ink/70">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M289.94 256l95-95A24 24 0 00351 127l-95 95-95-95a24 24 0 00-34 34l95 95-95 95a24 24 0 1034 34l95-95 95 95a24 24 0 0034-34z"></path>
            </svg>
          </button>
        </div>

        <div className={STYLES.drawerContent}>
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
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white/70 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ink/20"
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
          <div className={STYLES.filterSection}>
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
          <div className={STYLES.filterSection}>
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
          <div className={STYLES.filterSection}>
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-ink/20"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">₹</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max || ''}
                  onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-ink/20"
                />
              </div>
            </div>
          </div>

          {/* Eggless Toggle */}
          <div className={STYLES.filterSection}>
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
            className="w-full mt-4 py-3 text-sm font-medium text-ink bg-mist/50 rounded-xl hover:bg-mist transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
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
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [shape, setShape] = useState([]);
  const [isEggless, setIsEggless] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('relevant');

  const productGridRef = useRef(null);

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
        { opacity: 0, y: 15, scale: 0.97 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.4, 
          stagger: 0.04, 
          ease: 'power3.out' 
        }
      );
    }
  }, [filteredProducts]);

  return (
    <div className={STYLES.container}>
      {/* Top Header - Filters Toggle & Sort */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10 border-b border-ink/5 pb-6">
        <div className="flex items-center gap-6">
          <Title text1={'Sweet'} text2={'Selection'} />
          <button 
            onClick={() => setShowFilter(true)}
            className={STYLES.filterToggleBtn}
          >
            <FaSlidersH className="w-4 h-4" /> Filters
          </button>
        </div>
        <SortDropdown sortType={sortType} setSortType={setSortType} />
      </div>

      {/* Filter Drawer Component */}
      <FilterDrawer 
        isOpen={showFilter}
        onClose={() => setShowFilter(false)}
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

      {/* Right Side - Product Listing */}
      <div className="w-full">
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
                isEggless={item.isEggless}
                bestseller={item.bestseller}
              />
            ))}
          </div>
        ) : (
          <div className={STYLES.noProductsMessage}>
            No products found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
