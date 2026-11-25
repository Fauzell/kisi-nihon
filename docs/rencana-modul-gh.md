# Rancangan Modul dan Latihan: 航空 · 空港グランドハンドリング (Ground Handling)

Sumber: folder Google Drive `modul/gh` (akun KISI NIHON), dicek 25 Nov 2026.
Ikuti juga `docs/rencana-modul.html` (template pelajaran 6 langkah, opsi C).
Semua isi Jepang di bawah PERLU DICEK sebelum tayang.

## 1. Bentuk ujian yang perlu disiapkan

Contoh soal resmi (`GH_Sample Questions`) memakai dua bentuk:

- Benar/salah: pernyataan ditandai ○ atau ×.
- Soal gambar: membaca tag bagasi atau tag kargo, lalu menjawab.

Ada enam kategori: ランプ安全 (keselamatan di ramp), 航空保安 (keamanan penerbangan), 航空機構造 (sifat dan bentuk pesawat), 客室内清掃 (pembersihan kabin), 航空手荷物 (bagasi), dan 航空貨物 (kargo).

Semua kanji di soal resmi diberi furigana.

## 2. Status tiap file (hak cipta)

| File | Pemilik | Boleh dipakai? |
| --- | --- | --- |
| `1.安全・品質-REV1.pdf`, `2.グランドハンドリング-REV1.pdf` | 公益社団法人日本航空技術協会 (JAEC), teks resmi | **Ya, sumber utama.** Aturan di halaman awal teks: boleh disalin, diterjemahkan, dan diolah. Wajib menulis sumber, dan wajib menulis bahwa pengolahan dilakukan oleh kita, bukan JAEC. Dilarang menjual teks asli apa adanya. Terjemahan atau buku pendamping boleh dijual bila isi asli ≤ setengah. Aturan ini dari Rev.1 (Maret 2021): cek ulang di situs JAEC sebelum rilis. |
| `GH_Sample Questions (1).pdf` | penyelenggara ujian | Hanya acuan bentuk soal. Jangan disalin. Kalau disalin, kesannya seperti bocoran. |
| `GROUND HANDLING B Indonesia.pdf`, `KEAMANAN & KUALITAS B Indonesia.pdf` | terjemahan tidak resmi, tanpa sumber | **Tidak dipakai.** Banyak salah terjemah, misalnya 排水車 ditulis "Sewage Cart" (yang benar 汚水車), dan 機体作業 ditulis "Pemeliharaan pesawat". |
| `Modul Safety and Quality Rev 2`, `Modul Airport Ground Handling REV2.1`, `Airport ground handling Tg 2` | pihak lain (LPK/penulis) | Tidak disalin. Boleh dipakai untuk mengecek apakah ada topik yang terlewat. |
| `SSW Aviation ... Vocabulary Day 01–07`, `kotoba aviasi`, `kotoba safety & quality.docx` | pihak lain (smartteach101 dll.) | Tidak disalin. Ada salah arti, misalnya 旅客機 ditulis "Passenger" (yang benar pesawat penumpang) dan 機長 ditulis "Pilot" (yang benar kapten). Daftar istilah kita susun sendiri dari teks JAEC. |
| `materi kotoba ground handling_unlocked.pdf` | pihak lain, kunci PDF-nya dibuka | **Jangan dipakai sama sekali.** Kunci PDF yang dibuka paksa artinya pemiliknya sengaja melindungi file itu. |
| `Hasil Ujian.pdf`, `Dokumen tanpa judul.docx` | tidak dibuka | Bisa berisi data pribadi. Tidak dipakai. |

Teks sumber untuk halaman modul (wajib menurut aturan JAEC):

> Sebagian isi modul ini diterjemahkan dan diolah dari 特定技能評価試験（航空分野：空港グランドハンドリング）テキスト「安全・品質」「グランドハンドリング」. 出典：公益社団法人日本航空技術協会. Penerjemahan dan pengolahan dilakukan oleh Tim KISI NIHON, bukan oleh 公益社団法人日本航空技術協会.

Soal latihan tetap 100% disusun sendiri, jadi kalimat di Syarat ("semua soal disusun sendiri oleh Tim KISI NIHON") tetap benar. Tambahkan satu kalimat di Syarat tentang sumber materi modul.

## 3. Menu Modul: struktur bab

1 modul = bidang 航空 (Ground Handling). Bab mengikuti dua teks resmi. Kolom "Kategori ujian" menunjukkan bagian ujian yang dilatih bab itu.

| Bab | Isi (dari teks JAEC) | Kategori ujian |
| --- | --- | --- |
| A1 Kenapa keselamatan nomor satu | 一般: keselamatan maskapai, akibat kecelakaan | ランプ安全 |
| A2 Pesawat selalu didahulukan | 航空機優先, titik buta kokpit, 40 m di depan pesawat, isyarat ウォッチマン, tanda pesawat akan berangkat | ランプ安全, 航空機構造 |
| A3 Zona bahaya mesin | ブラスト (semburan buang), インテーク (sedotan udara), 危険区域 | ランプ安全 |
| A4 Barang berbahaya dan berat muatan | 危険物 (9 kelas, label), ウエイト・アンド・バランス | 航空貨物, 航空手荷物 |
| A5 Keamanan penerbangan | 航空保安, 標準IDカード (tidak boleh dipinjamkan), barang mencurigakan | 航空保安 |
| A6 Aman saat bekerja | aturan, cuaca, helm dan baju kerja, mengemudi di area terbatas, isyarat pemandu kendaraan, marka apron (ERA, ESA) | ランプ安全 |
| A7 Mutu kerja dan pencegahan | 安全性・定時性・快適性, sikap kerja, ヒヤリ・ハット, 指差呼称 | semua |
| B1 Apa itu ground handling | alur dari pesawat tiba sampai berangkat (工程管理) | ランプ安全 |
| B2 Membaca informasi penerbangan | FLT, STA/STD, SPOT, ロードインストラクション (POS, ULD, PCS, WGT, RMKS), kode bandara 3 huruf dan maskapai 2 huruf | 航空手荷物, 航空貨物 |
| B3 GSE dan pemuatan | TT車, ドーリ, カート, ハイリフト・ローダ, ベルト・ローダ, ULD dan バルク | ランプ安全, 航空貨物 |
| B4 Layanan pesawat | air minum, toilet, AC darat | ランプ安全 |
| B5 Bagasi | tag bagasi, keberangkatan dan kedatangan | 航空手荷物 |
| B6 Kargo | tag kargo, label penanganan, forklift, 通関 | 航空貨物 |
| B7 Pembersihan kabin | antar-penerbangan, setelah penerbangan, internasional, perlengkapan kabin | 客室内清掃 |

Celah: kategori 航空機構造 hanya sedikit dibahas di dua teks ini. Cari acuan resmi tambahan sebelum bab itu dianggap lengkap.

Satu pelajaran = 3–7 menit, dengan 6 langkah: tujuan, istilah kunci, penjelasan (≤3 poin + 1 gambar garis), situasi kerja, cek cepat (format ujian), ringkasan.

### Contoh pelajaran (A3 · Zona bahaya mesin)

1. **Tujuan:** Kamu tahu bagian mesin yang berbahaya dan cara aman di dekatnya.
2. **Istilah kunci:** ブラスト（排気{はいき}）, インテーク（吸気{きゅうき}）, 危険{きけん}区域{くいき}, 吸{す}い込{こ}む.
3. **Penjelasan:**
   - Di belakang mesin ada semburan gas buang yang panas dan tidak terlihat. Kecepatannya bisa sekencang angin topan.
   - Di depan mesin, udara tersedot kuat. Orang atau barang bisa ikut tersedot.
   - Sebelum mulai kerja, cek dulu barang di badanmu yang bisa terbang atau tersedot.
4. **Situasi kerja:** Topimu terbang dan jatuh di depan mesin yang menyala. Apa yang kamu lakukan?
5. **Cek cepat:** soal 1 dan 3 di bagian 5.
6. **Ringkasan:** 3 poin. Istilah yang salah dijawab masuk daftar ulang.

## 4. Menu Latihan

### a. Istilah kerja 航空 (kartu kosakata)

- Masuk ke `VK_SSWDATA["航空"]` di `web/assets/kosakata-ssw.js`. Formatnya sama dengan 介護, jadi pilihan materi di Latihan langsung bisa dipakai.
- Target ±150 istilah, disusun sendiri dari dua teks JAEC.
- Tiap istilah diberi kode bab, supaya bagian "Istilah kunci" di Modul memakai data yang sama (satu sumber).

Contoh:

```
["搭載","とうさい","memuat (muatan, bahan bakar) ke pesawat","搭 (naik, menumpang) + 載 (memuat di atas): menaikkan muatan ke pesawat.","貨物{かもつ}を搭載{とうさい}します。|Saya memuat kargo ke pesawat."],
["車輪止め","しゃりんどめ","ganjal roda (chock)","車輪 (roda) + 止め (penahan). Di lapangan disebut juga チョック, dari bahasa Inggris chock.","出発{しゅっぱつ}前{まえ}に車輪止{しゃりんど}めを外{はず}します。|Sebelum berangkat, ganjal roda dilepas."],
["誘導路","ゆうどうろ","taxiway (jalur pesawat ke landasan atau tempat parkir)","誘導 (memandu) + 路 (jalan): jalan yang dilalui pesawat saat dipandu.","車両{しゃりょう}は誘導路{ゆうどうろ}の前{まえ}で止{と}まります。|Kendaraan berhenti sebelum taxiway."],
```

### b. Latihan soal SSW 航空 (format ujian)

- Bentuk sama dengan ujian: benar/salah ○× dan soal gambar (tag, kode bandara/maskapai). Furigana di semua kanji. Pembahasan dalam bahasa Indonesia.
- ±10 soal per bab, plus satu ujian latihan campuran. Semua soal orisinal.
- Tempat: Latihan Soal (`#s`) diberi pilihan materi: JFT atau SSW 航空.

## 5. Contoh soal (orisinal, PERLU DICEK)

1. 動{うご}いているエンジンの後{うし}ろなら、近{ちか}づいても安全{あんぜん}である。
   **×** Di belakang mesin ada semburan gas buang yang panas dan sangat kencang, bisa menerbangkan orang.
2. 制限{せいげん}区域{くいき}の中{なか}では、車両{しゃりょう}より航空機{こうくうき}の運航{うんこう}が優先{ゆうせん}される。
   **○** Pesawat sulit bergerak gesit, pandangan pilot terbatas, membawa banyak bahan bakar, dan harganya mahal.
3. 作業中{さぎょうちゅう}に帽子{ぼうし}が飛{と}ばされ、エンジンの前{まえ}に落{お}ちた。すぐに取{と}りに行{い}く。
   **×** Bagian depan mesin menyedot udara, dan kamu bisa ikut tersedot. Jangan mendekat.
4. (gambar tag bagasi bertulisan `HND`) この手荷物{てにもつ}が届{とど}く空港{くうこう}はどこですか。
   **Jawaban:** 東京{とうきょう}国際{こくさい}空港{くうこう}（羽田{はねだ}）. HND adalah kode 3 huruf bandara Haneda.

## 6. Perlindungan materi

Modul dan soal lengkap adalah materi berbayar. Aturan proyek: materi berbayar hanya dikirim dari server (Tahap 2). Sampai server siap:

- Tayangkan hanya **pilot** (1 bab Modul + sebagian istilah dan soal) sebagai contoh.
- Isi lengkap disimpan di repo (privat), di luar `web/`, supaya tidak ikut ter-build dan tidak bisa diunduh siapa pun.

## 7. Urutan kerja

1. Istilah kerja 航空 untuk menu Latihan. UI-nya sudah ada, tinggal mengisi data.
2. Soal ○× per bab + pilihan materi SSW di Latihan Soal.
3. Halaman Modul (layar A–D di `rencana-modul.html`) dengan pilot Bab A3.
4. Bab lain menyusul. Isi lengkap dibuka setelah Tahap 2.
