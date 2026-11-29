# ARCHITECTURE — Arsitektur KISI NIHON

Status dokumen: 29 November 2026
Tujuan: membedakan implementasi aktual dari rancangan masa depan.

## 1. Gambaran produk

KISI NIHON adalah platform latihan JFT-Basic A2 dan SSW untuk pengguna Indonesia.

Prinsip arsitektur:
- Produk tetap menjadi milik dan kendali KISI NIHON.
- AI merupakan komponen yang dapat diganti.
- Kode dan dokumentasi berada di repositori Git.
- Materi lengkap dan materi publik harus dipisahkan.
- Fitur yang memerlukan otorisasi harus dikendalikan server.
- Penerbitan materi membutuhkan pemeriksaan manusia.

## 2. Implementasi aktual yang sudah diperiksa

| Bagian | Kondisi aktual |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Sumber halaman utama | `web/` |
| Simulasi JFT | `web/x/` |
| Sistem desain | `web/assets/kisi.css` |
| JavaScript pendukung | `web/assets/` |
| Data simulasi | JSON di `web/x/data/` |
| Materi lengkap | `konten/` |
| Alat pengolahan konten | `tools/` |
| Dashboard admin | Prototipe di `admin-prototipe/`; fungsi dan keamanannya belum diaudit menyeluruh |
| Proses build | Node.js |
| Hasil build | `dist/` |
| Hosting dan konfigurasi deploy | Netlify |
| Dependensi build | `javascript-obfuscator@4.1.1` |

Tabel ini menggambarkan hasil audit repositori, bukan jaminan bahwa seluruh fitur produk telah selesai atau aktif di website publik.

## 3. Struktur repositori

```text
kisi-nihon/
├── AGENTS.md
├── ARCHITECTURE.md
├── PROJECT_STATUS.md
├── CLAUDE.md
├── .gitignore
├── package.json
├── package-lock.json
├── netlify.toml
├── admin-prototipe/
├── assets/
├── data/
├── design/
├── docs/
├── konten/
├── tools/
└── web/
    ├── index.html
    ├── 404.html
    ├── assets/
    └── x/
        ├── index.html
        ├── app.js
        ├── style.css
        └── data/
```

`node_modules/` dan `dist/` merupakan direktori hasil instalasi/build yang diabaikan Git.

## 4. Alur build dan deploy

Alur yang dikonfigurasi:

```text
Sumber halaman dan aset
        |
        v
      web/
        |
        v
 npm ci
        |
        v
 npm run build
        |
        v
 tools/build.mjs
        |
        +--> Menyalin web/ ke dist/
        +--> Mengubah data soal JSON menjadi DAT
        +--> Menyandikan data kosakata
        +--> Mengacak JavaScript milik sendiri
        +--> Memindahkan skrip inline yang didukung
        +--> Memeriksa skrip dan atribut inline
        |
        v
      dist/
        |
        v
      Netlify
```

Konfigurasi Netlify yang telah diperiksa:
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Node.js: versi 22 melalui `netlify.toml`
- CSP dan header keamanan ditentukan di `netlify.toml`.

Catatan:
- Lingkungan Termux yang diperiksa menggunakan Node.js 26.13.1, sedangkan Netlify dikonfigurasi menggunakan Node.js 22.
- Kesetaraan hasil build antara kedua lingkungan belum diverifikasi.
- `tools/build.mjs` menghapus `dist/` sebelum membangun.
- Jangan menyimpan sumber atau data permanen di `dist/`.
- `npm run build` belum dinyatakan berhasil dalam audit ini.
- `npm run serve` menggunakan konfigurasi Netlify untuk pengujian lokal.
- Pengujian dengan server statis biasa tidak menggantikan pengujian header keamanan.

## 5. Pengolahan data dan konten

### 5.1 Data publik

Data simulasi berada di `web/x/data/`.
Pada proses build, file JSON diubah menjadi format `.dat` melalui mekanisme XOR dan decoding di sisi browser.

Data kosakata tertentu juga disandikan melalui mekanisme `KD()` di `web/assets/lindung.js`.

Penting:
- Penyandian ini merupakan penghalang ringan, bukan enkripsi yang menjamin kerahasiaan.
- Browser tetap harus memiliki kemampuan untuk membaca data.
- Jangan menaruh materi berbayar yang harus dirahasiakan di data publik.

### 5.2 Materi lengkap

Materi sumber berada di `konten/`, di luar direktori publik `web/`.

Contoh:
- `konten/ssw/`
- `konten/jft/`
- `konten/korpus/`

Materi lengkap tidak boleh disalin seluruhnya ke `web/` atau `dist/`.
Saat ini, sebagian materi pilot dapat dibuat menjadi aset web menggunakan alat di `tools/`.

### 5.3 Alat pengolahan

Alat yang sudah diinventarisasi:

| Alat | Fungsi berdasarkan pemeriksaan |
|---|---|
| `tools/build.mjs` | Membangun situs ke `dist/` |
| `tools/serve.mjs` | Menjalankan server lokal |
| `tools/cek-istilah.mjs` | Memeriksa istilah |
| `tools/jft-istilah.mjs` | Mengolah istilah JFT |
| `tools/korpus-ekstrak.py` | Ekstraksi korpus |
| `tools/korpus-istilah.mjs` | Analisis korpus dan istilah |
| `tools/modul-pilot.mjs` | Membuat data modul pilot |
| `tools/pratinjau.mjs` | Membuat salinan pratinjau |

Sebagian alat memiliki ketergantungan terhadap struktur atau isi `web/index.html`. Periksa ketergantungan sebelum memindahkan atau mengubah data tersebut.

## 6. Sistem desain dan antarmuka

Sistem desain utama berada di `web/assets/kisi.css`.

Aturan desain rinci berada di `CLAUDE.md`, termasuk:
- Palet warna dan token desain.
- Tipografi.
- Jarak dan radius.
- Kerangka situs, aplikasi, dan ujian.
- Tampilan desktop dan perangkat seluler.
- Internasionalisasi melalui `i18n.js` dan `i18n-kamus.js`.
- Mode gelap.
- Ikon, animasi, dan aksesibilitas sentuhan.

Halaman baru wajib mengikuti sistem desain tersebut.
Jangan membuat sistem desain kedua tanpa keputusan pemilik.

## 7. Keamanan aktual dan batasannya

### Sudah dikonfigurasi atau tersedia dalam kode

- CSP ketat dan sejumlah header keamanan di Netlify.
- HTTPS dan HSTS melalui konfigurasi hosting.
- Pengacakan JavaScript pada proses build.
- Penyandian data tertentu di sisi klien.
- Penghambat pemilihan teks, klik kanan, dan sejumlah pintasan di `lindung.js`.
- Prototipe sesi lokal melalui `localStorage`.

### Batasan yang harus dipahami

- `localStorage` bukan autentikasi server.
- Obfuscation tidak menyembunyikan logika dari pengguna yang tekun memeriksa browser.
- XOR bukan perlindungan kerahasiaan data.
- Penghambat screenshot tidak dapat menjamin screenshot dicegah.
- Data yang sudah dikirim ke browser dapat diperiksa oleh pengguna.
- Dashboard admin saat ini bukan sistem admin yang aman untuk publik.
- Login Google, kontrol akses pembelian, dan perlindungan materi server-side belum boleh dianggap tersedia hanya karena sudah direncanakan.

CSP saat ini membatasi koneksi ke origin sendiri. Integrasi API eksternal harus dianalisis dan CSP disesuaikan secara spesifik, bukan dilonggarkan secara umum.

## 8. Rancangan masa depan, belum dianggap implementasi

Dokumentasi `docs/spesifikasi-teknis.md` merencanakan:
- Next.js dan TypeScript.
- Tailwind CSS dan shadcn/ui.
- PostgreSQL dan Prisma.
- Supabase Auth dan Storage.
- Hosting Vercel.
- Mesin ujian dengan kendali server.
- Pengelolaan bank soal dan akun.

Rancangan tersebut berbeda dari implementasi statis HTML/CSS/JavaScript yang telah diperiksa.

Jangan melakukan migrasi ke rancangan tersebut tanpa:
1. Audit kebutuhan dan sistem yang sudah berjalan.
2. Pemetaan data dan fitur.
3. Rencana migrasi bertahap.
4. Strategi kompatibilitas dan pemulihan.
5. Persetujuan pemilik.

## 9. Rancangan Module Builder

Tujuan produk: pemilik menambahkan sumber, sistem membantu menyusun modul, melakukan pemeriksaan kualitas, lalu menyiapkan materi untuk diterbitkan.

Komponen yang direncanakan:

1. Source Manager: menerima PDF, DOCX, teks, dan URL.
2. Ekstraksi: mengambil isi sumber dan metadata.
3. Analisis: mengelompokkan topik, istilah, dan tujuan belajar.
4. Module Builder: menyusun pelajaran, kosakata, tata bahasa, latihan, dan evaluasi.
5. Quality Control: memeriksa bahasa, fakta, struktur, furigana, dan sumber.
6. Review: menyediakan hasil untuk pemeriksaan manusia.
7. Publisher: mengirim materi yang telah disetujui ke sistem konten website.

Status materi yang disarankan:
`draft` → `processing` → `review` → `approved` → `published`

Ketentuan:
- Modul Builder belum boleh dianggap sudah terimplementasi.
- AI tidak boleh menerbitkan materi tanpa persetujuan manusia.
- Simpan hubungan antara sumber, versi sumber, hasil generasi, dan versi materi.
- Gunakan adapter agar model AI dapat diganti.
- Jangan membangun ulang sistem konten yang sudah ada sebelum memeriksa format dan generator saat ini.
- Integrasi publikasi harus menggunakan mekanisme backend yang memiliki autentikasi dan otorisasi.

## 10. Prinsip pengembangan

Urutan yang disarankan:
1. Audit dan dokumentasikan sistem aktual.
2. Pastikan format data dan proses konten yang sudah ada.
3. Rancang kontrak API dan penyimpanan.
4. Bangun Module Builder sebagai komponen terpisah.
5. Tambahkan alur pemeriksaan dan persetujuan.
6. Integrasikan publisher dengan website.
7. Uji hasil sebelum publikasi.

Dokumen ini harus diperbarui ketika arsitektur aktual berubah.
Jangan menulis rencana sebagai fitur yang sudah selesai.
