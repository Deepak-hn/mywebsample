import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  addressType: 'Home',
  addressLine: '',
  landmark: '',
  pincode: '',
  password: '',
  confirmPassword: ''
};

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.addressLine ||
      !form.landmark ||
      !form.pincode ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError('Please fill all fields.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Password and confirm password do not match.');
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem('shoeverse_users')) || [];

    const alreadyExists = existingUsers.find(
      (user) => user.email.toLowerCase() === form.email.toLowerCase()
    );

    if (alreadyExists) {
      setError('Email already registered. Please login.');
      return;
    }

    const newUser = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      addressType: form.addressType,
      addressLine: form.addressLine,
      landmark: form.landmark,
      pincode: form.pincode,
      password: form.password
    };

    localStorage.setItem(
      'shoeverse_users',
      JSON.stringify([...existingUsers, newUser])
    );

    navigate('/login');
  };

  return (
    <main className="page-pad">
      <div className="auth-card signup-card">
        <div>
          <p className="eyebrow">Create account</p>
          <h1>Sign Up</h1>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-two-col">
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              value={form.firstName}
              onChange={handleChange}
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              value={form.lastName}
              onChange={handleChange}
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone number"
            value={form.phone}
            onChange={handleChange}
          />

          <select
            name="addressType"
            value={form.addressType}
            onChange={handleChange}
          >
            <option value="Home">Home</option>
            <option value="Office">Office</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            name="addressLine"
            placeholder="Complete address"
            value={form.addressLine}
            onChange={handleChange}
          />

          <input
            type="text"
            name="landmark"
            placeholder="Nearest landmark"
            value={form.landmark}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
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

          <div className="password-field">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {error ? <p className="error-text">{error}</p> : null}

          <button className="btn btn-primary auth-submit-btn" type="submit">
            Sign Up
          </button>
        </form>

        <p className="auth-switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}