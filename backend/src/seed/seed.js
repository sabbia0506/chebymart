// Jalankan: node src/seed/seed.js
// Mengisi tabel products (50 item) dan 2 akun user (admin + user biasa)
require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../db');
const products = require('./products-data');
const { slugify } = require('./generate-images');

async function main() {
  console.log('Menghapus data lama...');
  await pool.query('TRUNCATE order_items, orders, products, users RESTART IDENTITY CASCADE');

  console.log('Menambahkan 50 produk...');
  for (const p of products) {
    const imageFile = `${slugify(p.name)}.svg`;
    await pool.query(
      `INSERT INTO products (category, name, description, price, unit, stock, image_file)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [p.category, p.name, p.description, p.price, p.unit, p.stock, imageFile]
    );
  }
  console.log(`${products.length} produk ditambahkan.`);

  console.log('Membuat akun contoh...');
  const adminPass = await bcrypt.hash('Admin@12345', 10);
  const userPass = await bcrypt.hash('User@12345', 10);

  await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)`,
    ['Admin ChebyMart', 'admin@chebymart.test', adminPass, 'admin']
  );
  await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)`,
    ['Sabbia Pembeli', 'user@chebymart.test', userPass, 'user']
  );

  console.log('Akun contoh:');
  console.log('  admin@chebymart.test / Admin@12345 (role admin)');
  console.log('  user@chebymart.test  / User@12345  (role user)');

  // Bikin satu order contoh biar fitur cek status langsung bisa dites
  const orderResult = await pool.query(
    `INSERT INTO orders (order_code, customer_name, customer_email, customer_address, total_price, status)
     VALUES ('CHB-DEMO01', 'Budi Santoso', 'budi@example.com', 'Jl. Margonda Raya No. 10, Depok', 45000, 'dikirim')
     RETURNING id`
  );
  const orderId = orderResult.rows[0].id;
  await pool.query(
    `INSERT INTO order_items (order_id, product_id, quantity, price_at_order) VALUES ($1, 1, 2, 32000)`,
    [orderId]
  );
  console.log('Order contoh dibuat dengan kode CHB-DEMO01');

  await pool.end();
  console.log('Selesai.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
