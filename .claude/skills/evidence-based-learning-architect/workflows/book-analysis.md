# Alur: Source Audit + Book Analysis

## 1. Source Audit
Per file sumber catat: nama, jenis (PDF teks / PDF pindai / MD), jumlah halaman, terbaca atau tidak, hak cipta (buku berhak cipta = hanya acuan topik, kalimat ditulis ulang).
- PDF: cek apakah ada lapisan teks (`pdftotext` ada? bila tidak, pakai skill `pdf`). Teks kosong = pindai.
- Pindai: OCR hanya bila alat terpasang (mis. `tesseract`); cek dengan `command -v tesseract`. Tidak ada = laporkan "tidak terbaca", jangan menebak isi.
- Tandai halaman yang tidak terbaca atau rusak.

## 2. Book Analysis
Hasilkan satu berkas `peta-pengetahuan.md`:
- Daftar bab/subbab + rentang halaman (hanya bila halaman terdeteksi; jika tidak, tulis "halaman tidak tersedia").
- Per subbab: konsep, definisi, prinsip, fakta, contoh. Setiap butir bertanda lokasi sumber (`bab.subbab`, `hlm. N` bila ada).
- Hubungan antarkonsep (prasyarat, bagian-dari, kontras).
- Konsep yang ambigu atau saling bertentangan antarbab.
- Daftar bagian tak terbaca.

Aturan: pertahankan konteks asli; jangan menambah fakta dari luar buku di berkas ini.
