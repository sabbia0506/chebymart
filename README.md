# ChebyMart

Target penetration testing untuk Proyek Akhir Praktikum Keamanan Jaringan 2026, topik A11 (Blind SQL Injection + Insecure JWT). ChebyMart adalah aplikasi minimarket online (katalog 50 produk, keranjang, checkout, lacak pesanan, login, admin dashboard).

## Struktur folder

- `backend/` — Express.js + PostgreSQL. Punya mode `SECURE_MODE=false` (vulnerable, dipakai saat Enumeration/Exploitation) dan `SECURE_MODE=true` (hasil remediasi, dipakai saat Proof).
- `frontend/` — React + Vite, tema warna hijau minimarket.
- `docs/` — dokumentasi tambahan.

## Dua vulnerability yang sengaja ditanam

1. **Blind SQL Injection**, di `GET /api/products?search=` (pencarian produk) dan `GET /api/orders/track?code=` (cek status pesanan tanpa login). Query dibangun lewat string concatenation saat `SECURE_MODE=false`.
2. **Insecure JWT**, middleware auth pakai `jwt.decode()` tanpa verifikasi signature saat `SECURE_MODE=false`, plus token tidak punya masa berlaku dan secret lemah. Target eskalasi: `GET /api/admin/orders` dan `GET /api/admin/users`.

Lihat `backend/src/middleware/auth.js`, `backend/src/routes/products.js`, dan `backend/src/routes/orders.js` untuk detail kode dan komentar penjelasannya.

## Jalankan lokal

Lihat panduan detail di HackMD "ChebyMart - Panduan Build & Deploy". Ringkas:

```
cd backend && cp .env.example .env && npm install
npm run db:schema && npm run db:images && npm run db:seed
npm run dev        # jalan di port 4000, mode vulnerable

cd ../frontend && cp .env.example .env && npm install
npm run dev         # jalan di port 5173
```

## Akun contoh (hasil seed)

- Admin: `admin@chebymart.test` / `Admin@12345`
- User biasa: `user@chebymart.test` / `User@12345`
- Order contoh buat uji fitur lacak pesanan: `CHB-DEMO01`
