# Gambar soal Pertanian Bagian 11–13 (izin pemilik)

Pemilik menyatakan (5 Des 2026): "saya memiliki izin untuk mengambil gambarnya tanpa menyertai kredit".
Karena itu gambar `web/x/data/img/nogyo-11-*.webp`, `nogyo-12-*.webp`, `nogyo-13-*.webp` tampil tanpa keterangan kredit
(`gc` kosong, tanpa baris di bagian Gambar dan hak cipta). Alt (`ga`) tetap wajib.

- Sumber: tiga PDF "SOAL SSW PERTANIAN - JAWABAN" Bagian 4, 7, 9 (halaman bertanda JLPT Bookstore dan Tokyo Omiyage).
  Kode `src`: S4, S7, S9 = bagian PDF, dengan nomor butir.
- Cara: halaman dirender, hanya objek gambar yang dipotong, WebP lebar maks. 560 px, di bawah 40 KB. Tanda air latar tidak dihapus aktif.
- Batas jujur: pernyataan izin tidak otomatis menutup hak pihak ketiga. Bila ada keberatan, hapus gambar terkait (`img/`, field `g` dan `ga`) dalam satu commit.

## Butir yang tidak dipakai
- Choukai (S4): butuh audio.
- Sudah ada di Bagian 1–10 atau sekonsep: NPK dan hitung pupuk, prapendinginan, mulsa (fungsi), terowongan (fungsi), fungsi tunas ujung dan tunas samping (7.7, 10.22), pemangkasan buah, tanaman industri, teh bertahun, suku polong-polongan, fotoblastik, tensiometer, alat CO2, termometer maks-min, rockwool, paperpot, air tanah berlebih, cara pembibitan keliru.
- Kunci sumber janggal atau butir rancu, dibuang: S4 no.12 (stroberi: kunci "semut", seharusnya lebah), no.20, 24, 27, 30, 44; S7 no.1 (foto kol, kunci "letus"), 7, 10, 24, 41 (dua pilihan sama), 43; S9 no.12, 17, 19 (foto serpihan kelapa, kunci "kerikil"), 42, 43.
- Butir yang gambarnya tidak bisa dipakai bersih atau kuncinya meragukan juga dilewati (mis. S9 no.1, 2, 5, 8, 10, 18, 21, 26).

Semua soal PERLU DICEK praktisi pertanian. Struktur dan waktu ujian SEMENTARA (1 menit per soal).

## Paket 14–18 dan gambar Paket 10 (8 Des 2026)

Sumber: `SOAL-GAMBAR.pdf` (40 slide, keterangan slide = kunci) dan `pdf-kosakata-pertanian.pdf` (tabel kata, tanpa foto). Gambar diekstrak asli (`pdfimages`), lebar ≤ 560 px, WebP ≤ 38 KB, tanpa kredit publik (izin pemilik). Izin pemilik tidak menutup hak pihak ketiga; bila ada keberatan, tarik gambar lewat satu commit.

- Baru: Paket 14 (24 soal mesin dan alat), 15 (23 budidaya dan bahan), 16 (15 tanaman, bunga, buah, hama), 17 (30 kosakata kegiatan), 18 (30 kosakata benda). Waktu = 1 menit per soal, SEMENTARA.
- Paket 10: 26 soal kini memakai gambar dari PDF (5 gambar Wikimedia lama diganti). Tinggal tanpa gambar: no. 15 (feromon), 19 (paperpot), 24 (stroberi bangku tinggi); tetap bertanda `gp`.
- Kosakata dibuang karena sumber janggal: ガソリン "Pertamax", けゆう "Bensin" (seharusnya けいゆ), ケトラー, とんぼ, ぶむのみち, ごろごろ, だんぼ, たいひ/ついひ, みつば "Penggaruk". Judul "Pohon buah peluruh" di atas gambar sitrus salah; gambar pohon dirakit ulang tanpa teks.
- PERLU DICEK praktisi pertanian: buah yang dipangkas (15-11), penjarangan bibit (15-12), ranting roda putar (15-23), pencangkokan.
- Listening (choukai) di PDF S4 hanya lembar jawab kosong; soalnya ada di audio, jadi belum dibuat.
