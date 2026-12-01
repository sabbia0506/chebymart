require('dotenv').config();

module.exports = {
  // true = kode remediasi aktif (parameterized query, jwt.verify, cek role ke DB)
  // false = kode vulnerable aktif, dipakai saat tahap Enumeration dan Exploitation
  SECURE_MODE: process.env.SECURE_MODE === 'true',
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET || 'rahasia123',
  PORT: process.env.PORT || 4000,
  FRONTEND_ORIGIN: process.env.FRONTEND_ORIGIN || '*',
};
