# KISI NIHON

Web latihan JFT-Basic A2 dan SSW (soal latihan, modul per bidang, bank kosakata, latihan kanji), terinspirasi dari sswgoukaku.com.

## Cara bekerja dengan pemilik proyek

- Pemilik menulis dalam bahasa Indonesia dan paham bahasa Jepang, tapi masih awam soal server dan hosting.
- Jawab dalam bahasa Indonesia, singkat, dan jelaskan istilah teknis dengan sederhana.
- Konten Jepang harus akurat: sertakan furigana dan terjemahan Indonesia. Tandai konten yang perlu dicek ulang.
- Jangan pernah menyimpan password, kunci API, atau data login di repo ini.

## Identitas merek

| Unsur | Nilai |
| --- | --- |
| Charcoal Black | `#171717` — teks dan simbol (±25%) |
| Ivory White | `#F3EFE6` — latar utama (±65%) |
| Japanese Red | `#A52A32` — aksen (±10%), jangan jadi warna dominan |
| Merah teks di mode gelap | `#E8858C` (landing page), `#E0636B` (halaman latihan) |
| Subjudul | 日本語学習・試験対策 |
| Tagline | LEARN · PRACTICE · ACHIEVE |
| Font landing page | Outfit (judul), Plus Jakarta Sans (isi), Noto Sans JP (teks Jepang) |
| Font kartu soal | Shippori Mincho (soal), Zen Kaku Gothic New (isi) |

Logo: matahari merah + Fuji + buku terbuka, versi sederhana (tanpa awan). File di `assets/`:
- `logo-simbol.svg` — untuk latar terang
- `logo-simbol-gelap.svg` — untuk latar gelap

Tulisan "KISI NIHON" memakai Outfit 800, letter-spacing 0.03em.

## Isi folder

- `design/Main.dc.html` — desain landing page dari kanvas Claude (format Design Component, bukan HTML biasa). Pakai sebagai acuan tampilan, struktur bagian, dan logika interaktif; tulis ulang ke framework yang dipakai.
- `design/LogoLandscape.dc.html`, `design/LogoPortrait.dc.html` — susunan logo landscape dan portrait.
- `data/bank-soal-contoh.json` — 10 soal contoh untuk kartu soal di landing page. Kategori: `kanji` (Kanji dan kosakata), `kaiwa` (Percakapan dan ungkapan), `dokkai` (Membaca). Teks soal berupa potongan `{t, r, u}`: `t` = teks, `r` = furigana (kosong jika tidak ada), `u` = digarisbawahi.

## Landing page (sudah didesain)

Bagian, berurutan:
1. Menu atas menempel (sticky): logo, Simulasi JFT, Kosakata & Kanji, Modul SSW, tombol mode terang/gelap, Mulai latihan. Di layar ≤ 820px menu jadi tombol ☰.
2. Pembuka + kartu contoh soal interaktif: soal acak dari bank soal saat halaman dibuka, pilih jawaban → "Periksa jawaban" → pembahasan + terjemahan, tombol "Soal lain".
3. Fitur: simulasi JFT-Basic A2, bank kosakata, latihan kanji, modul SSW.
4. Empat bagian JFT-Basic: 文字と語彙, 会話と表現, 聴解 (label "Segera hadir"), 読解.
5. Modul SSW per bidang: 介護, 飲食料品製造業, 農業, 建設, ビルクリーニング, + bidang lainnya.
6. Cara belajar (3 langkah).
7. Ajakan daftar (latar merah) + footer (logo versi gelap).

Mode gelap: pilihan disimpan di localStorage (`kisi-theme`); jika belum ada, ikuti `prefers-color-scheme`.

## Keputusan konten

- 外食業 (restoran) TIDAK ditampilkan: penerimaan SSW baru dihentikan sejak 13 April 2026 karena batas 50.000 orang. Rencana pemerintah: dapur rumah sakit/panti lansia pindah ke 飲食料品製造業 dan dibuka lagi April 2027. Cek ulang status ini sebelum rilis.
- Belum ada data harga, testimoni, atau kontak. Jangan mengarang; pakai placeholder seperti [HARGA].
- Soal audio (聴解) belum dibuat.

## Rencana teknis (dari spesifikasi proyek)

- Next.js + TypeScript, Tailwind CSS, shadcn/ui
- PostgreSQL + Prisma, Supabase Auth dan Storage, hosting di Vercel
- Bank soal diambil dari database, bukan disimpan di halaman
- Saat ujian, kunci jawaban tidak boleh dikirim ke browser sebelum ujian selesai
- Kerjakan bertahap: UI dulu, lalu database dan login, lalu mesin ujian

## Yang masih perlu dikerjakan

- [ ] Samakan kartu contoh soal dengan halaman "Latihan Kerja Jepang (Pilot)"
- [ ] Cek ulang 10 soal dan pilihan pengecoh di `data/bank-soal-contoh.json`
- [ ] Ubah desain `design/Main.dc.html` menjadi halaman Next.js
- [ ] Buat soal audio untuk 聴解
- [ ] Buat ikon aplikasi (simbol saja, bentuk kotak)
