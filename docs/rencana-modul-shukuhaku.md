# Rencana modul 宿泊 (Akomodasi / Perhotelan)

Dibuat 2 Des 2026 dengan skill EBLA + `pengajaran-berbasis-riset`. Status: **draf, belum tayang** (belum disambungkan ke `web/`, SQL, admin).

## 1. Audit sumber (tahap 1)
- Dua berkas hasil OCR dua bahasa (Jepang/Inggris) buku teks 宿泊分野 2024, 全国旅館ホテル生活衛生同業組合連合会: tingkat 1 (±2.000 baris) dan tingkat 2 (±2.800 baris). Hak cipta milik penerbit: semua kalimat ditulis ulang sendiri.
- **Cakupan jujur:** tingkat 1 dibaca hampir seluruhnya (daftar isi tidak); tingkat 2 dibaca sebagian besar, bagian yang tidak dibaca tuntas tidak dipakai untuk fakta. OCR berantakan: furigana salah baca, definisi 3 jenis keigo di tingkat 1 hilang (dipakai dari tingkat 2 dan pengetahuan umum). Fakta rinci (angka, urutan kaiseki, konsentrasi disinfektan, daftar alergen) **PERLU DICEK** pekerja perhotelan.
- Istilah **belum lewat korpus SOP** (frekuensi); 172 istilah, semua PERLU DICEK.

## 2. Peta modul (tahap 2 dan 4)
4 buku, 33 bab, 1 pelajaran per bab, tujuan terukur (kata kerja Bloom + ukuran, tuntas ≥ 80%):
- **A Kerja front desk** (A1–A5): reservasi, biaya dan pembatalan, check-in, peran petugas, check-out.
- **B Melayani tamu dan restoran** (B1–B12): sapaan, keigo, bungkukan, bagasi, disabilitas, telepon dan keluhan, penampilan, menyajikan, washoku/kaiseki, menu Barat, alergi, istilah restoran.
- **C Rencana, humas, keselamatan** (C1–C7).
- **D Lanjutan (tingkat 2)** (D1–D9): hukum usaha, daftar tamu, overbooking, PMS, yield management, branding, menu dan minuman, HACCP, kebakaran dan muntahan.
Pilot (bab contoh gratis): A1.

## 3. Teori dipakai (tahap 3; sitasi dari ingatan, tidak diverifikasi)
Worked example (situasi kerja berjawaban), retrieval practice (cek ○×), segmenting (1 konsep per langkah), advance organizer (tujuan di awal), scaffolding (A → B → C → D). Tidak ada klaim "efektif"; belum diuji ke pembelajar.

## 4. QA (tahap 7)
- `node tools/cek-istilah.mjs konten/ssw/shukuhaku-istilah.js`: lolos (172 istilah).
- `node tools/modul-pilot.mjs ...`: lolos (33 bab, 99 cek, furigana lengkap).
- **Belum:** pemeriksaan isi oleh penutur Jepang/pekerja perhotelan; soal latihan (di luar permintaan).

## 5. Bagian yang paling butuh gambar (uji pemilihan bab, `docs/acuan-gambar-modul.md`)
Gambar **belum dibuat**; tunggu perintah "muncullah gambar modul". Aturan: SVG ≤ 4 KB, buatan sendiri, tanpa foto, hanya di langkah Penjelasan.

| Prioritas | Bab | Gambar | Alasan |
| --- | --- | --- | --- |
| Kuat | B3 Tiga bungkukan | Tiga siluet dengan sudut 15°/30°/45° | Sudut sulit dijelaskan dengan kata |
| Kuat | B10 Menu Barat dan alat makan | Penataan meja: pisau, garpu, sendok, piring, urutan dari luar | Posisi spasial |
| Kuat | B9 Washoku dan kaiseki | Susunan 一汁三菜 pada nampan | Posisi nasi, sup, lauk |
| Kuat | A1/A3 Alur front desk | Bagan alur check-in 5 langkah | Urutan proses |
| Kuat | C5/C6 Jalur evakuasi | Denah sederhana 2 jalur ke pintu darurat | Konsep 2方向避難 spasial |
| Mungkin | B4 Bagasi dan langkah | Posisi petugas sedikit di depan tamu | Posisi relatif |
| Mungkin | D8 Tiga prinsip pencegahan | 3 ikon: tidak menempel, tidak berkembang, dimatikan | Mengikat 3 istilah |
| Cukup teks/tabel | Sisanya | Tidak perlu | Istilah, aturan, dan alur singkat |

## 6. Sebelum tayang (butuh persetujuan pemilik)
- Kode akses (usul `ssw:shukuhaku`) dan judul ("Akomodasi 宿泊"): konfirmasi.
- Sambungkan: `MD_FILES`/`MD_JUMLAH`/`MD_JUDUL` di `web/index.html` dan `web/admin/index.html`, `AK_BIDANG`/`AK_NAMA`/`PF_KODE_NAMA`, `VK_SSW`, SQL `produk_daftar()` + `paket_harga`, lalu `modul-pilot` ke `web/assets/kosakata-modul-shukuhaku.js` (VK_MODUL_SK), `npm run build`, `seed-modul.mjs` di VPS.


## Penyelarasan tujuan, aktivitas, evaluasi (EBLA, versi 0.2, 2 Des 2026)

Constructive alignment: tiap tujuan terukur (kata kerja Bloom + objek + ukuran + batas tuntas ≥ 80%) punya aktivitas (penjelasan, situasi kerja) dan evaluasi (cek cepat ○×). Kesulitan butir = prediksi, belum diuji ke pembelajar. Semua isi PERLU DICEK.

| Bab | Tujuan terukur | Aktivitas | Evaluasi |
| --- | --- | --- | --- |
| A1 Reservasi dan status kamar | Kamu bisa membedakan kamar penuh dan kosong, dan menyebut 3 hal yang dicatat dalam pengelolaan reservasi (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| A2 Pajak, biaya, dan pembatalan | Kamu bisa menyebut 4 jenis biaya tambahan di tagihan dan menjelaskan arti no-show (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| A3 Check-in: sambutan sampai kunci | Kamu bisa mengurutkan 4 langkah check-in dan menyebut dokumen yang diminta dari tamu asing (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| A4 Peran petugas di hotel | Kamu bisa mencocokkan 5 peran (ドアマン, ハウスキーパー, 仲居, コンシェルジュ, ルームサービス) dengan tugasnya (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| A5 Check-out dan pembayaran | Kamu bisa menyebut 3 dokumen/langkah saat check-out dan menjelaskan kebiasaan tip di Jepang (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B1 Sapaan dasar untuk tamu | Kamu bisa memilih sapaan yang tepat untuk 5 situasi (datang, pulang, menunggu, minta maaf, masuk kamar) (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B2 Tiga jenis bahasa hormat | Kamu bisa membedakan sonkeigo, kenjougo, dan teineigo dan memilih jenis yang benar dari 3 contoh (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B3 Tiga jenis bungkukan | Kamu bisa menyebut besar sudut 3 bungkukan (会釈, 普通礼, 最敬礼) dan kapan memakainya (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B4 Menyambut dan membawa bagasi | Kamu bisa menyebut 3 hal saat membawakan bagasi tamu dan kapan harus menyapa lebih dulu (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B5 Tamu dengan kebutuhan khusus | Kamu bisa menyebut 4 cara membantu tamu disabilitas dan satu hal yang harus ditanyakan sebelum membantu (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B6 Telepon dan keluhan | Kamu bisa menyebut 3 langkah menangani keluhan dan kapan harus menyambungkan ke atasan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B7 Penampilan petugas | Kamu bisa menyebut 4 hal pemeriksaan penampilan sebelum bekerja (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B8 Menyajikan hidangan | Kamu bisa menyebut 3 aturan menyajikan hidangan ke meja tamu (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B9 Washoku dan kaiseki | Kamu bisa menyebut susunan 一汁三菜 dan 5 jenis hidangan kaiseki (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B10 Menu Barat dan alat makan | Kamu bisa menyebut 3 alat makan dasar dan urutan hidangan Barat dari pembuka ke utama (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B11 Alergi dan keracunan makanan | Kamu bisa menyebut 3 langkah saat tamu mengaku alergi dan 3 gejala yang harus dilaporkan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| B12 Istilah restoran dan jenis layanan | Kamu bisa membedakan ブッフェ, アラカルト, dan コース serta menyebut 2 hal untuk tamu halal atau vegetarian (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C1 Jenis paket dan tarif menginap | Kamu bisa membedakan 1泊2食, B&B, dan 連泊 dari tarifnya (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C2 Saluran reservasi dan harga | Kamu bisa membedakan OTA dan reservasi langsung dan menjelaskan 2 ukuran kinerja (稼働率, ADR) (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C3 Humas dan pihak berkepentingan | Kamu bisa menyebut 3 contoh ステークホルダー dan 2 cara meningkatkan SEO dan ulasan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C4 Media sosial | Kamu bisa menyebut 3 jenis konten dan 1 hal yang dijaga saat mengunggah foto tamu (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C5 Keselamatan dan data pribadi | Kamu bisa menyebut 3 hal yang dicek untuk keselamatan tamu dan 2 aturan menjaga data pribadi (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C6 Kebakaran dan keadaan darurat | Kamu bisa menyebut urutan 4 langkah saat kebakaran dan nomor darurat 119 (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| C7 Kebersihan dan fasilitas | Kamu bisa menyebut 3 contoh pengelolaan fasilitas dan 2 cara berhemat energi (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D1 Hukum usaha penginapan | Kamu bisa menyebut 3 jenis usaha penginapan dan 1 sanksi bila melanggar aturan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D2 Daftar tamu dan tamu VIP | Kamu bisa menyebut 3 data di daftar tamu dan 1 hal yang dijaga untuk tamu VIP (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D3 Overbooking | Kamu bisa membedakan オーバーブッキング dan ダブルブッキング dan menyebut 2 langkah menanganinya (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D4 PMS, sistem, dan inbound | Kamu bisa menjelaskan fungsi 2 sistem (PMS dan booking engine) dan arti インバウンド (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D5 Yield management | Kamu bisa menjelaskan tujuan イールドマネジメント dan 2 faktor yang dipertimbangkan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D6 Branding dan pemasaran | Kamu bisa menjelaskan 4 istilah pemasaran (ブランディング, プレスリリース, セグメンテーション, ターゲティング) (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D7 Minuman dan analisis menu | Kamu bisa menyebut 3 jenis sake/wine dan menjelaskan fungsi ABC分析 dan FL率 (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D8 HACCP dan bakteri | Kamu bisa menyebut 3 prinsip pencegahan keracunan makanan dan 3 patogen utama (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |
| D9 Latihan kebakaran dan penanganan muntahan | Kamu bisa menyebut 2 syarat latihan kebakaran dan 3 langkah menangani muntahan (tuntas ≥ 80%). | 3 poin + 1 situasi kerja | 3 cek ○× |

## Catatan revisi

| Versi | Tanggal | Perubahan | Oleh |
| --- | --- | --- | --- |
| 0.2 | 2 Des 2026 | Tujuan bab dan pelajaran ditulis terukur dengan batas tuntas; tabel penyelarasan ditambah. Isi pelajaran tidak diubah. | Tim KISI NIHON |
