---
name: copywriting-apple
description: Gaya copywriting ala Apple untuk teks produk dan antarmuka KISI NIHON (judul, deskripsi, tombol, notifikasi, pesan galat, keadaan kosong). Pakai setiap kali menulis atau merapikan teks yang dibaca pengguna di web/. Selalu tunduk pada aturan konten di CLAUDE.md.
---

# Copywriting ala Apple untuk KISI NIHON

Tujuan: teks terasa tenang, jelas, dan percaya diri. Pengguna paham dalam sekali baca, lalu tahu apa yang harus diketuk.

## Prinsip (dari cara Apple menulis halaman produk dan Human Interface Guidelines)

1. **Manfaat dulu, fitur belakangan.** Mulai dari apa yang bisa dilakukan pengguna, bukan nama fiturnya.
   Jangan: "Fitur riwayat pembayaran tersedia." Tulis: "Lihat semua pesananmu di satu tempat."
2. **Kalimat pendek, aktif, satu ide.** Kata kerja di depan. Fragmen boleh untuk penekanan.
3. **Konkret, bukan megah.** Pakai angka dan hasil nyata ("20 soal gratis tiap hari"). Buang kata hiperbola ("terbaik", "luar biasa", "revolusioner").
4. **Ritme.** Judul pendek (≤ 8 kata). Pola tiga atau pasangan paralel bila ada beberapa hal ("Latihan. Ulangi. Kuasai."). Jangan memaksa.
5. **Tenang dan percaya diri.** Tanpa tanda seru berlebihan, tanpa huruf kapital teriak, tanpa bujukan menekan.
6. **Hapus kata yang tidak bekerja.** Coret: sangat, sekali, dapat, untuk melakukan, silakan, harap.
7. **Satu arti, satu kata.** Istilah sama di semua halaman (mis. selalu "bab", "kata dikuasai", "pesanan").

## Aturan antarmuka

- **Tombol = kata kerja spesifik**: "Lanjut ujian", "Cek pesanan", "Hapus". Bukan "OK", "Ya", "Submit".
- **Notifikasi**: judul = apa yang terjadi (≤ 6 kata); baris kedua = konteks singkat (nama, waktu); satu aksi utama yang jelas.
- **Galat**: apa yang terjadi + apa yang bisa dilakukan. Jangan menyalahkan pengguna, jangan bercanda.
  Jangan: "Terjadi kesalahan." Tulis: "Pesanan belum terkirim. Coba lagi sebentar."
- **Keadaan kosong**: tenang, beri langkah berikutnya bila ada. "Semua beres. Belum ada yang perlu dilanjutkan."
- **Konfirmasi hapus**: sebut benda yang dihapus dan akibatnya.
- **Waktu relatif**: "2 jam lalu", "baru saja". Hindari tanggal panjang di daftar.

## Batas proyek (menang atas gaya Apple)

Ikuti `CLAUDE.md` bagian Keputusan konten:
- Bahasa Indonesia santai, sapa **"kamu"**, boleh "nggak", "buat", "ya" secukupnya; tanpa bahasa kantor dan tanpa alay.
- Judul ≤ 8 kata, deskripsi satu kalimat pendek (±10 kata), hindari paragraf.
- Jangan memberi kesan bocoran: tidak ada "soal asli", "mirip ujian asli", "persis keluar", "bocoran". Pakai "soal latihan orisinal", "mengikuti format ujian".
- Jangan menjanjikan kelulusan atau keberangkatan. Skor selalu "bukan skor resmi".
- Jangan menulis angka harga di FAQ. Harga coret hanya yang jujur (total beli terpisah).
- Teks Jepang yang diujikan tidak diubah gayanya; konten Jepang tetap akurat dengan furigana dan terjemahan.
- **Setiap teks antarmuka baru wajib masuk `KAMUS` (ID / 日本語 / EN)** di `web/assets/i18n-kamus.js`; teks dinamis dirender lewat `KN.t()`.
- Merek: nama selalu "KISI NIHON"; pengelola ditulis "Tim KISI NIHON"; jangan menyebut pemilik pribadi.

## Cara kerja

1. Tulis versi pertama dari sudut pengguna: apa yang ia lihat, apa yang bisa ia lakukan sekarang.
2. Potong: buang kata yang tidak mengubah arti, pecah kalimat panjang.
3. Ganti kata abstrak dengan yang konkret (angka, nama benda, kata kerja).
4. Baca keras-keras. Kalau tersandung, sederhanakan.
5. Cek batas proyek di atas, lalu tambahkan ke `KAMUS` dalam tiga bahasa.

## Contoh dari proyek (sebelum → sesudah)

| Sebelum | Sesudah |
| --- | --- |
| Pembayaran menunggu | Pesananmu belum dibayar |
| Simulasi JFT belum selesai | Ujianmu belum selesai |
| Ada bab modul belum tuntas | Ada bab yang belum tuntas |
| Tonton iklan, tambah 10 soal | Tonton Iklan (+10 soal di keterangan kecil) |
| Gabung Grup Umum KISI NIHON | Gabung Grup |
| Tidak ada notifikasi baru. | Semua beres. Belum ada yang perlu dilanjutkan. |
