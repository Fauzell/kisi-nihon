# Logo KISI NIHON: spesifikasi final (usulan)

Status: sudah dipasang di situs (25 Nov 2026). Tulisan logo = gambar SVG (`assets/logo-final/kisi-nihon-tulisan.svg`), bukan font, jadi tidak ada font Archivo di situs. Logo lama sudah tidak dipakai.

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
- Situs (kepala, footer, 404, Simulasi): **selalu 2 baris "KISI / NIHON"** (keputusan pemilik 25 Nov 2026), tanpa tagline, tulisan setinggi simbol, jarak ¼ lebar simbol. Di web dibuat dari path SVG yang sama (`#kn-p`), dipotong jadi 2 baris (simbol `#logo-wm2`, viewBox 0 0 4221 1652), ukuran lewat `--c` (`.kn-wm` tinggi 1,5c).
- Satu baris (cadangan, mis. gambar pratinjau link): simbol ≈ 1,05s, jarak ⅓s.

## Aturan pakai
- Ruang aman: x = diameter matahari.
- Minimum: simbol 16 px; satu baris 14 px; tagline hanya jika huruf ≥ 40 px.
- Warna: #A52A32 (hanya matahari), #171717, #F3EFE6.
- Jangan: ditarik, diputar, diberi efek, ganti font, ganti warna matahari.

## Belum dicek
- Penyelarasan tinggi simbol dan wordmark (metrik perkiraan).
- CMYK perkiraan; cek merek di DJKI.
