import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export default function PlaceOrderPage() {
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const checkoutData = useMemo(() => {
    const raw = localStorage.getItem('shoeverse_checkout');
    return raw ? JSON.parse(raw) : null;
  }, []);

  if (!checkoutData) {
    return (
      <main className="checkout-page">
        <div className="container">
          <h1>No checkout data found</h1>
        </div>
      </main>
    );
  }

  const handlePlaceOrder = async () => {
    try {
      setPlacing(true);

      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(checkoutData)
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      const order = await response.json();
      localStorage.setItem('shoeverse_last_order', JSON.stringify(order));
      navigate(`/order-success/${order._id}`);
    } catch (error) {
      alert(error.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-layout">
          <div className="checkout-form-card">
            <p className="eyebrow">Review</p>
            <h1>Place your order</h1>

            <div className="review-block">
              <h3>Delivery address</h3>
              <p>{checkoutData.shippingAddress.fullName}</p>
              <p>{checkoutData.shippingAddress.phone}</p>
              <p>
                {checkoutData.shippingAddress.address}, {checkoutData.shippingAddress.city},{' '}
                {checkoutData.shippingAddress.state} - {checkoutData.shippingAddress.pincode}
              </p>
              <p>{checkoutData.shippingAddress.country}</p>
            </div>

            <div className="review-block">
              <h3>Payment</h3>
              <p>{checkoutData.paymentMethod}</p>
            </div>

            <button className="primary-btn" type="button" onClick={handlePlaceOrder} disabled={placing}>
              {placing ? 'Placing order...' : 'Place order'}
            </button>
          </div>

          <aside className="checkout-summary-card">
            <p className="eyebrow">Summary</p>
            <h2>Order summary</h2>

            {checkoutData.items.map((item) => (
              <div key={item._id} className="summary-item">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}

            <div className="summary-row">
              <span>Items</span>
              <span>₹{checkoutData.itemsPrice}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>₹{checkoutData.shippingPrice}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>₹{checkoutData.taxPrice}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{checkoutData.totalPrice}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}