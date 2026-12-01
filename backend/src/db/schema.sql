-- ChebyMart database schema
-- Jalankan file ini sekali di awal untuk membuat seluruh tabel

DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user', -- 'user' atau 'admin'
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  category VARCHAR(50) NOT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL, -- dalam rupiah
  unit VARCHAR(30) NOT NULL, -- mis. '1 kg', '250 ml', '1 pcs'
  stock INTEGER NOT NULL DEFAULT 0,
  image_file VARCHAR(150) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_code VARCHAR(20) UNIQUE NOT NULL, -- dipakai di fitur cek status tanpa login (titik blind SQLi ke-2)
  user_id INTEGER REFERENCES users(id),
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(150) NOT NULL,
  customer_address TEXT NOT NULL,
  total_price INTEGER NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'diproses', -- diproses, dikirim, selesai
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price_at_order INTEGER NOT NULL
);

CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_orders_order_code ON orders(order_code);
