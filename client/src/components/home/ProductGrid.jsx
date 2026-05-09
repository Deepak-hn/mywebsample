import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';

const BRANDS = ['All', 'Nike', 'Adidas', 'Puma', 'New Balance', 'Converse', 'Jordan'];

export default function ProductGrid({ products, selected, onSelect }) {
  const [activeBrand, setActiveBrand] = useState('All');

  const filtered = useMemo(() => {
    if (activeBrand === 'All') return products;
    return products.filter((p) => p.brand === activeBrand);
  }, [products, activeBrand]);

  return (
    <section className="product-grid-section">
      <div className="grid-head">
        <div>
          <p className="eyebrow">Brand collection</p>
          <h2>Switch the spotlight</h2>
          <p className="grid-subtitle">
            A multi-brand catalog with strong visuals and quick product access.
          </p>
        </div>
        <div className="filter-row">
          {BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              className={`filter-pill ${activeBrand === brand ? 'active' : ''}`}
              onClick={() => setActiveBrand(brand)}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            active={selected?._id === product._id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}