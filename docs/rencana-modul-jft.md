# Rancangan Modul JFT-Basic A2

Dibuat 25 Nov 2026. Data: `konten/jft/jft-modul.json` (26 bab, 104 cek cepat) dan `konten/jft/jft-istilah.js` (250 kata, dibuat `node tools/jft-istilah.mjs`). Contoh gratis di web: Buku 1 · Bab 1 (`web/assets/kosakata-modul-jft.js`, variabel `VK_MODUL_JFT`). Modul JFT tampil paling atas di menu Modul.

## Cara menyusun urutan bab (gabungan, keputusan pemilik)

1. **Urutan topik dan tata bahasa mengikuti Irodori** (Japan Foundation, dibuat khusus untuk JFT-Basic): pola kalimat naik bertahap, jadi bab berikutnya selalu memakai pola bab sebelumnya. Peta pola: `Daftar-Tata-Bahasa-Bahasa-Jepang.pdf` (Irodori 入門, 初級1, 初級2 × 18 課, dicocokkan dengan Marugoto).
2. **1 bab = 1 topik Irodori (2 課)**, supaya jumlah bab masuk akal (26, bukan 54).
3. **Isi tiap bab melatih bagian ujian JFT:** kosakata/kanji topik (文字と語彙), pola kalimat dan ungkapan (会話と表現), teks/percakapan pendek di langkah Situasi (読解/会話). 聴解 menyusul setelah ada audio.
4. **Cek cepat = koreksi kalimat ○×** (kesalahan umum: partikel, bentuk kata sifat, bentuk kata kerja) + baca kanji, dengan perintah "Apakah kalimat Jepang ini benar?".
5. **Kosakata bab** diambil dari data kosakata web yang sudah ada (arti, asal, contoh sama di seluruh situs); 41 kata yang belum ada ditulis di `konten/jft/kata-tambahan.json`.

## Sumber (Drive `modul/jft/materi`, ±100 PDF)

- Irodori (TP A1, TD1 A2-1, TD2 A2-2, daftar pola/kanji/kotoba): acuan urutan topik dan pola. Tidak disalin.
- Marugoto (buku lengkap Rikai/Katsudo): buku berbayar, kemungkinan salinan tidak resmi. Tidak dipakai selain daftar pola yang sudah dicocokkan di daftar Irodori.
- Himawari Project, rangkuman kotoba/kanji/bunpou pihak lain: tidak dipakai.
- Semua judul bab, penjelasan, contoh, dan soal ditulis sendiri. PERLU DICEK oleh pemeriksa bahasa Jepang.

## Bab dan tujuan

**Buku 1 · 入門 Pemula (A1)**

| Kode | Bab | Tujuan |
| --- | --- | --- |
| A1 | Kenalan dan asal | Kamu bisa memperkenalkan nama, asal, dan pekerjaan dengan pola N は N です. |
| A2 | Makanan dan memesan | Kamu bisa menyatakan suka/tidak suka makanan dan memesan di warung. |
| A3 | Rumah dan tempat kerja | Kamu bisa menjelaskan ada apa di suatu tempat dan menunjukkan letak benda. |
| A4 | Kegiatan harian dan minta tolong | Kamu bisa menyebut jam kegiatan dan meminta tolong atau meminjam dengan sopan. |
| A5 | Hobi dan ajakan | Kamu bisa menceritakan hobi dan seberapa sering, lalu mengajak orang pergi bersama. |
| A6 | Jalan dan transportasi | Kamu bisa bertanya arah, menyebut kendaraan, dan berapa lama perjalanan. |
| A7 | Belanja | Kamu bisa menanyakan harga, memberi komentar barang, dan menyebut barang yang dicari. |
| A8 | Cerita hari libur | Kamu bisa menceritakan kegiatan dan kesan di masa lampau serta keinginan. |

**Buku 2 · 初級1 Dasar 1 (A2)**

| Kode | Bab | Tujuan |
| --- | --- | --- |
| B1 | Diri sendiri dan kemampuan | Kamu bisa menceritakan pekerjaan, lama tinggal, hobi, dan kemampuan dengan pola A2. |
| B2 | Musim dan cuaca | Kamu bisa menjelaskan perubahan cuaca, memberi alasan, dan memperkirakan cuaca besok. |
| B3 | Kotaku dan petunjuk jalan | Kamu bisa mendeskripsikan kota dan memberi petunjuk arah sederhana. |
| B4 | Janjian dan terlambat | Kamu bisa mengatur waktu janji dan memberi kabar terlambat dengan alasan. |
| B5 | Belajar bahasa Jepang | Kamu bisa menjelaskan bagian yang sulit, minta tolong dengan sopan, dan bertanya arti kata. |
| B6 | Masakan dan rasa | Kamu bisa membandingkan pilihan makanan, mengomentari rasa, dan menawarkan mencoba. |
| B7 | Kabar di tempat kerja | Kamu bisa melapor masalah, minta izin, dan menjelaskan kewajiban di tempat kerja. |
| B8 | Sakit dan hidup sehat | Kamu bisa menjelaskan gejala sakit, memahami petunjuk minum obat, dan memberi saran sehat. |
| B9 | Hadiah dan cerita orang | Kamu bisa memakai kata memberi/menerima, menerangkan benda dengan kalimat, dan menyampaikan kabar. |

**Buku 3 · 初級2 Dasar 2 (A2)**

| Kode | Bab | Tujuan |
| --- | --- | --- |
| C1 | Orang-orang di sekitarku | Kamu bisa menjelaskan arti nama, pengalaman lampau, dan ciri orang lain. |
| C2 | Di restoran | Kamu bisa menyampaikan alergi, bertanya cara makan, dan memahami larangan. |
| C3 | Rencana jalan-jalan | Kamu bisa minta dan memberi saran perjalanan serta menceritakan hasilnya. |
| C4 | Acara di lingkungan | Kamu bisa memahami pengumuman acara, syarat cuaca, dan status acara. |
| C5 | Adat dan aturan | Kamu bisa memahami aturan, larangan, dan kebiasaan di Jepang. |
| C6 | Belanja cerdas | Kamu bisa membandingkan barang, minta mencoba, dan melaporkan kehilangan. |
| C7 | Layanan umum | Kamu bisa memahami info layanan (perpustakaan, salon, kantor kota) dan menyampaikan permintaan. |
| C8 | Alam, lingkungan, dan bencana | Kamu bisa memahami instruksi saat gempa dan kebiasaan ramah lingkungan. |
| C9 | Hidupku dan masa depan | Kamu bisa menceritakan perkembangan diri, rencana, dan berterima kasih atas bantuan orang. |
