# Prompt: cari gambar untuk soal latihan ujian

Tempel ke Claude, isi bagian `[...]`.

```
Pasang gambar untuk soal latihan ujian [BIDANG] di web/x/data/[paket].json.
Pakai skill EBLA dan humanizer. Jawab singkat (laporan maks. 10 baris).

1. Soal yang butuh gambar ditandai field gp. Untuk tiap soal bertanda gp, cari gambar yang pas.
2. ATURAN ANTI-TAKEDOWN (wajib):
   - Hanya gambar milik pemilik, atau Wikimedia Commons berlisensi CC0, domain publik, atau CC BY. Tolak CC BY-SA, CC BY-NC, "all rights reserved", dan semua hasil Google, Pinterest, atau situs soal pihak lain.
   - Jangan memakai gambar dari PDF atau Google Form sumber soal.
   - Pakai: python3 tools/gambar-commons.py cari "<kata kunci Inggris>" lalu python3 tools/gambar-commons.py ambil "File:<judul>" <nama-berkas> "<alt>". Alat itu menyaring lisensi, mengunduh, mengecilkan ke WebP lebar 560 px (≤ 40 KB) di web/x/data/img/, dan mencetak g, ga, gc.
   - Lihat gambarnya sebelum dipasang. Salah isi, ada watermark atau tulisan jawaban, atau wajah orang yang jelas: tolak.
   - Tiap gambar: isi g, ga (alt), gc (atribusi tampil di bawah gambar) di soal, hapus gp. Catat di docs/kredit-gambar-[bidang].md (berkas, judul Commons, pembuat, lisensi, tautan).
   - Tidak ada gambar yang pas dan berlisensi aman: biarkan soal deskriptif, tetap bertanda gp, laporkan.
3. npm run build, uji Playwright 390 dan 1280: gambar muncul (naturalWidth > 0), kredit tampil, 0 galat.
4. Commit ke cabang dev, jangan gabung ke main sebelum saya bilang "gabung". Semua gambar diberi tanda PERLU DICEK.
```

## Kenapa aturan seperti itu
- Takedown (DMCA atau UU Hak Cipta 28/2014) datang dari pemegang hak cipta ke penyedia VPS, domain, atau Google. CC0 dan domain publik hampir tanpa risiko. CC BY aman selama atribusi lengkap; atribusi yang hilang membuat lisensi gugur.
- Ada keberatan dari pemilik gambar: hapus berkas di `web/x/data/img/`, hapus `g`, `ga`, `gc` di soal (kembalikan `gp`), build, deploy. Catat di kredit.
