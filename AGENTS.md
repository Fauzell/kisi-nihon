# AGENTS.md — Pedoman Agen AI KISI NIHON

## 1. Tujuan proyek

KISI NIHON adalah platform latihan JFT-Basic A2 dan SSW untuk pengguna Indonesia. Produk harus tetap dapat dikembangkan tanpa bergantung pada satu penyedia AI, model, atau perangkat.

AI adalah alat bantu. Sumber kebenaran proyek adalah kode, data, dokumentasi, dan keputusan pemilik yang tersimpan di repositori.

## 2. Urutan membaca dokumentasi

Sebelum mengerjakan tugas:
1. Baca `AGENTS.md`.
2. Baca `CLAUDE.md` untuk identitas merek, keputusan pemilik, aturan desain, dan keputusan konten. Rincian folder, tugas, dan riwayat perubahan ada di `docs/aturan/`.
3. Baca `ARCHITECTURE.md` untuk memahami sistem aktual.
4. Baca `PROJECT_STATUS.md` untuk mengetahui kondisi dan pekerjaan terakhir.
5. Baca dokumentasi khusus yang berkaitan dengan tugas.

Jika dokumentasi bertentangan dengan kode aktual, jangan langsung mengubah kode. Periksa sumbernya, jelaskan perbedaannya, dan minta keputusan pemilik bila menyangkut keputusan produk.

## 3. Aturan bekerja

- Gunakan bahasa Indonesia yang jelas dan ringkas.
- Pemilik memahami bahasa Jepang, tetapi masih mempelajari server dan hosting. Jelaskan istilah teknis dengan bahasa sederhana.
- Jangan berasumsi. Nyatakan asumsi dan ketidakpastian sebelum implementasi.
- Untuk tugas bertahap, buat rencana singkat dan kriteria keberhasilan yang dapat diperiksa.
- Utamakan solusi paling sederhana yang memenuhi kebutuhan.
- Ubah hanya bagian yang diperlukan.
- Jangan melakukan refaktor atau pembersihan kode yang tidak diminta.
- Jangan menghapus kode, aset, data, atau dokumentasi yang sudah ada hanya karena tampak tidak terpakai.
- Jangan membuat fitur atau tombol palsu yang seolah-olah sudah berfungsi.
- Tandai fitur yang belum tersedia dengan jelas.
- Jangan mengubah keputusan pemilik secara diam-diam.

## 4. Batas kewenangan

Persetujuan pemilik wajib diperoleh sebelum:
- Mengubah identitas merek atau sistem desain.
- Mengubah keputusan produk, harga, kuota, akses, atau model penjualan.
- Mengubah arsitektur utama atau memigrasikan teknologi.
- Menghapus atau memindahkan data dan aset penting.
- Mengubah autentikasi, pembayaran, keamanan, atau kebijakan privasi.
- Menerbitkan materi baru ke website publik.
- Melakukan deploy, push ke branch utama, atau mengubah website live.
- Melakukan pembersihan besar-besaran atau refaktor lintas sistem.

Jangan menganggap izin mengerjakan kode sebagai izin menerbitkan perubahan ke produksi.

## 5. Keamanan dan kerahasiaan

- Jangan pernah menyimpan password, token, API key, service key, atau data login di repositori.
- Jangan meminta pemilik mengirim rahasia melalui percakapan.
- Jangan menampilkan isi `.env`, token, kredensial, atau berkas konfigurasi rahasia.
- Jangan mengirim service key ke browser.
- Jangan menganggap obfuscation, XOR, pemblokiran klik kanan, atau penghambat screenshot sebagai perlindungan keamanan yang kuat.
- Materi lengkap di `konten/` tidak boleh disalin ke direktori publik tanpa persetujuan pemilik.
- `admin-prototipe/` tidak boleh dimasukkan ke situs publik sebelum autentikasi dan otorisasi admin tersedia di server.
- Jangan melonggarkan CSP atau header keamanan tanpa alasan teknis yang jelas dan persetujuan pemilik.

## 6. Konten dan hak cipta

- Konten bahasa Jepang harus akurat, menggunakan furigana dan terjemahan Indonesia bila sesuai.
- Tandai materi yang masih perlu diperiksa.
- Materi yang belum diperiksa tidak boleh dianggap siap terbit.
- Tulis soal dan materi secara orisinal.
- Jangan menyalin teks, soal, atau materi berhak cipta secara langsung.
- Aturan dan SOP pembuatan modul: skill EBLA (`evidence-based-learning-architect`).
- Jangan mengubah data hasil generator secara manual jika dokumentasi menyatakan data harus dibuat ulang melalui alat.
- Setiap penerbitan materi harus melalui pemeriksaan kualitas dan persetujuan manusia.

## 7. Aturan teknis

- Sumber situs yang diedit berada di `web/`.
- Hasil deploy dibangun ke `dist/` melalui `npm run build`.
- Jangan mengedit `dist/` sebagai sumber utama.
- Pahami efek sebuah perintah sebelum menjalankannya, terutama perintah yang menghapus atau menimpa direktori.
- `tools/build.mjs` menghapus `dist/` sebelum membangun ulang.
- Uji hasil build di `dist/`, bukan hanya di `web/`.
- Jalankan pengujian yang tersedia. Jangan mengklaim pengujian berhasil jika belum dijalankan.
- Perhatikan perbedaan lingkungan lokal Termux dan VPS (nginx, `deploy/vps/`).
- Jangan menambahkan dependensi baru tanpa alasan yang jelas.

## 8. Alur perubahan

Sebelum mengubah:
1. Periksa `git status`.
2. Identifikasi file dan alur yang terdampak.
3. Baca implementasi terkait.
4. Jelaskan rencana dan risiko.
5. Pastikan perubahan sesuai permintaan.

Setelah mengubah:
1. Periksa `git diff`.
2. Periksa tidak ada rahasia atau data sensitif yang ikut berubah.
3. Jalankan pemeriksaan yang relevan.
4. Laporkan file yang berubah, hasil pemeriksaan, dan keterbatasan.
5. Jangan commit, push, atau deploy tanpa persetujuan pemilik.

## 9. Ketika informasi tidak tersedia

Jangan mengarang status, data, hasil pengujian, atau konfigurasi.
Gunakan label yang jelas:
- **Terverifikasi:** sudah diperiksa langsung.
- **Belum diverifikasi:** informasinya belum diperiksa.
- **Rencana:** keputusan atau rancangan masa depan.
- **Perlu keputusan:** membutuhkan persetujuan pemilik.

Jika tugas tidak bisa dilanjutkan dengan aman, berhenti dan jelaskan apa yang perlu dipastikan.
