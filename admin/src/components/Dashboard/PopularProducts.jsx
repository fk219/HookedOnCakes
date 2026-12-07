import React from 'react';
import { Link } from 'react-router-dom';

const PopularProducts = ({ products = [] }) => {
  const startingPrice = (product) => {
    const sizes = product.sizes;
    if (!sizes) return null;
    const values =
      typeof sizes.values === 'function'
        ? Array.from(sizes.values())
        : Object.values(sizes);
    const prices = values.map((size) => Number(size?.price)).filter(Number.isFinite);
    return prices.length ? Math.min(...prices) : null;
  };

  const imageOf = (product) => {
    if (typeof product.image === 'string') return product.image;
    if (Array.isArray(product.images) && product.images.length) return product.images[0];
    return null;
  };

  return (
    <section className="ledger-panel" aria-labelledby="popular-products-title">
      <div className="ledger-panel__head">
        <h2 id="popular-products-title">Counter favourites</h2>
        <Link to="/products" className="ledger-panel__link">
          Catalogue
        </Link>
      </div>
      <div className="ledger-panel__body">
        {products.length === 0 ? (
          <div className="ledger-empty">
            <p>No product has sold yet.</p>
            <p className="mt-2">The menu ranks itself as orders settle.</p>
          </div>
        ) : (
          <div className="ledger-menu">
            {products.slice(0, 6).map((product, index) => {
              const image = imageOf(product);
              const price = startingPrice(product);
              return (
                <div key={product._id || product.name || index} className="ledger-menu__item">
                  <span className="ledger-menu__rank">{String(index + 1).padStart(2, '0')}</span>
                  {image ? (
                    <img src={image} alt="" className="ledger-menu__thumb" loading="lazy" />
                  ) : (
                    <span className="ledger-menu__thumb" aria-hidden="true" />
                  )}
                  <span className="min-w-0">
                    <span className="ledger-menu__name block">
                      {product.name || 'Unknown product'}
                    </span>
                    <span className="ledger-menu__meta mt-1 block">
                      {Number(product.orderCount || 0)} sold
                      {price !== null ? ` · from ₹${price.toLocaleString('en-IN')}` : ''}
                    </span>
                  </span>
                  <span className="ledger-menu__meta">
                    {product.category || 'Cake'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularProducts;
