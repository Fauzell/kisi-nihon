# PROJECT STATUS — KISI NIHON

Tanggal audit: 29 November 2026
Branch saat audit awal: `main`
Status awal Git: bersih dan sinkron dengan `origin/main`.

Dokumen ini mencatat apa yang sudah diperiksa, apa yang belum diverifikasi, dan apa yang masih berupa rencana.

## 1. Ringkasan

KISI NIHON saat ini memiliki implementasi website statis berbasis HTML, CSS, dan JavaScript, dengan proses build Node.js dan konfigurasi deploy Netlify.

Repositori juga memiliki:
- Sistem desain bersama.
- Simulasi JFT-Basic A2.
- Data kosakata dan materi latihan.
- Sumber materi lengkap di luar direktori publik.
- Alat pengolahan istilah dan modul pilot.
- Prototipe dashboard admin yang tidak ditayangkan.

Rencana backend, autentikasi, pembayaran, dan Module Builder masih perlu dibangun atau diverifikasi secara terpisah.

## 2. Status berdasarkan area

| Area | Status audit | Catatan |
|---|---|---|
| Website statis | Ada di repositori | Implementasi HTML/CSS/JS |
| Sistem desain | Ada | `web/assets/kisi.css` |
| Landing page | Ada | Perlu pengujian visual aktual |
| Simulasi JFT | Ada | Perlu audit isi dan alur ujian |
| Data soal | Ada | Berada di `web/x/data/` |
| Kosakata | Ada | Beberapa data berada di `web/assets/` |
| Materi lengkap | Ada | Di `konten/`, tidak untuk publikasi langsung |
| Modul pilot | Ada mekanisme generator | Cakupan dan kualitas konten perlu diperiksa |
| Alat korpus | Ada | Perlu verifikasi hasil dan sumber |
| Dashboard admin | Prototipe | Tidak ditayangkan |
| Login Google | Rencana/prototipe | Belum terverifikasi sebagai autentikasi server |
| Database | Rencana | Belum terverifikasi |
| Pembayaran | Rencana | Belum terverifikasi |
| Perlindungan materi server-side | Rencana | Belum terverifikasi |
| Module Builder terintegrasi | Rencana | Belum terverifikasi |
| Pipeline publikasi semiotomatis | Rencana | Otomatisasi menyiapkan publikasi; admin wajib menyetujui sebelum tayang |

Status "ada" berarti berkas atau mekanismenya ditemukan di repositori, bukan berarti seluruh fitur sudah lolos pengujian atau aktif di website produksi.

## 3. Lingkungan pengembangan

Hasil pemeriksaan sebelumnya:
- Node.js Termux: `v26.13.1`
- npm: `12.2.3`
- Dependensi utama: `javascript-obfuscator@4.1.1`
- `npm ci`: berhasil.
- Audit npm: tidak menemukan kerentanan.
- Ada peringatan bahwa skrip `opencollective-postinstall` diblokir. Peringatan ini bukan bukti mesin obfuscator gagal dipasang.
- Netlify dikonfigurasi menggunakan Node.js 22.
- Build belum dinyatakan berhasil dalam audit ini.
- Belum ada skrip `test`, `lint`, atau `check` di `package.json`.

Perlu diperiksa apakah build berjalan konsisten pada Node.js 22 dan Node.js lokal.

## 4. Temuan teknis yang perlu ditindaklanjuti

### Prioritas tinggi

- [ ] Jalankan build secara terkendali dan periksa hasil `dist/`.
- [ ] Uji situs hasil build, bukan hanya folder sumber `web/`.
- [ ] Periksa seluruh halaman penting setelah build.
- [ ] Pastikan tidak ada materi lengkap atau data rahasia masuk ke `dist/`.
- [ ] Audit autentikasi dan otorisasi sebelum fitur akun/pembayaran diaktifkan.
- [ ] Pastikan materi berbayar tidak bergantung pada perlindungan sisi browser.

### Prioritas menengah

- [ ] Periksa ketergantungan alat yang membaca `web/index.html`.
- [ ] Evaluasi penggunaan `fileURLToPath` pada `tools/build.mjs` untuk penanganan path yang mengandung karakter khusus.
- [ ] Periksa dukungan transformasi build terhadap variasi tag `<script>` dan atribut HTML.
- [ ] Tambahkan pengujian otomatis yang sesuai dengan arsitektur saat ini.
- [ ] Buat dokumentasi kontrak format data modul dan kosakata.
- [ ] Periksa konfigurasi CSP ketika integrasi backend/API ditambahkan.

Catatan: daftar di atas merupakan hal yang perlu diuji, bukan pernyataan bahwa semua hal tersebut sudah mengalami kegagalan.

## 5. Temuan konten dan dokumentasi

### JFT-Basic

Dokumentasi `docs/rencana-modul-jft.md` memiliki ketidaksesuaian:
- Bagian awal menyebut 56 bab.
- Rincian tiga buku menyebut 11 + 41 + 16 = 68 bab.

- [ ] Periksa `konten/jft/jft-modul.json` untuk memastikan jumlah bab aktual.
- [ ] Cocokkan jumlah aktual dengan generator dan data yang dipakai website.
- [ ] Perbarui dokumentasi setelah hasil pemeriksaan diketahui.

### Modul SSW

- Modul 航空 memiliki rancangan dan pilot.
- Modul 自動車整備 memiliki rancangan dan pilot, tetapi pemeriksaan sumber serta istilah masih diperlukan.
- Cakupan bidang lain belum boleh dianggap selesai.
- Materi Jepang yang diberi tanda perlu diperiksa harus melalui pemeriksaan sebelum terbit.

### Materi dan sumber

- [ ] Verifikasi sumber dan hak penggunaan setiap materi.
- [ ] Pastikan kalimat dan soal ditulis secara orisinal.
- [ ] Jalankan SOP istilah kerja untuk penambahan atau perubahan istilah.
- [ ] Pastikan furigana, arti, dan fakta teknis benar.

## 6. Batasan produk yang sudah diputuskan

Keputusan berikut tercatat dalam `CLAUDE.md` dan harus dipertahankan kecuali pemilik mengubahnya:

- Identitas merek dan sistem desain menggunakan `web/assets/kisi.css`.
- Materi lengkap disimpan di `konten/`, bukan disalin seluruhnya ke website publik.
- Dashboard admin tidak ditayangkan sebelum login admin di server tersedia.
- Materi dan soal harus orisinal, bukan salinan soal ujian resmi.
- Konten Jepang harus diperiksa sebelum diterbitkan.
- Tidak boleh menjanjikan kelulusan atau keberangkatan.
- Materi berbayar nantinya perlu dikirim dan dikendalikan melalui server.
- Website tidak boleh mengklaim dapat mencegah seluruh screenshot atau penyalinan.
- Pemilik ingin tetap anonim di website dan repositori publik.
- Harga, kuota, serta model paket mengikuti keputusan pemilik di `CLAUDE.md`.

## 7. Prioritas pengembangan yang disarankan

Urutan ini adalah rekomendasi teknis, bukan izin untuk langsung mengerjakan semuanya.

1. **Stabilitas dan audit:** verifikasi build, hasil deploy, alur halaman, dan data.
2. **Kebenaran konten:** periksa jumlah bab,
istilah, soal, sumber, dan materi Jepang.
3. **Fondasi backend:** tentukan autentikasi, database, API, hak akses, dan penyimpanan.
4. **Module Builder:** rancang pemrosesan sumber dan pembuatan modul dengan versi serta pemeriksaan kualitas.
5. **Review dan publikasi:** tambahkan persetujuan manusia dan integrasi ke website.
6. **Admin dan transaksi:** bangun berdasarkan kebutuhan dan keamanan server.

## 8. Aturan pembaruan status

Setiap kali pekerjaan penting selesai:
- Perbarui status area terkait.
- Catat perubahan yang benar-benar sudah diperiksa.
- Catat hasil pengujian dan lingkungan pengujian.
- Pisahkan fitur yang sudah ada dari fitur yang baru direncanakan.
- Jangan menghapus temuan lama sebelum ada bukti bahwa temuan tersebut sudah diselesaikan.
## 9. Pekerjaan berikutnya

- [ ] Tinjau ketiga dokumen fondasi.
- [ ] Jalankan pemeriksaan `git diff`.
- [ ] Verifikasi isi dan struktur ketiga dokumen.
- [ ] Audit build dan hasil `dist/`.
- [ ] Periksa jumlah bab JFT aktual.
- [ ] Susun rancangan Module Builder berdasarkan format konten yang benar-benar digunakan.
