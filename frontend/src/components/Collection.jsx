import React, { useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductItem from './ProductItem';

const FILTERS = ['All', 'Cakes', 'Donuts', 'Brownies'];

const Collection = () => {
  const { products } = useContext(ShopContext);
  const [filter, setFilter] = useState('All');

  const visibleProducts = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    const filtered = filter === 'All' ? list : list.filter((product) => product.category === filter);
    return filtered.slice(0, 6);
  }, [filter, products]);

  return (
    <section className="container-editorial py-20 lg:py-28" aria-labelledby="collection-title">
      <div className="flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">The Collection / After Hours</p>
          <h2
            id="collection-title"
            className="mt-5 font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em] text-ink"
          >
            A short menu for
            <span className="block italic text-berry">long nights.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Cakes, donuts, and brownies built after the order is confirmed. Every item lists its
            allergens and serving size on the product page.
          </p>
        </div>

        <Link to="/shop" className="link-line shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
          View the full collection
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" role="group" aria-label="Filter the collection">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`border-b pb-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              filter === item ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {visibleProducts.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {visibleProducts.map((product, index) => {
            const span =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5 lg:mt-20'
                  : 'lg:col-span-4';

            return (
              <div key={product._id} className={span}>
                <ProductItem
                  id={product._id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  isEggless={product.isEggless}
                  bestseller={product.bestseller}
                  large={index === 0}
                  priority={index < 2}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-12 border border-line bg-paper-deep/50 p-8">
          <p className="font-serif text-2xl text-ink">The collection is being plated.</p>
          <p className="mt-2 text-sm text-muted">Fresh products will appear here once the catalog is available.</p>
        </div>
      )}
    </section>
  );
};

export default Collection;
