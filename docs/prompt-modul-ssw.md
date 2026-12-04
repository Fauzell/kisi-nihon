# Prompt: modul SSW + soal bergambar (gabungan)

Tempel ke Claude, isi bagian `[...]`. Satu prompt untuk dua pekerjaan: modul bidang SSW (persis 宿泊) dan gambar untuk soal latihan ujian bidang itu.

```
Buat modul SSW [BIDANG, mis. 建設] sesuai isi file md terlampir, persis seperti modul 宿泊 (cabang main), lalu pasang gambar untuk soal latihan ujiannya.
Pakai skill EBLA dan humanizer. Jawab singkat (laporan maks. 10 baris).
Folder: konten/[folder]. Kode akses: ssw:[kode].
Sumber: file md terlampir [nama file]. Tulis semua kalimat sendiri, jangan menyalin.

A. Modul (bab)
1. Isi bab di konten/[folder]/bab-a.mjs dst. Tiap bab: k, j, t (tujuan terukur, tuntas ≥ 80%), kata, poin (maks 3), sit, cek (≥ 3), ringkas (3).
2. Istilah bab hanya yang ada di sumber md (sumber-istilah.txt).
3. Furigana otomatis lewat annot() (salin tools/hotel-build.mjs jadi tools/[folder]-build.mjs). Sisa kanji tanpa bacaan: tambahkan manual.

B. Tabel kosakata di modul
4. Ekstrak SEMUA kata kerja dan kata benda dari file md. Kata kerja: tanpa filter frekuensi. Kata benda: [semua | hanya yang muncul ≥ 2× di buku].
5. Tulis konten/[folder]/kata/kerja.txt (kanji|bacaan|kelompok|arti) dan benda.txt (bacaan|kanji|arti). Bacaan dan arti ditulis sendiri.
6. Buat tabel dengan tools/kata-jft.mjs --longgar. Tampilan sama dengan 宿泊: kolom Arti, terlipat, 10 baris per halaman.

C. Kuis di halaman Latihan
7. Kirim ke kuis: istilah bab + semua kata kerja + semua kata benda, tanpa duplikat. Salin tools/hotel-latihan.mjs jadi tools/[folder]-latihan.mjs, hasilnya blok bidang di web/assets/kosakata-ssw.js.
8. Opsi kuis terbuka hanya bagi pemilik akses (VK_SSW_SIAP, AK_BIDANG).

D. Gambar untuk soal latihan ujian (bila bidang ini punya paket soal di web/x/data)
9. Soal yang butuh gambar ditandai field gp. Untuk tiap soal bertanda gp, cari gambar yang pas.
10. ATURAN ANTI-TAKEDOWN (wajib):
    - Hanya gambar milik pemilik, atau Wikimedia Commons berlisensi CC0, domain publik, atau CC BY. Tolak CC BY-SA, CC BY-NC, "all rights reserved", dan semua hasil Google, Pinterest, atau situs soal pihak lain.
    - Jangan memakai gambar dari PDF atau Google Form sumber soal.
    - Pakai: python3 tools/gambar-commons.py cari "<kata kunci Inggris>" lalu python3 tools/gambar-commons.py ambil "File:<judul>" <nama-berkas> "<alt>". Alat itu menyaring lisensi, mengunduh, mengecilkan ke WebP lebar 560 px (≤ 40 KB) di web/x/data/img/, dan mencetak g, ga, gc.
    - Lihat gambarnya sebelum dipasang. Salah isi, ada watermark atau tulisan jawaban, atau wajah orang yang jelas: tolak.
    - Tiap gambar: isi g, ga (alt), gc (atribusi tampil di bawah gambar) di soal, hapus gp. Catat di docs/kredit-gambar-[bidang].md (berkas, judul Commons, pembuat, lisensi, tautan).
    - Tidak ada gambar yang pas dan berlisensi aman: biarkan soal deskriptif, tetap bertanda gp, laporkan.

E. Pasang dan uji
11. Pasang seperti 宿泊: MD_FILES, MD_JUMLAH, MD_JUDUL, KATA_*, AK_BIDANG, tools/seed-modul.mjs, tools/pratinjau.mjs, web/admin (MD_JUMLAH, MD_NAMA). Kode akses: ssw:[kode].
12. Jalankan modul-pilot (pilot A1), cek-istilah, npm run build. Uji Playwright di 390 dan 1280 (gratis dan pemilik): tabel, kuis, furigana, dan gambar soal (naturalWidth > 0, kredit tampil).
13. Catat di CLAUDE.md. Commit ke cabang dev, jangan gabung ke main sebelum saya bilang "gabung".

Batas: semua isi diberi tanda PERLU DICEK, tanpa rahasia di repo, laporan maksimal 10 baris.
```

## Kenapa aturan gambar seperti itu
- Takedown (DMCA atau UU Hak Cipta 28/2014) datang dari pemegang hak cipta ke penyedia VPS, domain, atau Google. CC0 dan domain publik hampir tanpa risiko. CC BY aman selama atribusi lengkap; atribusi yang hilang membuat lisensi gugur.
- Kalau ada keberatan dari pemilik gambar: hapus berkas di `web/x/data/img/`, hapus `g`, `ga`, `gc` di soal (kembalikan `gp`), build, deploy. Catat di kredit.
