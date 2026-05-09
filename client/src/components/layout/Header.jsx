import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link to="/" className="brand">
          ShoeVerse
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({cartItems.length})</Link>
          <Link to="/admin">Admin</Link>
          {user ? (
            <button className="link-button" onClick={logout}>
              Logout
            </button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}