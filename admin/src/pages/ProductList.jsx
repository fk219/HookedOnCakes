import React, { useEffect, useMemo, useState } from 'react';
import { FiEdit2, FiExternalLink, FiSearch, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='800'%20height='600'%3E%3Crect%20width='800'%20height='600'%20fill='%23211417'/%3E%3Ctext%20x='400'%20y='310'%20text-anchor='middle'%20font-family='Georgia'%20font-size='44'%20fill='%23e7b45e'%3EHOC%3C/text%3E%3C/svg%3E";

const categories = ['Cakes', 'Donuts', 'Brownies'];
const storefront = 'https://hookedoncakes.furqankhan.dev';

const imageOf = (product) => {
  const raw = product.image ?? product.images;
  if (Array.isArray(raw)) return raw[0] || PLACEHOLDER_IMAGE;
  if (typeof raw === 'string' && raw) return raw;
  return PLACEHOLDER_IMAGE;
};

const startingPrice = (sizes) => {
  const values = sizes ? Object.values(sizes) : [];
  const prices = values.map((size) => Number(size?.price)).filter(Number.isFinite);
  return prices.length ? Math.min(...prices) : null;
};

const ProductList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get('/api/product/list');
        const data = response.data;
        if (!data?.success || !Array.isArray(data.products)) {
          throw new Error('The catalogue returned no products.');
        }
        setProducts(
          data.products.map((product) => ({
            id: product._id,
            name: product.name,
            category: product.category,
            subCategory: product.subCategory,
            bestseller: Boolean(product.bestseller),
            isEggless: Boolean(product.isEggless),
            image: imageOf(product),
            sizes: product.sizes,
            status: 'active',
          }))
        );
        setError('');
      } catch {
        setError('The catalogue could not be loaded. Check the API and try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    const matchesCategory = !filterCategory || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = useMemo(
    () => ({
      total: products.length,
      bestsellers: products.filter((product) => product.bestseller).length,
      eggless: products.filter((product) => product.isEggless).length,
    }),
    [products]
  );

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
    try {
      const response = await api.delete(`/api/product/remove/${product.id}`);
      if (!response.data?.success) throw new Error(response.data?.message || 'Delete failed');
      setProducts((current) => current.filter((row) => row.id !== product.id));
      toast.success(`${product.name} deleted`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not delete the product');
    }
  };

  const toggleProductStatus = (productId) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, status: product.status === 'active' ? 'inactive' : 'active' }
          : product
      )
    );
    toast.success('Display status changed in this view');
  };

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">Catalogue / menu</p>
          <h1 className="ledger-title mt-4">
            The <em>menu.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Every cake, donut, and brownie in the house. Edit a recipe, open the
            storefront page, or take a product off the counter.
          </p>
          <button
            type="button"
            onClick={() => navigate('/products/add')}
            className="ledger-button ledger-button--solid mt-6"
          >
            Add a product
          </button>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>On the menu</dt>
            <dd>{stats.total}</dd>
            <span>{categories.length} categories</span>
          </div>
          <div>
            <dt>Counter picks</dt>
            <dd>{stats.bestsellers}</dd>
            <span>{stats.eggless} eggless options</span>
          </div>
        </dl>
      </header>

      <section className="ledger-panel mt-8" aria-labelledby="catalogue-title">
        <div className="ledger-panel__head">
          <h2 id="catalogue-title">Products</h2>
          <span className="ledger-panel__meta">
            {filteredProducts.length} of {products.length}
          </span>
        </div>

        <div className="ledger-panel__body">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <FiSearch
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name or category"
                className="w-full border border-ink/15 bg-transparent py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink/35 focus:border-warm-rose focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              aria-expanded={showFilters}
              className="ledger-button"
            >
              Categories
            </button>
          </div>

          {showFilters && (
            <div className="mt-3 border-t border-ink/10 pt-3">
              <label className="block max-w-xs">
                <span className="ledger-kicker">Category</span>
                <select
                  value={filterCategory}
                  onChange={(event) => setFilterCategory(event.target.value)}
                  className="mt-1 w-full border border-ink/15 bg-transparent px-3 py-2 text-sm text-ink focus:border-warm-rose focus:outline-none"
                >
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {error && (
            <p className="mt-4 text-sm text-[#ff9aae]" role="alert">{error}</p>
          )}

          {loading ? (
            <div className="mt-4 space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-20 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="ledger-empty">
              <p>{products.length === 0 ? 'The menu is empty.' : 'No products match this view.'}</p>
              <p className="mt-2">
                {products.length === 0
                  ? 'Add the first product to open the counter.'
                  : 'Clear the search or choose another category.'}
              </p>
            </div>
          ) : (
            <div className="mt-2">
              {filteredProducts.map((product) => {
                const price = startingPrice(product.sizes);
                return (
                  <article
                    key={product.id}
                    className="grid gap-3 border-b border-ink/10 py-4 last:border-b-0 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-16 w-16 border border-ink/10 object-cover"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = PLACEHOLDER_IMAGE;
                      }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="ledger-stamp ledger-stamp--pistachio">
                          {product.status}
                        </span>
                        {product.bestseller && (
                          <span className="ledger-stamp ledger-stamp--honey">Bestseller</span>
                        )}
                        {product.isEggless && (
                          <span className="ledger-stamp ledger-stamp--muted">Eggless</span>
                        )}
                      </div>
                      <h3 className="mt-1.5 truncate font-serif text-xl text-ink">{product.name}</h3>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
                        {product.category} · {product.subCategory || 'House'}
                        {price !== null ? ` · from ₹${price.toLocaleString('en-IN')}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                        className="ledger-button px-2.5 py-1.5"
                      >
                        <FiEdit2 size={12} aria-hidden="true" />
                        Edit
                      </button>
                      <a
                        href={`${storefront}/product/${product.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ledger-button px-2.5 py-1.5"
                      >
                        <FiExternalLink size={12} aria-hidden="true" />
                        View
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleProductStatus(product.id)}
                        className="ledger-button px-2.5 py-1.5"
                      >
                        {product.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(product)}
                        className="ledger-button px-2.5 py-1.5 text-[#ff9aae]"
                        aria-label={`Delete ${product.name}`}
                      >
                        <FiTrash2 size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductList;
