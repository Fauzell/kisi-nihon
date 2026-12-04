# Prompt: paket soal latihan ujian SSW per bidang (dengan gambar aman)

Versi lengkap prompt paket soal, dengan bagian gambar yang sudah diperketat. Tempel ke Claude, isi bagian `[...]`.

Perubahan dari versi sebelumnya: (1) sumber gambar dibatasi ke yang lisensinya benar-benar bebas (Pixabay dan Unsplash bukan CC0, lisensinya khusus dan membatasi), (2) ada urutan sumber dari yang paling aman, (3) bukti lisensi disimpan per gambar, (4) ada prosedur bila ada keberatan, (5) kredit tampil di bawah gambar dan di halaman khusus, bukan hanya di Syarat.

```
Buat paket soal latihan ujian SSW [BIDANG, mis. Pertanian (農業)] di KISI NIHON. Setiap ujian HARUS mengikuti aturan resmi ujiannya.

BAHAN
- Soal/materi: [nama file yang saya unggah]
- Aturan resmi ujian: [dokumen aturan yang saya lampirkan, atau ringkasannya saya tempel di bawah]
- Tampilan ujian resmi (opsional): [tangkapan layar atau panduan CBT]

TAHAP 1: BACA ATURAN DAN PISAHKAN PAKET (wajib sebelum membuat soal)
- Dari dokumen aturan, tulis: bahasa soal per sesi (Indonesia / Jepang / campuran), jumlah sesi, nama dan isi tiap sesi, jumlah soal per sesi, jenis soal, waktu (total atau per sesi), cara penilaian bila ada.
- Bahasa ikut aturan per sesi. Soal Jepang wajib furigana + terjemahan Indonesia di kolom t. Soal Indonesia tanpa terjemahan.
- Sumber bisa berisi lebih dari satu paket. Pisahkan jadi paket sendiri-sendiri (satu file JSON per paket) sesuai penanda di sumber (Paket 1, Set B, nomor soal mulai lagi dari 1, pergantian sesi). Tampilkan daftar paket dan jumlah soalnya. Tidak ada penanda jelas = tanya saya.
- Aturan tidak ada atau tidak jelas = tanya saya. Dilarang menebak atau mengisi dari ingatan.
- Tampilkan hasil bacaan ini dalam rencana, tunggu "setuju".

TAHAP 2: ATURAN KONTEN
- Tulis ulang soal dengan kalimat sendiri. Bahan hanya acuan topik dan fakta. Jangan disalin persis. Jangan beri kesan bocoran atau soal asli.
- Tiap soal punya pembahasan singkat (kolom e).
- Semua soal ditandai PERLU DICEK. Jangan mengarang fakta. Ragu = tandai. Kunci jawaban sumber yang janggal: koreksi atau buang soalnya, laporkan.
- Tujuan tiap sesi terukur (kata kerja Bloom + ukuran), sesuai skill EBLA.
- Skor hanya jumlah benar dan persen, "bukan skor resmi".

TAHAP 3: SOAL BERGAMBAR ("Gambar ini adalah...") DAN ATURAN ANTI-TAKEDOWN
Tujuan: tidak ada gambar yang bisa membuat situs kena takedown. Hukum dasarnya: takedown datang dari pemegang hak cipta ke penyedia VPS, domain, atau Google (DMCA, UU Hak Cipta 28/2014). Gambar tanpa lisensi jelas = risiko. Karena itu:

3.1 Daftar dulu soal yang butuh gambar dan apa yang harus terlihat (satu baris per soal, istilah pencarian dalam Inggris).

3.2 Sumber, urut dari paling aman. Berhenti di sumber pertama yang menghasilkan gambar pas:
   a. Foto milik saya sendiri (saya unggah).
   b. Domain publik karya pemerintah AS di Wikimedia Commons (USDA, NRCS, NARA, NASA, FWS). Risiko paling rendah.
   c. Wikimedia Commons berlisensi CC0 atau domain publik lain.
   d. Wikimedia Commons berlisensi CC BY (atribusi wajib).
   Dilarang: CC BY-SA, CC BY-NC, CC BY-ND, "all rights reserved", hasil Google/Bing/Pinterest, Google Form dan contoh soal pihak lain, tangkapan layar, gambar AI yang tidak jelas sumbernya, dan Pixabay/Unsplash/Pexels (lisensi khusus, bukan CC0: ada batasan pemakaian dan lisensi bisa berubah). Satu pengecualian: Pixabay/Unsplash/Pexels boleh dipakai hanya bila saya sendiri yang menyetujui per gambar setelah membaca lisensinya.

3.3 Verifikasi lisensi di halaman berkas (bukan hasil pencarian). Salah unggah di Commons itu mungkin, jadi:
   - Baca halaman berkas: lisensi, pembuat, "Source", dan riwayat berkas. Curiga bila pengunggah bukan pembuatnya dan tanpa sumber, bila ada watermark, atau bila ada tag "possible copyright violation".
   - Utamakan berkas dari lembaga (pemerintah, museum, universitas) atau yang punya tiket izin (VRT).
   - Hindari gambar dengan wajah orang yang jelas, logo/merek yang menonjol, karya seni, dan bangunan modern berhak cipta (hak potret, merek dagang, hak arsitek).
   - Ragu = tolak.

3.4 Bukti per gambar disimpan di docs/kredit-gambar-[bidang].md: nama berkas kita, judul dan URL halaman Commons, pembuat, lisensi (dengan tautan teks lisensi), tanggal diambil, bagian yang diubah (dikecilkan, dikompres, dipotong). Tangkap juga teks lisensi saat diambil.

3.5 Kecocokan: foto harus jelas menunjukkan jawaban. Ambigu, ada tulisan yang membocorkan jawaban, atau ada beberapa objek yang bisa dibaca sebagai jawaban = tolak.

3.6 Format: WebP, lebar maks 560 px, ≤ 40 KB, di web/x/data/img/. Hapus metadata EXIF (lokasi/kamera). Bukan link luar (hotlink bocorkan IP pengguna dan bisa mati).

3.7 Atribusi (wajib untuk CC BY, dilakukan juga untuk semua lisensi): keterangan di bawah gambar (field gc: pembuat, lisensi, "Wikimedia Commons") dan satu halaman Kredit gambar yang memuat judul, pembuat, lisensi bertautan, dan tautan sumber. Tautkan halaman itu dari Syarat dan privasi.

3.8 Kalau mentok: tidak ada gambar yang lolos 3.2 sampai 3.5 = ubah jadi soal deskriptif (tanpa gambar), tandai field gp supaya bisa diisi nanti. Dilarang memaksa gambar yang kurang pas atau kurang jelas lisensinya.

3.9 Unduhan diblokir atau dibatasi laju = laporkan dan lanjut dengan soal deskriptif. Jangan mengarang gambar dan jangan menggambar ulang dari gambar orang lain.

3.10 Prosedur keberatan (cantumkan di Syarat dan privasi, kontak lewat formulir Saran dan masukan): ada keberatan dari pemilik gambar = hapus berkas di web/x/data/img/, hapus g/ga/gc di soal (kembalikan gp), build, deploy, catat di kredit. Targetnya selesai dalam 24 jam.

TAHAP 4: TEKNIS
- Pakai mesin Simulasi yang ada (web/x/app.js, data web/x/data/*.json, format {"n","s":[[{q,o,a,e,t}]]}). Field gambar g/ga/gc dan tampilannya sudah ada (qg() di app.js). Jangan bikin UI baru. Tampilan ujian ikut Simulasi JFT (kepala timer, kartu soal, laci nomor, tinjau jawaban, tanpa umpan benar/salah saat ujian), kecuali aturan resmi atau tampilan CBT yang saya lampirkan menyatakan lain.
- Sesi, waktu, dan label bahasa fleksibel per paket sesuai Tahap 1. Paket JFT dan Demo tidak boleh berubah.
- CSP sudah img-src 'self'. Bila diubah, netlify.toml dan deploy/vps/kisi-headers.conf harus sama.
- Paket masuk web/x/data/index.json dengan "bidang":"[kode]". Pintu masuk dari menu Latihan, ikon papan klip.
- Kode akses ssw:[kode]. Uji coba: [gratis | berbayar].
- Teks antarmuka baru masuk KAMUS (ID/日本語/EN), gaya copywriting-apple.
- Alat bantu gambar: python3 tools/gambar-commons.py cari "<kata kunci>" lalu ambil "File:<judul>" <nama> "<alt>". Alat itu hanya menerima CC0, domain publik, dan CC BY. Tetap lakukan verifikasi 3.3 sebelum memakai hasilnya.

CARA KERJA
1. Mode rencana dulu. Tampilkan struktur ujian, daftar paket, daftar soal bergambar, dan foto terpilih beserta lisensi dan tautan halaman berkasnya. Tunggu "setuju".
2. Kerjakan di cabang dev. Jangan gabung ke main sebelum saya bilang "gabung".
3. Uji: npm run build, Playwright 390 dan 1280, gambar tampil (naturalWidth > 0), kredit tampil, struktur sesi sesuai aturan, paket JFT dan Demo tidak berubah.
4. Laporan maksimal 10 baris: paket jadi, soal diubah jadi deskriptif, gambar dan lisensinya, PERLU DICEK.

Skill: evidence-based-learning-architect, copywriting-apple, humanizer, caveman. Jangan simpan rahasia di repo.
```

## Catatan jujur
- Tidak ada cara menjamin 100% bebas takedown. Yang bisa dilakukan: sumber paling aman, bukti tersimpan, atribusi benar, dan prosedur hapus cepat. Kalau semuanya dilakukan, risiko praktis sangat kecil.
- Dari sesi Claude di cloud, hanya Wikimedia Commons yang terjangkau (Pixabay, Unsplash, Flickr diblokir). Unduhan juga dibatasi laju, jadi pencarian lambat dan sering hanya sebagian soal yang dapat gambar. Sisanya tetap deskriptif.
- Halaman Kredit gambar dan prosedur keberatan di Syarat dan privasi belum ada di situs. Prompt ini memintanya saat paket berikutnya dibuat. Teks hukumnya PERLU DICEK ahli hukum.
