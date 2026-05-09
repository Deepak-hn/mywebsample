import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const success = login(form.email, form.password);

    if (!success) {
      setError('Invalid email or password.');
      return;
    }

    navigate('/');
  };

  return (
    <main className="page-pad">
      <div className="auth-card">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Login</h1>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <div className="password-field">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <p className="auth-switch-text auth-help-text">
            Need help? <Link to="/signup">Sign up</Link>
          </p>

          {error ? <p className="error-text">{error}</p> : null}

          <button className="btn btn-primary auth-submit-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}