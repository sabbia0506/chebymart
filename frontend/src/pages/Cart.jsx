import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { formatPrice } from '../components/ProductCard';

export default function Cart() {
  const { items, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const [form, setForm] = useState({ customer_name: '', customer_email: '', customer_address: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleCheckout(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        user_id: user ? user.id : null,
        items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
      };
      const data = await api.checkout(payload);
      setResult(data.order);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <main className="container">
        <div className="order-success">
          <h2>Pesanan berhasil dibuat</h2>
          <p>Simpan kode pesanan ini untuk melacak status pengiriman.</p>
          <div className="order-code">{result.order_code}</div>
          <p>Total: {formatPrice(result.total_price)}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Keranjang Belanja</h1>
      {items.length === 0 ? (
        <p>Keranjang masih kosong.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((i) => (
              <div className="cart-item" key={i.product.id}>
                <img src={`/images/products/${i.product.image_file}`} alt={i.product.name} />
                <div className="cart-item-info">
                  <strong>{i.product.name}</strong>
                  <span>{formatPrice(i.product.price)}</span>
                </div>
                <div className="qty-control">
                  <button onClick={() => updateQuantity(i.product.id, i.quantity - 1)}>-</button>
                  <span>{i.quantity}</span>
                  <button onClick={() => updateQuantity(i.product.id, i.quantity + 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <form className="checkout-form" onSubmit={handleCheckout}>
            <h2>Data Pengiriman</h2>
            <label>Nama Penerima</label>
            <input required value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
            <label>Email</label>
            <input required type="email" value={form.customer_email} onChange={(e) => setForm({ ...form, customer_email: e.target.value })} />
            <label>Alamat Lengkap</label>
            <textarea required value={form.customer_address} onChange={(e) => setForm({ ...form, customer_address: e.target.value })} />
            <div className="total-row">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            {error && <p className="error-text">{error}</p>}
            <button className="btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Memproses...' : 'Buat Pesanan'}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
