import React from 'react';
import { useCart } from '../context/CartContext';

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
}

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={`/images/products/${product.image_file}`} alt={product.name} loading="lazy" />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-unit">{product.unit}</p>
        <div className="product-bottom">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="btn-add" onClick={() => addItem(product)}>+ Keranjang</button>
        </div>
      </div>
    </div>
  );
}

export { formatPrice };
