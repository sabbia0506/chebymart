const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const { JWT_SECRET, SECURE_MODE } = require('../config');

const router = express.Router();

// Register, selalu pakai parameterized query dan hash password.
// Blind SQLi topik ini sengaja TIDAK ditaruh di login/register, tapi di fitur search produk
// dan cek status pesanan (lihat routes/products.js dan routes/orders.js).
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nama, email, dan password wajib diisi' });
  }
  try {
    const hashed = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
      [name, email, hashed, 'user']
    );
    res.status(201).json({ user: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Email sudah terdaftar' });
    }
    res.status(500).json({ error: 'Gagal mendaftar' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi' });
  }
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: 'Email atau password salah' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Email atau password salah' });

    const payload = { id: user.id, email: user.email, role: user.role };

    // VULNERABLE: tidak ada expiresIn (token tidak pernah kedaluwarsa), secret lemah di .env
    // SECURE: token diberi masa berlaku, algoritma dikunci
    const token = SECURE_MODE
      ? jwt.sign(payload, JWT_SECRET, { algorithm: 'HS256', expiresIn: '2h' })
      : jwt.sign(payload, JWT_SECRET, { algorithm: 'HS256' });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Gagal login' });
  }
});

module.exports = router;
