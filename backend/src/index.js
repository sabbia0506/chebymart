const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { PORT, FRONTEND_ORIGIN, SECURE_MODE } = require('./config');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');
const meRoutes = require('./routes/me');

const app = express();

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mode: SECURE_MODE ? 'SECURED' : 'VULNERABLE' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/me', meRoutes);

// Endpoint API yang tidak ada tetap balas JSON 404
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan' });
});

// Mode satu link, backend sekaligus menyajikan hasil build frontend.
// Kalau folder frontend/dist ada (setelah frontend di-build), frontend dan backend
// jalan di satu URL yang sama. Request non-API dilayani index.html (SPA fallback).
const distPath = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
  console.log('Frontend dist ditemukan, mode satu link aktif');
} else {
  console.log('Frontend dist belum ada, backend jalan sebagai API saja (mode terpisah)');
}

app.listen(PORT, () => {
  console.log(`ChebyMart jalan di port ${PORT}`);
  console.log(`Mode keamanan: ${SECURE_MODE ? 'SECURED (remediasi aktif)' : 'VULNERABLE (buat exploitation)'}`);
});
