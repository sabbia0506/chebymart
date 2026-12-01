// Catch-all serverless function untuk Vercel.
// Semua request /api/* diarahkan ke Express app yang sama (backend/src/app.js),
// jadi logika dan kedua vulnerability tetap sama persis dengan versi lokal.
module.exports = require('../backend/src/app');