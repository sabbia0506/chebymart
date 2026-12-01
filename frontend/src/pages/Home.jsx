import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  'Buah & Sayur', 'Susu & Telur', 'Roti & Snack', 'Minuman',
  'Sembako & Bumbu', 'Daging & Ikan', 'Perawatan Diri', 'Rumah Tangga',
];

export default function Home() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getProducts(search, activeCategory)
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, activeCategory]);

  return (
    <main className="container">
      <section className="hero">
        <div>
          <h1>Belanja kebutuhan harian, gampang dan cepat</h1>
          <p>ChebyMart menyediakan kebutuhan sehari-hari lengkap dengan harga bersahabat, diantar sampai depan pintu.</p>
        </div>
      </section>

      <section className="category-bar">
        <button
          className={activeCategory === '' ? 'cat-chip active' : 'cat-chip'}
          onClick={() => setActiveCategory('')}
        >
          Semua
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={activeCategory === c ? 'cat-chip active' : 'cat-chip'}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </section>

      {search && <p className="search-info">Hasil pencarian untuk: <strong>{search}</strong></p>}

      {loading && <p>Memuat produk...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <section className="product-grid">
          {products.length === 0 && <p>Produk tidak ditemukan.</p>}
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      )}
    </main>
  );
}
