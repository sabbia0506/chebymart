// Entry point untuk server biasa (lokal, Render, Railway).
// Di Vercel, entry point-nya api/[...path].js yang memakai app.js tanpa app.listen.
const app = require('./app');
const { PORT, SECURE_MODE } = require('./config');
const fs = require('fs');
const path = require('path');

const distPath = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(distPath)) {
  console.log('Frontend dist ditemukan, mode satu link aktif');
} else {
  console.log('Frontend dist belum ada, backend jalan sebagai API saja (mode terpisah)');
}

app.listen(PORT, () => {
  console.log(`ChebyMart jalan di port ${PORT}`);
  console.log(`Mode keamanan: ${SECURE_MODE ? 'SECURED (remediasi aktif)' : 'VULNERABLE (buat exploitation)'}`);
});