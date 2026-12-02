# Rancangan Modul 畜産 (Peternakan)

Dibuat 2 Des 2026. Data: `konten/ssw/chikusan-modul.json` (19 bab, 3 buku, 1 pelajaran per bab). Status: **DRAF · PERLU DICEK**.

## Sumber dan cara pakainya

| Item | Isi |
| --- | --- |
| Sumber utama | 農業技能測定試験 テキスト 畜産農業全般, versi bahasa Indonesia, Ver1.0, Dewan Pertanian Nasional (全国農業会議所), Okt 2019 (±140 halaman, sapi perah, sapi pedaging, babi, ayam, kuda, lebah) |
| Cara dipakai | Hanya acuan topik dan fakta. Semua kalimat modul dan soal cek ditulis sendiri; tabel, gambar, dan 25 soal ○× milik buku tidak disalin. Buku berhak cipta. |
| Yang dibaca | Bagian I (karakteristik), II (pengetahuan dasar: sapi, babi, ayam sebagian), III (pekerjaan harian), glosarium. Bagian II ayam petelur sesudah pencernaan/pakan, kuda, dan lebah hanya diambil dari ringkasan Bagian I dan III. |
| Keterbatasan | Terjemahan Indonesia buku punya beberapa istilah janggal (mis. "umpan", "pelihara"). Istilah Jepang dalam modul ditulis dari pengetahuan umum, **belum diverifikasi ke versi Jepang buku**. Angka beberapa bagian bertumpang tindih (mis. kering susu "2–3 bulan" vs "60 hari"; modul memakai "±2 bulan"). |

## Struktur (3 buku sesuai 3 bagian buku)

A = Jenis ternak dan siklus hidup (A1–A5) · B = Pakan, pencernaan, dan kesehatan (B1–B9) · C = Kerja harian dan kebersihan (C1–C5). Pilot gratis: **C1** (aturan masuk Jepang dan menjaga kandang; paling berguna bagi semua calon pekerja).

## Tujuan terukur dan penyelarasan

Rumus: kata kerja Bloom + objek + ukuran. Batas tuntas ≥ 80% cek cepat (4 butir ○×, campuran benar/salah).

| Bab | Tujuan bab | Bloom | Aktivitas → butir evaluasi |
| --- | --- | --- | --- |
| A1 | Mengurutkan fase hidup sapi perah; menghitung jarak melahirkan | Apply | Situasi hitung 100 + 280 → cek angka kunci |
| A2 | Membedakan 3 jenis dan 3 pola usaha; mencocokkan umur kirim | Understand | Situasi pola penggemukan → cek jenis/pola |
| A3 | Menyusun persilangan tiga arah; menyebut 4 angka siklus babi | Apply | Situasi masa hamil → cek angka |
| A4 | Membedakan petelur dan broiler; angka menetas dan kirim | Understand | Situasi menetas → cek angka |
| A5 | 3 angka kuda Thoroughbred; peran 3 jenis lebah | Remember | Situasi peran ratu → cek peran |
| B1 | Membedakan pakan kasar dan konsentrat; syarat silase | Understand | Situasi silase → cek klasifikasi |
| B2 | Menentukan urutan pakan terpisah; risiko konsentrat berlebih | Apply | Situasi urutan → cek TMR/pH |
| B3 | 2 kelompok pemeriksaan mutu; urutan perah sapi mastitis | Apply | Situasi urutan perah → cek mastitis |
| B4 | Jadwal kolostrum; urutan pakan; 3 syarat kandang pedet | Understand | Situasi kolostrum → cek |
| B5 | Mengenali estrus; tindakan saat melahirkan | Apply | Situasi standing estrus → cek |
| B6 | Suhu anak babi; penyebab tertindih; fase estrus | Understand | Situasi menggigil → cek |
| B7 | Jalur pencernaan ayam; tindakan anak ayam dan telur | Understand | Situasi patuk ekor → cek |
| B8 | Tanda stres panas; 3 tindakan sapi, babi, ayam | Apply | Situasi siang panas → cek |
| B9 | 3 bentuk kotoran; 3 syarat kompos | Understand | Situasi kompos dingin → cek |
| C1 | Aturan masuk Jepang; kebiasaan keluar-masuk kandang | Apply | Situasi baru tiba → cek |
| C2 | Mencocokkan 5 fasilitas disinfeksi; aturan cairan | Understand | Situasi cairan lama → cek |
| C3 | Mencocokkan 6 tanda dengan dugaan penyakit; langkah lapor | Analyze | Situasi sapi menyendiri → cek |
| C4 | Mengurutkan 6 langkah perah; menghindari overmilking | Apply | Situasi overmilking → cek |
| C5 | Membedakan 3 tipe kandang; urutan pekerjaan pagi | Understand | Situasi bersihkan wadah → cek |

## Landasan akademik (cara menyampaikan, bukan isi)

Status: **nama teori saja, kutipan lengkap belum diverifikasi** (aturan: tidak mengarang sitasi).

| Teori | Dipakai di |
| --- | --- |
| Backward Design, Constructive Alignment | Tujuan → situasi → cek per bab (tabel di atas) |
| Cognitive Load Theory | Maks. 3 poin, satu konsep per poin, istilah Jepang dipasangkan arti |
| Retrieval practice | Cek cepat ○× setelah situasi kerja |
| Multimedia (kontiguitas) | Istilah Jepang tepat di samping artinya dalam poin |

## PERLU DICEK (pemilik / peternak berbahasa Jepang)

1. Istilah dan bacaan Jepang di 76 kalimat cek dan semua istilah kunci (mis. 空胎日数, 食い止まり, 餌寄せ, 分娩柵).
2. Angka yang diambil dari contoh buku (suhu anak babi, bulk cooler, TDN) untuk dipastikan tidak berubah di edisi Jepang.
3. Pertanyaan konsistensi: kolostrum sapi perah "minimal 3 hari" vs Wagyu "2–3 hari".
4. Kode produk akses (`ssw:...`) belum ditetapkan; 畜産 adalah bagian dari bidang 農業, perlu diputuskan: satu produk 農業 (dua jalur: 耕種 dan 畜産) atau produk terpisah.

## Langkah berikutnya (belum dikerjakan)

1. Susun daftar istilah `konten/ssw/chikusan-istilah.js` mengikuti `docs/sop-istilah-kerja.md` (butuh teks Jepang buku bila ada).
2. Jalankan `node tools/modul-pilot.mjs konten/ssw/chikusan-modul.json konten/ssw/chikusan-istilah.js,konten/ssw/umum-istilah.js web/assets/kosakata-modul-chikusan.js VK_MODUL_CK` (pilot C1).
3. Daftarkan di `MD_FILES`, `MD_JUDUL`, `MD_JUMLAH` (`web/index.html`), `tools/pratinjau.mjs`, `tools/seed-modul.mjs`, dan produk akses.
4. Soal latihan (di luar permintaan ini).

## Laporan QA (tahap 7 skill EBLA, 2 Des 2026)

Pemeriksa: penulis sendiri (bukan pemeriksa terpisah), jadi **bukan pemeriksaan independen**. Pemeriksaan otomatis: `modul-pilot` (struktur, furigana), `cek-istilah` (137 istilah), `npm run build` (jumlah bab = `MD_JUMLAH`), uji browser halaman Modul dan pelajaran C1.

| ID | Lokasi | Masalah | Keparahan | Perbaikan |
| --- | --- | --- | --- | --- |
| Q1 | B5 poin 2 | "Transplantasi embrio ke sapi perah" lebih spesifik dari sumber | minor | Diganti "Transfer embrio juga makin populer" (sudah) |
| Q2 | Semua istilah Jepang | Tidak bisa dicocokkan dengan teks Jepang buku (hanya versi Indonesia) | mayor | Ditandai PERLU DICEK |
| Q3 | A2, B4 | Kolostrum "min. 3 hari" (sapi perah) vs "2–3 hari" (Wagyu) di sumber | minor | Dua angka dipertahankan per jenis sapi, jangan disatukan |
| Q4 | Seluruh modul | Belum diuji ke pembelajar; tidak ada klaim efektivitas | catatan | Tidak ada klaim |

Keputusan: **lulus secara internal**, tanpa temuan kritis, dengan catatan belum dicek manusia (peternak berbahasa Jepang) dan belum diuji ke pembelajar.

## Status unggah (2 Des 2026)

Produk akses: **`ssw:chikusan`** (1 akses sendiri untuk 畜産, keputusan pemilik 2 Des 2026). Terpasang di halaman Modul sebagai **Peternakan · 畜産** (pilot gratis: C1), Latihan/Profil (nama akses), admin, `supabase/admin.sql`, `supabase/pembayaran.sql`, `tools/seed-modul.mjs`, `tools/pratinjau.mjs`.
Yang masih perlu dijalankan pemilik: ulang `supabase/admin.sql` dan `supabase/pembayaran.sql` (ingat: `pembayaran.sql` mengosongkan `payment_config`), lalu `node tools/seed-modul.mjs` di VPS untuk mengirim 18 bab berbayar. `paket2` masih tetap Penerbangan + Perawatan Mobil (belum ada pilihan bidang).


## Penyelarasan tujuan, aktivitas, evaluasi (EBLA, versi 0.2, 2 Des 2026)

Constructive alignment: tiap tujuan terukur (kata kerja Bloom + objek + ukuran + batas tuntas ≥ 80%) punya aktivitas (penjelasan, situasi kerja) dan evaluasi (cek cepat ○×). Kesulitan butir = prediksi, belum diuji ke pembelajar. Semua isi PERLU DICEK.

| Bab | Tujuan terukur | Aktivitas | Evaluasi |
| --- | --- | --- | --- |
| A1 Siklus hidup sapi perah | Kamu bisa mengurutkan 3 fase hidup sapi perah dan menghitung jarak melahirkan dari 2 angka (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| A2 Sapi pedaging: jenis dan pola usaha | Kamu bisa membedakan 3 jenis sapi pedaging dan 3 pola usaha, serta mencocokkan umur kirim tiap jenis (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| A3 Babi: varietas dan siklus hidup | Kamu bisa menjelaskan persilangan tiga arah dan menyebut 4 angka kunci siklus babi (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| A4 Ayam petelur dan ayam pedaging | Kamu bisa membedakan ayam petelur dan broiler dan menyebut 3 angka kunci (menetas, mulai bertelur, kirim) (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| A5 Kuda ringan dan lebah madu | Kamu bisa menyebut 3 angka kunci kuda Thoroughbred dan peran 3 jenis lebah dalam koloni (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B1 Pencernaan sapi dan jenis pakan | Kamu bisa menjelaskan fungsi rumen dan mengelompokkan 6 jenis pakan ke pakan kasar atau konsentrat (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B2 Cara memberi pakan sapi | Kamu bisa menentukan urutan pemberian pakan terpisah dan menyebut 3 risiko terlalu banyak konsentrat (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B3 Mutu susu, kolostrum, dan mastitis | Kamu bisa menyebut 2 kelompok pemeriksaan mutu susu dan memilih tindakan untuk sapi bermastitis (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B4 Merawat pedet | Kamu bisa menyebut jadwal kolostrum dan urutan pakan pedet, serta 3 syarat kandang pedet yang sehat (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B5 Estrus, inseminasi, dan melahirkan | Kamu bisa mengenali 3 tanda estrus, menjelaskan alasan inseminasi tepat waktu, dan memilih tindakan saat sapi melahirkan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B6 Merawat anak babi | Kamu bisa menyebut suhu optimal anak babi, 2 penyebab kematian saat menyusu, dan 4 fase estrus babi (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B7 Ayam: pencernaan, anak ayam, telur | Kamu bisa menjelaskan 3 bagian pencernaan ayam dan memilih tindakan menjaga anak ayam serta telur (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B8 Panas dan dingin pada ternak | Kamu bisa menyebut tanda stres panas dan memilih 3 tindakan untuk sapi, babi, dan ayam saat cuaca ekstrem (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| B9 Kotoran dan kompos | Kamu bisa membedakan 3 bentuk kotoran sapi dan menyebut 3 syarat kompos yang baik (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| C1 Masuk Jepang dan menjaga kandang dari penyakit | Kamu bisa menyebut 4 aturan sebelum dan sesudah masuk Jepang dan 3 kebiasaan keluar-masuk kandang (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| C2 Disinfeksi: alat dan cara pakai | Kamu bisa mencocokkan 5 fasilitas disinfeksi dengan fungsinya dan menyebut 3 aturan memakai cairan disinfektan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| C3 Mengenali ternak sehat dan sakit | Kamu bisa mencocokkan 6 tanda di ternak dengan penyakit yang dicurigai dan memilih langkah pelaporan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| C4 Memerah susu dengan urutan yang benar | Kamu bisa mengurutkan 6 langkah memerah susu dan menyebut 2 kesalahan yang harus dihindari (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |
| C5 Kandang sapi perah dan rutinitas harian | Kamu bisa membedakan 3 tipe kandang sapi perah dan menyebut 5 pekerjaan harian di kandang (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 4 cek ○× |

## Catatan revisi

| Versi | Tanggal | Perubahan | Oleh |
| --- | --- | --- | --- |
| 0.2 | 2 Des 2026 | Tujuan bab dan pelajaran ditulis terukur dengan batas tuntas; tabel penyelarasan ditambah. Isi pelajaran tidak diubah. | Tim KISI NIHON |
