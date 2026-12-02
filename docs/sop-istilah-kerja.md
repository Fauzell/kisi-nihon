# SOP: Menyusun daftar istilah kerja per bidang SSW

Berlaku untuk semua bidang SSW, dimulai dari 航空 · Ground Handling (25 Nov 2026).
Tujuannya: daftar kata yang **dipilih berdasarkan data dari buku resmi**, bukan perkiraan, dan hasilnya bisa diukur.

## Kenapa metode ini

- Daftar lama (170 istilah) disusun dengan perkiraan. Setelah diukur, daftar itu hanya mencakup 54% kata di buku resmi, dan kata paling sering (航空機, 123 kali) malah tidak ada.
- Pembaca baru bisa paham teks tanpa bantuan kalau mengenal sekitar 98% kata di dalamnya (Hu & Nation, 2000). Di bawah 95%, pemahaman turun tajam (Laufer, 1989).
- Kata yang sering muncul layak dihafal dengan sengaja. Kata yang jarang muncul lebih efisien diberi arti langsung di teks, karena peluang ketemu lagi kecil (Nation, *Learning Vocabulary in Another Language*). Jadi daftar dibagi dua: **kartu hafalan** dan **glosarium di modul**.
- Urutan memakai frekuensi **dan** sebaran bab. Kata yang muncul di banyak bab lebih penting daripada kata yang sering muncul tapi hanya di satu bab. Ini cara yang sama dengan penyusunan Academic Word List (Coxhead, 2000).
- Sitasi di atas ditulis dari ingatan. Verifikasi dulu sebelum dikutip di halaman publik.

## Alat

| Alat | Fungsi |
| --- | --- |
| `tools/korpus-ekstrak.py` | PDF buku resmi → korpus teks per halaman, tanpa furigana. Butuh `pip install pymupdf`. |
| `konten/korpus/peta-bab.json` | Peta halaman PDF ke kode bab, plus teks sumber (出典). |
| `tools/korpus-istilah.mjs` | Hitung kata, ukur cakupan, daftar kandidat. Butuh `npm i --no-save kuromoji@0.1.2`. |
| `tools/cek-istilah.mjs` | Cek format, furigana, duplikat, panjang teks. |

## Langkah

### 1. Sumber

1. Pakai **edisi terbaru** buku teks resmi penyelenggara ujian. Cek nomor revisi di halaman belakang.
2. Baca aturan pakai di buku itu dan catat di kepala berkas istilah bidang itu (`konten/ssw/<bidang>-istilah.js`).
3. Bahan pihak lain (LPK, YouTube, terjemahan tidak resmi) tidak dipakai sebagai sumber. Boleh dipakai hanya untuk mengecek apakah ada topik yang terlewat.
4. File PDF yang kuncinya dibuka paksa (`_unlocked`) tidak dipakai sama sekali.

### 2. Korpus

1. Isi `peta-bab.json`: halaman awal–akhir untuk setiap bab. Halaman sampul, daftar isi, dan daftar kode bandara tidak dimasukkan.
2. Jalankan `python3 tools/korpus-ekstrak.py <pdf> <nama> konten/korpus/peta-bab.json` untuk setiap buku.
3. Cek acak 2 halaman: kalimat utuh, tidak ada furigana yang nyelip, tidak ada kepala halaman.

### 3. Hitung

Jalankan `node tools/korpus-istilah.mjs <istilah-bidang.js>,konten/ssw/umum-istilah.js konten/korpus/<buku>.json ...`.
Hasilnya ada di `konten/korpus/laporan-<bidang>.md`.

### 4. Pilah kandidat

Setiap kandidat dimasukkan ke salah satu kelompok:

| Kelompok | Aturan | Masuk ke |
| --- | --- | --- |
| **Inti** | muncul ≥ 3 kali **atau** di ≥ 3 bab | kartu hafalan |
| **Pendukung, istilah kerja** | muncul 2 kali, khas bidang | kartu hafalan |
| **Pendukung, kata umum** | muncul 2 kali, kata umum | glosarium modul |
| **Jarang** | muncul 1 kali | glosarium modul |
| **Wajib tambahan** | kata di contoh soal resmi, atau istilah keselamatan penting walau jarang (mis. 天地無用) | kartu hafalan, alasannya dicatat di kolom asal kata |
| **Buang** | pecahan kata akibat pemotongan kata, nama tempat/negara/orang, kata kepala buku (当協会, 抜粋) | tidak dipakai |

Kartu dibagi dua file:

- **Istilah kerja bidang** → `konten/ssw/<bidang>-istilah.js` (contoh: 搭載, 牽引車).
- **Kata umum SSW** → `konten/ssw/umum-istilah.js`, dipakai bersama oleh semua bidang (contoh: 実施, 使用, 確認). Satu kata umum cukup ditulis sekali untuk semua bidang.

Kata majemuk yang sering muncul (bagian kedua laporan) masuk kartu bila artinya tidak bisa ditebak dari kata penyusunnya.

Setiap kata yang **diabaikan** dan setiap entri yang **dipertahankan walau tidak muncul di korpus** wajib dicatat beserta alasannya di `konten/korpus/abaikan.json`. Alat hitung membaca file ini, jadi keputusan yang sama tidak perlu diulang.

### 5. Tulis entri

Format: `[tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]`.

- **Arti:** bahasa Indonesia sehari-hari, ≤ 80 huruf. Beri peringatan bila sering disalahpahami (天地無用 = JANGAN dibalik).
- **Asal kata:** arti tiap kanji atau asal kata serapan. Harus asli, jangan cerita karangan. Kalau ragu, tulis `PERLU DICEK`.
- **Contoh:** kalimat pendek tingkat N4, sebaiknya ≤ 25 huruf Jepang, ditulis sendiri (tidak disalin dari buku), furigana di setiap kanji (`漢字{かんじ}`), dan dekat dengan situasi kerja nyata.
- **Terjemahan:** santai dan ringkas, seperti bicara ke rekan kerja.
- **Katakana:** pakai ejaan umum (マーシャラー, ドーリー). Kalau buku resmi menulis tanpa ー (マーシャラ), catat di kolom asal kata.
- **Kode bab:** bab tempat kata paling sering muncul. Untuk kata umum, pakai kode `U`.

### 6. Cek otomatis (wajib lolos)

1. `node tools/cek-istilah.mjs`: 0 kesalahan.
2. `node tools/korpus-istilah.mjs ...`:
   - **Inti tersisa = 0.**
   - Cakupan kartu dicatat di laporan.
   - Kata yang ada di daftar tapi tidak muncul di korpus diperiksa ulang: tetap disimpan hanya kalau alasannya dicatat.

### 7. Cek manusia

- Pemilik atau pemeriksa bahasa Jepang mengecek bacaan, arti, dan contoh. Mulai dari kelompok Inti.
- Tanda `PERLU DICEK` di kepala file baru dihapus setelah semua entri dicek.

### 8. Pembaruan

Ulangi langkah 2–7 setiap kali buku resmi terbit revisi baru. Bandingkan laporan lama dan baru untuk melihat kata yang bertambah.

## Selesai bila

- Inti tersisa = 0.
- Semua cek otomatis lolos.
- Kata yang tidak jadi kartu sudah tercatat untuk glosarium modul (bagian kandidat di laporan).
- Pemilik sudah mengecek.
