# Audit 002, tindak lanjut (16 Des 2026)

Pemilik memilih "Perbaiki semua". Cabang `ux-nyaman-001`, commit 425f635. Warna tema tidak diubah. Situs live belum berubah sampai cabang ini di-merge dan di-deploy.

| # | Perbaikan | Berkas |
|---|---|---|
| 1 | Profil > Tanya admin jadi tautan ke wa.me/6283185767597 (tab baru) | `web/index.html` |
| 2 | Tonton Iklan `disabled`, label "Segera hadir" terlihat, garis putus-putus | `web/index.html` |
| 3 | `.pr-dot` lebar 44 px (`--tap`) | `web/index.html` |
| 4 | Admin: label terlihat "Kode 6 angka" dan "Cari nama atau email" | `web/admin/index.html` |
| 5 | Kursor dasar di `kisi.css`; tombol nonaktif opacity .4 + not-allowed (situs, Simulasi, admin). Pilihan jawaban yang sudah dijawab tetap `cursor:default` karena itu hasil, bukan larangan | `web/assets/kisi.css`, `web/index.html`, `web/x/style.css`, `web/admin/index.html` |
| 6 | Semua teks < 12 px jadi `--t-xs` (menu bawah, pill, lencana 18 px, kategori, Furigana, kredit, legenda, lembar hasil Simulasi). Di HP, label kecil lembar hasil pindah ke baris sendiri supaya tidak meluap | sama |
| 7 | Progres belajar terbuka bawaan di Profil; Beranda punya satu baris progres yang membuka Profil, tersembunyi bila belum ada progres | `web/index.html` |
| 8 | Baris progres: "X dari Y kata hafal", "X dari Y bab selesai", plus keterangan "Hafal = kata yang sudah kamu jawab benar 3 kali." | `web/index.html`, `web/assets/i18n-kamus.js` |
| 9 | Lencana judul = total kata hafal (atau bab selesai), dengan satuan | `web/index.html` |
| 10 | Admin gaya buku induk: kotak angka dan bar diganti baris label-nilai bergaris tipis, daftar bergaris tanpa kartu, label "Admin" di atas judul dihapus, status teks huruf kapital, tab bergaris bawah merah | `web/admin/index.html` |
| 11 | Urutan tetap: Kosakata N5, N4, lalu modul; baris bisa diketuk (kosakata ke Latihan, modul ke halaman modulnya) | `web/index.html` |
| 12 | Admin memakai "kata hafal dari N yang pernah dilatih" | `web/admin/index.html` |
| 13 | `style="cursor:default"` dan gaya inline lain di admin jadi kelas; jarak 13/21/34 di `x/style.css` jadi 12/20/32 | `web/admin/index.html`, `web/x/style.css` |

## Delivery Gate

| Cek | Hasil | Bukti |
|---|---|---|
| Tidak ada tombol plasebo (R-26) | PASS | Tanya admin punya `href`; Tonton Iklan `disabled` dengan label terlihat |
| Target sentuh 44 px (R-03) | PASS | `.pr-dot` 44x44; baris progres baru memakai `.pf-row` |
| Label terlihat (R-39) | PASS | 2FA dan cari admin punya `<label for>` terlihat |
| Kursor konsisten (R-39) | PASS | aturan dasar di `kisi.css` |
| Teks minimal 12 px (R-06) | PASS | grep tidak menemukan font-size 9 sampai 11.5 px di halaman yang diaudit; sisa satu di `assets/progres.css` (halaman Progres Pengembangan, di luar audit, tidak diubah) |
| Tanpa tanda pisah panjang (R-02) | PASS | grep baris tambahan |
| Token jarak (R-29) | PASS | tidak ada jarak 13/21/34 di `x/style.css` |
| Teks baru di tiga bahasa | PASS | KAMUS + POLA di `i18n-kamus.js` |
| `npm run tes`, `npm run data:cek`, `node --check` | PASS | semua lolos |
| `npm run tes:halaman` | BELUM | butuh jsdom (devDependency), belum dipasang tanpa izin pemilik |
| Cek visual di browser (R-35) | BELUM | tidak ada browser di lingkungan ini; diperiksa lewat kode |
