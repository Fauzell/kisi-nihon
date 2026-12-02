# Rencana modul 宿泊 (Akomodasi / Perhotelan)

Dibuat 2 Des 2026 dengan skill EBLA + `pengajaran-berbasis-riset`. Status: **draf, belum tayang** (belum disambungkan ke `web/`, SQL, admin).

## 1. Audit sumber (tahap 1)
- Dua berkas hasil OCR dua bahasa (Jepang/Inggris) buku teks 宿泊分野 2024, 全国旅館ホテル生活衛生同業組合連合会: tingkat 1 (±2.000 baris) dan tingkat 2 (±2.800 baris). Hak cipta milik penerbit: semua kalimat ditulis ulang sendiri.
- **Cakupan jujur:** tingkat 1 dibaca hampir seluruhnya (daftar isi tidak); tingkat 2 dibaca sebagian besar, bagian yang tidak dibaca tuntas tidak dipakai untuk fakta. OCR berantakan: furigana salah baca, definisi 3 jenis keigo di tingkat 1 hilang (dipakai dari tingkat 2 dan pengetahuan umum). Fakta rinci (angka, urutan kaiseki, konsentrasi disinfektan, daftar alergen) **PERLU DICEK** pekerja perhotelan.
- Istilah **belum lewat korpus SOP** (frekuensi); 172 istilah, semua PERLU DICEK.

## 2. Peta modul (tahap 2 dan 4)
4 buku, 33 bab, 1 pelajaran per bab, tujuan terukur (kata kerja Bloom + ukuran, tuntas ≥ 80%):
- **A Kerja front desk** (A1–A5): reservasi, biaya dan pembatalan, check-in, peran petugas, check-out.
- **B Melayani tamu dan restoran** (B1–B12): sapaan, keigo, bungkukan, bagasi, disabilitas, telepon dan keluhan, penampilan, menyajikan, washoku/kaiseki, menu Barat, alergi, istilah restoran.
- **C Rencana, humas, keselamatan** (C1–C7).
- **D Lanjutan (tingkat 2)** (D1–D9): hukum usaha, daftar tamu, overbooking, PMS, yield management, branding, menu dan minuman, HACCP, kebakaran dan muntahan.
Pilot (bab contoh gratis): A1.

## 3. Teori dipakai (tahap 3; sitasi dari ingatan, tidak diverifikasi)
Worked example (situasi kerja berjawaban), retrieval practice (cek ○×), segmenting (1 konsep per langkah), advance organizer (tujuan di awal), scaffolding (A → B → C → D). Tidak ada klaim "efektif"; belum diuji ke pembelajar.

## 4. QA (tahap 7)
- `node tools/cek-istilah.mjs konten/ssw/shukuhaku-istilah.js`: lolos (172 istilah).
- `node tools/modul-pilot.mjs ...`: lolos (33 bab, 99 cek, furigana lengkap).
- **Belum:** pemeriksaan isi oleh penutur Jepang/pekerja perhotelan; soal latihan (di luar permintaan).

## 5. Bagian yang paling butuh gambar (uji pemilihan bab, `docs/acuan-gambar-modul.md`)
Gambar **belum dibuat**; tunggu perintah "muncullah gambar modul". Aturan: SVG ≤ 4 KB, buatan sendiri, tanpa foto, hanya di langkah Penjelasan.

| Prioritas | Bab | Gambar | Alasan |
| --- | --- | --- | --- |
| Kuat | B3 Tiga bungkukan | Tiga siluet dengan sudut 15°/30°/45° | Sudut sulit dijelaskan dengan kata |
| Kuat | B10 Menu Barat dan alat makan | Penataan meja: pisau, garpu, sendok, piring, urutan dari luar | Posisi spasial |
| Kuat | B9 Washoku dan kaiseki | Susunan 一汁三菜 pada nampan | Posisi nasi, sup, lauk |
| Kuat | A1/A3 Alur front desk | Bagan alur check-in 5 langkah | Urutan proses |
| Kuat | C5/C6 Jalur evakuasi | Denah sederhana 2 jalur ke pintu darurat | Konsep 2方向避難 spasial |
| Mungkin | B4 Bagasi dan langkah | Posisi petugas sedikit di depan tamu | Posisi relatif |
| Mungkin | D8 Tiga prinsip pencegahan | 3 ikon: tidak menempel, tidak berkembang, dimatikan | Mengikat 3 istilah |
| Cukup teks/tabel | Sisanya | Tidak perlu | Istilah, aturan, dan alur singkat |

## 6. Sebelum tayang (butuh persetujuan pemilik)
- Kode akses (usul `ssw:shukuhaku`) dan judul ("Akomodasi 宿泊"): konfirmasi.
- Sambungkan: `MD_FILES`/`MD_JUMLAH`/`MD_JUDUL` di `web/index.html` dan `web/admin/index.html`, `AK_BIDANG`/`AK_NAMA`/`PF_KODE_NAMA`, `VK_SSW`, SQL `produk_daftar()` + `paket_harga`, lalu `modul-pilot` ke `web/assets/kosakata-modul-shukuhaku.js` (VK_MODUL_SK), `npm run build`, `seed-modul.mjs` di VPS.
