const jwt = require('jsonwebtoken');
const pool = require('../db');
const { SECURE_MODE, JWT_SECRET } = require('../config');

function getTokenFromHeader(req) {
  const header = req.headers['authorization'] || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return null;
  return token;
}

// requireAuth: wajib login, isi req.user dari token
// Mode vulnerable, sengaja pakai jwt.decode() yang TIDAK memverifikasi signature.
// Siapa pun bisa mengubah payload token (mis. role user -> admin) tanpa perlu tahu JWT_SECRET,
// karena backend tidak pernah mengecek apakah signature-nya valid.
function requireAuthVulnerable(req, res, next) {
  const token = getTokenFromHeader(req);
  if (!token) return res.status(401).json({ error: 'Token tidak ditemukan' });

  const decoded = jwt.decode(token); // TIDAK ADA VERIFIKASI SIGNATURE
  if (!decoded) return res.status(401).json({ error: 'Token tidak valid' });

  req.user = decoded;
  next();
}

// Mode secured, pakai jwt.verify() dengan algoritma dikunci ke HS256 dan secret wajib valid.
// Token kedaluwarsa atau signature tidak cocok otomatis ditolak oleh library.
function requireAuthSecure(req, res, next) {
  const token = getTokenFromHeader(req);
  if (!token) return res.status(401).json({ error: 'Token tidak ditemukan' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token tidak valid atau sudah kedaluwarsa' });
  }
}

// requireAdmin: dipasang setelah requireAuth, mengecek role admin
// Mode vulnerable, HANYA percaya field role yang ada di payload token.
// Kalau attacker berhasil menyisipkan role:"admin" ke payload (lihat requireAuthVulnerable),
// endpoint ini otomatis meloloskannya, privilege escalation berhasil.
function requireAdminVulnerable(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Akses ditolak, khusus admin' });
  }
  next();
}

// Mode secured, role dari token TIDAK langsung dipercaya.
// Backend query ulang ke database pakai id dari token, baru putuskan berdasarkan role yang tersimpan di DB.
async function requireAdminSecure(req, res, next) {
  try {
    const result = await pool.query('SELECT role FROM users WHERE id = $1', [req.user.id]);
    const user = result.rows[0];
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Akses ditolak, khusus admin' });
    }
    next();
  } catch (err) {
    return res.status(500).json({ error: 'Gagal memverifikasi akses' });
  }
}

module.exports = {
  requireAuth: SECURE_MODE ? requireAuthSecure : requireAuthVulnerable,
  requireAdmin: SECURE_MODE ? requireAdminSecure : requireAdminVulnerable,
};
