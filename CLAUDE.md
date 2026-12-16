# KISI NIHON

Web latihan JFT-Basic A2 dan SSW (soal latihan, modul per bidang, bank kosakata, latihan kanji), terinspirasi dari sswgoukaku.com.

## Cara bekerja dengan pemilik proyek

- Pemilik menulis dalam bahasa Indonesia dan paham bahasa Jepang, tapi masih awam soal server dan hosting.
- Jawab dalam bahasa Indonesia, singkat, dan jelaskan istilah teknis dengan sederhana.
- Konten Jepang harus akurat: sertakan furigana dan terjemahan Indonesia. Tandai konten yang perlu dicek ulang.
- Modul baru: tanya dulu ke pemilik bahasa materi dan latihannya, lalu buat 3 halaman (Kosakata, Isi bab, Kuis singkat) sesuai skill EBLA.
- Jangan pernah menyimpan password, kunci API, atau data login di repo ini.
- **Baca perintah pemilik dengan teliti dan jangan menebak (permintaan pemilik 1 Des 2026).** Pemilik mengetik dari HP, jadi salah ketik sering terjadi (mis. "netifly" padahal maksudnya VPS). Bila perintah bisa berarti dua hal, cek konteks percakapan dulu, lalu tanya satu pertanyaan pendek. Perintah dari saya ke pemilik: jangan menaruh tanda baca di akhir baris perintah yang akan disalin, dan minta hasil perintah ditempel balik sebelum lanjut.
- **Penjelasan ke pemilik harus sangat ringkas (permintaan pemilik 1 Des 2026):** hasil dulu, lalu hanya langkah yang perlu dilakukan pemilik; tanpa rincian teknis, tanpa mengulang apa yang sudah jelas. Rincian teknis cukup di `CLAUDE.md`, bukan di jawaban.
- **Selalu pakai skill yang relevan bila ada** (mis. `pengajaran-berbasis-riset` untuk isi modul, `ui-ux-pro-max` untuk tampilan, `copywriting-apple` (di `.claude/skills/copywriting-apple/`, gaya Apple: manfaat dulu, kalimat pendek, tenang; permintaan pemilik 2 Des 2026) untuk semua teks antarmuka dan landing, skill keamanan untuk server), dan sebut skill yang dipakai.

## Identitas merek

| Unsur | Nilai |
| --- | --- |
| Charcoal Black | `#171717` — teks dan simbol (±25%) |
| Ivory White | `#F3EFE6` — latar utama (±65%) |
| Japanese Red | `#A52A32` — aksen (±10%), jangan jadi warna dominan |
| Merah teks di mode gelap | `#E8858C` (landing page), `#E0636B` (halaman latihan) |
| Subjudul | 日本語学習・試験対策 |
| Tagline | LEARN · PRACTICE · ACHIEVE |
| Font judul | Outfit 700/800, disimpan sendiri di `web/assets/fonts/` (bukan Google Fonts) |
| Font isi dan teks Jepang | Font sistem perangkat: iPhone SF + Hiragino Sans, Android Roboto + Noto Sans CJK, Windows Segoe UI + Meiryo |

Logo (diganti 25 Nov 2026): simbol jendela 日 (bingkai kisi + matahari merah terbit di panel atas) + tulisan KISI NIHON Archivo Expanded ExtraBold yang sudah diubah jadi **gambar SVG** (outline), jadi situs tidak memuat font Archivo. Spesifikasi: `docs/logo-kisi-nihon.md`; file sumber: `assets/logo-final/`. Di halaman: `<symbol id="logo-on-light">`, `logo-on-dark`, `logo-wm` di `web/index.html`, dipakai lewat `.kn-mark` dan `.kn-wm` (ukuran dari variabel `--c` = tinggi huruf kapital; simbol 1,5 × `--c`, jarak ½ × `--c`). Versi satu baris tanpa tagline (tagline di bawah 10 px dilarang). Matahari selalu merah #A52A32 dan tetap di panel atas. Jangan menarik, memutar, atau memberi efek. Logo lama (Fuji + buku) di `assets/logo-simbol*.svg` tidak dipakai lagi.

Tulisan "KISI NIHON" di logo adalah gambar Archivo. Di situs (kepala, footer, 404, Simulasi) tulisan selalu **2 baris "KISI / NIHON"** di samping simbol, setinggi simbol (keputusan pemilik 25 Nov 2026; simbol SVG `#logo-wm2`, ukuran lewat `--c`). Teks judul lain di halaman tetap Outfit 800, letter-spacing 0.03em.

Ikon dan pratinjau link (dibuat dari simbol jendela 日, di `web/`; gambar pratinjau memakai tulisan logo SVG + Outfit untuk teks bawah): `favicon.ico` (16/32/48), `favicon.svg` (ikut mode gelap), `apple-touch-icon.png` 180, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `manifest.webmanifest` (bisa "Tambahkan ke layar utama"), dan `og-image.png` 1200×630 untuk pratinjau WhatsApp/Facebook/X (meta `og:*` di `index.html`). Kalau logo berubah, buat ulang semuanya.

## Sistem desain (WAJIB untuk setiap halaman, termasuk halaman baru)

Semua halaman memakai satu file gaya bersama: `web/assets/kisi.css`. Halaman baru **harus** memuatnya lebih dulu (`<link rel="stylesheet" href="assets/kisi.css">`, atau `../assets/kisi.css` dari subfolder), lalu baru gaya khusus halaman itu. Gaya khusus halaman hanya boleh memakai token dari `kisi.css` untuk warna, huruf, jarak, dan sudut. Jangan menulis angka atau warna bebas. Kalau butuh token baru, tambahkan ke `kisi.css` dan catat di sini.

**Warna (aturan 60-30-10).** Ivory `--bg` untuk latar (±65%), charcoal `--ink` / `--dark` untuk teks dan bidang gelap (±25%), merah `--red` hanya untuk aksen (±10%): tombol utama, tab aktif, garis aksen, label kecil. Teks merah di atas latar halaman pakai `--acc` (mode gelap otomatis `#E0636B`). Teks merah di atas bidang gelap pakai `--on-dark-acc` (`#E8858C`). Benar/salah pakai warna arti `--good` (hijau) dan `--bad`, bukan hitam.

**Huruf (diputuskan demi kecepatan dan pengalaman pengguna).** `--f-head` Outfit hanya untuk judul, angka besar, dan tulisan KISI NIHON (800 + letter-spacing .03em). File Outfit Latin disimpan di `web/assets/fonts/`, ±14 KB per ketebalan. `--f-body` adalah font sistem untuk isi dan tombol. `--f-jp`, `--f-q` (soal), dan `--f-card` (pilihan jawaban) adalah font Jepang sistem bergaya gothic, berat 500 untuk teks soal. Jangan menambah Google Fonts atau font Jepang yang diunduh. Jangan mengunggah file SF Pro / Hiragino (lisensi Apple). Soal tidak memakai mincho, karena gothic lebih tegas di layar HP. Hasil ukur: dari ±300–770 KB font per halaman menjadi 14–28 KB. Ukuran memakai skala 1.25: `--t-xs` 12 · `--t-sm` 14 · `--t-md` 16 · `--t-lg` 20 · `--t-xl` 25 · `--t-2xl` 31 · `--t-3xl` 39 · `--t-4xl` 49.

**Jarak.** Kelipatan 4 px: `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96. Jangan memakai 13, 21, 34 (deret Fibonacci lama).

**Sudut.** Tiga tingkat: `--r-1` 8 px (tombol, input, pilihan jawaban, tile kecil), `--r-2` 12 px (kartu, panel), `--r-3` 16 px (kartu utama dan kartu soal), `--r-pill` untuk label. Bayangan hanya `--float`, dan hanya untuk elemen melayang (kartu soal di landing, kartu kosakata).

**Tata letak.** Ada tiga kerangka:
1. *Situs* (landing page): kepala terang yang menempel, isi selebar `--max-site` 1200 px, bagian bergantian ivory dan pita gelap/merah.
2. *Aplikasi* (Beranda, Latihan, menu Simulasi, halaman baru setelah login): `<body class="app">`, `.app-shell` selebar `--max-app` 640 px, `.app-head` gelap dengan garis merah 3 px, lalu `.app-main`. Isi kepala selalu berurutan: [tombol kembali] [logo KISI NIHON] … [aksi seperti tema/notifikasi]. Halaman tab utama (Beranda, Latihan, Paket, Modul, Profil) memakai menu bawah `.tabbar` dan **tanpa** tombol kembali. Halaman turunan (Simulasi JFT, detail modul, dll.) memakai tombol kembali dan **tanpa** menu bawah. **Layar lebar ≥1024px (keputusan pemilik, jangan terlihat seperti HP):** `.app-shell` selebar `--max-app-wide` 1200 px, menu bawah jadi menu samping kiri (`--side-nav` 220 px), isi halaman tab utama 2 kolom (judul, catatan, `.pk-sec`, footer selebar penuh), halaman turunan tanpa menu rata tengah selebar 760 px, kepala gelap selebar layar. Copy tidak boleh menyiratkan hanya HP (FAQ: "Bisa dipakai di laptop?"). Landing di desktop: kartu fitur 4 kolom (tablet 2), bidang SSW 3 kolom lebar, menu atas selalu 1 baris (821–1023 px tanpa tautan bagian; tombol tema selalu hanya ikon, pemilih bahasa dan tombol tema tanpa bingkai, 13 Des 2026). Halaman masuk di desktop: kolom 440 px di tengah layar.
3. *Ujian* (layar soal Simulasi JFT): kepala ujian dengan timer menggantikan kepala aplikasi, kartu soal selebar `--max-exam` 960 px.

**Tata letak landing bergaya Apple HIG (13 Des 2026, permintaan pemilik).** Satu garis tepi kiri per bagian: di Fitur, SSW, dan FAQ (<1024 px) label genkō vertikal jadi kolom tepi di samping seluruh isi bagian (`.sec-head` = `display:contents`), bukan hanya di samping judul, supaya judul pendek tidak menyisakan ruang kosong setinggi label. HP: bidang SSW tetap 2 kolom (nama Jepang 16 px). Tablet 768–1023 px: hero jadi grid, judul selebar penuh, teks di kiri, kartu soal di kanan (baris terakhir `1fr` menyerap sisa tinggi kartu). Pembukaan hero di `gerak.js` dipadatkan: selesai < 1 detik, tanda pena merah mulai 0,35 dtk (dulu 1,0–1,9 dtk).

**Urutan isi halaman aplikasi.** Selalu dibuka dengan `.page-title`: `.kicker` (label kecil merah, huruf biasa 14 px tanpa jarak huruf; dulu huruf besar, diubah 13 Des 2026 atas persetujuan pemilik), `h1` (Outfit 800, `--t-xl`), dan satu kalimat pengantar `p`. Bagian di bawahnya diberi judul `.section-title` (garis merah 4 px di kiri, Outfit 800 seperti semua judul). Kartu biasa `.panel`, label status `.pill` (`.pill.on` = aktif/hijau).

**Bahasa antarmuka (ID / 日本語 / EN).** `web/assets/i18n.js` dimuat di setiap halaman (sebelum skrip halaman). Pilihan disimpan di localStorage `kisi-lang`; pemilih bahasa `<select data-lang-select>` ada di kepala landing, kepala Simulasi, dan Profil. Cara kerjanya: teks Indonesia di halaman dicocokkan dengan `KAMUS` (teks persis) dan `POLA` (teks berangka) lalu diganti. **Setiap teks antarmuka baru wajib ditambahkan ke KAMUS dalam tiga bahasa.** KAMUS dan POLA ada di `web/assets/i18n-kamus.js`, yang hanya diunduh bila bahasa ja/en dipilih (pengguna bahasa Indonesia hemat ±30 KB); `i18n.js` tinggal mesinnya. Yang tidak diterjemahkan: teks Jepang yang diujikan, isi soal, pembahasan, terjemahan soal, arti kosakata (beri `data-no-i18n` atau `lang="ja"` pada wadahnya), lembar hasil (sudah dwibahasa Jepang/Inggris), dan dashboard admin (bahasa Indonesia).

**Ikon (satu arti, satu ikon, di semua halaman).** Ujian/latihan soal = papan klip bercentang · kosakata = huruf 語 dalam kotak (`.glyph`) · kanji = huruf 字 dalam kotak · modul SSW = tas kerja · paket = kotak · beranda = rumah · profil = orang · terkunci = gembok. Ikon garis 24×24, stroke 1.8–2, warna `currentColor`.

**Mode gelap.** Diatur di satu tempat: `kisiTema()` di `lindung.js` (keputusan pemilik 25 Nov 2026): **otomatis ikut jam perangkat**, malam 18.00–05.59 gelap, siang terang kecuali perangkat disetel gelap (`prefers-color-scheme`). Pilihan manual (`kisiTemaSimpan`, localStorage `kisi-theme` + batas `kisi-theme-s`) hanya berlaku sampai pergantian siang/malam berikutnya; dicek saat halaman dibuka dan tab kembali dilihat. Semua warna sudah punya versi gelap di `kisi.css`. Ikon tombol tema: **bulan saat terang, matahari saat gelap** (keputusan pemilik). Ganti tema lewat `kisiFlip(tombol, ganti)` di `lindung.js`: cukup ikon berputar masuk; tanpa efek halaman penuh demi kinerja (keputusan pemilik); reduced motion langsung ganti. **Tombol tema di tiap kepala halaman aplikasi (2 Des 2026, permintaan pemilik):** satu kelas bersama `.theme-btn` (ikon `.ic-moon`/`.ic-sun` di dalamnya) dibaca `document.querySelectorAll('.theme-btn')` di `web/index.html`, jadi halaman baru cukup tambah tombol dengan kelas itu tanpa ubah JS. Sudah ada di landing (`#theme-btn`), Beranda, Latihan, Latihan Soal (`.lx`), dan (2 Des 2026) Paket, Syarat, Ubah profil, Masuk, Modul, Modul bidang (`#mg`), baca pelajaran (`#mb`). Profil memakai sakelar `#pf-dark` di Pengaturan, bukan ikon, tapi ikut sinkron ke tombol lain. Simulasi JFT (`web/x/index.html`) punya tombolnya sendiri (`#thg`). Panel admin, `404.html`, dan `/progres` **belum** punya tombol tema (di luar sistem desain aplikasi; admin tidak punya mode gelap sama sekali).

**Polesan unslop (13 Des 2026, permintaan pemilik "/unslop", disetujui "Setuju, kerjakan").** Label kecil tidak lagi huruf besar berjarak (`.kicker`, `.hv-try`, `.pk-k`, `.pr-k`, `.ovl-step`, `.md-next-k`, `.md-buku b`, Simulasi `.rv-sec h4`, `.fx-step`); tagline LEARN · PRACTICE · ACHIEVE di footer tetap (identitas merek). Ikon 語/字 dalam kotak tetap (aturan ikon). Bulatan nomor 4 bagian JFT hanya garis, tanpa isian/garis progres. Di desktop "Sudah punya akun? Masuk" di hero disembunyikan karena Masuk sudah ada di kepala. Halaman Masuk: catatan gerbang menggantikan subjudul. Syarat: tombol kembali ke landing bila belum masuk, teks panjang dipatahkan. Tombol "Soal lain" di kartu landing tenang sebelum menjawab, merah setelah menjawab (Latihan tidak diubah).

**Sentuhan.** Semua tombol dan tautan minimal 44 × 44 px (`--tap`). Atribut `hidden` selalu menyembunyikan elemen.

**Dunia visual "buku latihan" (12 Des 2026, permintaan pemilik "tidak ai slop dan ada sentuhan seninya"; cabang `seni-genko`, tayang hanya setelah pemilik setuju).** Situs terasa seperti buku latihan yang dikoreksi guru, bukan templat SaaS. Token baru di `kisi.css`: `--pen` (warna pena merah guru, = `--red`, mode gelap `#E0636B`), `--genko` (petak kertas 原稿用紙, garis `--pen` tipis), `--kisi` (pola kisi tipis untuk bidang gelap: `.app-head`, pita, footer). **Latar halaman polos, tanpa tekstur** (12 Des 2026, permintaan pemilik "hilangkan tekstur di layar utama karena mengganggu, ubah menjadi hitam saja, tidak perlu terlihat seperti pasir"): serat kertas `--paper` di `body` dan petak genkō di belakang hero (`.hero::before`) dibuang; jangan pasang lagi derau/serat/petak di latar halaman. Unsurnya: (1) label Jepang ditulis **vertikal di sel genkō** (`.genko-col` di hero, `.genko-sig` di samping judul bagian), menggantikan label kecil di atas judul; landing tidak memakai `.eyebrow`/`.tagline` lagi (slogan LEARN · PRACTICE · ACHIEVE pindah ke footer, `.foot-tag`). (2) **Coretan pena merah** digambar tangan, garis `--pen`, `pathLength="1"` supaya bisa "ditulis" oleh `gerak.js`: lingkaran di "dua kali" (`.pen-loop`), centang tangan `.pen-chk` (pengganti centang ikon biasa), dan tanda koreksi `penTanda('maru'|'coret')` di pilihan jawaban kosakata dan Latihan Soal: ○ di jawaban yang benar (dipilih atau tidak), coret di pilihan yang salah. 花丸 (gambar bunga) sudah dihapus atas permintaan pemilik 12 Des 2026, jangan dipasang lagi. Kartu kosakata (`.vk-opt`, landing dan Bank Kosakata) juga tanpa latar/garis hijau-merah sejak 12 Des 2026 (permintaan pemilik): benar/salah hanya dari tanda pena; Latihan Soal tetap berwarna. (3) Stempel 合格 (`.hanko`, SVG dengan tinta tidak rata) di ajakan akhir, dan stempel yang sama (`.hk-res`, tinta `--pen`, tanpa label tambahan) di lembar hasil Simulasi **hanya bila lulus** menurut `res0()` (12 Des 2026, permintaan pemilik "cari dari sumber yang kredibel"): koukuu teori/praktik 65%/65% dan jidousha 65%/60% (ambang pemilik); kaigo total 60% (MHLW, 介護技能評価試験); inshoku total 65% 学科+実技 (MAFF); JFT dan Demo 80% benar sebagai pendekatan 200/250 (Japan Foundation; skor resmi berskala, bukan persen); nogyo tanpa stempel karena ambang 全国農業会議所 tidak diumumkan. Dicap sekali saat hasil muncul, tanpa gerak bila `prefers-reduced-motion`. (4) Fitur ditata sebagai 目次 (`.toc`), bidang SSW sebagai daftar bergaris (`.fields`), nomor 4 bagian JFT sebagai bulatan lembar jawaban komputer (`.parts .n`). Jangan memakai motif sinar matahari terbit. Semua tanda pena dekoratif (`aria-hidden`), tetap tampil bila skrip gagal, dan digambar hanya bila `prefers-reduced-motion: no-preference`. Layar ujian Simulasi JFT tidak memakai tanda koreksi.

**Gerak (animasi).** Semua lewat `web/assets/gerak.js` dengan GSAP 3.13 + ScrollTrigger dan Lenis 1.3 yang disimpan sendiri di `web/assets/vendor/` (bukan CDN; ±53 KB setelah dikompres, dimuat `defer`). Aturannya: satu momen utama (pembukaan hero: judul terbuka dari masker, kartu kosakata mendarat, lalu furigana muncul), tanpa gerak scroll (13 Des 2026, unslop: garis progres 4 bagian ujian dan munculnya daftar bidang SSW dibuang karena tidak bermakna dan membuat isi kosong sebelum digulir), isi tetap terlihat bila skrip gagal (semua animasi `from`). Animasi besar dan Lenis hanya di landing; Lenis hanya untuk mouse/trackpad dan dihapus (`destroy`, bukan `stop`) di halaman aplikasi. `prefers-reduced-motion`: tanpa Lenis dan tanpa gerak posisi, hanya fade singkat. Jangan menambah animasi masuk yang sama di setiap bagian, dan jangan memakai garis di satu sisi kotak. Pindah halaman aplikasi langsung ke atas (`behavior: 'instant'`). Halaman aplikasi (Beranda, Latihan, Masuk, Profil, Ubah profil) memakai gerak cepat 0,1–0,35 detik yang memberi arti: isi halaman masuk berurutan saat pindah halaman, jawaban benar membesar sedikit, jawaban salah bergetar, pilihan soal baru masuk dari kanan, panel penjelasan/Kata hari ini/toast/pesan kartu terkunci muncul lembut, isi yang dibuka (10 bidang SSW lainnya, formulir saran) masuk berurutan, dan tombol sedikit mengecil saat ditekan. Latihan Soal (`#s`) memakai gerak umpan balik: pilihan sedikit "ditekan", saat Periksa jawaban benar membesar/salah bergetar dan penjelasan muncul, pindah soal masuk dari arah tujuan (event `kisi:lx`). Layar ujian Simulasi JFT sengaja tanpa animasi: meniru CBT asli, tanpa umpan balik benar/salah selama ujian, dan fokus pada timer.

## Aturan inti (wajib, baca dulu)

- **Perintah aman.** `npm run data` membangun ulang semua data turunan (modul, istilah, kosakata, latihan, contoh kalimat) dari `konten/` dalam urutan yang benar. `npm run cek` menjalankan semua pemeriksaan: `npm run tes` (soal dan data), `npm run data:cek` (data turunan sama dengan sumbernya) dan `npm run tes:halaman` (semua halaman bisa dibuka tanpa galat). Jalankan `npm run cek` sebelum menyimpan perubahan apa pun.
- **Jangan sunting berkas hasil generator dengan tangan** (`konten/*/modul.json`, `konten/*/istilah.js`, `web/assets/kosakata-*.js`). Ubah sumbernya (`konten/<bidang>/bab-*.mjs`, `kata/*.txt`, `konten/ssw/kuis-contoh/*.tsv`), lalu `npm run data`. Daftar langkah dan argumennya ada di `tools/data.mjs`; modul Manufaktur dibuat dari `konten/manufaktur-kikai`.
- **Latihan SSW** (`tools/<bidang>-latihan.mjs`) aman dijalankan sendiri-sendiri: semua memakai `tools/lib/ssw-latihan.mjs`, yang menjaga blok bidang lain dan mengisi ulang contoh kalimat.
- **`tools/<bidang>-kata.mjs` butuh buku sumber (.md)** sebagai argumen; tanpa argumen ia berhenti tanpa mengubah apa pun.
- **Berkas ini harus tetap pendek** (dijaga `tools/tes-data.mjs`). Catatan perubahan baru masuk `docs/aturan/riwayat-perubahan.md`, tugas di `docs/aturan/daftar-tugas.md`, rincian folder dan fitur di `docs/aturan/isi-folder.md`, susunan landing di `docs/aturan/landing.md`.

## Isi folder

Rincian isi folder, alamat halaman, fitur tiap menu, dan catatan teknis ada di `docs/aturan/isi-folder.md`. Susunan landing page ada di `docs/aturan/landing.md`.

## Keputusan konten

- **Harga (keputusan pemilik, 24 Nov 2026), sekali bayar, akses selamanya:** JFT-Basic A2 Rp35.000 · 1 bidang SSW Rp40.000 · Paket 1 JFT + 1 SSW Rp60.000 · Paket 2 dua SSW Rp70.000. Efek "harga turun" memakai harga coret yang **jujur** = total kalau dibeli terpisah (Rp75.000 → Rp60.000, hemat 20%; Rp80.000 → Rp70.000). Dilarang harga coret palsu atau menaikkan harga lalu dicoret (UU 8/1999 Pasal 9, pidana/denda s.d. Rp2 miliar). Label "Paling hemat" hanya pada paket dengan potongan terbesar. Harga satuan tampil di bawah sebagai pembanding. Tampilan harga: "Rp" dan ".000" kecil, angka utama besar (kelas `.rp`/`.rb`, `aria-label` harga lengkap). Label hemat memakai nominal (Rule of 100), bukan persen saja. Jangan memakai "harga pasaran"/harga pesaing sebagai harga coret.

- **Kuota gratis (keputusan pemilik):** 20 soal kosakata per hari **per perangkat** untuk pengguna gratis, reset tiap hari. Tambahan kuota lewat **iklan video berhadiah** (tombol "Tonton iklan, tambah 10 soal" hanya di kartu menu Latihan saat jatah habis, bukan di landing; sekarang bertanda segera hadir, aktif di Tahap 2, jumlah bonus +10 masih usulan). Materi berbayar (Simulasi JFT lengkap, SSW, modul) tetap terkunci.

- **Riset pasar (Nov 2026, untuk copywriting):** ±108 ribu WNI pemegang SSW (Juni 2026, nomor 2 setelah Vietnam) dan terus naik. Rasa sakit utama: biaya ujian JFT ±Rp550 ribu per kali, tidak bisa dikembalikan, ujian ulang harus menunggu; banyak gagal karena tidak latihan simulasi penuh. Pesaing: Sore Nihongo (±Rp49 rb/bln), simulasijft.com (Rp75–120 rb), JFT Guru, PDF soal; kelas lengkap jutaan. Pembeda KISI NIHON: furigana + pembahasan bahasa Indonesia, istilah kerja per bidang dengan asal kata, paket bidang utama + cadangan, ringan di HP. Sudut utama: "Jangan sampai bayar ujian JFT dua kali — latihan dulu". Angka biaya ujian jangan ditulis di web (cepat berubah).

- Copywriting memakai istilah yang dipakai calon pekerja dan LPK (dicek ke sumber resmi seperti ssw.go.jp bila menyangkut aturan): Tokutei Ginou/SSW (Pekerja Berketerampilan Spesifik), SSW 1/2 (1号/2号), ujian skill per bidang (技能試験), ujian bahasa JFT-Basic atau JLPT N4, LPK, ex-magang (TITP), mensetsu. Jangan menjanjikan kelulusan atau keberangkatan; tetap tulis "bukan skor resmi". **Jangan pernah memberi kesan bocoran ujian** (keputusan pemilik): hindari "soal asli", "mirip ujian asli", "persis keluar", "bocoran"; pakai "soal latihan orisinal" dan "mengikuti format ujian". Halaman Syarat menyatakan semua soal disusun sendiri oleh Tim KISI NIHON dan bukan soal ujian resmi. **Gaya bahasa santai, tidak baku** (keputusan pemilik): sapa "kamu", boleh "nggak", "buat", "siapin", "ya" secukupnya; hindari bahasa kantor ("syarat", "penerimaan", "dengan demikian"). Tetap sopan dan tanpa bahasa alay. **Teks harus ringkas** (minat baca rendah, keputusan pemilik): judul ≤ 8 kata, deskripsi 1 kalimat pendek (±10 kata), hindari paragraf. Alur (keputusan pemilik): landing punya kartu latihan gratis; semua ajakan = **Daftar gratis** (`#daftar`). Halaman aplikasi (Beranda, Latihan, Latihan Soal, Paket, Profil, Ubah profil) dan Simulasi JFT terkunci sampai Daftar/Masuk; diarahkan ke `#daftar` dengan pesan. Prototipe memakai tanda `kisi-sesi` di localStorage berisi waktu terakhir dibuka (tanpa data pribadi) lewat `kisiSesi` di `lindung.js`: tetap masuk walau browser ditutup, hangus setelah 7 hari tidak dibuka, hilang saat Keluar; diganti sesi server di Tahap 2. Landing dan Syarat dan privasi tetap terbuka. Tes Playwright menandai sudah masuk dengan `localStorage.setItem("kisi-sesi", String(Date.now()))` (addInitScript).

- **Progressive profiling (keputusan pemilik 25 Nov 2026):** daftar cukup Google, tanpa formulir. Data lain diminta hanya saat dibutuhkan: data lembar hasil (nama sesuai paspor, kewarganegaraan, tanggal lahir, jenis kelamin, lokasi ujian) diminta lewat tombol "Lengkapi lembar hasil"/"Ubah lembar hasil" yang selalu tampil di bawah lembar hasil Simulasi JFT (2 Des 2026: tombol tidak lagi hilang setelah lengkap, supaya bisa diubah lagi dari sana); opsional, disimpan di perangkat (`kisi-lembar` di localStorage, dikosongkan = dihapus), nama tampil huruf besar seperti paspor. Tidak ada layar "mau ujian apa" setelah daftar (dilewati pemilik). Nomor WA tidak diminta; data pembayaran hanya di halaman Midtrans/Xendit.

- Model jualan: bukan langganan "premium", tapi **Paket Materi per bidang SSW** berisi latihan kosakata N5–N4 tanpa batas, latihan istilah kerja bidang itu, latihan soal SSW bidang itu, dan modul (nanti). Akses Simulasi JFT-Basic A2 dijual terpisah dan juga berbayar (paket tampil terkunci tapi bisa diklik, muncul ajakan Coba Demo). Pengguna gratis: kosakata N5–N4 20 soal/hari, Demo 1–2 Simulasi JFT, SSW tanpa versi gratis. Demo hanya untuk pengguna yang belum membeli akses atau paket apa pun (sembunyikan untuk pembeli di Tahap 2). Di menu Latihan, "Akses Anda" hanya berisi yang bisa dipakai (pengguna gratis: Demo saja); "Akses terkunci" = satu daftar tanpa kategori terpisah: JFT-Basic A2 selalu paling atas, lalu semua bidang SSW diurutkan dari yang paling banyak dibeli (`VK_SSW_LARIS`, diisi dari data penjualan di Tahap 2), **dengan bidang yang sudah ada isinya (istilah kerja di `VK_SSW_SIAP`) di atas yang masih "Segera"** (2 Des 2026, permintaan pemilik; urutan laris tetap jadi tie-break karena sort JS stabil) — pola yang sama dipakai di halaman Modul (`MD_FILES` gantinya `VK_SSW_SIAP`). Demo **boleh diulang tanpa batas** (soalnya tetap, keputusan pemilik); jangan diberi kuota.

- 外食業 (restoran) TIDAK ditampilkan: penerimaan SSW baru dihentikan sejak 13 April 2026 karena batas 50.000 orang. Rencana pemerintah: dapur rumah sakit/panti lansia pindah ke 飲食料品製造業 dan dibuka lagi April 2027. Cek ulang status ini sebelum rilis.
- Pemilik ingin tetap anonim: jangan tampilkan nama, asal, atau data pribadi pemilik di situs. Pengelola selalu ditulis "Tim KISI NIHON"; kontak lewat formulir Saran dan masukan.
- Belum ada data harga, testimoni, atau kontak. Jangan mengarang; pakai placeholder seperti [HARGA].
- Soal audio (聴解) belum dibuat.

## Rencana teknis (dari spesifikasi proyek)

Spesifikasi lengkap dan wajib diikuti: `docs/spesifikasi-teknis.md` (arsitektur, 14 tabel database, mesin ujian, 3 bahasa, keamanan, 6 tahap). Aturan yang sering terlupa:
- Skor simulasi = jumlah benar dan persentase saja, dengan label "bukan skor resmi". **Jangan** mengonversi ke skala resmi 10–250 atau level A1/A2.
- Jangan membuat tombol hiasan yang tidak berfungsi; fitur yang belum ada ditandai jelas ("segera hadir" / "butuh server").
- Teks Jepang yang diujikan tidak boleh diterjemahkan otomatis; pilihan bahasa hanya untuk antarmuka.
- Kerjakan per tahap, jangan melompat. Tahap 1 = prototipe UI (folder `web/`).

- Next.js + TypeScript, Tailwind CSS, shadcn/ui
- PostgreSQL + Prisma, Supabase Auth dan Storage, hosting di Vercel
- **Backend Tahap 2 (1 Des 2026, keputusan pemilik): Supabase Free** (proyek `lqhyfmqodilzpbnlbzro`, region Singapore; skema `supabase/schema.sql` sudah dipasang) + situs tetap di Netlify (kemudian pindah ke VPS; Netlify tidak dipakai lagi dan `netlify.toml` dihapus 13 Des 2026). **VPS Atlantic Server disiapkan tapi tidak dipakai dulu**: sudah aman (SSH key saja, UFW, fail2ban, update otomatis) dan berisi database PostgreSQL `kisi_nihon` rancangan GPT yang belum dipakai dan belum ada backup. Pembayaran ditunda sampai semuanya siap (keputusan pemilik); Supabase Free dijeda bila 1 minggu tidak dipakai, naikkan ke Pro sebelum situs dibuka umum.
- Bank soal diambil dari database, bukan disimpan di halaman
- Saat ujian, kunci jawaban tidak boleh dikirim ke browser sebelum ujian selesai
- Kerjakan bertahap: UI dulu, lalu database dan login, lalu mesin ujian

## Perlindungan materi berbayar (wajib di Tahap 2, keputusan pemilik)

- Modul dan soal hanya di server, dikirim per bab/per soal ke akun yang login dan sudah membeli (bukan file statis, bukan PDF). Kunci jawaban dikirim setelah jawaban dikumpulkan.
- **1 akun = 1 sesi aktif (keputusan pemilik 14 Des 2026).** Login baru mengeluarkan sesi di perangkat lama (tanpa blokir 30 hari lagi); pindah dibatasi `perangkat_batas_harian()` kali per 24 jam (sekarang 2, di `supabase/admin.sql`), selebihnya lewat Reset perangkat di admin. Tanda perangkat ada di localStorage tiap browser, jadi ganti browser = pindah perangkat.
- Batas laju buka bab/soal per jam; akun yang menguras data diblokir sementara.
- Watermark samar ID/email pembeli di halaman materi.
- Penghambat ringan (sudah dipasang di Tahap 1 lewat `web/assets/lindung.js` + aturan `.lindung` di `kisi.css`, dimuat sebelum `i18n.js` di setiap halaman): teks tidak bisa dipilih/disalin/dipotong/diseret, klik kanan dan cetak dimatikan (kolom isian tetap normal), isi diburamkan saat halaman ditinggal atau jendela kehilangan fokus (komputer) dan saat tombol awal pintasan screenshot ditekan (Cmd+Shift di Mac, Win+Shift/PrintScreen di Windows; ditahan min. 3 detik), clipboard dikosongkan setelah PrintScreen. Soal dan pilihan diacak.
- Syarat penggunaan melarang menyalin dan menyebarkan.
- Catatan jujur untuk pemilik: web tidak bisa 100% mencegah screenshot; blokir screenshot hanya lewat aplikasi Android asli.

## Perlindungan data pengguna dan anonimitas pemilik (wajib di Tahap 2, keputusan pemilik)

- Transit: HTTPS/TLS 1.3 + HSTS. Database dan backup terenkripsi (AES-256, bawaan Supabase).
- Data pribadi sensitif (nama lengkap, tanggal lahir, kewarganegaraan, jenis kelamin, lokasi ujian, foto) dienkripsi lagi per kolom (AES-256-GCM, mis. Supabase Vault/pgsodium); kunci di luar database.
- **Cara masuk (keputusan pemilik 25 Nov 2026), tanpa kata sandi:** daftar dan masuk di **perangkat baru wajib dengan Google** (1 ketukan, hanya minta nama + email, akun Google jarang dipinjamkan). Di perangkat yang sudah dikenal: tetap masuk walau tab/browser ditutup (cookie HttpOnly); **tidak dibuka 7 hari = wajib masuk lagi** (hitungan diulang setiap kali dibuka); setelah tekan Keluar juga masuk lagi. Masuk ulang di perangkat yang sama cukup Google 1 ketukan atau passkey (sidik jari/Face ID, ditawarkan setelah masuk pertama) dan tidak dihitung pindah perangkat. Pengguna tanpa akun Google (jarang; mis. iPhone tanpa Gmail) diarahkan membuat akun Google atau dibantu admin lewat formulir saran (usulan, belum diputuskan). Tombol Google memakai teks yang menenangkan: "Masuk dengan Google · 1 ketukan, tanpa kata sandi" dan "Kami hanya memakai nama dan email". Landing tetap punya kartu latihan gratis tanpa akun supaya orang bisa mencoba dulu. **Tanpa OTP SMS** (pengguna berangkat ke Jepang dan nomor Indonesia mati, SIM murah sering ganti, SMS mahal/sering tersaring, rawan SIM swap) dan **tanpa verifikasi wajah/KTP** (merepotkan, data biometrik sensitif UU PDP). WhatsApp OTP hanya cadangan untuk tanda mencurigakan/pembelian, bila verifikasi bisnis Meta memungkinkan tanpa membuka identitas pemilik. Admin wajib 2FA.
- **Anti pinjam akun:** 1 akun = 1 perangkat aktif (login di perangkat baru = perangkat lama keluar; pindah perangkat maks. 1× per 30 hari, lebih dari itu lewat admin), watermark nama/email pembeli di materi, lembar hasil atas nama pemilik, deteksi diam-diam (dua perangkat bergantian, lokasi/jaringan melompat jauh) masuk sistem peringatan 2 tahap, dan Syarat penggunaan melarang berbagi akun. Tidak bisa 100% dicegah bila pemilik menyerahkan HP-nya sendiri.
- RLS di setiap tabel; service key hanya di server, tidak pernah di browser.
- Data minimum: data sertifikat tetap opsional; pengguna bisa menghapus akun; data tidak aktif dihapus berkala.
- Pembayaran lewat Midtrans/Xendit; data kartu/e-wallet tidak pernah disimpan di server sendiri.
- Kebocoran data: beri tahu pengguna maks. 3×24 jam (UU PDP). Perbarui halaman Syarat dan privasi sebelum akun dibuka.
- Pemilik tetap anonim: email khusus KISI NIHON untuk semua layanan, 2FA di GitHub/SumoPod/Supabase, WHOIS privacy domain, commit memakai email noreply. Jangan menulis nama/kontak pribadi pemilik di repo atau situs.

## Yang masih perlu dikerjakan

Daftar tugas ada di `docs/aturan/daftar-tugas.md`.

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
