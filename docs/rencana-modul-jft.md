# Rancangan Modul JFT-Basic A2

Dibuat 25 Nov 2026, disusun ulang 26 Nov 2026. Data: `konten/jft/jft-modul.json` (56 bab, 233 cek cepat) dan `konten/jft/jft-istilah.js` (362 kata, dibuat `node tools/jft-istilah.mjs`; kosakata lama dipertahankan semua, dipindah ke bab baru yang topiknya paling dekat). Contoh gratis di web: Buku 1 · Bab 1 (`web/assets/kosakata-modul-jft.js`, variabel `VK_MODUL_JFT`). Modul JFT tampil paling atas di menu Modul.

## Susunan 3 buku (keputusan pemilik 25 Nov 2026; sumber diganti 26 Nov 2026)

- **Pemilik meminta alur perubahan bentuk kata dan tata bahasa mengikuti Minna no Nihongo Shokyu I/II edisi 2** (buku Terjemahan & Keterangan Tata Bahasa versi Indonesia, diunggah pemilik). Yang diambil hanya **urutan pola dan cara menjelaskan**: semua bentuk kata dibuat dari **bentuk ます**, kata kerja dibagi **Kelompok I / II / III** menurut bunyi sebelum ます (I = kolom い, II = kolom え + sedikit kolom い yang dihafal, III = します/来ます). Semua kalimat, contoh, dan soal ditulis sendiri (buku itu berhak cipta). Kolom `topik` = pelajaran Minna yang setara (tampil kecil di daftar bab sebagai jembatan bagi pelajar LPK yang memakai Minna).
- **Buku 1 · Perubahan bentuk kata (11 bab):** urutan munculnya bentuk di Minna: ます (Pel. 4) → kata sifat (8, 12) → て (14) → ない (17) → kamus (18) → た (19) → biasa (20) → bisa (27) → maksud/perintah (31, 33) → ば/pasif (35, 37) → suruh (48).
- **Buku 2 · Pola kalimat (41 bab, 12 kelompok per bentuk kata kerja; komentar pemilik 26 Nov 2026):** target pasar sudah pernah belajar dan mau ujian, jadi pola dikumpulkan per bentuk yang dipakainya (bentuk ます, kata sifat, て, ない, kamus, た, biasa, bisa, maksud/perintah, ば, pasif, suruh/hormat) untuk mengulang dan mencari. Kelompok dibuka dengan penjelasan bentuknya (kolom `kelompok` di file modul) dan tombol ke bab Buku 1. Bab yang dulu mencampur beberapa bentuk dipecah. Judul bab = kalimat "bisa apa" bahasa awam, pola tampil kecil (`topik`). Kartu pola, cek, dan soal terjemahan diambil dari bab lama; yang kurang ditulis baru. **Cakupan (komentar pemilik 26 Nov 2026: Buku 2 = kumpulan bunpou dari semua sumber):** dicocokkan dengan Keterangan Tata Bahasa Minna Pel. 1–50 dan daftar pola Irodori yang dipakai sebelumnya; pola yang belum ada ditambah (〜にします, だけ, ずつ, だけじゃなくて, に乗ります/を降ります, かかります, kata frekuensi, それから/でも/けど, 何か/だれか, [benda]で sebab, く/に + kata kerja, くします, 〜さ, 〜てもらえませんか, まだ〜ていません, 〜てきます, 〜て[lama]になります, 〜たまま, [kata tanya]〜ても, どうすれば, から/で作られます, という, って, ちゃだめ, なくちゃ, よね, いただきます/くださいます/やります).
- **Buku 3 · Membaca dan percakapan (16 bab, sampai level A2):** tetap seperti sebelumnya.
- **Urutan belajar (`urut`)** bergantian: bentuk kata dipelajari tepat sebelum pola Buku 2 yang memakainya, bab Buku 3 disisipkan setelah polanya cukup.

## Sumber

- Minna no Nihongo Shokyu I/II edisi 2 (unggahan pemilik): acuan urutan pola dan cara menjelaskan. Tidak disalin.
- Irodori, Marugoto, Himawari (Drive `modul/jft/materi`): acuan topik Buku 3. Tidak disalin.
- PERLU DICEK oleh pemeriksa bahasa Jepang.

## Bab dan tujuan

**Urutan belajar yang disarankan (kolom urut):** A1 → B1 → B2 → B3 → B4 → B5 → B6 → B7 → B8 → B9 → B10 → B11 → C1 → C4 → A2 → B12 → B13 → B14 → B15 → C9 → A3 → B16 → B17 → B18 → B19 → B20 → B21 → B22 → C11 → C2 → A4 → B23 → C12 → A5 → B24 → B25 → B26 → A6 → B27 → B28 → B29 → C3 → A7 → B30 → B31 → B32 → B33 → B34 → B35 → C7 → C15 → C16 → A8 → B36 → C6 → C5 → A9 → B37 → C10 → C13 → A10 → B38 → B39 → C14 → C8 → A11 → B40 → B41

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

**Buku 2 · 文型 Pola kalimat** (dikelompokkan per bentuk kata kerja; kelompok dibuka = penjelasan bentuk + tombol ke bab Buku 1)

*Bentuk ます dan partikel* (bentuknya: A1)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B1 | Kenalan dan menunjuk benda | 〜は〜です / じゃありません · 〜ですか · はい / いいえ · も · 〜の〜 · これ・それ・あれ / この・その・あの + 〜 | Kamu bisa memperkenalkan diri dan menanyakan benda dengan は〜です, か, も, の, これ/この. |
| B2 | Tanya tempat dan jam | ここ・そこ・あそこ · 〜は〜です · 今〜時〜分です · 〜に〜ます · AからBまで | Kamu bisa menanyakan letak tempat, jam, dan jam buka-tutup dengan ここ/どこ, 〜時, に, から〜まで. |
| B3 | Bilang pergi ke mana dan naik apa | 〜へ行きます / 来ます / 帰ります · 〜で行きます · 歩いて · 〜と〜 · 一人で · いつ · どこ〜も + sangkal | Kamu bisa bercerita ke mana, naik apa, dan dengan siapa kamu pergi. |
| B4 | Cerita kegiatan dan mengajak teman | 〜を〜ます · 〜で〜ます · 一緒に〜ませんか · 〜ましょう · 何も + sangkal | Kamu bisa menyebut kegiatan dan tempatnya, lalu mengajak orang dengan ませんか/ましょう. |
| B5 | Pakai alat, memberi, dan menerima | 〜で〜ます · 〜に〜をあげます · 〜に / から〜をもらいます · もう〜ました · まだです | Kamu bisa menyebut alat, memberi dan menerima barang, dan berkata "sudah" atau "belum". |
| B6 | Bilang ada di mana dan berapa | 〜に〜があります / がいます · 〜は〜にあります · 〜を〜 · 〜に〜回 | Kamu bisa menyebut ada/tidaknya benda dan orang, letaknya, dan jumlahnya. |
| B7 | Bilang hal yang kamu inginkan | 〜がほしいです · 〜たいです · 〜へ〜に行きます | Kamu bisa menyebut barang yang diinginkan, kegiatan yang ingin dilakukan, dan tujuan pergi. |
| B8 | Bilang "sambil", "kelihatannya", dan "terlalu" | 〜ながら、〜 · 〜そうです (kelihatannya) · 〜 / kata sifat tanpa い / な + すぎます · 〜やすい / にくい | Kamu bisa memakai 〜ながら, 〜そうです (kelihatannya), 〜すぎます, dan 〜やすい / にくい dari bentuk ます. |
| B9 | Memesan, memilih, dan "cuma" | 〜を〜ください · 〜にします · 〜だけ · 〜ずつ · AだけじゃなくてBも | Kamu bisa memesan dengan 〜ください / 〜にします dan memakai だけ, ずつ, だけじゃなくて. |
| B10 | Naik kendaraan, lama waktu, dan seberapa sering | 〜に乗ります · 〜を降ります · 〜かかります · いつも · よく · 時々 · あまり〜ない · 全然〜ない | Kamu bisa memakai 〜に乗ります / 〜を降ります, かかります, dan kata seberapa sering (よく, 時々, 全然). |
| B11 | Menyambung cerita dan "sesuatu" | それから · でも · 〜けど · 何か · どこか · だれか · いつか · 〜で、〜 (sebab) | Kamu bisa menyambung cerita dengan それから / でも / けど, memakai 何か / だれか, dan menyebut sebab dengan [benda]で. |

*Kata sifat* (bentuknya: A2)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B12 | Jelaskan sifat, kesukaan, dan alasan | 〜はkata sifatです · あまり + sangkal · どんな〜 · どう · 〜が好きです / 上手です / 分かります · 〜から、〜 · どうして | Kamu bisa menjelaskan benda dengan kata sifat, menyebut suka/paham, dan memberi alasan dengan から. |
| B13 | Cerita masa lalu dan membandingkan | kata sifat lampau: 〜かったです / 〜でした · AはBより〜です · AとBとどちらが〜ですか · Aのほうが〜です · 〜の中で〜が一番〜です | Kamu bisa bercerita dengan kata sifat lampau dan membandingkan dua atau lebih benda. |
| B14 | Menyambung sifat dan menyebut perubahan | kata sifat-い くて · kata sifat-な / 〜 で · AはBが〜です · kata sifat-い くなります · kata sifat-な / 〜 に… | Kamu bisa menyambung kata sifat dengan くて / で, menyebut ciri dengan AはBが, dan perubahan dengan くなります / になります. |
| B15 | Kata sifat jadi keterangan dan ukuran | kata sifat-い く · kata sifat-な に + 〜 · kata sifat-い くします · kata sifat-な / 〜 にします · kata s… | Kamu bisa memakai kata sifat sebagai keterangan (早く, きれいに), membuat jadi (〜くします), dan ukuran (〜さ). |

*Bentuk て* (bentuknya: A3)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B16 | Minta tolong dan menawarkan bantuan | 〜てください · 〜ています · 〜ましょうか | Kamu bisa minta tolong, menyebut kegiatan yang sedang dilakukan, dan menawarkan bantuan. |
| B17 | Minta izin dan menyebut larangan | 〜てもいいですか · 〜てはいけません · 〜ています (keadaan) | Kamu bisa minta izin, menyebut larangan, dan menjelaskan keadaanmu (tinggal di, bekerja di, tahu). |
| B18 | Urutan kegiatan, cara, dan perasaan | 〜て、〜て、〜 · 〜てから、〜 · 〜て / 〜ないで、〜 · 〜て / くて / で、〜 | Kamu bisa menyambung urutan kegiatan dengan 〜て / 〜てから, menyebut cara dengan 〜て / 〜ないで, dan sebab perasaan dengan 〜て. |
| B19 | Memberi dan menerima bantuan | 〜は私に〜をくれます · 〜てあげます · 〜に〜てもらいます · 〜が〜てくれます | Kamu bisa menyebut siapa memberi atau melakukan kebaikan untuk siapa. |
| B20 | Keadaan barang dan persiapan | 〜が〜ています (keadaan) · 〜てしまいました · 〜が〜てあります · 〜ておきます | Kamu bisa menjelaskan keadaan benda, kejadian yang tidak disengaja, dan persiapan. |
| B21 | Walaupun, minta tolong sopan, dan mencoba | 〜ても · kata sifat-い くても · kata sifat-な / 〜 でも · 〜ていただけませんか · 〜てみます · 〜 + 〜ても | Kamu bisa memakai 〜ても (walaupun), 〜ていただけませんか (minta tolong sangat sopan), dan 〜てみます (mencoba). |
| B22 | Minta tolong halus, "belum", dan "sudah lama" | 〜てもらえませんか / もらえますか · まだ〜ていません · 〜てきます · 〜て〜になります | Kamu bisa memakai 〜てもらえませんか, まだ〜ていません, 〜てきます, dan 〜て[lama]になります. |

*Bentuk ない* (bentuknya: A4)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B23 | Bilang jangan, wajib, dan tidak perlu | 〜ないでください · 〜ない → なければなりません · 〜ない → なくてもいいです | Kamu bisa meminta orang tidak melakukan sesuatu, menyebut kewajiban, dan menyebut hal yang tidak wajib. |

*Bentuk kamus* (bentuknya: A5)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B24 | Kemampuan, hobi, dan "sebelum" | 〜こと が できます · 趣味は〜ことです · 〜の 前に | Kamu bisa menyebut kemampuan, hobi, dan kegiatan yang dilakukan sebelum hal lain. |
| B25 | Bilang "pasti terjadi", niat, dan tujuan | 〜と、〜 · 〜つもりです · 〜予定です · 〜の ために · 〜のに | Kamu bisa memakai 〜と (kalau ..., pasti ...), 〜つもりです / 〜予定です, dan 〜ために dengan bentuk kamus. |
| B26 | Supaya, jadi bisa, dan "baru mau" | 〜ように、〜 · 〜ようになりました · 〜ようにしています · 〜のは / のが / のを · 〜ところです | Kamu bisa memakai 〜ように, 〜ようになりました, 〜のは / のが / のを, dan 〜ところです. |

*Bentuk た* (bentuknya: A6)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B27 | Cerita pengalaman | 〜たことがあります · 〜たり、〜たりします | Kamu bisa menyebut pengalaman dengan 〜たことがあります dan memberi contoh kegiatan dengan 〜たり〜たりします. |
| B28 | Kalau, saran, dan "baru saja" | 〜たら、〜 · 〜たらいいですか · 〜た / 〜ないほうがいいです · 〜たばかりです | Kamu bisa memakai 〜たら, 〜たらいいですか, 〜たほうがいいです, dan 〜たばかりです. |
| B29 | Sesuai petunjuk dan "setelah" | 〜た / 〜の とおりに · 〜た / 〜の あとで · 〜たまま、〜 | Kamu bisa mengikuti petunjuk dengan 〜とおりに dan menyebut urutan dengan 〜たあとで. |

*Bentuk biasa* (bentuknya: A7)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B30 | Ngobrol santai dan berpendapat | Percakapan santai: bentuk biasa · 〜と思います · 「…」/ 〜 と言いました · 〜でしょう？ | Kamu bisa bicara santai dengan teman, menyampaikan pendapat, dan mengutip ucapan orang. |
| B31 | Menerangkan orang dan "ketika" | 〜 + 〜 · 〜とき、〜 · 〜を〜 | Kamu bisa menerangkan orang atau benda dengan kalimat dan menyebut waktu kejadian dengan 〜とき. |
| B32 | Menjelaskan alasan dengan sopan | 〜んです / んですか · 〜ので、〜 · 〜し、〜し、〜 | Kamu bisa menjelaskan alasan dengan 〜んです, 〜ので, dan 〜し、〜し. |
| B33 | Bertanya tidak langsung dan "mungkin" | 〜 … 〜か、〜 · 〜かどうか、〜 · 〜かもしれません | Kamu bisa menyelipkan pertanyaan dengan 〜か / 〜かどうか dan menyebut kemungkinan dengan 〜かもしれません. |
| B34 | Seharusnya, katanya, dan sepertinya | 〜はずです · 〜そうです (katanya) · 〜ようです · 〜場合は · 〜のに | Kamu bisa memakai 〜はずです, 〜そうです (katanya), 〜ようです, 〜場合は, dan 〜のに. |
| B35 | Bahasa santai sehari-hari | 〜という〜 · 〜って (santai dari 〜と / 〜という) · 〜ちゃだめ · 〜なくちゃ · 〜よね · 〜けど… | Kamu bisa memahami bahasa santai: 〜という, 〜って, 〜ちゃだめ, 〜なくちゃ, よね, けど. |

*Bentuk bisa* (bentuknya: A8)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B36 | Bisa, terlihat, dan "cuma" | 〜が〜 · 見えます · 聞こえます · 〜しか + sangkal | Kamu bisa memakai bentuk bisa, 見えます / 聞こえます, dan しか + sangkal. |

*Bentuk maksud dan perintah* (bentuknya: A9)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B37 | Niat, tanda perintah, dan arti tulisan | 〜と思っています · Bentuk perintah dan larangan di tanda · 「…」と書いてあります · Xは Yという意味です | Kamu bisa menyebut niat dengan 〜(よ)うと思っています, membaca tanda perintah/larangan, dan menanyakan arti tulisan. |

*Bentuk ば* (bentuknya: A10)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B38 | Bilang syarat: "kalau ..." | 〜ば、〜 · 〜なら、〜 · どうすれば いいですか | Kamu bisa menyebut syarat dengan bentuk ば dan menanggapi topik dengan [benda]なら. |

*Bentuk pasif* (bentuknya: A10)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B39 | Kena tindakan orang ("di-") | 〜に〜 · 〜が〜 · 〜は〜から / で 作られます | Kamu bisa bercerita dengan bentuk pasif: [orang]に〜られました dan [benda]が〜られました. |

*Bentuk suruh dan bahasa hormat* (bentuknya: A11)

| Kode | Bab | Pola | Tujuan |
| --- | --- | --- | --- |
| B40 | Minta izin dan bahasa hormat di kerja | 〜ください · 尊敬語: いらっしゃいます · 召し上がります · ご覧になります · お〜になります · 〜られます · 謙譲語: 参ります · おります · お〜します | Kamu bisa minta izin dengan bentuk suruh, mengenali kata hormat (尊敬語), dan merendahkan diri (謙譲語) di tempat kerja. |
| B41 | Memberi dan menerima dengan hormat | 〜に いただきます · 〜が くださいます · 〜ていただきます · 〜てくださいます · 〜に やります | Kamu bisa memakai いただきます, くださいます, 〜ていただきます, 〜てくださいます, dan やります. |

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
