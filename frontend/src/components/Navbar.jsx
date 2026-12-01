import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const cartCount = items.reduce((n, i) => n + i.quantity, 0);

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(query)}`);
  }

  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link to="/" className="brand">
          Cheby<span>Mart</span>
        </Link>
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Cari produk, misal: susu, roti, sabun..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Cari</button>
        </form>
        <nav className="nav-links">
          <Link to="/lacak">Lacak Pesanan</Link>
          {user ? (
            <>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <span className="nav-user">Hai, {user.name}</span>
              <button className="link-btn" onClick={logout}>Keluar</button>
            </>
          ) : (
            <Link to="/login">Masuk</Link>
          )}
          <Link to="/keranjang" className="cart-link">
            Keranjang {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
