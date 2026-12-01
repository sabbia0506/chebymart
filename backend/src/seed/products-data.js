// Data katalog ChebyMart, 50 produk terbagi 8 kategori minimarket
// icon menentukan bentuk ikon di gambar placeholder, color menentukan warna dasar kartu

module.exports = [
  // ===== Buah & Sayur =====
  { category: 'Buah & Sayur', name: 'Apel Fuji 1 kg', description: 'Apel fuji segar warna merah, rasa manis renyah, cocok untuk camilan sehat atau jus.', price: 32000, unit: '1 kg', stock: 40, icon: 'apple', color: '#e63946' },
  { category: 'Buah & Sayur', name: 'Pisang Cavendish 1 sisir', description: 'Pisang cavendish matang pohon, tekstur lembut, sumber energi dan kalium harian.', price: 18000, unit: '1 sisir', stock: 35, icon: 'banana', color: '#f4a300' },
  { category: 'Buah & Sayur', name: 'Tomat Merah 1 kg', description: 'Tomat merah segar untuk masakan sehari-hari, cocok untuk sambal, sup, dan salad.', price: 12000, unit: '1 kg', stock: 50, icon: 'tomato', color: '#d62828' },
  { category: 'Buah & Sayur', name: 'Wortel 1 kg', description: 'Wortel segar lokal, renyah dan manis, cocok untuk sup, tumisan, dan jus.', price: 14000, unit: '1 kg', stock: 45, icon: 'carrot', color: '#f3722c' },
  { category: 'Buah & Sayur', name: 'Bayam 1 ikat', description: 'Bayam hijau segar, dipanen harian, cocok untuk sayur bening dan tumisan.', price: 5000, unit: '1 ikat', stock: 60, icon: 'leaf', color: '#2a9d8f' },
  { category: 'Buah & Sayur', name: 'Jeruk Medan 1 kg', description: 'Jeruk medan rasa asam manis segar, kaya vitamin C, cocok untuk langsung dimakan atau peras.', price: 25000, unit: '1 kg', stock: 38, icon: 'orange', color: '#fb8500' },
  { category: 'Buah & Sayur', name: 'Kentang 1 kg', description: 'Kentang lokal ukuran sedang, tekstur padat, cocok untuk digoreng, direbus, atau dibuat sup.', price: 16000, unit: '1 kg', stock: 42, icon: 'potato', color: '#c89666' },

  // ===== Susu & Telur =====
  { category: 'Susu & Telur', name: 'Susu UHT Full Cream 1 L', description: 'Susu UHT full cream kemasan karton 1 liter, sumber kalsium untuk kebutuhan harian keluarga.', price: 19500, unit: '1 L', stock: 55, icon: 'milk', color: '#f1faee' },
  { category: 'Susu & Telur', name: 'Telur Ayam Ras 1 kg', description: 'Telur ayam ras segar grade A, cocok untuk kebutuhan masak harian dan baking.', price: 28000, unit: '1 kg', stock: 60, icon: 'egg', color: '#ffe8b8' },
  { category: 'Susu & Telur', name: 'Yogurt Plain 250 ml', description: 'Yogurt plain rendah lemak, tekstur creamy, cocok dikonsumsi langsung atau campuran granola.', price: 12500, unit: '250 ml', stock: 30, icon: 'yogurt', color: '#e9edc9' },
  { category: 'Susu & Telur', name: 'Keju Cheddar Slice 165 g', description: 'Keju cheddar slice siap pakai, cocok untuk roti lapis, burger, dan topping masakan.', price: 24000, unit: '165 g', stock: 25, icon: 'cheese', color: '#ffb703' },
  { category: 'Susu & Telur', name: 'Mentega Tawar 200 g', description: 'Mentega tawar untuk memasak dan baking, tekstur lembut dan aroma khas.', price: 21000, unit: '200 g', stock: 20, icon: 'butter', color: '#ffd166' },
  { category: 'Susu & Telur', name: 'Susu Kental Manis 370 g', description: 'Susu kental manis kemasan kaleng, cocok untuk pelengkap minuman dan kue tradisional.', price: 13500, unit: '370 g', stock: 40, icon: 'milk-can', color: '#fff3b0' },

  // ===== Roti & Snack =====
  { category: 'Roti & Snack', name: 'Roti Tawar Gandum 400 g', description: 'Roti tawar gandum utuh, tekstur lembut, cocok untuk sarapan dan bekal sandwich.', price: 17000, unit: '400 g', stock: 30, icon: 'bread', color: '#deb887' },
  { category: 'Roti & Snack', name: 'Keripik Kentang Original 68 g', description: 'Keripik kentang rasa original, renyah, cocok untuk camilan santai di rumah.', price: 11000, unit: '68 g', stock: 50, icon: 'chips', color: '#ffb703' },
  { category: 'Roti & Snack', name: 'Biskuit Gandum 300 g', description: 'Biskuit gandum rendah gula, cocok untuk camilan sehat di sela aktivitas.', price: 14500, unit: '300 g', stock: 35, icon: 'biscuit', color: '#e0a458' },
  { category: 'Roti & Snack', name: 'Wafer Cokelat 180 g', description: 'Wafer renyah berlapis krim cokelat, cocok untuk camilan keluarga.', price: 9500, unit: '180 g', stock: 45, icon: 'wafer', color: '#6f4e37' },
  { category: 'Roti & Snack', name: 'Kacang Atom 250 g', description: 'Kacang atom gurih pedas, camilan favorit untuk menemani waktu santai.', price: 15000, unit: '250 g', stock: 40, icon: 'nuts', color: '#b5651d' },
  { category: 'Roti & Snack', name: 'Donat Mini Isi 6', description: 'Donat mini lembut dengan taburan gula halus, cocok untuk camilan atau sarapan.', price: 20000, unit: 'isi 6', stock: 18, icon: 'donut', color: '#ff70a6' },
  { category: 'Roti & Snack', name: 'Granola Bar 5 pcs', description: 'Granola bar oat dan madu, camilan praktis tinggi serat untuk aktivitas padat.', price: 23000, unit: '5 pcs', stock: 28, icon: 'granola', color: '#a98467' },

  // ===== Minuman =====
  { category: 'Minuman', name: 'Air Mineral 600 ml', description: 'Air mineral kemasan botol 600 ml, praktis dibawa untuk kebutuhan sehari-hari.', price: 4000, unit: '600 ml', stock: 80, icon: 'water', color: '#90e0ef' },
  { category: 'Minuman', name: 'Teh Botol Melati 450 ml', description: 'Teh melati siap minum rasa segar, cocok diminum dingin kapan saja.', price: 6000, unit: '450 ml', stock: 60, icon: 'tea', color: '#8d9440' },
  { category: 'Minuman', name: 'Kopi Instan Sachet 20 g', description: 'Kopi instan rasa original, praktis diseduh untuk memulai hari.', price: 2500, unit: '20 g', stock: 100, icon: 'coffee', color: '#6f4e37' },
  { category: 'Minuman', name: 'Jus Jeruk Kemasan 250 ml', description: 'Jus jeruk dari buah asli, tanpa pengawet tambahan, segar untuk pelengkap sarapan.', price: 8500, unit: '250 ml', stock: 40, icon: 'juice', color: '#fb8500' },
  { category: 'Minuman', name: 'Minuman Isotonik 500 ml', description: 'Minuman isotonik pengganti cairan tubuh, cocok dikonsumsi setelah berolahraga.', price: 7000, unit: '500 ml', stock: 50, icon: 'sports-drink', color: '#00b4d8' },
  { category: 'Minuman', name: 'Susu Cokelat UHT 200 ml', description: 'Susu UHT rasa cokelat kemasan kotak kecil, praktis untuk bekal anak sekolah.', price: 5500, unit: '200 ml', stock: 65, icon: 'choco-milk', color: '#7f5539' },
  { category: 'Minuman', name: 'Soda Rasa Jeruk 390 ml', description: 'Minuman bersoda rasa jeruk, segar diminum dingin bersama keluarga.', price: 6500, unit: '390 ml', stock: 55, icon: 'soda', color: '#f77f00' },

  // ===== Sembako & Bumbu =====
  { category: 'Sembako & Bumbu', name: 'Beras Premium 5 kg', description: 'Beras putih premium pulen, cocok untuk kebutuhan nasi sehari-hari keluarga.', price: 68000, unit: '5 kg', stock: 30, icon: 'rice', color: '#f1faee' },
  { category: 'Sembako & Bumbu', name: 'Minyak Goreng 2 L', description: 'Minyak goreng kemasan jerigen 2 liter, jernih dan cocok untuk segala jenis masakan.', price: 34000, unit: '2 L', stock: 40, icon: 'oil', color: '#e9c46a' },
  { category: 'Sembako & Bumbu', name: 'Gula Pasir 1 kg', description: 'Gula pasir putih bersih, cocok untuk kebutuhan masak dan membuat minuman.', price: 16000, unit: '1 kg', stock: 50, icon: 'sugar', color: '#f8f9fa' },
  { category: 'Sembako & Bumbu', name: 'Garam Dapur 500 g', description: 'Garam beryodium kemasan praktis, bahan dasar wajib untuk masakan harian.', price: 5000, unit: '500 g', stock: 60, icon: 'salt', color: '#dee2e6' },
  { category: 'Sembako & Bumbu', name: 'Kecap Manis 600 ml', description: 'Kecap manis kental legit, cocok untuk tumisan, marinasi, dan cocolan.', price: 18000, unit: '600 ml', stock: 35, icon: 'soy-sauce', color: '#3d2b1f' },
  { category: 'Sembako & Bumbu', name: 'Tepung Terigu Serbaguna 1 kg', description: 'Tepung terigu serbaguna untuk gorengan, kue, dan roti rumahan.', price: 13000, unit: '1 kg', stock: 45, icon: 'flour', color: '#f8edeb' },
  { category: 'Sembako & Bumbu', name: 'Bumbu Racik Rendang 45 g', description: 'Bumbu instan racikan rendang, praktis untuk memasak tanpa perlu meracik bumbu dari awal.', price: 6000, unit: '45 g', stock: 55, icon: 'spice', color: '#9d0208' },

  // ===== Daging & Ikan =====
  { category: 'Daging & Ikan', name: 'Daging Ayam Fillet 500 g', description: 'Daging ayam fillet segar tanpa tulang, cocok untuk digoreng, ditumis, atau dipanggang.', price: 28000, unit: '500 g', stock: 30, icon: 'chicken', color: '#e76f51' },
  { category: 'Daging & Ikan', name: 'Daging Sapi Giling 500 g', description: 'Daging sapi giling segar, cocok untuk bakso, bola daging, dan tumisan.', price: 55000, unit: '500 g', stock: 20, icon: 'beef', color: '#9d0208' },
  { category: 'Daging & Ikan', name: 'Ikan Kembung 1 kg', description: 'Ikan kembung segar dari nelayan lokal, cocok untuk digoreng atau dibakar.', price: 32000, unit: '1 kg', stock: 25, icon: 'fish', color: '#219ebc' },
  { category: 'Daging & Ikan', name: 'Udang Segar 500 g', description: 'Udang segar ukuran sedang, cocok untuk tumisan, sup, dan goreng tepung.', price: 45000, unit: '500 g', stock: 18, icon: 'shrimp', color: '#f4845f' },
  { category: 'Daging & Ikan', name: 'Nugget Ayam 500 g', description: 'Nugget ayam beku siap goreng, praktis untuk bekal dan camilan keluarga.', price: 32000, unit: '500 g', stock: 35, icon: 'nugget', color: '#e9c46a' },
  { category: 'Daging & Ikan', name: 'Bakso Sapi 500 g', description: 'Bakso sapi beku isi padat, praktis dimasak untuk mi bakso rumahan.', price: 29000, unit: '500 g', stock: 28, icon: 'meatball', color: '#6d4c41' },

  // ===== Perawatan Diri =====
  { category: 'Perawatan Diri', name: 'Sabun Mandi Cair 450 ml', description: 'Sabun mandi cair dengan busa lembut, menjaga kelembapan kulit sehari-hari.', price: 22000, unit: '450 ml', stock: 40, icon: 'soap', color: '#90be6d' },
  { category: 'Perawatan Diri', name: 'Sampo Anti Ketombe 340 ml', description: 'Sampo formula anti ketombe, membersihkan kulit kepala dan menyegarkan rambut.', price: 27000, unit: '340 ml', stock: 35, icon: 'shampoo', color: '#4ea8de' },
  { category: 'Perawatan Diri', name: 'Pasta Gigi 190 g', description: 'Pasta gigi dengan fluoride, membantu mencegah gigi berlubang dan menyegarkan napas.', price: 13500, unit: '190 g', stock: 50, icon: 'toothpaste', color: '#48cae4' },
  { category: 'Perawatan Diri', name: 'Tisu Basah 50 lembar', description: 'Tisu basah praktis untuk membersihkan tangan dan wajah kapan saja.', price: 9500, unit: '50 lembar', stock: 45, icon: 'wipes', color: '#ffc8dd' },
  { category: 'Perawatan Diri', name: 'Hand Sanitizer 100 ml', description: 'Hand sanitizer gel membersihkan tangan tanpa bilas, praktis dibawa bepergian.', price: 15000, unit: '100 ml', stock: 50, icon: 'sanitizer', color: '#80ed99' },

  // ===== Rumah Tangga =====
  { category: 'Rumah Tangga', name: 'Deterjen Bubuk 800 g', description: 'Deterjen bubuk daya bersih kuat, cocok untuk cucian harian keluarga.', price: 19000, unit: '800 g', stock: 40, icon: 'detergent', color: '#118ab2' },
  { category: 'Rumah Tangga', name: 'Sabun Cuci Piring 750 ml', description: 'Sabun cuci piring cair, membersihkan minyak membandel dengan cepat.', price: 14500, unit: '750 ml', stock: 45, icon: 'dish-soap', color: '#06d6a0' },
  { category: 'Rumah Tangga', name: 'Tisu Gulung 4 Roll', description: 'Tisu toilet lembut dan kuat, kebutuhan pokok kamar mandi rumah.', price: 21000, unit: '4 roll', stock: 50, icon: 'tissue', color: '#f8f9fa' },
  { category: 'Rumah Tangga', name: 'Kantong Sampah 20 pcs', description: 'Kantong sampah ukuran sedang, tebal dan tidak mudah sobek.', price: 10000, unit: '20 pcs', stock: 55, icon: 'trash-bag', color: '#2b2d42' },
  { category: 'Rumah Tangga', name: 'Pengharum Ruangan 300 ml', description: 'Pengharum ruangan semprot aroma lembut, menyegarkan udara di dalam rumah.', price: 24000, unit: '300 ml', stock: 30, icon: 'air-freshener', color: '#b298dc' },
];
