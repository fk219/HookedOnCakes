// Original commented implementation preserved below
// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import RelatedProducts from '../components/RelatedProducts';
// ... (see git history for full original)

import React, { useContext, useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import RelatedProducts from '../components/RelatedProducts';
import ProductReviews from '../components/ProductReviews';
import { ProductSkeleton, ProductReviewsSkeleton } from '../components/LoadingSkeletons';
import { assets } from '../assets/assets';
import { gsap } from 'gsap';

const Product = () => {
  const { products, currency, addToCart } = useContext(ShopContext);
  const { productId } = useParams();
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [shape, setShape] = useState('');
  const [crumbFlavor, setCrumbFlavor] = useState('');
  const [isEggless, setIsEggless] = useState(false);
  const [servingSize, setServingSize] = useState('');
  const [averageRating, setAverageRating] = useState(0);
  const [numReviews, setNumReviews] = useState(0);
  const [activeTab, setActiveTab] = useState('details');
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const pageRef = useRef(null);
  const imageRef = useRef(null);
  const infoRef = useRef(null);

  const fetchProductData = async () => {
    const item = products.find((p) => p._id === productId);
    if (!item) return;

    const imageValue = item.image ?? item.images;
    const firstImage = Array.isArray(imageValue) ? imageValue[0] : imageValue;

    setProductData(item);
    setIsEggless(Boolean(item.isEggless));
    setImage(firstImage || assets.product_placeholder);
    setSize('');
    setServingSize('');
    setShape('');
    setCrumbFlavor('');
  };

  useEffect(() => {
    if (size && productData?.sizes?.[size]) {
      setServingSize(productData.sizes[size].serves);
    }
  }, [size, productData]);

  const handleSizeSelect = (selectedSize) => {
    setSize(selectedSize);
    if (productData?.sizes?.[selectedSize]) {
      setServingSize(productData.sizes[selectedSize].serves);
    } else {
      setServingSize('');
    }
  };

  const handleEgglessChange = () => setIsEggless(!isEggless);

  const fetchProductRating = async () => {
    try {
      const response = await fetch(`${backendURL}/api/product/${productId}/reviews`);
      const data = await response.json();
      if (data.success) {
        setAverageRating(data.averageRating || 0);
        setNumReviews(data.numReviews || 0);
      }
    } catch (err) {
      console.error('Error fetching rating:', err);
    }
  };

  useEffect(() => {
    fetchProductData();
    fetchProductRating();
  }, [productId, products]);

  // GSAP entrance animation
  useEffect(() => {
    if (productData && pageRef.current && imageRef.current && infoRef.current) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(imageRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7 }
      ).fromTo(infoRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.6 },
        '-=0.4'
      );
    }
  }, [productData]);

  const allergens = typeof productData?.Allergens === 'string' ? productData.Allergens : '';
  const updatedAllergens = isEggless ? allergens.replace(/Egg,?\s*/i, '') : allergens;

  if (!productData) {
    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex gap-12 sm:gap-16 flex-col sm:flex-row">
          <div className="flex-1"><ProductSkeleton /></div>
          <div className="flex-1"><ProductSkeleton /></div>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12 transition-opacity ease-in duration-500 opacity-100">
      
      {/* ── Breadcrumb ── */}
      <nav className="flex items-center gap-2 text-xs text-ink/40 font-light mb-12 uppercase tracking-widest">
        <a href="/" className="hover:text-ink transition-colors">Home</a>
        <span>/</span>
        <a href="/shop" className="hover:text-ink transition-colors">Shop</a>
        <span>/</span>
        <span className="text-ink/70">{productData.name}</span>
      </nav>

      {/* ── Main Product Split ── */}
      <div className="flex gap-12 lg:gap-20 flex-col lg:flex-row items-start">
        
        {/* LEFT — Image Frame */}
        <div ref={imageRef} className="w-full lg:w-[48%] flex-shrink-0">
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] bg-[#FAF8F5] border border-ink/5 overflow-hidden shadow-[0_20px_80px_rgba(38,28,20,0.07)] flex items-center justify-center p-6 group">
            {/* Ambient glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-warm-rose/5 rounded-[2.5rem] pointer-events-none" />
            
            <img
              className="w-full h-full object-contain rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.04] z-10 relative"
              src={image}
              alt={productData.name}
            />

            {/* Floating badge — Bestseller */}
            {productData.bestseller && (
              <div className="absolute top-6 left-6 bg-[#1c120a]/80 backdrop-blur-md text-accent text-[9px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full z-20">
                ★ Signature Best
              </div>
            )}

            {/* Floating badge — Eggless */}
            {productData.isEggless && (
              <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md text-green-700 border border-green-200 text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full flex items-center gap-1.5 z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-ping" />
                Eggless
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Product Info */}
        <div ref={infoRef} className="flex-1 flex flex-col gap-0">
          
          {/* Category tag */}
          <span className="text-[10px] uppercase tracking-[0.35em] text-ink/40 font-semibold">
            {productData.category} · Signature Collection
          </span>

          {/* Product Name */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-light tracking-tight text-ink leading-[1.05] mt-3">
            {productData.name}
          </h1>

          {/* Stars & Reviews */}
          <div className="flex items-center gap-3 mt-5">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(averageRating) ? 'text-accent' : 'text-ink/15'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-light text-ink/50">
              {averageRating > 0 ? `${averageRating.toFixed(1)} · ` : ''}{numReviews} {numReviews === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          {/* Price */}
          <div className="mt-8 flex items-baseline gap-3">
            <p className="text-4xl sm:text-5xl font-serif font-light text-ink">
              {currency}{(productData.sizes?.[size]?.price || productData.price || 0).toLocaleString()}
            </p>
            {size && productData.sizes?.[size]?.serves && (
              <span className="text-sm text-ink/50 font-light">· Serves {productData.sizes[size].serves}</span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-ink/60 leading-relaxed font-light text-base md:text-lg max-w-xl">
            {productData.description}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-ink/8 my-8" />

          {/* Eggless toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleEgglessChange}
              className={`relative w-12 h-6 rounded-full transition-all duration-300 ${isEggless ? 'bg-green-500' : 'bg-ink/15'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${isEggless ? 'left-7' : 'left-1'}`} />
            </button>
            <label className="text-sm font-medium text-ink cursor-pointer select-none" onClick={handleEgglessChange}>
              Make it Eggless
            </label>
          </div>

          {/* Sizes */}
          {productData.sizes && Object.keys(productData.sizes).length > 0 && (
            <div className="flex flex-col gap-4 mt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/50">Select Weight</p>
              <div className="flex gap-3 flex-wrap">
                {Object.keys(productData.sizes).map((key, index) => (
                  <button
                    key={index}
                    onClick={() => handleSizeSelect(key)}
                    className={`px-6 py-3 rounded-2xl border text-sm font-medium transition-all duration-300 ${
                      key === size
                        ? 'border-accent bg-accent/10 text-ink shadow-sm shadow-accent/10'
                        : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink'
                    }`}
                  >
                    {key}
                    {productData.sizes[key]?.price && (
                      <span className="ml-2 text-xs text-ink/50 font-light">
                        {currency}{Number(productData.sizes[key].price).toLocaleString()}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Crumb Flavor */}
          {productData.crumbFlavor && productData.crumbFlavor.length > 0 && (
            <div className="flex flex-col gap-4 mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/50">Crumb Flavour</p>
              <div className="flex gap-3 flex-wrap">
                {productData.crumbFlavor.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setCrumbFlavor(item)}
                    className={`px-6 py-3 rounded-2xl border text-sm font-medium transition-all duration-300 ${
                      item === crumbFlavor
                        ? 'border-accent bg-accent/10 text-ink shadow-sm'
                        : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Shape */}
          {productData.shape && productData.shape.length > 0 && (
            <div className="flex flex-col gap-4 mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/50">Shape</p>
              <div className="flex gap-3 flex-wrap">
                {productData.shape.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setShape(item)}
                    className={`px-6 py-3 rounded-2xl border text-sm font-medium transition-all duration-300 ${
                      item === shape
                        ? 'border-accent bg-accent/10 text-ink shadow-sm'
                        : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <button
              onClick={() => addToCart(productData._id, isEggless, size, crumbFlavor, shape)}
              className="flex-1 sm:flex-none bg-[#1c120a] text-[#FAF8F5] hover:bg-accent hover:text-[#1c120a] px-12 py-4.5 text-[11px] font-bold rounded-full shadow-lg shadow-ink/10 hover:shadow-accent/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 uppercase tracking-widest"
            >
              Add to Cart
            </button>
            <button
              onClick={() => window.location.href = '/contact'}
              className="flex-1 sm:flex-none border border-ink/15 text-ink hover:bg-ink/5 px-10 py-4.5 text-[11px] font-bold rounded-full transition-all duration-300 uppercase tracking-widest"
            >
              Custom Order
            </button>
          </div>

          {/* Fine policies note */}
          <div className="mt-8 flex flex-col gap-2 text-sm text-ink/40 font-light border-t border-ink/5 pt-6">
            <span className="flex items-center gap-2">
              <span className="text-green-500">✓</span> Made with fresh & premium ingredients
            </span>
            <span className="flex items-center gap-2">
              <span className="text-amber-500">◆</span> No exchange / no refund policy
            </span>
          </div>
        </div>
      </div>

      {/* ── Product Details & Reviews Tabs ── */}
      <div className="mt-24 max-w-5xl">
        
        {/* Tab navigation */}
        <div className="flex gap-8 border-b border-ink/8 mb-10">
          {['details', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 relative ${
                activeTab === tab ? 'text-ink' : 'text-ink/40 hover:text-ink/70'
              }`}
            >
              {tab === 'details' ? 'Product Details' : `Reviews (${numReviews})`}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-ink rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Reviews panel */}
        {activeTab === 'reviews' && (
          <div className="border border-ink/5 bg-[#FAF8F5] px-8 py-8 rounded-3xl shadow-sm mb-10">
            <ProductReviews productId={productId} />
          </div>
        )}

        {/* Details panel */}
        {activeTab === 'details' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Overview card */}
            <div className="bg-white border border-ink/5 rounded-3xl p-8 shadow-sm">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="w-1 h-6 bg-accent rounded-full" />
                Overview
              </h2>
              <ul className="space-y-4">
                {[
                  { label: 'Type', value: productData.category },
                  { label: 'Flavour', value: productData.flavour || productData.subCategory },
                  { label: 'Portions', value: productData.sizes?.[size]?.portion || '—' },
                  { label: 'Weight', value: productData.sizes?.[size]?.weight || size || '—' },
                  { label: 'Shape', value: shape || '—' },
                  { label: 'Serves', value: servingSize || '—' },
                ].map(({ label, value }) => (
                  <li key={label} className="flex items-center gap-0">
                    <span className="font-medium text-ink w-28 text-sm shrink-0">{label}</span>
                    <span className="w-px h-4 bg-ink/10 mx-4" />
                    <span className="text-ink/60 text-sm font-light">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Allergens card */}
            <div className="bg-white border border-ink/5 rounded-3xl p-8 shadow-sm">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="w-1 h-6 bg-warm-rose rounded-full" />
                Allergens
              </h2>
              <p className="text-ink/60 font-light leading-relaxed text-sm">
                {updatedAllergens || 'None specified'}
              </p>

              <h2 className="font-serif text-2xl text-ink tracking-tight mt-8 mb-6 flex items-center gap-3">
                <span className="w-1 h-6 bg-green-400 rounded-full" />
                Delivery
              </h2>
              <ul className="space-y-3 text-ink/60 font-light text-sm">
                <li>Your cake arrives beautifully fresh for your occasion.</li>
                <li>Store in the refrigerator. Open box upon handover.</li>
              </ul>
            </div>

            {/* Care Instructions — full width */}
            <div className="bg-white border border-ink/5 rounded-3xl p-8 shadow-sm sm:col-span-2">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="w-1 h-6 bg-blue-300 rounded-full" />
                Care Instructions
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-ink/60 font-light text-sm list-none">
                {[
                  'Refrigerate immediately upon receiving.',
                  'Serve at room temperature for best flavor.',
                  'Keep away from direct sunlight and heat.',
                  'Avoid placing on electronic items.',
                  'Consume within 48 hours of delivery.',
                  'Store leftovers in refrigerator.'
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 w-4 h-4 rounded-full border border-ink/15 flex-shrink-0 flex items-center justify-center text-[9px] font-bold text-ink/40">{i + 1}</span>
                    {tip}
                  </li>
                ))}
              </ul>
              <p className="font-serif text-ink/60 text-center mt-8 text-lg tracking-tight">
                Enjoy your cake ✨
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ── Related Products ── */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  );
};

export default Product;
