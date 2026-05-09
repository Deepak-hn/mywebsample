import { useCart } from '../../context/CartContext';

export default function Hero3D({ product, onExplore }) {
  const { addToCart } = useCart();

  const handleShopNow = () => {
    if (!product) return;

    addToCart({
      ...product,
      selectedSize: product?.sizes?.[0] || null
    });
  };

  return (
    <section className="hero-3d">
      <div className="hero-copy">
        <p className="eyebrow">Premium sneaker storefront</p>
        <h1>{product?.name || 'Step into style'}</h1>
        <p>
          Discover premium sneakers with bold visuals and quick product access.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onExplore}>
            Explore collection
          </button>

          <button className="btn btn-ghost" onClick={handleShopNow}>
            Shop now
          </button>
        </div>
      </div>

      <div className="hero-viewer">
        <div className="hero-price">
          ₹{product?.price?.toLocaleString('en-IN') || '8,999'}
        </div>

        <div className="hero-image-wrap">
          <img
            src={product?.image}
            alt={product?.name || 'Selected shoe'}
            className="hero-shoe-image"
          />
        </div>
      </div>
    </section>
  );
}