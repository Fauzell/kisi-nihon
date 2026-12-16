# Audit 003, tindak lanjut (16 Des 2026)

Pemilik memilih "perbaiki semua kecuali 6". Cabang `audit-003-latihan-modul`. Warna tema tidak diubah. Situs live belum berubah sampai di-deploy.

| # | Perbaikan | Berkas |
|---|---|---|
| 1 | Bidang yang belum ada isinya jadi satu baris lipat "N bidang lain · Segera hadir" berisi daftar nama: Latihan 11 bidang, Modul 7 bidang. Bidang yang bisa dibeli tetap baris sendiri | `web/index.html`, `web/assets/i18n-kamus.js` |
| 2 | Garis putus-putus baris terkunci dan kartu bab terkunci dihapus; tanda terkunci = gembok + label | `web/index.html` |
| 3 | Bacaan materi / Kosakata jadi dua tab bergaris bawah (merah = aktif), tanpa ikon dan subjudul | `web/index.html` |
| 4 | Kartu kuis dan baris daftar memakai token ukuran: teks 14/16/20/25, jarak 4/8/12/16, ikon 40 px, judul baris terkunci sama dengan baris biasa | `web/index.html` |
| 5 | Akses kamu dan Akses terkunci jadi dua bagian dengan jarak bagian (gaya inline 6 px dihapus) | `web/index.html` |
| 6 | Tidak dikerjakan (pilihan pemilik) | |
| 7 | "© KISI NIHON" di dalam kartu Latihan dihapus; kaki halaman tetap | `web/index.html` |
| 8 | Ajakan beli pindah ke dalam kartu bab terkunci (Bacaan dan Kosakata), kotak terpisah dihapus | `web/index.html` |
| 9 | Tombol bawah halaman baca: "Kembali" jadi "Sebelumnya" | `web/index.html` |
| 10 | Judul Latihan terlihat: "Latihan JFT dan SSW", keterangan "Kuis kosakata harian dan simulasi ujian." (ID/JA/EN) | `web/index.html`, `web/assets/i18n-kamus.js` |

Catatan: kelas kartu kuis dipakai juga oleh kartu contoh di landing, jadi ukuran baru (no 4) ikut berlaku di sana.

## Delivery Gate (scoped)
- R-02 PASS: teks baru tanpa em dash.
- R-03 PASS dari kode: target sentuh tetap 44 px (`--tap`) di tab, baris lipat, tombol; tab dua kolom `flex:1`. Belum dilihat di layar HP asli (tidak ada browser di kontainer).
- R-24, R-26 PASS: baris lipat membuka daftar (bukan pesan kosong); "Lihat paket" ke `#p`; tab mengganti isi.
- R-25 PASS: warna dari token tema yang sudah ada (teks tab tidak aktif `--muted`, sama dengan teks kecil lain).
- R-32, R-39 PASS: `summary` dan `button` asli, garis fokus di tab dan baris lipat, panah lipat berhenti di `prefers-reduced-motion`.
- R-35: dicek di jsdom (tanpa tampilan): `#l` 6 baris terkunci + lipatan 11 bidang; `#m` 10 baris + lipatan 7 bidang; `#mg` coba gratis: kartu bab terkunci punya "Lihat paket" ke `#p`, kotak lama tidak ada, di tab Bacaan dan Kosakata; tab mengganti `aria-pressed`; `#mb` tombol "Sebelumnya"; bahasa Jepang: "ほか11分野", judul "JFT・特定技能の練習"; tanpa error JavaScript. `npm run cek` lolos.
- R-09, R-14 PASS: tanda terkunci dua, bukan tiga; pilihan isi bukan kartu lagi.
- Tidak disentuh: warna, Simulasi `x/`, Soal JFT `#s`, sakelar Furigana kartu Latihan.
