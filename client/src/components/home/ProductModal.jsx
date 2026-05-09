import { useEffect, useState } from 'react';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';

export default function ProductModal({ open, onClose, product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    } else {
      setSelectedSize(null);
    }
  }, [product]);

  if (!open || !product) return null;

  const handleAddToCart = () => {
    addToCart({
      ...product,
      selectedSize
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <header className="modal-head">
          <div>
            <p className="eyebrow">Product details</p>
            <h2>{product.name}</h2>
            <p className="modal-brand">{product.brand}</p>
          </div>

          <button className="modal-close" type="button" onClick={onClose}>
            ✕
          </button>
        </header>

        <section className="modal-body">
          <div className="modal-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-info">
            <p className="modal-description">{product.description}</p>

            <ul className="modal-features">
              {product.features?.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="modal-rows">
              <div>
                <span className="modal-label">Primary color</span>
                <strong>{product.primaryColorName}</strong>
              </div>

              <div>
                <span className="modal-label">Available colors</span>
                <div className="modal-color-row">
                  {product.colors?.map((color) => (
                    <span key={color} className="modal-color-pill">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="modal-label">Select size</span>
                <div className="modal-size-row">
                  {product.sizes?.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`modal-size-pill ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <strong className="modal-price">
                ₹{product.price.toLocaleString('en-IN')}
              </strong>

              <Button onClick={handleAddToCart}>
                Add to cart
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}