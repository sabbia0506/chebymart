import React, { useState } from 'react';
import { api } from '../api';

export default function TrackOrder() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setNotFound(false);
    setLoading(true);
    try {
      const data = await api.trackOrder(code);
      if (data.found) {
        setResult(data.order);
      } else {
        setNotFound(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container narrow">
      <h1>Lacak Pesanan</h1>
      <p>Masukkan kode pesanan yang kamu terima setelah checkout, contoh: CHB-DEMO01</p>
      <form className="track-form" onSubmit={handleSubmit}>
        <input
          placeholder="Masukkan kode pesanan"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Mencari...' : 'Cek Status'}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}
      {notFound && <p className="error-text">Pesanan tidak ditemukan.</p>}
      {result && (
        <div className="track-result">
          <p><strong>Kode:</strong> {result.order_code}</p>
          <p><strong>Atas Nama:</strong> {result.customer_name}</p>
          <p><strong>Status:</strong> {result.status}</p>
        </div>
      )}
    </main>
  );
}
