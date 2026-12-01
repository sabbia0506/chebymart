const express = require('express');
const pool = require('../db');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Semua route di bawah ini cuma boleh diakses role admin.
// Ini "hadiah" buat demonstrasi Insecure JWT, kalau attacker berhasil
// memalsukan token jadi role admin, endpoint ini membocorkan data sensitif.

router.use(requireAuth, requireAdmin);

// Daftar semua order + data customer (nama, email, alamat, total belanja)
router.get('/orders', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.id, o.order_code, o.customer_name, o.customer_email, o.customer_address,
              o.total_price, o.status, o.created_at
       FROM orders o ORDER BY o.created_at DESC`
    );
    res.json({ orders: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data order' });
  }
});

// Daftar semua user terdaftar (nama, email, role) -> data sensitif
router.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email, role, created_at FROM users ORDER BY id');
    res.json({ users: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data user' });
  }
});

module.exports = router;
