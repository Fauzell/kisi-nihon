# Rencana modul 畜産 (Peternakan) · 1 buku · format EBLA (2 Des 2026)

Menggantikan rancangan lama (3 "buku" A/B/C, 19 bab). Riwayat git menyimpan versi lama.

## 1. Audit sumber (tahap 1)
- Berkas: `PETERNAKAN_1.md`, buku Dewan Pertanian Nasional (全国農業会議所) 農業技能測定試験 テキスト 畜産農業全般, versi Indonesia, Ver1.0, Okt 2019, 4052 baris, teks terbaca (hasil OCR, ada tabel/gambar rusak; teks Jepang buku tidak ada).
- Dibaca: seluruh baris 1–4052. Bagian awal sampai ±2549 dibaca sebelum konteks diringkas; sisanya (2550–4052) dibaca penuh di sesi ini. Tabel bergambar yang rusak (mis. diagram estrus babi, tabel suhu) dipakai hanya angka yang terbaca jelas.
- Hak cipta: buku hanya acuan topik dan fakta; semua kalimat dan soal ditulis sendiri.

## 2. Struktur: 1 buku, 32 bab (urutan sumber)
| Kelompok | Bab | Isi |
| --- | --- | --- |
| Bagian I Karakteristik | A1–A5 | sapi perah, sapi pedaging, babi, ayam, kuda dan lebah |
| Bagian II Pengetahuan dasar | A6–A19 | pencernaan dan pakan sapi, mutu susu, pedet, estrus, penggemukan, anak babi, babi (kawin, pakan), ayam (pencernaan, anak ayam, wadah), panas dan dingin, kotoran |
| Bagian III Kerja harian | A20–A29 | aturan masuk Jepang (pilot A20), disinfeksi, ternak sehat/sakit, memerah, kandang, sapi pedaging, ayam (paruh, timbang, telur, kirim), kuda, lebah |
| Bagian IV Ujian praktik | A30–A32 | poin pengamatan sapi; babi dan ayam; kebersihan dan APD |

13 bab baru: A11, A13, A14, A16, A17, A25–A32. Bab lama dipindah ke urutan sumber (B1→A6 … C5→A24).

## 3. Penyelarasan (tujuan, isi, cek)
Tiap bab: 1 pelajaran, tujuan terukur "Kamu bisa [kata kerja Bloom] [objek] [ukuran] (tuntas ≥ 80%)", 1–3 poin, 1 situasi, ≥ 3 cek cepat berfurigana, 3 ringkasan. Cek diperiksa `tools/modul-pilot.mjs` (116 cek, semua lolos). Semua tujuan di tingkat Ingat (menyebut/mengenali) atau Terapkan (menghitung/menentukan).

## 4. Landasan teori (belum diverifikasi ulang sesi ini; dari skill `pengajaran-berbasis-riset`)
Retrieval practice (Roediger & Karpicke 2006), worked example (Sweller 1998), segmenting (Mayer), mastery learning (Bloom 1968). Dipakai untuk cara menyampaikan, bukan isi.

## 5. QA dan catatan jujur
- Belum diperiksa penutur Jepang atau peternak; semua istilah Jepang baru (46 baris) dan angka PERLU DICEK.
- Istilah belum lewat korpus (teks Jepang buku tidak tersedia).
- Bab A11 (fakta ±20 bulan, vitamin A), A28, A29 memakai fakta dari buku; angka kolom diare/gejala dari buku, bukan dari uji lapangan.
- Soal latihan belum dibuat (di luar permintaan).
- "Latihan terbimbing" per bab belum ada di data/UI.

## 6. Gambar (hanya setelah pemilik menulis "muncullah gambar modul")
Prioritas: A30 (urutan pengamatan), A32 (APD: urutan pakaian), A23 (urutan memerah), A29 (alur panen madu), A18 (suhu optimal anak babi: tabel buku tidak disalin).

## 7. Catatan revisi
- v1.0 (2 Des 2026): disusun ulang jadi 1 buku, 32 bab. Bab lama A/B/C dihapus; di Supabase baris `modul_bab` kode B*/C* menjadi yatim (hapus dengan `delete from public.modul_bab where bidang = '畜産' and kode ~ '^[BC]';`).
