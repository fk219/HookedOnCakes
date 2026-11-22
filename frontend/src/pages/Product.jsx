// Original commented implementation preserved below
// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import RelatedProducts from '../components/RelatedProducts';
// ... (see git history for full original)

import React, { useContext, useEffect, useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import RelatedProducts from '../components/RelatedProducts';
import ProductReviews from '../components/ProductReviews';
import { ProductSkeleton } from '../components/LoadingSkeletons';
import { assets } from '../assets/assets';
import { backendURL } from '../config/backend';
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

    const firstSize = Object.keys(item.sizes || {})[0] || '';
    const firstCrumb = item.crumbFlavor?.[0] || '';
    const firstShape = item.shape?.[0] || '';
    setSize(firstSize);
    setServingSize(firstSize ? item.sizes?.[firstSize]?.serves || '' : '');
    setShape(firstShape);
    setCrumbFlavor(firstCrumb);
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

  const allergens =
    typeof productData?.Allergens === 'string'
      ? productData.Allergens
      : typeof productData?.allergens === 'string'
        ? productData.allergens
        : '';
  const updatedAllergens = isEggless ? allergens.replace(/Egg,?\s*/i, '') : allergens;

  if (!productData) {
    return (
      <div className="container-editorial py-10 lg:py-16">
        <div className="flex gap-12 sm:gap-16 flex-col sm:flex-row">
          <div className="flex-1"><ProductSkeleton /></div>
          <div className="flex-1"><ProductSkeleton /></div>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="container-editorial py-10 lg:py-16">
      
      {/* ── Breadcrumb ── */}
      <nav className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <Link to="/" className="transition-colors hover:text-ink">Home</Link>
        <span>/</span>
        <Link to="/shop" className="transition-colors hover:text-ink">Shop</Link>
        <span>/</span>
        <span className="text-ink">{productData.name}</span>
      </nav>

      {/* ── Main Product Split ── */}
      <div className="flex gap-12 lg:gap-20 flex-col lg:flex-row items-start">
        
        {/* LEFT — Image Frame */}
        <div ref={imageRef} className="w-full lg:w-[48%] flex-shrink-0">
          <div className="group relative aspect-[4/5] w-full overflow-hidden border border-line bg-paper-deep">
            <img
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              src={image}
              alt={productData.name}
              width="1200"
              height="1500"
              loading="eager"
              fetchPriority="high"
            />

            {productData.bestseller && (
              <div className="absolute left-3 top-3 z-20 bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
                Signature best
              </div>
            )}

            {productData.isEggless && (
              <div className="absolute right-3 top-3 z-20 bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-pistachio">
                Eggless
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Product Info */}
        <div ref={infoRef} className="flex-1 flex flex-col gap-0">
          
          {/* Category tag */}
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {productData.category} · Signature Collection
          </span>

          {/* Product Name */}
          <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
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
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {numReviews > 0
                ? `${averageRating.toFixed(1)} · ${numReviews} ${numReviews === 1 ? 'review' : 'reviews'}`
                : 'No reviews yet'}
            </span>
          </div>

          {/* Price */}
          <div className="mt-8 flex items-baseline gap-3">
            <p className="font-serif text-4xl text-ink sm:text-5xl">
              {currency}{(productData.sizes?.[size]?.price || productData.price || 0).toLocaleString()}
            </p>
            {size && productData.sizes?.[size]?.serves && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Serves {productData.sizes[size].serves}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {productData.description}
          </p>

          {/* Divider */}
          <div className="my-8 h-px w-full bg-line" />

          {/* Eggless toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleEgglessChange}
              role="switch"
              aria-checked={isEggless}
              aria-label="Make it eggless"
              className={`relative h-6 w-12 rounded-full transition-colors duration-200 ${
                isEggless ? 'bg-pistachio' : 'bg-ink/15'
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-paper transition-[left] duration-200 ${
                  isEggless ? 'left-7' : 'left-1'
                }`}
              />
            </button>
            <label className="cursor-pointer select-none text-sm text-ink" onClick={handleEgglessChange}>
              Make it eggless
            </label>
          </div>

          {/* Sizes */}
          {productData.sizes && Object.keys(productData.sizes).length > 0 && (
            <div className="flex flex-col gap-4 mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Select Weight</p>
              <div className="flex gap-3 flex-wrap">
                {Object.keys(productData.sizes).map((key, index) => (
                  <button
                    key={index}
                    onClick={() => handleSizeSelect(key)}
                    aria-pressed={key === size}
                    className={`border px-4 py-3 text-sm transition-colors duration-200 ${
                      key === size
                        ? 'border-ink bg-paper-deep text-ink'
                        : 'border-line bg-transparent text-muted hover:border-ink hover:text-ink'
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
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Crumb Flavour</p>
              <div className="flex gap-3 flex-wrap">
                {productData.crumbFlavor.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setCrumbFlavor(item)}
                    aria-pressed={item === crumbFlavor}
                    className={`border px-4 py-3 text-sm transition-colors duration-200 ${
                      item === crumbFlavor
                        ? 'border-ink bg-paper-deep text-ink'
                        : 'border-line bg-transparent text-muted hover:border-ink hover:text-ink'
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
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Shape</p>
              <div className="flex gap-3 flex-wrap">
                {productData.shape.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setShape(item)}
                    aria-pressed={item === shape}
                    className={`border px-4 py-3 text-sm transition-colors duration-200 ${
                      item === shape
                        ? 'border-ink bg-paper-deep text-ink'
                        : 'border-line bg-transparent text-muted hover:border-ink hover:text-ink'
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
              className="btn btn-primary flex-1 sm:flex-none"
            >
              Add to cart
            </button>
            <Link to="/contact" className="btn btn-outline flex-1 sm:flex-none">
              Custom order
            </Link>
          </div>

          {/* Fine policies note */}
          <div className="mt-8 space-y-2 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <p>Made to order · Fresh ingredients</p>
            <p>No exchange or refund on custom cakes</p>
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
          <div className="mb-10 border border-line bg-paper p-6">
            <ProductReviews productId={productId} />
          </div>
        )}

        {/* Details panel */}
        {activeTab === 'details' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Overview card */}
            <div className="border border-line bg-paper p-6">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-honey" />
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
            <div className="border border-line bg-paper p-6">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-berry" />
                Allergens
              </h2>
              <p className="text-ink/60 font-light leading-relaxed text-sm">
                {updatedAllergens || 'None specified'}
              </p>

              <h2 className="font-serif text-2xl text-ink tracking-tight mt-8 mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-pistachio" />
                Delivery
              </h2>
              <ul className="space-y-3 text-ink/60 font-light text-sm">
                <li>Your cake arrives beautifully fresh for your occasion.</li>
                <li>Store in the refrigerator. Open box upon handover.</li>
              </ul>
            </div>

            {/* Care Instructions — full width */}
            <div className="border border-line bg-paper p-6 sm:col-span-2">
              <h2 className="font-serif text-2xl text-ink tracking-tight mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-honey" />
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
