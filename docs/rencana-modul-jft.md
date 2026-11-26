# Rancangan Modul JFT-Basic A2

Dibuat 25 Nov 2026, disusun ulang 26 Nov 2026. Data: `konten/jft/jft-modul.json` (56 bab, 233 cek cepat) dan `konten/jft/jft-istilah.js` (362 kata, dibuat `node tools/jft-istilah.mjs`; kosakata lama dipertahankan semua, dipindah ke bab baru yang topiknya paling dekat). Contoh gratis di web: Buku 1 · Bab 1 (`web/assets/kosakata-modul-jft.js`, variabel `VK_MODUL_JFT`). Modul JFT tampil paling atas di menu Modul.

## Susunan 3 buku (keputusan pemilik 25 Nov 2026; sumber diganti 26 Nov 2026)

- **Pemilik meminta alur perubahan bentuk kata dan tata bahasa mengikuti Minna no Nihongo Shokyu I/II edisi 2** (buku Terjemahan & Keterangan Tata Bahasa versi Indonesia, diunggah pemilik). Yang diambil hanya **urutan pola dan cara menjelaskan**: semua bentuk kata dibuat dari **bentuk ます**, kata kerja dibagi **Kelompok I / II / III** menurut bunyi sebelum ます (I = kolom い, II = kolom え + sedikit kolom い yang dihafal, III = します/来ます). Semua kalimat, contoh, dan soal ditulis sendiri (buku itu berhak cipta). Kolom `topik` = pelajaran Minna yang setara (tampil kecil di daftar bab sebagai jembatan bagi pelajar LPK yang memakai Minna).
- **Buku 1 · Perubahan bentuk kata (11 bab):** urutan munculnya bentuk di Minna: ます (Pel. 4) → kata sifat (8, 12) → て (14) → ない (17) → kamus (18) → た (19) → biasa (20) → bisa (27) → maksud/perintah (31, 33) → ば/pasif (35, 37) → suruh (48).
- **Buku 2 · Pola kalimat (29 bab):** pola Minna Pel. 1–50 dikelompokkan 1–3 pelajaran per bab, judul bab = pola utamanya. Kartu pola (rumus, arti, 2 contoh, Awas).
- **Buku 3 · Membaca dan percakapan (16 bab, sampai level A2):** tetap seperti sebelumnya.
- **Urutan belajar (`urut`)** bergantian: bentuk kata dipelajari tepat sebelum pola Buku 2 yang memakainya, bab Buku 3 disisipkan setelah polanya cukup.

## Sumber

- Minna no Nihongo Shokyu I/II edisi 2 (unggahan pemilik): acuan urutan pola dan cara menjelaskan. Tidak disalin.
- Irodori, Marugoto, Himawari (Drive `modul/jft/materi`): acuan topik Buku 3. Tidak disalin.
- PERLU DICEK oleh pemeriksa bahasa Jepang.

## Bab dan tujuan

**Urutan belajar yang disarankan (kolom urut):** A1 → B1 → B2 → B3 → B4 → C1 → B5 → A2 → B6 → B7 → C4 → B8 → B9 → C9 → A3 → B10 → B11 → C11 → B12 → C2 → A4 → B13 → C12 → A5 → B14 → A6 → B15 → C3 → A7 → B16 → B17 → C7 → B18 → C15 → B19 → C16 → A8 → B20 → C6 → B21 → C5 → A9 → B22 → C10 → B23 → C13 → A10 → B24 → B25 → C14 → B26 → B27 → C8 → B28 → A11 → B29

**Buku 1 · 活用 Perubahan bentuk kata**

| Kode | Bab | Minna | Pelajari dulu | Tujuan |
| --- | --- | --- | --- | --- |
| A1 | Kelompok kata kerja dan bentuk ます | 4–5, 14 |  | Kamu bisa menentukan kelompok kata kerja dari bentuk ます-nya dan membuat ます, ません, ました, ませんでした. |
| A2 | Kata sifat い dan な | 8, 12, 16, 19 |  | Kamu bisa mengubah kata sifat い dan な ke bentuk sangkal, lampau, sambung (くて/で), dan くなります/になります. |
| A3 | Bentuk て | 14 | A1 | Kamu bisa membuat bentuk て dari bentuk ます untuk ketiga kelompok. |
| A4 | Bentuk ない | 17 | A1 | Kamu bisa membuat bentuk ない dari bentuk ます untuk ketiga kelompok. |
| A5 | Bentuk kamus (辞書形) | 18 | A1 | Kamu bisa mengubah bentuk ます ke bentuk kamus untuk ketiga kelompok. |
| A6 | Bentuk た | 19 | A3 | Kamu bisa membuat bentuk た (lampau versi biasa) dari bentuk て. |
| A7 | Bentuk biasa (普通形) | 20 | A2, A4, A5, A6 | Kamu bisa mengubah kalimat sopan ke bentuk biasa untuk kata kerja, kata sifat, dan kata benda. |
| A8 | Bentuk bisa (可能形) | 27 | A1 | Kamu bisa membuat bentuk bisa dari bentuk ます untuk ketiga kelompok dan memakai が dengannya. |
| A9 | Bentuk maksud, perintah, dan larangan | 31, 33 | A1, A5 | Kamu bisa membuat bentuk maksud (意向形), bentuk perintah, dan bentuk larangan dari bentuk ます. |
| A10 | Bentuk ば dan bentuk pasif | 35, 37 | A1 | Kamu bisa membuat bentuk ば (kalau) dan bentuk pasif (di-) dari bentuk ます. |
| A11 | Bentuk suruh (使役形) | 48 | A1, A3 | Kamu bisa membuat bentuk suruh dari bentuk ます dan memakainya di 〜させてください. |

**Buku 2 · 文型 Pola kalimat**

| Kode | Bab | Minna | Pelajari dulu | Tujuan |
| --- | --- | --- | --- | --- |
| B1 | Kenalan dan menunjuk benda (は〜です · じゃありません · も · の · これ / この) | 1–2 |  | Kamu bisa memperkenalkan diri dan menanyakan benda dengan は〜です, か, も, の, これ/この. |
| B2 | Tanya tempat dan jam (ここ / どこ · 〜時〜分 · に (waktu) · から〜まで) | 3–4 | A1 | Kamu bisa menanyakan letak tempat, jam, dan jam buka-tutup dengan ここ/どこ, 〜時, に, から〜まで. |
| B3 | Bilang pergi ke mana dan naik apa (へ行きます · で (kendaraan) · と (orang) · いつ) | 5 | A1 | Kamu bisa bercerita ke mana, naik apa, dan dengan siapa kamu pergi. |
| B4 | Cerita kegiatan dan mengajak teman (を〜ます · で (tempat) · 〜ませんか · 〜ましょう) | 6 | A1 | Kamu bisa menyebut kegiatan dan tempatnya, lalu mengajak orang dengan ませんか/ましょう. |
| B5 | Pakai alat, memberi, dan menerima (で (alat) · あげます · もらいます · もう〜ました) | 7 | A1 | Kamu bisa menyebut alat, memberi dan menerima barang, dan berkata "sudah" atau "belum". |
| B6 | Jelaskan sifat, kesukaan, dan alasan (kata sifat です · どんな · が好きです · から (alasan)) | 8–9 | A2 | Kamu bisa menjelaskan benda dengan kata sifat, menyebut suka/paham, dan memberi alasan dengan から. |
| B7 | Bilang ada di mana dan berapa (があります / がいます · 上・下・中 · bilangan) | 10–11 | A1 | Kamu bisa menyebut ada/tidaknya benda dan orang, letaknya, dan jumlahnya. |
| B8 | Cerita masa lalu dan membandingkan (〜かったです · AはBより · どちらが · 一番) | 12 | A2 | Kamu bisa bercerita dengan kata sifat lampau dan membandingkan dua atau lebih benda. |
| B9 | Bilang hal yang kamu inginkan (がほしいです · 〜たいです · 〜に行きます) | 13 | A1 | Kamu bisa menyebut barang yang diinginkan, kegiatan yang ingin dilakukan, dan tujuan pergi. |
| B10 | Minta tolong dan menawarkan bantuan (〜てください · 〜ています · 〜ましょうか) | 14 | A3 | Kamu bisa minta tolong, menyebut kegiatan yang sedang dilakukan, dan menawarkan bantuan. |
| B11 | Minta izin dan menyebut larangan (〜てもいいですか · 〜てはいけません · 〜ています (keadaan)) | 15 | A3 | Kamu bisa minta izin, menyebut larangan, dan menjelaskan keadaanmu (tinggal di, bekerja di, tahu). |
| B12 | Menyambung kegiatan dan sifat (〜て、〜て · 〜くて / 〜で · 〜てから · AはBが) | 16 | A2, A3 | Kamu bisa menyambung beberapa kegiatan dan sifat dalam satu kalimat dan menjelaskan ciri orang atau benda. |
| B13 | Bilang jangan, wajib, dan tidak perlu (〜ないでください · 〜なければなりません · 〜なくてもいいです) | 17 | A4 | Kamu bisa meminta orang tidak melakukan sesuatu, menyebut kewajiban, dan menyebut hal yang tidak wajib. |
| B14 | Kemampuan, hobi, dan "sebelum" (〜ことができます · 趣味は〜ことです · 〜前に) | 18 | A5 | Kamu bisa menyebut kemampuan, hobi, dan kegiatan yang dilakukan sebelum hal lain. |
| B15 | Cerita pengalaman dan perubahan (〜たことがあります · 〜たり〜たりします · 〜くなります) | 19 | A2, A6 | Kamu bisa menyebut pengalaman, memberi contoh kegiatan, dan menyebut perubahan keadaan. |
| B16 | Ngobrol santai dan berpendapat (bentuk biasa · 〜と思います · 〜と言いました · 〜でしょう？) | 20–21 | A7 | Kamu bisa bicara santai dengan teman, menyampaikan pendapat, dan mengutip ucapan orang. |
| B17 | Menerangkan orang dan memberi petunjuk jalan ([kalimat] + benda · 〜とき · 〜と · を (melewati)) | 22–23 | A7 | Kamu bisa menerangkan benda/orang dengan kalimat, menyebut waktu kejadian dengan とき, dan memberi petunjuk jalan dengan と. |
| B18 | Memberi dan menerima bantuan (くれます · 〜てあげます · 〜てもらいます · 〜てくれます) | 24 | A3 | Kamu bisa menyebut siapa memberi atau melakukan kebaikan untuk siapa. |
| B19 | Kalau, walaupun, dan minta tolong sopan (〜たら · 〜ても · 〜んです · 〜ていただけませんか) | 25–26 | A6, A7 | Kamu bisa menyebut syarat dengan たら, "walaupun" dengan ても, menjelaskan alasan dengan んです, dan minta tolong dengan sopan. |
| B20 | Bisa, cuma, dan sambil (bentuk bisa · 見えます / 聞こえます · しか · 〜ながら · 〜し) | 27–28 | A8 | Kamu bisa menyebut kemampuan dengan bentuk bisa, hal yang terlihat/terdengar, dua kegiatan bersamaan, dan beberapa alasan. |
| B21 | Keadaan barang dan persiapan (〜ています (hasil) · 〜てしまいました · 〜てあります · 〜ておきます) | 29–30 | A3 | Kamu bisa menjelaskan keadaan benda, kejadian yang tidak disengaja, dan persiapan. |
| B22 | Rencana, saran, dan kemungkinan (〜うと思っています · つもり · 予定 · 〜たほうがいい · かもしれません) | 31–32 | A9, A6 | Kamu bisa menyebut rencana dan niat, memberi saran, dan menyebut kemungkinan. |
| B23 | Membaca tanda dan mengikuti petunjuk (perintah di tanda · 〜と書いてあります · 〜という意味 · 〜とおりに · 〜たあとで) | 33–34 | A9, A6 | Kamu bisa membaca tanda perintah/larangan, menanyakan arti tulisan, dan mengikuti petunjuk urutan kerja. |
| B24 | Syarat, tujuan, dan kebiasaan baru (〜ば · なら · 〜ように · 〜ようになりました · 〜ようにしています) | 35–36 | A10, A8 | Kamu bisa menyebut syarat dengan ば/なら, tujuan dengan ように, dan perubahan kebiasaan. |
| B25 | Kena tindakan orang dan menyebut sebab (pasif · 〜のは / のが / のを · 〜て (sebab) · 〜ので) | 37–39 | A10 | Kamu bisa bercerita dengan kalimat pasif, menjadikan kegiatan sebagai benda dengan の, dan menyebut sebab dengan て/ので. |
| B26 | Bertanya tidak langsung dan mencoba (〜か · 〜かどうか · 〜てみます · ために · 〜のに (kegunaan)) | 40–42 | A7, A3, A5 | Kamu bisa menyelipkan pertanyaan di dalam kalimat, mencoba sesuatu, dan menyebut tujuan atau kegunaan. |
| B27 | Kesan, "terlalu", dan keadaan darurat (〜そうです (kelihatannya) · 〜すぎます · 〜やすい / にくい · 〜場合は · 〜のに) | 43–45 | A2, A7 | Kamu bisa menyebut kesan dari penampilan, "terlalu", "mudah/sulit", keadaan khusus dengan 場合 (ばあい), dan rasa kecewa dengan のに. |
| B28 | Tahap kegiatan, kabar, dan dugaan (〜ところです · 〜たばかり · 〜はずです · 〜そうです (katanya) · 〜ようです) | 46–47 | A6, A7 | Kamu bisa menyebut tahap kegiatan, perkiraan yang yakin, kabar yang didengar, dan kesimpulan dari keadaan. |
| B29 | Minta izin dan bahasa hormat di kerja (〜させてください · 尊敬語 · 謙譲語) | 48–50 | A11 | Kamu bisa minta izin dengan bentuk suruh, mengenali kata hormat (尊敬語), dan merendahkan diri (謙譲語) di tempat kerja. |

**Buku 3 · Membaca dan percakapan (16 bab, sampai level A2):** tanda, pengumuman, pesan, menu/harga, petunjuk kerja, formulir, ungkapan kerja, strategi teks panjang, jadwal kereta, obat/rumah sakit, peta dan brosur, aturan sampah, cuaca/bencana, lowongan kerja, minta izin/tolong/menolak, telepon. Bab 9–16 berisi 2 teks (Situasi + teks di Cek cepat) dan 5 soal.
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
