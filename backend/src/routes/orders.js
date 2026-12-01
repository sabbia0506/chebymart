const express = require('express');
const pool = require('../db');
const { SECURE_MODE } = require('../config');

const router = express.Router();

function generateOrderCode() {
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CHB-${rand}`;
}

// POST /api/orders -> checkout, bikin order baru dari isi keranjang
// Selalu pakai parameterized query, bukan titik kerentanan.
router.post('/', async (req, res) => {
  const { customer_name, customer_email, customer_address, items, user_id } = req.body;
  if (!customer_name || !customer_email || !customer_address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Data checkout tidak lengkap' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let total = 0;
    const priced = [];
    for (const item of items) {
      const prod = await client.query('SELECT id, price, stock FROM products WHERE id = $1', [item.product_id]);
      const p = prod.rows[0];
      if (!p) throw new Error(`Produk id ${item.product_id} tidak ditemukan`);
      total += p.price * item.quantity;
      priced.push({ product_id: p.id, quantity: item.quantity, price: p.price });
    }

    const orderCode = generateOrderCode();
    const orderResult = await client.query(
      `INSERT INTO orders (order_code, user_id, customer_name, customer_email, customer_address, total_price, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'diproses') RETURNING *`,
      [orderCode, user_id || null, customer_name, customer_email, customer_address, total]
    );
    const order = orderResult.rows[0];

    for (const item of priced) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_order) VALUES ($1, $2, $3, $4)',
        [order.id, item.product_id, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({ order });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
});

// GET /api/orders/track?code=... -> cek status pesanan TANPA LOGIN (TITIK BLIND SQLI #2)
//
// Endpoint ini sengaja dibuat public (tidak perlu auth) supaya pembeli bisa cek status
// cuma pakai kode pesanan, sesuai kebiasaan toko online. Response-nya sengaja minim
// (cuma "ditemukan" / "tidak ditemukan", atau delay waktu respons), jadi ini contoh
// textbook untuk blind SQL injection boolean-based dan time-based, bukan error-based.
//
// VULNERABLE: order_code dari query string digabung langsung ke SQL string.
// SECURE: parameterized query ($1) + validasi format kode pesanan.
router.get('/track', async (req, res) => {
  const { code } = req.query;
  if (!code) return res.status(400).json({ error: 'Kode pesanan wajib diisi' });

  try {
    if (SECURE_MODE) {
      const safeCode = String(code).slice(0, 20);
      const result = await pool.query(
        'SELECT order_code, status, customer_name, created_at FROM orders WHERE order_code = $1',
        [safeCode]
      );
      if (!result.rows[0]) return res.status(404).json({ found: false, message: 'Pesanan tidak ditemukan' });
      return res.json({ found: true, order: result.rows[0] });
    }

    // VULNERABLE PATH
    const sql = `SELECT order_code, status, customer_name, created_at FROM orders WHERE order_code = '${code}'`;
    const result = await pool.query(sql);
    if (!result.rows[0]) return res.status(404).json({ found: false, message: 'Pesanan tidak ditemukan' });
    return res.json({ found: true, order: result.rows[0] });
  } catch (err) {
    if (SECURE_MODE) {
      return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
