export default function ProductCard({ product, active, onSelect }) {
  return (
    <article
      className={`product-card ${active ? 'active' : ''}`}
      onClick={() => onSelect(product)}
    >
      <header className="product-card-head">
        <span className="product-brand">{product.brand}</span>
        <span className="product-price-small">
          ₹{product.price.toLocaleString('en-IN')}
        </span>
      </header>

      <div className="product-photo-wrap">
        <div className="product-photo-tilt">
          <img
            src={product.image}
            alt={product.name}
            className="card-photo-img"
          />
        </div>
      </div>

      <footer className="product-card-foot">
        <div className="product-meta">
          <h3>{product.name}</h3>
          <p>{product.primaryColorName}</p>
        </div>

        <div className="product-swatches">
          {product.accent.slice(0, 3).map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </div>
      </footer>
    </article>
  );
}