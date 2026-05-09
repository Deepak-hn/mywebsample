import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const navigate = useNavigate();

  const {
    cartItems = [],
    cartTotal = 0,
    updateQuantity,
    removeFromCart
  } = useCart();

  const handleOrderNow = () => {
    if (!cartItems.length) return;
    navigate('/checkout');
  };

  if (!cartItems.length) {
    return (
      <main className="page-pad">
        <div className="container">
          <div className="info-banner">
            <h1>Your cart is empty</h1>
            <p>Add a shoe from the home page to see it here.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-pad">
      <div className="container">
        <h1 style={{ marginBottom: '1rem' }}>Your Cart</h1>

        {cartItems.map((item) => (
          <div
            key={`${item._id}-${item.selectedSize || 'nosize'}`}
            className="list-row"
          >
            <div className="cart-item-left">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />

              <div>
                <h3>{item.name}</h3>
                <p>{item.brand}</p>
                <p>Size: {item.selectedSize || 'N/A'}</p>
                <p>₹{(item.price || 0).toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="cart-item-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  updateQuantity(
                    item._id,
                    item.selectedSize,
                    Math.max((item.quantity || 1) - 1, 1)
                  )
                }
              >
                -
              </button>

              <span>{item.quantity || 1}</span>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  updateQuantity(
                    item._id,
                    item.selectedSize,
                    (item.quantity || 1) + 1
                  )
                }
              >
                +
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => removeFromCart(item._id, item.selectedSize)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="info-banner cart-summary-box">
          <h2>Total: ₹{(cartTotal || 0).toLocaleString('en-IN')}</h2>

          <button
            type="button"
            className="order-now-btn"
            onClick={handleOrderNow}
          >
            Order Now
          </button>
        </div>
      </div>
    </main>
  );
}