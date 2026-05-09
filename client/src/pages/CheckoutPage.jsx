import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import fallbackProducts from '../data/fallbackProducts';

export default function CheckoutPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');

  const cartItems = useMemo(() => {
    return fallbackProducts.slice(0, 1).map((item) => ({
      _id: item._id,
      name: item.name,
      image: item.image,
      price: item.price,
      qty: 1,
      brand: item.brand
    }));
  }, []);

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 5000 ? 0 : 99;
  const taxPrice = Math.round(itemsPrice * 0.18);
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleContinue = () => {
    if (
      !form.fullName ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert('Please fill all delivery address fields');
      return;
    }

    const checkoutData = {
      items: cartItems,
      shippingAddress: form,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice
    };

    localStorage.setItem('shoeverse_checkout', JSON.stringify(checkoutData));
    navigate('/place-order');
  };

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-layout">
          <div className="checkout-form-card">
            <p className="eyebrow">Checkout</p>
            <h1>Delivery address</h1>

            <div className="checkout-form-grid">
              <input
                name="fullName"
                placeholder="Full name"
                value={form.fullName}
                onChange={handleChange}
              />
              <input
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
              />
              <input
                name="address"
                placeholder="House no, street, area"
                value={form.address}
                onChange={handleChange}
              />
              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
              <input
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
              />
              <input
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
              />
              <input
                name="country"
                placeholder="Country"
                value={form.country}
                onChange={handleChange}
              />
            </div>

            <div className="payment-block">
              <h2>Payment method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Cash on Delivery</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={paymentMethod === 'UPI'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>UPI</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="CARD"
                  checked={paymentMethod === 'CARD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Credit / Debit Card</span>
              </label>
            </div>

            <button className="primary-btn" type="button" onClick={handleContinue}>
              Continue to place order
            </button>
          </div>

          <aside className="checkout-summary-card">
            <p className="eyebrow">Summary</p>
            <h2>Order summary</h2>

            {cartItems.map((item) => (
              <div key={item._id} className="summary-item">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}

            <div className="summary-row">
              <span>Items</span>
              <span>₹{itemsPrice}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>₹{shippingPrice}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>₹{taxPrice}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}