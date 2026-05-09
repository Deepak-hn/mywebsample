import Button from '../common/Button';
import { useCart } from '../../context/CartContext';

export default function ProductDetailsPanel({ product }) {
  const { addToCart } = useCart();
  if (!product) return null;

  return (
    <aside className="details-panel">
      <p className="eyebrow">Product details</p>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <ul>
        {product.features?.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="detail-meta">
        <span>{product.brand}</span>
        <strong>₹{product.price.toLocaleString('en-IN')}</strong>
      </div>
      <Button onClick={() => addToCart(product)}>Add to cart</Button>
    </aside>
  );
}