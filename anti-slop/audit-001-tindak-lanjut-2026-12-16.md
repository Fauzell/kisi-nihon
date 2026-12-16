# Tindak lanjut audit 001 (16 Des 2026)

Pemilik memilih: arah minimalis Jepang dibatalkan, semua 9 temuan diperbaiki di desain yang sekarang. Warna tema tidak berubah.

| No | Perbaikan | Berkas |
|----|-----------|--------|
| 1 | Slider promo Beranda punya tombol jeda/lanjut (aria-pressed). Mode kurangi gerak: tidak berganti otomatis, tombol disembunyikan. | web/index.html |
| 2 | Sapaan Beranda tanpa nama cukup こんにちは, teks "[Nama]" tidak tampil lagi. Profil: "Akunmu" dan email kosong sebelum data masuk. Lembar hasil latihan: baris Peserta hilang bila nama kosong. | web/index.html |
| 3 | Landing: "15 bidang ... dicek Desember 2026". Catatan 外食業 diberi tanggal (berhenti 13 April 2026) dan tautan sumber (Imigrasi Jepang, 27 Maret 2026). | web/index.html, i18n-kamus.js |
| 4 | Teks 11px di Beranda (tile, kata hari ini, cap, grup WA, hak cipta) jadi var(--t-xs) 12px. | web/index.html |
| 5 | Ikon menu jadi kanji semua: Beranda 試 / 語 / 教, landing 試 / 語 / 字 / 技. Ikon garis tinggal di tab bawah (navigasi). | web/index.html |
| 6 | Merah di Beranda dikurangi: kicker jadi abu, label kecil tile gelap jadi netral, slide promo merah jadi terang. Merah tersisa: nama, tombol utama, cap 今日のことば. | web/index.html |
| 7 | Nilai mentah di tile Beranda diganti token: #FFFFFF jadi var(--on-red), rgba putih jadi color-mix on-red, ukuran dan jarak pakai --t-* dan --s-*. | web/index.html |
| 8 | Tombol kedua hero landing jadi "Coba 1 soal dulu" yang langsung menggulir ke kartu soal (#coba). Daftar SSW tetap bisa dibuka dari menu. | web/index.html, i18n-kamus.js |
| 9 | Judul "Pilih bidang kerjamu" jadi "Bidang SSW yang tersedia", jadi tidak lagi mengajak mengetuk daftar yang memang tidak bisa diketuk. | web/index.html, i18n-kamus.js |

Teks baru sudah masuk KAMUS (ID / 日本語 / EN).

Pemeriksaan: `npm run tes` lolos, `npm run data:cek` lolos, semua skrip di index.html lolos `node --check`. `npm run tes:halaman` belum dijalankan karena butuh memasang devDependencies (jsdom) dan itu menunggu izin pemilik. Tampilan belum dicek di browser.

Sisa 11px di halaman lain (latihan, kosakata, hasil) di luar cakupan audit ini.
