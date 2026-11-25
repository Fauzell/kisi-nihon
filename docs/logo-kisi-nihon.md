# Logo KISI NIHON: spesifikasi final (usulan)

Status: aset ada di `assets/logo-final/`, BELUM dipasang di situs. Logo lama (`assets/logo-simbol*.svg`) masih dipakai.

Catatan bentrok dengan `CLAUDE.md` yang perlu diputuskan pemilik sebelum dipasang:
- Logo lama: matahari + Fuji + buku. Logo final: simbol jendela 日 + matahari terbit.
- Tulisan logo final memakai Archivo Expanded 800, bukan Outfit 800.
- `kisi-nihon-logo.html` memuat Archivo dari Google Fonts. Ini dilarang `CLAUDE.md` dan akan diblokir CSP di `netlify.toml`. Solusi: simpan font sendiri di `web/assets/fonts/`, atau ubah tulisan jadi outline SVG.
- Tagline logo final: 日本語学習・試験対策. Tagline di `CLAUDE.md`: LEARN · PRACTICE · ACHIEVE.

## Makna
- 日: huruf pertama 日本, aslinya gambar matahari.
- Bingkai = kisi (nama brand) / 格子.
- Matahari terbit di atas palang = 旦 (fajar). Matahari hanya boleh di panel atas (di panel bawah = terbenam).

## Simbol (SVG)
Lihat `assets/logo-final/kisi-nihon-simbol.svg`. Modul u = 4: palang 2u, tiang 2,25u, panel atas 7u, bawah 8u, matahari r 3,5u.

## Wordmark dan tagline
- Archivo, font-stretch 125%, weight 800, letter-spacing 0.01em, kapital, bertumpuk "KISI / NIHON", line-height 0.94.
- Tinggi simbol ≈ 1,64s, lebar ≈ 1,25s, jarak = ¼ lebar simbol (s = ukuran huruf).
- Tagline Noto Sans JP 500, ¼s, dibagi rata selebar NIHON, jarak ⅕s. Tidak pernah Bold.
- Satu baris (header): tanpa tagline, simbol ≈ 1,05s, jarak ⅓s.

## Aturan pakai
- Ruang aman: x = diameter matahari.
- Minimum: simbol 16 px; satu baris 14 px; tagline hanya jika huruf ≥ 40 px.
- Warna: #A52A32 (hanya matahari), #171717, #F3EFE6.
- Jangan: ditarik, diputar, diberi efek, ganti font, ganti warna matahari.

## Belum dicek
- Penyelarasan tinggi simbol dan wordmark (metrik perkiraan).
- Pemuatan font Archivo; CMYK perkiraan; cek merek di DJKI.
