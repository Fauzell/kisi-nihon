# Acuan gambar modul

Dibuat 2 Des 2026 atas permintaan pemilik. Berlaku untuk semua modul (JFT, 航空, 自動車整備, 畜産, dan modul berikutnya).

## Perintah pemicu (disimpan dari pemilik)

Bila pemilik menulis **"muncullah gambar modul"**, Claude langsung membuat **semua gambar yang dibutuhkan** modul yang sedang dibahas (tanpa bertanya lagi), mengikuti daftar dan aturan di bawah, lalu memasangnya ke data modul dan halaman pelajaran. Bila modulnya belum jelas, tanya satu pertanyaan pendek: modul mana.

## Aturan (jadi acuan semua modul)

1. **Hanya SVG garis sederhana**, ditanam di data pelajaran. Tanpa foto, tanpa gambar raster, tanpa berkas statis di `web/`.
2. **Ukuran ≤ 4 KB per gambar**, tanpa skrip, tanpa font luar, warna `currentColor` (ikut mode gelap), aksen merah `--red` secukupnya, stroke 1.8–2, label teks pendek bahasa Indonesia (istilah Jepang pakai furigana/`lang="ja"`).
3. **Dikirim dari server bersama teks pelajaran** (kolom gambar di data bab di `konten/`; materi berbayar tidak boleh jadi berkas statis). Gambar bab pilot (gratis) boleh ikut di `web/assets/kosakata-modul-<bidang>.js`.
4. **Hanya tampil di langkah Penjelasan** pelajaran yang butuh, tidak dimuat di langkah lain.
5. **Buatan sendiri.** Gambar dari buku sumber (mis. NCA) tidak boleh disalin atau ditiru persis.
6. Setiap gambar: judul singkat, `aria-label`/`<title>`, dan keterangan teks pendek di bawahnya.
7. Pilih bab yang butuh gambar dengan uji: *isinya benda, tempat, atau urutan yang sulit dibayangkan dari teks?* Bila ya = gambar. Bila hanya angka, aturan, atau urutan singkat = tabel atau teks. Foto atau gambar rumit yang tidak bisa jadi SVG ≤ 4 KB = jangan dibuat (tetap teks).
8. Alasan kinerja: total gambar satu modul sebaiknya ≤ ±20 KB; pelajaran sudah diambil sekali per bidang, jadi gambar tidak menambah permintaan. Pantau transfer Supabase bila pengguna ramai (naikkan ke Pro sebelum dibuka umum).

## Daftar gambar modul 畜産 (Peternakan)

| Bab | Gambar | Perkiraan |
| --- | --- | --- |
| C4 Memerah susu | 6 langkah memerah berurutan (strip cup, lap ambing, pasang teat cup, perah ≤ 5 menit, lepas, post dipping) | ±3 KB |
| C2 Disinfeksi | 5 fasilitas (gerbang kendaraan, penyemprot, bak ban, bak sepatu, zona kapur) + urutan pakai | ±3 KB |
| C5 Kandang sapi perah | Denah 3 tipe berdampingan: tambat, free barn (tanpa bed), free stall (ada bed) | ±3 KB |
| B1 Pencernaan sapi | 4 lambung, rumen disorot, arah pakan | ±2 KB |
| A3 Babi | Bagan persilangan tiga arah: L × W → induk, × D → LWD | ±1 KB |
| A1 Sapi perah | Garis waktu: lahir → inseminasi 14–15 bulan → hamil 280 hari → melahirkan → kering ±2 bulan | ±1 KB |

Total ±13 KB. **Tidak digambar:** C3 (tanda sakit, butuh foto), B7, B6, B9 (cukup teks dan tabel); A2, A4, A5, B2, B3, B4, B5, B8, C1 (angka dan aturan).

## Untuk modul lain

Terapkan uji nomor 7 ke tiap bab saat modulnya disusun, catat hasilnya sebagai tabel seperti di atas di `docs/rencana-modul-<bidang>.md`, lalu pakai perintah pemicu di atas.

## Status

Belum ada gambar yang dibuat. Kolom gambar belum ada di data bab maupun halaman pelajaran; perlu ditambah dulu (data: kolom `gambar` per pelajaran berisi string SVG; halaman: `mdLesson` di `web/index.html`, langkah Penjelasan). Bab pilot C1 tidak punya gambar.
