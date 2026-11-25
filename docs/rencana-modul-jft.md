# Rancangan Modul JFT-Basic A2

Dibuat 25 Nov 2026. Data: `konten/jft/jft-modul.json` (52 bab, 216 cek cepat) dan `konten/jft/jft-istilah.js` (362 kata, dibuat `node tools/jft-istilah.mjs`). Contoh gratis di web: Buku 1 · Bab 1 (`web/assets/kosakata-modul-jft.js`, variabel `VK_MODUL_JFT`). Modul JFT tampil paling atas di menu Modul.

## Susunan 3 buku (keputusan pemilik 25 Nov 2026)

- **Buku 1 · Perubahan bentuk kata (10 bab):** golongan kata kerja + ます, bentuk kamus, ない, て, た, bentuk biasa, kata sifat, bentuk bisa, ajakan/perintah, pasif dan ば/たら. Tiap bab menyebut pola Buku 2 yang memakai bentuk itu.
- **Buku 2 · Pola kalimat (26 bab):** urutan topik dan pola mengikuti Irodori; Penjelasan memakai kartu pola (rumus, arti, 2 contoh, Awas). Tiap bab punya `perlu` (bab Buku 1 yang dipakai).
- **Buku 3 · Membaca dan percakapan (16 bab, sampai level A2):** tanda, pengumuman, pesan, menu/harga, petunjuk kerja, formulir, ungkapan kerja, strategi teks panjang, jadwal kereta, obat/rumah sakit, peta dan brosur, aturan sampah, cuaca/bencana, lowongan kerja, minta izin/tolong/menolak, telepon. Bab 9–16 berisi 2 teks (Situasi + teks di Cek cepat) dan 5 soal.
- **Tidak dibaca buku per buku.** Urutan belajar (`urut`) bergantian: bentuk dulu, lalu pola yang memakainya, lalu bacaan topiknya (mastery learning + interleaving). Web menampilkan kartu **"Mulai dari sini / Lanjutkan"** ke bab berikutnya di urutan ini (berlaku juga untuk modul lain, memakai urutan bab), penanda **"Berikutnya"** di daftar bab, dan **"Pelajari dulu"** di langkah Tujuan.

## Sumber (Drive `modul/jft/materi`, ±100 PDF)

- Irodori (TP A1, TD1 A2-1, TD2 A2-2, daftar pola/kanji/kotoba): acuan urutan topik dan pola. Tidak disalin.
- Marugoto (buku lengkap Rikai/Katsudo): buku berbayar, kemungkinan salinan tidak resmi. Tidak dipakai selain daftar pola yang sudah dicocokkan di daftar Irodori.
- Himawari Project, rangkuman kotoba/kanji/bunpou pihak lain: tidak dipakai.
- Semua judul bab, penjelasan, contoh, dan soal ditulis sendiri. PERLU DICEK oleh pemeriksa bahasa Jepang.

## Bab dan tujuan

**Urutan belajar yang disarankan (kolom urut):** A1 → B1 → B2 → B5 → B6 → C9 → C1 → A7 → B3 → B7 → C4 → B8 → A2 → A4 → B4 → B9 → B11 → C11 → B12 → C2 → B13 → B14 → A3 → A6 → B10 → B15 → C15 → C16 → C14 → C3 → C7 → B17 → C6 → A5 → B16 → C10 → B18 → B19 → C5 → B22 → C12 → B23 → B24 → A8 → B20 → A10 → B21 → A9 → B25 → C13 → B26 → C8

**Buku 1 · 活用 Perubahan bentuk kata**

| Kode | Bab | Pelajari dulu | Tujuan |
| --- | --- | --- | --- |
| A1 | Golongan kata kerja dan bentuk ます |  | Kamu bisa menentukan golongan kata kerja dan mengubahnya ke ます, ません, ました, ませんでした. |
| A2 | Bentuk kamus (辞書形) |  | Kamu bisa mengubah bentuk ます ke bentuk kamus dan tahu di mana bentuk ini dipakai. |
| A3 | Bentuk ない |  | Kamu bisa membuat bentuk ない dari semua golongan dan mengenali pola yang memakainya. |
| A4 | Bentuk て |  | Kamu bisa membuat bentuk て dari semua golongan memakai aturan akhiran. |
| A5 | Bentuk た |  | Kamu bisa membuat bentuk た (lampau biasa) dari bentuk て. |
| A6 | Bentuk biasa (普通形) |  | Kamu bisa mengubah kalimat sopan ke bentuk biasa untuk kata kerja, kata sifat, dan kata benda. |
| A7 | Perubahan kata sifat |  | Kamu bisa mengubah kata sifat い dan な ke sangkal, lampau, sambung, dan bentuk keterangan. |
| A8 | Bentuk bisa (可能形) |  | Kamu bisa membuat bentuk bisa untuk 3 golongan dan memakai partikel が dengannya. |
| A9 | Bentuk ajakan dan perintah |  | Kamu bisa membuat bentuk ajakan (意向形), perintah, dan larangan keras. |
| A10 | Bentuk pasif dan kalau (ば・たら) |  | Kamu bisa membuat bentuk pasif dan dua bentuk "kalau" yang sering keluar di soal. |

**Buku 2 · 文型 Pola kalimat**

| Kode | Bab | Pelajari dulu | Tujuan |
| --- | --- | --- | --- |
| B1 | Kenalan dan asal | A1 | Kamu bisa memperkenalkan nama, asal, dan pekerjaan dengan pola N は N です. |
| B2 | Makanan dan memesan | A1 | Kamu bisa menyatakan suka/tidak suka makanan dan memesan di warung. |
| B3 | Rumah dan tempat kerja | A1, A7 | Kamu bisa menjelaskan ada apa di suatu tempat dan menunjukkan letak benda. |
| B4 | Kegiatan harian dan minta tolong | A4 | Kamu bisa menyebut jam kegiatan dan meminta tolong atau meminjam dengan sopan. |
| B5 | Hobi dan ajakan | A1 | Kamu bisa menceritakan hobi dan seberapa sering, lalu mengajak orang pergi bersama. |
| B6 | Jalan dan transportasi | A1 | Kamu bisa bertanya arah, menyebut kendaraan, dan berapa lama perjalanan. |
| B7 | Belanja | A7 | Kamu bisa menanyakan harga, memberi komentar barang, dan menyebut barang yang dicari. |
| B8 | Cerita hari libur | A1, A7 | Kamu bisa menceritakan kegiatan dan kesan di masa lampau serta keinginan. |
| B9 | Diri sendiri dan kemampuan | A2, A4 | Kamu bisa menceritakan pekerjaan, lama tinggal, hobi, dan kemampuan dengan pola A2. |
| B10 | Musim dan cuaca | A6, A7 | Kamu bisa menjelaskan perubahan cuaca, memberi alasan, dan memperkirakan cuaca besok. |
| B11 | Kotaku dan petunjuk jalan | A4, A7 | Kamu bisa mendeskripsikan kota dan memberi petunjuk arah sederhana. |
| B12 | Janjian dan terlambat | A4 | Kamu bisa mengatur waktu janji dan memberi kabar terlambat dengan alasan. |
| B13 | Belajar bahasa Jepang | A4 | Kamu bisa menjelaskan bagian yang sulit, minta tolong dengan sopan, dan bertanya arti kata. |
| B14 | Masakan dan rasa | A4, A7 | Kamu bisa membandingkan pilihan makanan, mengomentari rasa, dan menawarkan mencoba. |
| B15 | Kabar di tempat kerja | A3, A6 | Kamu bisa melapor masalah, minta izin, dan menjelaskan kewajiban di tempat kerja. |
| B16 | Sakit dan hidup sehat | A2, A3, A5 | Kamu bisa menjelaskan gejala sakit, memahami petunjuk minum obat, dan memberi saran sehat. |
| B17 | Hadiah dan cerita orang | A6 | Kamu bisa memakai kata memberi/menerima, menerangkan benda dengan kalimat, dan menyampaikan kabar. |
| B18 | Orang-orang di sekitarku | A5 | Kamu bisa menjelaskan arti nama, pengalaman lampau, dan ciri orang lain. |
| B19 | Di restoran | A3, A4 | Kamu bisa menyampaikan alergi, bertanya cara makan, dan memahami larangan. |
| B20 | Rencana jalan-jalan | A5, A8 | Kamu bisa minta dan memberi saran perjalanan serta menceritakan hasilnya. |
| B21 | Acara di lingkungan | A10 | Kamu bisa memahami pengumuman acara, syarat cuaca, dan status acara. |
| B22 | Adat dan aturan | A3, A4 | Kamu bisa memahami aturan, larangan, dan kebiasaan di Jepang. |
| B23 | Belanja cerdas | A4 | Kamu bisa membandingkan barang, minta mencoba, dan melaporkan kehilangan. |
| B24 | Layanan umum | A4, A7 | Kamu bisa memahami info layanan (perpustakaan, salon, kantor kota) dan menyampaikan permintaan. |
| B25 | Alam, lingkungan, dan bencana | A5, A9 | Kamu bisa memahami instruksi saat gempa dan kebiasaan ramah lingkungan. |
| B26 | Hidupku dan masa depan | A8, A9 | Kamu bisa menceritakan perkembangan diri, rencana, dan berterima kasih atas bantuan orang. |

**Buku 3 · 読解・会話 Membaca dan percakapan**

| Kode | Bab | Pelajari dulu | Tujuan |
| --- | --- | --- | --- |
| C1 | Papan tanda dan label |  | Kamu bisa memahami 10 tanda umum di tempat kerja, stasiun, dan toko. |
| C2 | Jadwal dan pengumuman |  | Kamu bisa menemukan hari, jam, tempat, dan perubahan di pengumuman pendek. |
| C3 | Pesan dan email singkat |  | Kamu bisa menangkap maksud utama pesan singkat dan membalas dengan sopan. |
| C4 | Menu, harga, dan belanja |  | Kamu bisa membaca menu dan label harga, termasuk pajak dan diskon. |
| C5 | Petunjuk kerja dan aturan |  | Kamu bisa memahami urutan langkah dan larangan di petunjuk kerja. |
| C6 | Formulir dan data diri |  | Kamu bisa mengisi kolom formulir umum dalam bahasa Jepang. |
| C7 | Percakapan sopan di tempat kerja |  | Kamu bisa memilih ungkapan sopan yang tepat untuk 6 situasi kerja. |
| C8 | Membaca teks yang lebih panjang |  | Kamu bisa menemukan inti teks 5–6 kalimat dengan strategi baca soal dulu. |
| C9 | Jadwal kereta dan pindah jalur |  | Kamu bisa membaca jadwal kereta dan papan stasiun untuk menentukan kereta, jalur, dan tempat pindah. |
| C10 | Obat dan rumah sakit |  | Kamu bisa membaca aturan minum obat dan papan di rumah sakit. |
| C11 | Peta, arah, dan brosur acara |  | Kamu bisa menemukan tempat dari peta sederhana dan informasi penting di brosur acara. |
| C12 | Aturan sampah dan tempat tinggal |  | Kamu bisa membaca jadwal sampah dan aturan apartemen. |
| C13 | Cuaca dan info bencana |  | Kamu bisa memahami ramalan cuaca dan peringatan bencana sederhana. |
| C14 | Lowongan kerja dan syarat |  | Kamu bisa membaca iklan lowongan: gaji, jam kerja, syarat, cara melamar. |
| C15 | Minta izin, minta tolong, dan menolak |  | Kamu bisa memilih ungkapan yang tepat untuk minta izin, minta tolong, dan menolak dengan sopan. |
| C16 | Telepon dan bertanya ulang |  | Kamu bisa menelepon dengan ungkapan dasar dan meminta lawan bicara mengulang. |
