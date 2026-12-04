# Prompt: paket soal latihan ujian SSW per bidang (soal dan gambar dari sumber yang diberikan)

Tempel ke Claude, isi bagian `[...]`. Versi 5 Des 2026: soal disusun dari butir di sumber, dan gambar diambil dari sumber yang sama (bukan dicari di internet). Gambar internet hanya cadangan.

```
Buat paket soal latihan ujian SSW [BIDANG, mis. Pertanian (農業)] di KISI NIHON dari sumber yang saya berikan. Setiap ujian HARUS mengikuti aturan resmi ujiannya.

BAHAN
- Soal/materi (sumber soal DAN sumber gambar): [nama file yang saya unggah, PDF atau md]
- Aturan resmi ujian: [dokumen aturan yang saya lampirkan, atau ringkasannya saya tempel di bawah]
- Tampilan ujian resmi (opsional): [tangkapan layar atau panduan CBT]
- Hak atas bahan: [Saya pemilik bahan ini / Saya punya izin memakainya, termasuk gambarnya]. Kalau pernyataan ini kosong, tanya saya dulu sebelum mengambil gambar apa pun.

TAHAP 1: BACA ATURAN DAN PISAHKAN PAKET (wajib sebelum membuat soal)
- Dari dokumen aturan, tulis: bahasa soal per sesi (Indonesia / Jepang / campuran), jumlah sesi, nama dan isi tiap sesi, jumlah soal per sesi, jenis soal, waktu (total atau per sesi), cara penilaian bila ada.
- Bahasa ikut aturan per sesi. Soal Jepang wajib furigana + terjemahan Indonesia di kolom t. Soal Indonesia tanpa terjemahan.
- Baca SELURUH sumber (semua halaman) dan buat peta butir: nomor butir, bagian/paket, jenis (teks, bergambar, hitungan), kunci jawaban menurut sumber. Sumber bisa berisi lebih dari satu paket: pisahkan jadi paket sendiri-sendiri (satu file JSON per paket) sesuai penanda di sumber (Paket 1, Set B, nomor mulai lagi dari 1, pergantian bagian). Tampilkan daftar paket dan jumlah butirnya. Tidak ada penanda jelas = tanya saya.
- Aturan tidak ada atau tidak jelas = tanya saya. Dilarang menebak atau mengisi dari ingatan.
- Tampilkan hasil bacaan ini dalam rencana, tunggu "setuju".

TAHAP 2: SOAL DISUSUN DARI SUMBER
- Setiap soal berasal dari tepat satu butir sumber: topik, fakta, dan kunci jawaban mengikuti butir itu. Jangan menambah soal dari ingatan sendiri dan jangan menggabung butir. Asalnya dicatat di field src (mis. "B2 no.5") supaya bisa ditelusuri.
- Tulis ulang dengan kalimat sendiri. Jangan disalin persis. Jangan beri kesan bocoran atau soal asli.
- Kunci jawaban sumber yang janggal (tidak ada di pilihan, bertentangan dengan butir lain, salah fakta): jangan diikuti diam-diam. Koreksi hanya bila yakin, tandai di rencana dan laporan; ragu = tanya saya atau buang butirnya.
- Butir yang tidak bisa dibuat tanpa gambar dan gambarnya tidak bisa dipakai: jadikan soal deskriptif (Tahap 3).
- Tiap soal punya pembahasan singkat (kolom e). Semua soal ditandai PERLU DICEK. Jangan mengarang fakta.
- Tujuan tiap sesi terukur (kata kerja Bloom + ukuran), sesuai skill EBLA.
- Skor hanya jumlah benar dan persen, "bukan skor resmi".

TAHAP 3: SOAL BERGAMBAR, GAMBAR DIAMBIL DARI SUMBER
3.1 Dari peta butir (Tahap 1), daftar butir yang bergambar: nomor, apa yang harus terlihat, halaman sumber.
3.2 Ambil gambar dari sumber itu sendiri, bukan dari internet:
   - PDF: ekstrak gambar tersemat (pdfimages -all) atau render halaman (pdftoppm -r 150) lalu potong (crop) tepat di area gambar butir itu. Potong hanya gambar objeknya: jangan ikut nomor soal, pilihan jawaban, atau tulisan yang membocorkan jawaban.
   - md: ambil berkas gambar yang dirujuk.
   - Cocokkan gambar dengan nomor butir dengan MELIHAT gambarnya (jangan hanya menebak dari urutan). Soal bergambar bisa berupa satu gambar atau beberapa gambar sebagai pilihan: perlakukan pilihan bergambar sebagai gambar per pilihan atau satu gambar bernomor, sesuai yang cocok dengan mesin.
3.3 Kecocokan: gambar harus jelas menunjukkan jawabannya. Buram, terpotong, ambigu, atau beberapa objek yang bisa dibaca sebagai jawaban = jangan dipakai, jadikan soal deskriptif.
3.4 Watermark, logo, atau hak cipta yang menempel di gambar: JANGAN dihapus, dikaburkan, atau dipotong untuk menghilangkannya (itu menghindari penandaan pemilik dan bisa jadi pelanggaran). Bila gambar bertanda: laporkan (nomor butir, jenis tanda) dan tunggu keputusan saya per gambar. Bila tanda bisa disingkirkan hanya dengan memotong area itu sepenuhnya dari komposisi gambar, jangan lakukan; jadikan soal deskriptif.
3.5 Format: WebP, lebar maks 560 px, ≤ 40 KB, di web/x/data/img/, nama <paket>-<no>.webp. Hapus metadata. Bukan link luar.
3.6 Pencatatan asal: docs/kredit-gambar-[bidang].md (berkas kita, nama sumber, halaman dan nomor butir, tanggal diambil, bagian yang diubah: dipotong, dikecilkan, dikompres) dan pernyataan hak dari saya. Keterangan di bawah gambar (field gc): "Sumber: [nama bahan]". Tambah baris di halaman Kredit (bagian "Gambar dan hak cipta" di Syarat, atribut data-kredit); npm run tes gagal bila ada gambar tanpa kredit.
3.7 Cadangan bila gambar sumber tidak bisa dipakai: cari di Wikimedia Commons (hanya domain publik, CC0, CC BY; verifikasi lisensi di halaman berkas; python3 tools/gambar-commons.py bila ada). Dilarang Google/Pinterest dan gambar dari contoh soal pihak lain di luar sumber yang saya beri. Dari sesi cloud, Commons sering dibatasi laju; jangan memaksa.
3.8 Tidak ada gambar yang lolos 3.2 sampai 3.7 = soal deskriptif, tandai field gp supaya bisa diisi nanti. Jangan memaksa gambar yang kurang pas.
3.9 Prosedur keberatan (di Syarat dan privasi): ada keberatan dari pemilik gambar = hapus berkas di web/x/data/img/, hapus g/ga/gc di soal (kembalikan gp), build, deploy, catat di kredit; target 24 jam.

TAHAP 4: TEKNIS
- Pakai mesin Simulasi yang ada (web/x/app.js, data web/x/data/*.json, format {"n","s":[[{q,o,a,e,t,g,ga,gc,src}]]}). Field gambar g/ga/gc sudah didukung (qg() di app.js). Jangan bikin UI baru. Tampilan ujian ikut Simulasi JFT (kepala timer, kartu soal, laci nomor, tinjau jawaban, tanpa umpan benar/salah saat ujian), kecuali aturan resmi atau tampilan CBT yang saya lampirkan menyatakan lain.
- Sesi, waktu, dan label bahasa fleksibel per paket sesuai Tahap 1. Paket JFT dan Demo tidak boleh berubah.
- CSP sudah img-src 'self'. Bila diubah, netlify.toml dan deploy/vps/kisi-headers.conf harus sama.
- Paket masuk web/x/data/index.json dengan "bidang":"[kode]". Pintu masuk: satu baris bidang di halaman Latihan (VK_SSW_UJIAN di web/index.html), isi akses ssw:[kode].
- Uji coba: [gratis | berbayar (tanpa "gratis" di index.json)]. Bila berbayar dan perlu dikunci server: tandai "srv":1 dan kirim ke soal_paket (tools/seed-soal.mjs, produk ssw:[kode]).
- Teks antarmuka baru masuk KAMUS (ID/日本語/EN), gaya copywriting-apple.

CARA KERJA
1. Mode rencana dulu. Tampilkan: struktur ujian, peta butir dan daftar paket, daftar butir bergambar dengan gambar terpilih (lihat hasil potongan), butir yang berwatermark, kunci sumber yang janggal. Tunggu "setuju".
2. Kerjakan di cabang dev. Jangan gabung ke main sebelum saya bilang "gabung".
3. Uji: npm run tes, npm run build, Playwright 390 dan 1280: gambar tampil (naturalWidth > 0), kredit tampil, struktur sesi sesuai aturan, paket JFT dan Demo tidak berubah.
4. Laporan maksimal 10 baris: paket jadi, jumlah soal per paket, soal bergambar dan asal gambarnya, soal yang dijadikan deskriptif, kunci sumber yang dikoreksi, PERLU DICEK.

Skill: evidence-based-learning-architect, copywriting-apple, humanizer, caveman. Jangan simpan rahasia di repo.
```

## Catatan jujur
- **Gambar dari sumber berisiko takedown bila pemegang haknya pihak lain.** Sumber soal yang berwatermark (mis. berkas "WM") hampir pasti punya pemilik. Mengunduhnya secara sah tidak sama dengan boleh menayangkannya di situs sendiri. Pernyataan hak di bagian BAHAN sengaja diwajibkan. Paling aman: izin tertulis dari pembuat sumber.
- Prompt melarang menghapus atau memotong watermark. Itu menghindari penandaan pemilik dan menambah risiko, bukan mengurangi.
- Bila sumber punya soal dengan gambar sebagai pilihan jawaban (a, b, c berupa gambar), mesin Simulasi sekarang hanya menampilkan satu gambar per soal di atas pertanyaan. Pilihan bergambar perlu satu gambar gabungan bernomor, atau diubah jadi deskriptif.
- Halaman Kredit gambar dan prosedur keberatan sudah ada di Syarat dan privasi (teksnya PERLU DICEK ahli hukum).
