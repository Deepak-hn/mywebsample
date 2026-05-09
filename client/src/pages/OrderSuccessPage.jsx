import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderSuccessPage() {
  const { id } = useParams();

  const order = useMemo(() => {
    const raw = localStorage.getItem('shoeverse_last_order');
    return raw ? JSON.parse(raw) : null;
  }, []);

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-form-card">
          <p className="eyebrow">Success</p>
          <h1>Order placed successfully</h1>
          <p>Your order id is #{id}</p>
          <p>Payment status: {order?.paymentStatus || 'pending'}</p>
          <p>Order status: {order?.orderStatus || 'placed'}</p>

          <div style={{ marginTop: '20px' }}>
            <Link to="/" className="primary-btn">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}