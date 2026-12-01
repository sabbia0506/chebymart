const express = require('express');
const pool = require('../db');
const { SECURE_MODE } = require('../config');

const router = express.Router();

// GET /api/products          -> daftar semua produk (buat halaman katalog)
// GET /api/products?search=  -> cari produk berdasarkan nama (TITIK BLIND SQLI #1)
//
// VULNERABLE: query string dibangun lewat concatenation langsung, tanpa parameter binding.
// Input user masuk apa adanya ke klausa WHERE, jadi bisa disisipi payload SQL
// (mis. ' OR 1=1 -- , ' AND 1=CAST((SELECT version()) AS INT)-- , ' AND (SELECT 1 FROM pg_sleep(3))-- )
//
// SECURE: pakai parameterized query ($1) dan input dibatasi panjang karakternya.
router.get('/', async (req, res) => {
  const { search, category } = req.query;

  try {
    if (!search) {
      const result = category
        ? await pool.query('SELECT * FROM products WHERE category = $1 ORDER BY id', [category])
        : await pool.query('SELECT * FROM products ORDER BY id');
      return res.json({ products: result.rows });
    }

    if (SECURE_MODE) {
      const q = String(search).slice(0, 100); // input validation, batasi panjang
      const result = await pool.query(
        'SELECT * FROM products WHERE name ILIKE $1 ORDER BY id LIMIT 50',
        [`%${q}%`]
      );
      return res.json({ products: result.rows });
    }

    // VULNERABLE PATH
    const sql = `SELECT * FROM products WHERE name ILIKE '%${search}%' ORDER BY id LIMIT 50`;
    const result = await pool.query(sql);
    return res.json({ products: result.rows });
  } catch (err) {
    if (SECURE_MODE) {
      // pesan error digeneralisasi, tidak membocorkan detail SQL
      return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
    // vulnerable: biarkan pesan error database aslinya lewat (berguna buat enumeration DB fingerprint)
    return res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Produk tidak ditemukan' });
    res.json({ product: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil produk' });
  }
});

module.exports = router;
