# KISI NIHON

Web latihan JFT-Basic A2 dan SSW (soal latihan, modul per bidang, bank kosakata, latihan kanji), terinspirasi dari sswgoukaku.com.

## Cara bekerja dengan pemilik proyek

- Pemilik menulis dalam bahasa Indonesia dan paham bahasa Jepang, tapi masih awam soal server dan hosting.
- Jawab dalam bahasa Indonesia, singkat, dan jelaskan istilah teknis dengan sederhana.
- Konten Jepang harus akurat: sertakan furigana dan terjemahan Indonesia. Tandai konten yang perlu dicek ulang.
- Jangan pernah menyimpan password, kunci API, atau data login di repo ini.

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
2. *Aplikasi* (Beranda, Latihan, menu Simulasi, halaman baru setelah login): `<body class="app">`, `.app-shell` selebar `--max-app` 640 px, `.app-head` gelap dengan garis merah 3 px, lalu `.app-main`. Isi kepala selalu berurutan: [tombol kembali] [logo KISI NIHON] … [aksi seperti tema/notifikasi]. Halaman tab utama (Beranda, Latihan, Paket, Modul, Profil) memakai menu bawah `.tabbar` dan **tanpa** tombol kembali. Halaman turunan (Simulasi JFT, detail modul, dll.) memakai tombol kembali dan **tanpa** menu bawah. **Layar lebar ≥1024px (keputusan pemilik, jangan terlihat seperti HP):** `.app-shell` selebar `--max-app-wide` 1200 px, menu bawah jadi menu samping kiri (`--side-nav` 220 px), isi halaman tab utama 2 kolom (judul, catatan, `.pk-sec`, footer selebar penuh), halaman turunan tanpa menu rata tengah selebar 760 px, kepala gelap selebar layar. Copy tidak boleh menyiratkan hanya HP (FAQ: "Bisa dipakai di laptop?"). Landing di desktop: kartu fitur 4 kolom (tablet 2), bidang SSW 3 kolom lebar, menu atas selalu 1 baris (821–1023 px tanpa tautan bagian, 821–1199 px tombol tema hanya ikon). Halaman masuk di desktop: kolom 440 px di tengah layar.
3. *Ujian* (layar soal Simulasi JFT): kepala ujian dengan timer menggantikan kepala aplikasi, kartu soal selebar `--max-exam` 960 px.

**Urutan isi halaman aplikasi.** Selalu dibuka dengan `.page-title`: `.kicker` (label kecil merah, huruf besar), `h1` (Outfit 800, `--t-xl`), dan satu kalimat pengantar `p`. Bagian di bawahnya diberi judul `.section-title` (garis merah 4 px di kiri, Outfit 800 seperti semua judul). Kartu biasa `.panel`, label status `.pill` (`.pill.on` = aktif/hijau).

**Bahasa antarmuka (ID / 日本語 / EN).** `web/assets/i18n.js` dimuat di setiap halaman (sebelum skrip halaman). Pilihan disimpan di localStorage `kisi-lang`; pemilih bahasa `<select data-lang-select>` ada di kepala landing, kepala Simulasi, dan Profil. Cara kerjanya: teks Indonesia di halaman dicocokkan dengan `KAMUS` (teks persis) dan `POLA` (teks berangka) lalu diganti. **Setiap teks antarmuka baru wajib ditambahkan ke KAMUS dalam tiga bahasa.** KAMUS dan POLA ada di `web/assets/i18n-kamus.js`, yang hanya diunduh bila bahasa ja/en dipilih (pengguna bahasa Indonesia hemat ±30 KB); `i18n.js` tinggal mesinnya. Yang tidak diterjemahkan: teks Jepang yang diujikan, isi soal, pembahasan, terjemahan soal, arti kosakata (beri `data-no-i18n` atau `lang="ja"` pada wadahnya), lembar hasil (sudah dwibahasa Jepang/Inggris), dan dashboard admin (bahasa Indonesia).

**Ikon (satu arti, satu ikon, di semua halaman).** Ujian/latihan soal = papan klip bercentang · kosakata = huruf 語 dalam kotak (`.glyph`) · kanji = huruf 字 dalam kotak · modul SSW = tas kerja · paket = kotak · beranda = rumah · profil = orang · terkunci = gembok. Ikon garis 24×24, stroke 1.8–2, warna `currentColor`.

**Mode gelap.** Diatur di satu tempat: `kisiTema()` di `lindung.js` (keputusan pemilik 25 Nov 2026): **otomatis ikut jam perangkat**, malam 18.00–05.59 gelap, siang terang kecuali perangkat disetel gelap (`prefers-color-scheme`). Pilihan manual (`kisiTemaSimpan`, localStorage `kisi-theme` + batas `kisi-theme-s`) hanya berlaku sampai pergantian siang/malam berikutnya; dicek saat halaman dibuka dan tab kembali dilihat. Semua warna sudah punya versi gelap di `kisi.css`. Ikon tombol tema: **bulan saat terang, matahari saat gelap** (keputusan pemilik). Ganti tema lewat `kisiFlip(tombol, ganti)` di `lindung.js`: cukup ikon berputar masuk; tanpa efek halaman penuh demi kinerja (keputusan pemilik); reduced motion langsung ganti.

**Sentuhan.** Semua tombol dan tautan minimal 44 × 44 px (`--tap`). Atribut `hidden` selalu menyembunyikan elemen.

**Gerak (animasi).** Semua lewat `web/assets/gerak.js` dengan GSAP 3.13 + ScrollTrigger dan Lenis 1.3 yang disimpan sendiri di `web/assets/vendor/` (bukan CDN; ±53 KB setelah dikompres, dimuat `defer`). Aturannya: satu momen utama (pembukaan hero: judul terbuka dari masker, kartu kosakata mendarat, lalu furigana muncul), gerak scroll hanya bila bermakna (garis progres 4 bagian ujian 01→04, daftar bidang SSW muncul sekali), isi tetap terlihat bila skrip gagal (semua animasi `from`). Animasi besar dan Lenis hanya di landing; Lenis hanya untuk mouse/trackpad dan dihapus (`destroy`, bukan `stop`) di halaman aplikasi. `prefers-reduced-motion`: tanpa Lenis dan tanpa gerak posisi, hanya fade singkat. Jangan menambah animasi masuk yang sama di setiap bagian, dan jangan memakai garis di satu sisi kotak. Pindah halaman aplikasi langsung ke atas (`behavior: 'instant'`). Halaman aplikasi (Beranda, Latihan, Masuk, Profil, Ubah profil) memakai gerak cepat 0,1–0,35 detik yang memberi arti: isi halaman masuk berurutan saat pindah halaman, jawaban benar membesar sedikit, jawaban salah bergetar, pilihan soal baru masuk dari kanan, panel penjelasan/Kata hari ini/toast/pesan kartu terkunci muncul lembut, isi yang dibuka (10 bidang SSW lainnya, formulir saran) masuk berurutan, dan tombol sedikit mengecil saat ditekan. Latihan Soal (`#s`) memakai gerak umpan balik: pilihan sedikit "ditekan", saat Periksa jawaban benar membesar/salah bergetar dan penjelasan muncul, pindah soal masuk dari arah tujuan (event `kisi:lx`). Layar ujian Simulasi JFT sengaja tanpa animasi: meniru CBT asli, tanpa umpan balik benar/salah selama ujian, dan fokus pada timer.

## Isi folder

- `web/` — sumber situs statis (yang diedit). **Netlify tidak menayangkan `web/` langsung**: `npm ci && npm run build` menjalankan `tools/build.mjs` yang menyalin `web/` ke `dist/` (yang ditayangkan), menyandikan data soal (`x/data/*.json` → `*.dat`) dan data kosakata (`assets/kosakata-*.js`, lewat `KD()` di `assets/lindung.js`), mengacak semua JS milik sendiri (javascript-obfuscator 4.1.1, tanpa sandi base64 pada string karena menambah ±120 ms kerja skrip di HP lambat; `assets/vendor/` tidak diubah), memindah skrip sisipan HTML ke file terpisah, dan membuang komentar HTML/CSS. Kunci sandi acak setiap build. Uji perubahan penting juga di `dist/` (bukan hanya `web/`). Artifact pratinjau ("KISI NIHON", privat) dibangun dari `web/` dengan `node tools/pratinjau.mjs <folder>`: membuang kerangka dokumen dan memasang sakelar **Pratinjau: Gratis ⇄ Akses penuh** (localStorage `kisi-pratinjau-akses`, permintaan pemilik 25 Nov 2026) yang membuka semua bab modul, 316 istilah 航空 di kartu Latihan, jatah tanpa batas, dan paket Simulasi berbayar. Sakelar dan materi lengkap dari `konten/` **hanya ada di salinan pratinjau**; jangan pernah dipasang di `web/`/`dist/` (di situs asli itu = semua orang bisa membuka materi berbayar), dan artifact itu jangan dibuat publik.
- **Alamat halaman (keputusan pemilik 25 Nov 2026, gaya campuran):** landing (`/`), `#syarat`, `#masuk`, `#daftar`, dan bagian landing tetap terbaca (SEO). Halaman setelah login memakai kode pendek: `#b` Beranda, `#l` Latihan, `#s` Latihan Soal, `#p` Paket, `#u` Profil, `#e` Ubah profil, `#m` Modul (daftar bidang), `#mg` Modul 航空 (pilihan Bacaan materi / Kosakata), `#mb` baca pelajaran. Simulasi JFT di `/x/` (`/x/?d` = daftar Demo, `/x/?d=1` = langsung Demo ke-1). Alamat lama tetap jalan: `#beranda` dll. diganti otomatis (`AU_LAMA` di `index.html`), `/jft/*` dialihkan 301 ke `/x/*` (`netlify.toml`), `?demo`/`?paket=` masih dipahami `x/app.js`. Catatan jujur: alamat pendek bukan pengaman; perlindungan tetap login di server (Tahap 2). Jangan memakai id elemen bernama `b`, `l`, `s`, `p`, `u`, `e`, `m`, `mg`, `mb` di `index.html`.
- `netlify.toml` — perintah build, publish `dist`, header keamanan, dan cache. **CSP ketat:** `default-src 'none'`, skrip hanya `'self'` (tanpa `'unsafe-inline'`, tanpa CDN, tanpa eval, tanpa wildcard `*.netlify.app`), gaya sisipan masih boleh. Plus HSTS 2 tahun + preload, X-Frame-Options DENY, nosniff, COOP/CORP same-origin (kecuali `og-image.png`), Permissions-Policy ketat, X-Robots-Tag noai. **Aturan:** jangan menulis `onclick="..."` atau skrip dari host luar; skrip `<script>` di dalam HTML otomatis dipindah build ke `assets/halaman-<hash>.js` (build gagal bila masih ada skrip sisipan atau atribut `on*=`). Pustaka pihak ketiga disimpan di `web/assets/vendor/` (html2canvas 1.4.1 dimuat hanya saat tombol Simpan hasil ditekan). Kalau menambah sumber eksternal (Supabase, pembayaran, iklan di Tahap 2), tambahkan hostnya ke CSP lebih dulu. Cache: font dan `halaman-*` 1 tahun (immutable), vendor 7 hari, gambar PNG 7 hari, sisanya dicek ulang ke server. Untuk uji lokal dengan header asli: `npm run build && npm run serve` (tools/serve.mjs membaca `netlify.toml`; jangan `python -m http.server`, yang tanpa CSP).
- `web/robots.txt` — memblokir robot AI/pengumpul data dan `/x/data/`.
- SEO: `<title>`, meta description, canonical, `og:*`, `max-image-preview:large`, data terstruktur JSON-LD (Organization + WebSite, `<script type="application/ld+json">` tidak dijalankan sehingga aman untuk CSP), `web/sitemap.xml` (perbarui `lastmod` saat isi landing berubah) yang disebut di `robots.txt`. Halaman Simulasi JFT dan 404 `noindex`. Kata kunci utama di teks: latihan soal JFT-Basic A2, SSW, Tokutei Ginou. Jangan memakai kata kunci "soal asli"/"bocoran".
- `web/404.html` — halaman "tidak ditemukan" bermerek (alamat file diawali `/`, ditayangkan Netlify untuk alamat yang tidak ada).
  - `web/index.html` — landing page, Beranda (`#b`, dengan slider promo 3 slide: Paket 1, Paket 2, Demo gratis; geser/ketuk titik/otomatis 5 detik, tanpa otomatis bila reduced motion), Latihan kosakata (`#l`), Masuk/Daftar (`#masuk`, `#daftar`, satu layar "Masuk ke KISI NIHON" berisi manfaat masuk (3 centang), tombol Masuk dengan Google, "Belum punya akun? Akun dibuat otomatis." + persetujuan Syarat dan usia 18+, prototipe belum terhubung ke Google), Profil (`#u`), dan Ubah profil (`#e`, div `#ubahprofil`: nama dan email dari Google (baca saja) + data lembar hasil yang tersimpan, dibuka dari tombol Ubah) dalam satu file. Paket (`#p`, tab utama: Paket 1 = JFT + 1 bidang SSW, Paket 2 = 2 bidang SSW utama dan cadangan, harga [HARGA], tombol beli segera hadir), Syarat dan privasi (`#syarat`, draf berbahasa Indonesia, pengelola ditulis "Tim KISI NIHON", kontak lewat formulir saran; placeholder [HARGA], [KETENTUAN PENGEMBALIAN DANA]; perbarui setiap kali data yang disimpan/dikirim berubah, PERLU DICEK ahli hukum). Profil punya bagian "Riwayat pembayaran" (`#pf-s6`, sekarang kosong + "Pembayaran segera hadir"; Tahap 2 diisi dari server lewat webhook Midtrans/Xendit: tanggal, paket, nominal, metode, status, nomor pesanan, struk; tabel pembayaran ikut RLS, pengguna hanya melihat miliknya, admin baca saja) dan formulir "Saran dan masukan" (Netlify Forms, nama form `saran`; kiriman dibaca di Netlify → Forms; form detection sudah diaktifkan di proyek Netlify).
  - `web/assets/kisi.css` — sistem desain bersama (lihat di atas).

  - `web/x/` — Simulasi JFT-Basic A2: `index.html`, `style.css`, `app.js`, `data/index.json` (daftar paket) dan `data/<paket>.json` (satu file per paket soal). Paket dengan `"demo":1` (Demo 1, Demo 2: 3 soal per sesi dari Kuroi/Kutsushita, `"menit":15`) hanya tampil di `x/?d` (tombol Demo di menu Latihan) dan tidak dihitung di bank soal admin. Dibuka lewat http/https, bukan langsung dari file.
- `admin-prototipe/` — prototipe dashboard admin (baca saja), **sengaja dikeluarkan dari web yang tayang atas permintaan pemilik** (kunci jawaban terlihat tanpa login). Jangan dikembalikan ke `web/` sebelum ada login admin di server (Tahap 2). Untuk dibuka lagi, salin ke `web/admin/` (alamat data `../x/data/` dan `../assets/`). **Panel admin tetap dipertahankan (keputusan pemilik 25 Nov 2026)**, termasuk menu Aktivitas untuk memantau pengguna. Aktivitas baru bisa diisi di Tahap 2 (data sekarang hanya di localStorage tiap perangkat). Yang dipantau, utamakan angka gabungan: pengguna aktif harian, soal paling sering salah (untuk perbaikan soal), jatah gratis habis, simulasi selesai, pembelian, tanda mencurigakan. Riwayat per orang hanya untuk tinjauan pelanggaran. Halaman Syarat dan privasi (sekarang tertulis tanpa analitik) wajib diperbarui sebelum pemantauan aktif (UU PDP).
- `docs/rencana-modul.html` (template modul umum) dan `docs/rencana-modul-gh.md` (rancangan Modul dan Latihan 航空 · Ground Handling dari folder Drive `modul/gh`, dengan tujuan belajar terukur dan dasar riset pengajaran). **Tulis ulang total (keputusan pemilik 25 Nov 2026):** teks resmi JAEC hanya acuan topik dan fakta, semua kalimat dan soal ditulis sendiri; bahan LPK/pihak lain tidak disalin; file `_unlocked` tidak dipakai. Setiap bab wajib punya tujuan belajar terukur (kata kerja Bloom + ukuran + batas tuntas) sebelum isinya dibuat.
- **Menu Modul (tab utama, 25 Nov 2026):** `#m` daftar bidang seperti Akses terkunci di Latihan (bidang yang punya modul tampil di "Coba gratis" dengan 1 bab contoh; bidang lain "Segera"). Modul yang ada: **JFT-Basic A2** (selalu paling atas, keputusan pemilik), **航空**, dan **自動車整備**; daftarnya di `MD_FILES` + `MD_JUDUL` (`web/index.html`), bidang terpilih di localStorage `kisi-modul-bidang`, kemajuan bab bidang selain 航空 berkunci `<bidang>:<kode>`. Di dalam bidang (`#mg`) ada dua pilihan dengan pola sama: **Bacaan materi** (1 bab terbuka = satu kartu berisi tujuan bab + tombol "Mulai pelajaran"/"Ulangi pelajaran"; banyak bab terbuka (pembeli) = satu kartu daftar ringkas, satu baris per bab; semua bab terkunci = satu kartu dilipat berisi kode, judul, jumlah pelajaran) dan **Kosakata** (banyak bab terbuka = tombol "Latihan semua istilah" + satu kartu berisi baris bab yang dilipat; satu bab terbuka = satu kartu berisi daftar ringkas istilah + furigana + arti; asal kata dan contoh kalimat dibuka saat diketuk (`<details>`); semua bab terkunci diringkas jadi satu kartu berisi kode, judul, dan jumlah istilah, **dilipat di awal** dan dibuka saat diketuk (keputusan pemilik)). **Kartu Latihan kosakata tidak punya contoh gratis istilah SSW** (keputusan pemilik 25 Nov 2026, menggantikan pilihan `m:<bidang>` sebelumnya): istilah bab contoh hanya bisa dibaca di Modul; istilah `s:` tetap berbayar. Pengecoh pilihan jawaban diambil dari materi yang sama bila isinya ≥ 8 kata. Daftar bab **tanpa jumlah pelajaran**; tombol bab cukup **"Mulai"**/"Ulangi", tombol terakhir "Selesai"; bab berisi 2 pelajaran tampil sebagai satu alur ("Langkah 7 dari 12"), kata "pelajaran" tidak tampil ke pengguna (keputusan pemilik 25 Nov 2026). Di langkah pertama hanya ada satu tombol "Lanjut" (tombol Kembali disembunyikan). Pelajaran (`#mb`) memakai 6 langkah dengan pengganti langkah: tujuan, istilah kunci, penjelasan, situasi kerja (tombol Lihat jawaban), cek cepat ○× (Lanjut aktif setelah semua dijawab; umpan balik tanpa kata benar/salah ganda: "Tepat! Jawabannya ○." atau "Kamu pilih ○, jawabannya ×.", lalu alasan singkat; keputusan pemilik 25 Nov 2026), ringkasan + skor (tuntas ≥ 80%). Kemajuan di localStorage `kisi-modul` (`buka` saat bab dibuka, `skor`/`tuntas` saat selesai). **Penanda bab (permintaan pemilik 25 Nov 2026):** label "Dibuka" / "Belum tuntas" / "Selesai" di baris bab, dan "N bab · M dibuka" di kartu buku. Data web `web/assets/kosakata-modul-gh.js` (`VK_MODUL`, ikut disandikan build) **dibuat otomatis** dengan `node tools/modul-pilot.mjs konten/ssw/koukuu-gh-modul.json konten/ssw/koukuu-gh-istilah.js,konten/ssw/umum-istilah.js web/assets/kosakata-modul-gh.js`: berisi semua judul, tujuan, dan jumlah istilah bab, tapi isi (pelajaran + semua istilah bab itu) hanya bab di `pilot` (sekarang A3, 11 istilah). Alat itu juga mengecek template (≤ 3 poin, situasi lengkap, ≥ 3 cek, 3 ringkasan, istilah kunci ada di daftar, furigana). Jangan edit file web itu manual. **自動車整備** (25 Nov 2026): `node tools/modul-pilot.mjs konten/ssw/jidousha-modul.json konten/ssw/jidousha-istilah.js,konten/ssw/umum-istilah.js web/assets/kosakata-modul-jidousha.js VK_MODUL_JD` (argumen ke-4 = nama variabel, wajib beda per bidang karena build menyandikan per variabel); 15 bab (A mesin, B sasis, C dasar dan praktik), pilot C2 Alat ukur; rancangan dan sumber di `docs/rencana-modul-jidousha.md`. **Modul JFT** (25 Nov 2026, sumber diganti 26 Nov 2026 atas permintaan pemilik): 56 bab dalam 3 buku: A = perubahan bentuk kata (11 bab), B = pola kalimat (29 bab), C = membaca dan percakapan (16 bab, jenis teks dan fungsi percakapan level A2). **Urutan dan cara menjelaskan Buku 1–2 mengikuti Minna no Nihongo Shokyu I/II edisi 2** (buku terjemahan Indonesia yang diunggah pemilik): semua bentuk kata dibuat dari bentuk ます, kata kerja **Kelompok I/II/III** menurut bunyi sebelum ます; kolom `topik` = "Setara Minna no Nihongo Pel. N" (tampil kecil di daftar bab). Hanya urutan dan cara yang diambil; semua kalimat dan soal ditulis sendiri (buku berhak cipta). Kosakata 362 kata dipertahankan (permintaan pemilik), kata bab lama dipindah ke bab baru yang topiknya paling dekat; kolom `urut` = urutan belajar bergantian A/B/C, kolom bab `perlu` = bab yang sebaiknya dipelajari dulu (tampil "Pelajari dulu" di langkah Tujuan); data `konten/jft/jft-modul.json` + kosakata `konten/jft/jft-istilah.js` (buat ulang dengan `node tools/jft-istilah.mjs` dari `kata-bab.json` + `kata-tambahan.json`; jangan edit manual); web `node tools/modul-pilot.mjs konten/jft/jft-modul.json konten/jft/jft-istilah.js web/assets/kosakata-modul-jft.js VK_MODUL_JFT`, pilot A1 (Buku 1 · Bab 1 golongan kata kerja + ます); rancangan `docs/rencana-modul-jft.md`. Penjelasan, situasi, dan alasan cek boleh memakai furigana `漢字{かな}`; kolom opsional `perintah` tampil di atas cek cepat. **Langkah Penjelasan JFT memakai kartu pola** (kolom `pola`: `r` rumus, `a` arti sederhana, `c` ≥ 2 contoh [Jepang ber-furigana, Indonesia], `w` kesalahan umum "Awas"; sumber `konten/jft/pola.json`, dasar worked examples + segmenting; permintaan pemilik 25 Nov 2026). **Judul bab Buku 2 JFT = pola utamanya** (mis. 「が好きです · を〜ます · ください」), topik jadi keterangan kecil (kolom `topik`); di tab Bacaan ada indeks **"Cari pola kalimat"** dari kolom `pr` (nama pola semua bab, juga yang terkunci), bisa dicari dengan kana atau romaji (`mdHira`, `mdIndeks` di `web/index.html`); dasar information scent + recognition over recall (permintaan pemilik 25 Nov 2026). **Jangan memakai singkatan tata bahasa** (N, V, S, い-adj, KB, KK; keputusan pemilik 25 Nov 2026): tulis [benda], [kata kerja-て], [kata kerja bentuk kamus], [kalimat], kata sifat-い/-な. **Soal koreksi kalimat wajib diberi `maksud`** (arti yang dimaksud, tampil "Maksud: …" di bawah kalimat), supaya ○× tidak ambigu (keputusan pemilik 25 Nov 2026); pernyataan fakta harus menyebut syaratnya (mis. "tegangan sama"). **"Mulai dari mana" (permintaan pemilik, semua modul):** halaman bidang menampilkan kartu "Mulai dari sini"/"Lanjutkan" ke bab terbuka pertama yang belum tuntas menurut `urut` (atau urutan bab), dan pill "Berikutnya" di baris bab itu (`mdNext` di `web/index.html`). Bidang baru = file modul + istilah di `konten/ssw/`, tambah ke `MD_FILES`/`MD_JUDUL` dan ke daftar `MODUL` di `tools/pratinjau.mjs`.
- `konten/` — materi berbayar lengkap (mis. `konten/ssw/koukuu-gh-istilah.js`), **sengaja di luar `web/`** supaya tidak tayang dan tidak bisa diunduh. Tahap 2 dipindah ke database dan dikirim dari server ke pembeli. Hanya pilot yang boleh disalin ke `web/`. **Daftar istilah per bidang wajib disusun mengikuti `docs/sop-istilah-kerja.md`** (korpus buku resmi → hitung frekuensi + sebaran bab → kartu untuk kata Inti, glosarium modul untuk kata jarang → cek otomatis → cek pemilik). Istilah 航空 GH: 316 istilah, 17 bab (A1–A7, B1–B10). Kode bab hanya dipakai di data; di halaman tampil **"Buku 1 · Bab 3"** (huruf = buku teks resmi: A = Buku 1 安全・品質, B = Buku 2 グランドハンドリング; daftar bab diberi judul buku; bila banyak bab terbuka (pembeli), Bacaan dan Kosakata memakai **satu kartu per buku yang dilipat di awal**; keputusan pemilik 25 Nov 2026; nama buku di kolom `buku` file modul). Istilah 自動車整備: 228 istilah, 15 bab (`konten/ssw/jidousha-istilah.js`), **belum lewat SOP korpus** karena buku resmi 3級 (JASPA) belum ada di Drive; semua PERLU DICEK. Kata umum SSW dipakai bersama semua bidang: `konten/ssw/umum-istilah.js` (214 kata, kode bab `U`). Korpus dan laporan: `konten/korpus/`. Setiap menambah atau mengubah istilah (termasuk `web/assets/kosakata-ssw.js`), jalankan `node tools/cek-istilah.mjs` dan `node tools/korpus-istilah.mjs ...` (target Inti tersisa = 0).
- `design/Main.dc.html` — desain landing page dari kanvas Claude (format Design Component, bukan HTML biasa). Pakai sebagai acuan tampilan, struktur bagian, dan logika interaktif; tulis ulang ke framework yang dipakai.
- `design/LogoLandscape.dc.html`, `design/LogoPortrait.dc.html` — susunan logo landscape dan portrait.
- `data/bank-soal-contoh.json` — 10 soal contoh untuk kartu soal di landing page. Kategori: `kanji` (Kanji dan kosakata), `kaiwa` (Percakapan dan ungkapan), `dokkai` (Membaca). Teks soal berupa potongan `{t, r, u}`: `t` = teks, `r` = furigana (kosong jika tidak ada), `u` = digarisbawahi.

## Landing page (sudah didesain)

Bagian, berurutan:
1. Menu atas menempel (sticky): logo, Simulasi JFT, Kosakata & Kanji, Modul SSW, pilihan bahasa, tombol mode terang/gelap, Masuk (ghost) dan Daftar gratis. Di hero dan ajakan akhir ada tautan kecil "Sudah punya akun? Masuk" (terlihat juga di HP). Di layar ≤ 820px hanya logo, bahasa, dan tema (tanpa tombol ☰, atas permintaan pemilik).
2. Pembuka (judul rasa rugi "Jangan sampai bayar ujian JFT dua kali.", 1 kalimat, 3 pembeda bercentang: pembahasan bahasa Indonesia, istilah kerja per bidang SSW, sekali bayar akses selamanya; tombol Daftar gratis + Lihat daftar SSW; keterangan "Gratis 20 soal kosakata per hari + 2 demo Simulasi JFT."; label "Coba 1 soal sekarang, tanpa daftar" di atas kartu) + kartu latihan kosakata (salinan kartu di menu Latihan, satu fungsi `makeVK` dipakai dua kartu): soal kosakata acak N5–N4, langsung dinilai saat dipilih, tombol "Soal lain" dan Furigana.
3. Fitur ("Semua latihan di satu tempat"): simulasi JFT-Basic A2, bank kosakata, latihan kanji, modul SSW.
4. Empat bagian JFT-Basic: 文字と語彙, 会話と表現, 聴解 (label "Segera hadir"), 読解.
5. Bidang SSW: judul "15 bidang SSW yang buka penerimaan", tampil 5 bidang perwakilan (介護, 飲食料品製造業, 農業, 建設, ビルクリーニング) + "+ 10 bidang lainnya"; daftar lengkap ada di menu Latihan; 外食業 tidak ditampilkan. Tombol pembuka hero: "Daftar gratis" dan "Lihat daftar SSW"; "+ 10 bidang lainnya" bisa diklik untuk menampilkan sisanya.
6. (Bagian "Cara belajar" dihapus atas permintaan pemilik agar halaman tidak terlalu panjang.)
6b. FAQ "Yang sering ditanya" (`#tanya`, 6 pertanyaan buka-tutup `<details>`, sebelum ajakan akhir); desktop 2 kolom (judul menempel di kiri, daftar di kanan); **jangan menulis angka harga di FAQ** (keputusan pemilik: arahkan ke halaman Paket): untuk SEO dan menjawab keraguan calon pembeli. Jawaban harus tetap jujur dan sesuai keputusan konten (bukan soal resmi, kuota gratis, harga, status bidang). Perbarui bila keputusan berubah.
7. Ajakan akhir (latar merah, "Mau latihan lebih banyak?", tombol "Daftar gratis") + footer (logo versi gelap, tautan FAQ, Syarat dan privasi, Masuk).

Mode gelap: otomatis ikut jam (malam gelap), pilihan manual sementara; lihat bagian Mode gelap di Sistem desain.

## Keputusan konten

- **Harga (keputusan pemilik, 24 Nov 2026), sekali bayar, akses selamanya:** JFT-Basic A2 Rp35.000 · 1 bidang SSW Rp40.000 · Paket 1 JFT + 1 SSW Rp60.000 · Paket 2 dua SSW Rp70.000. Efek "harga turun" memakai harga coret yang **jujur** = total kalau dibeli terpisah (Rp75.000 → Rp60.000, hemat 20%; Rp80.000 → Rp70.000). Dilarang harga coret palsu atau menaikkan harga lalu dicoret (UU 8/1999 Pasal 9, pidana/denda s.d. Rp2 miliar). Label "Paling hemat" hanya pada paket dengan potongan terbesar. Harga satuan tampil di bawah sebagai pembanding. Tampilan harga: "Rp" dan ".000" kecil, angka utama besar (kelas `.rp`/`.rb`, `aria-label` harga lengkap). Label hemat memakai nominal (Rule of 100), bukan persen saja. Jangan memakai "harga pasaran"/harga pesaing sebagai harga coret.

- **Kuota gratis (keputusan pemilik):** 20 soal kosakata per hari **per perangkat** untuk pengguna gratis, reset tiap hari. Tambahan kuota lewat **iklan video berhadiah** (tombol "Tonton iklan, tambah 10 soal" hanya di kartu menu Latihan saat jatah habis, bukan di landing; sekarang bertanda segera hadir, aktif di Tahap 2, jumlah bonus +10 masih usulan). Materi berbayar (Simulasi JFT lengkap, SSW, modul) tetap terkunci.

- **Riset pasar (Nov 2026, untuk copywriting):** ±108 ribu WNI pemegang SSW (Juni 2026, nomor 2 setelah Vietnam) dan terus naik. Rasa sakit utama: biaya ujian JFT ±Rp550 ribu per kali, tidak bisa dikembalikan, ujian ulang harus menunggu; banyak gagal karena tidak latihan simulasi penuh. Pesaing: Sore Nihongo (±Rp49 rb/bln), simulasijft.com (Rp75–120 rb), JFT Guru, PDF soal; kelas lengkap jutaan. Pembeda KISI NIHON: furigana + pembahasan bahasa Indonesia, istilah kerja per bidang dengan asal kata, paket bidang utama + cadangan, ringan di HP. Sudut utama: "Jangan sampai bayar ujian JFT dua kali — latihan dulu". Angka biaya ujian jangan ditulis di web (cepat berubah).

- Copywriting memakai istilah yang dipakai calon pekerja dan LPK (dicek ke sumber resmi seperti ssw.go.jp bila menyangkut aturan): Tokutei Ginou/SSW (Pekerja Berketerampilan Spesifik), SSW 1/2 (1号/2号), ujian skill per bidang (技能試験), ujian bahasa JFT-Basic atau JLPT N4, LPK, ex-magang (TITP), mensetsu. Jangan menjanjikan kelulusan atau keberangkatan; tetap tulis "bukan skor resmi". **Jangan pernah memberi kesan bocoran ujian** (keputusan pemilik): hindari "soal asli", "mirip ujian asli", "persis keluar", "bocoran"; pakai "soal latihan orisinal" dan "mengikuti format ujian". Halaman Syarat menyatakan semua soal disusun sendiri oleh Tim KISI NIHON dan bukan soal ujian resmi. **Gaya bahasa santai, tidak baku** (keputusan pemilik): sapa "kamu", boleh "nggak", "buat", "siapin", "ya" secukupnya; hindari bahasa kantor ("syarat", "penerimaan", "dengan demikian"). Tetap sopan dan tanpa bahasa alay. **Teks harus ringkas** (minat baca rendah, keputusan pemilik): judul ≤ 8 kata, deskripsi 1 kalimat pendek (±10 kata), hindari paragraf. Alur (keputusan pemilik): landing punya kartu latihan gratis; semua ajakan = **Daftar gratis** (`#daftar`). Halaman aplikasi (Beranda, Latihan, Latihan Soal, Paket, Profil, Ubah profil) dan Simulasi JFT terkunci sampai Daftar/Masuk; diarahkan ke `#daftar` dengan pesan. Prototipe memakai tanda `kisi-sesi` di localStorage berisi waktu terakhir dibuka (tanpa data pribadi) lewat `kisiSesi` di `lindung.js`: tetap masuk walau browser ditutup, hangus setelah 7 hari tidak dibuka, hilang saat Keluar; diganti sesi server di Tahap 2. Landing dan Syarat dan privasi tetap terbuka. Tes Playwright menandai sudah masuk dengan `localStorage.setItem("kisi-sesi", String(Date.now()))` (addInitScript).

- **Progressive profiling (keputusan pemilik 25 Nov 2026):** daftar cukup Google, tanpa formulir. Data lain diminta hanya saat dibutuhkan: data lembar hasil (nama sesuai paspor, kewarganegaraan, tanggal lahir, jenis kelamin, lokasi ujian) diminta lewat tombol "Lengkapi lembar hasil" yang muncul di bawah lembar hasil Simulasi JFT **hanya bila ada kolom yang kosong**; opsional, disimpan di perangkat (`kisi-lembar` di localStorage, dikosongkan = dihapus), nama tampil huruf besar seperti paspor. Tidak ada layar "mau ujian apa" setelah daftar (dilewati pemilik). Nomor WA tidak diminta; data pembayaran hanya di halaman Midtrans/Xendit.

- Model jualan: bukan langganan "premium", tapi **Paket Materi per bidang SSW** berisi latihan kosakata N5–N4 tanpa batas, latihan istilah kerja bidang itu, latihan soal SSW bidang itu, dan modul (nanti). Akses Simulasi JFT-Basic A2 dijual terpisah dan juga berbayar (paket tampil terkunci tapi bisa diklik, muncul ajakan Coba Demo). Pengguna gratis: kosakata N5–N4 20 soal/hari, Demo 1–2 Simulasi JFT, SSW tanpa versi gratis. Demo hanya untuk pengguna yang belum membeli akses atau paket apa pun (sembunyikan untuk pembeli di Tahap 2). Di menu Latihan, "Akses Anda" hanya berisi yang bisa dipakai (pengguna gratis: Demo saja); "Akses terkunci" = satu daftar tanpa kategori terpisah: JFT-Basic A2 selalu paling atas, lalu semua bidang SSW diurutkan dari yang paling banyak dibeli (`VK_SSW_LARIS`, diisi dari data penjualan di Tahap 2). Demo **boleh diulang tanpa batas** (soalnya tetap, keputusan pemilik); jangan diberi kuota.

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
- Bank soal diambil dari database, bukan disimpan di halaman
- Saat ujian, kunci jawaban tidak boleh dikirim ke browser sebelum ujian selesai
- Kerjakan bertahap: UI dulu, lalu database dan login, lalu mesin ujian

## Perlindungan materi berbayar (wajib di Tahap 2, keputusan pemilik)

- Modul dan soal hanya di server, dikirim per bab/per soal ke akun yang login dan sudah membeli (bukan file statis, bukan PDF). Kunci jawaban dikirim setelah jawaban dikumpulkan.
- **1 akun = 1 perangkat.** Login di perangkat baru mengeluarkan perangkat lama atau meminta pindah perangkat; pindah perangkat dibatasi (mis. 1× per 30 hari) atau lewat admin.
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
- Pemilik tetap anonim: email khusus KISI NIHON untuk semua layanan, 2FA di GitHub/Netlify/SumoPod/Supabase, WHOIS privacy domain, commit memakai email noreply. Jangan menulis nama/kontak pribadi pemilik di repo atau situs.

## Yang masih perlu dikerjakan

- [ ] **Tugas akhir, jalankan otomatis saat konten selesai (keputusan pemilik 25 Nov 2026):** begitu semua syarat ini terpenuhi, Claude langsung menjalankan perintah pemilik "pembersihan sampah web, terapkan smooth animation, dan clean aesthetic" tanpa menunggu diminta lagi. Syarat selesai: (1) semua paket JFT di `web/x/data/index.json` aktif (`on:1`) dan berisi soal lengkap, (2) 聴解 punya soal audio, (3) istilah kerja semua bidang SSW yang ditampilkan sudah ada di `kosakata-ssw.js`, (4) modul SSW terisi, (5) semua tanda PERLU DICEK sudah dicek pemilik. Arti perintahnya: buang file, kode, CSS, kunci KAMUS, dan aset yang tidak dipakai (termasuk `assets/logo-simbol*.svg` lama bila sudah tidak dirujuk); rapikan tampilan sesuai sistem desain di atas; perhalus gerak **dalam batas aturan Gerak** (layar ujian tetap tanpa animasi, tanpa efek halaman penuh, reduced motion dihormati, ukuran unduhan tidak naik). Uji di `dist/` sebelum tayang. Kalau Claude melihat syarat sudah terpenuhi di sesi mana pun, ingatkan pemilik dan mulai.

- [ ] **Panel admin tayang (ditunda pemilik 25 Nov 2026, catat untuk nanti):** baru ditayangkan setelah ada login admin di server. Urutan yang disepakati: login admin Google + 2FA dan peran (pemilik, editor konten, moderator) → bank soal (Draf → Perlu dicek → Aktif, pratinjau, impor, riwayat versi) → Aktivitas setelah ada pengguna → Pengguna dan Pembayaran bersama fitur jualan. Wajib `audit_logs`, data pribadi tersamar, tanpa ekspor massal. Sementara itu soal tetap diisi lewat file JSON di repo, dan isi database bisa dilihat lewat Supabase Studio.

- [ ] Tahap 2 (keputusan pemilik): **anti-curang tanpa merepotkan** — prinsip "pengguna jujur tidak merasakan apa-apa". Daftar 1 ketukan dengan Google (email tetap ada). Pemeriksaan diam-diam: jatah gratis terikat akun **dan** perangkat (akun baru di HP yang sama tidak menambah jatah), email dinormalisasi (`+alias`, titik Gmail) dan email sekali pakai ditolak, IP sebagai sinyal (banyak akun baru dari satu IP ditandai). Verifikasi WhatsApp OTP hanya muncul bertahap: saat tanda mencurigakan, saat ambil bonus iklan, saat membeli. Pelanggaran masuk sistem peringatan 2 tahap.

- [ ] Tahap 2 (rencana pemilik, belum dikerjakan): **iklan video berhadiah** hanya di kartu menu Latihan saat jatah habis ("Tonton iklan ±30 detik, +10 soal", maks. ±2×/hari); **tidak ada iklan di landing** (kartu landing cukup ajakan Daftar). Butuh akun Google Ad Manager/AdSense yang mendukung rewarded web, CSP diperbarui, dan Syarat dan privasi diganti (sekarang tertulis tanpa iklan/analitik). **Jatah dihitung per akun di server**, bukan per IP (IP seluler/Wi-Fi LPK dipakai bersama dan sering berganti; IP data pribadi UU PDP). IP hanya sinyal anti-curang (mis. banyak akun baru dari satu IP), disimpan ter-hash dan singkat.

- [ ] **INGATKAN PEMILIK** saat Tahap 2 siap menerima pengguna (login + pembayaran jalan): tambahkan **sistem peringatan 2 tahap**. Pelanggaran pertama = 1× keringanan + peringatan (email/notifikasi di akun, tercatat); pelanggaran kedua = akun langsung diblokir. Contoh pelanggaran yang dideteksi: berbagi akun/login di perangkat lain, menguras materi (melewati batas laju), materi bocor yang terlacak dari watermark, penipuan/pembatalan pembayaran (chargeback), spam atau kata kasar di formulir saran. Perlu: tabel pelanggaran + riwayat, halaman admin untuk meninjau dan membatalkan, pasal di Syarat penggunaan, dan jalur banding. Jangan dikerjakan sebelum pemilik setuju (keputusan pemilik 24 Nov 2026).

- [ ] Samakan kartu contoh soal dengan halaman "Latihan Kerja Jepang (Pilot)"
- [ ] Cek ulang 10 soal dan pilihan pengecoh di `data/bank-soal-contoh.json`
- [ ] Ubah desain `design/Main.dc.html` menjadi halaman Next.js
- [ ] Batas latihan kosakata gratis 20 soal/hari (`VK_FREE` di `web/index.html`, localStorage `kisi-vk-kuota`, dipakai bersama kartu landing dan Latihan). Istilah kerja SSW tanpa versi gratis: di pilihan Materi latihan bidang SSW yang belum dibeli tampil tapi tidak bisa dipilih (disabled); di daftar Akses terkunci bidang tampil terkunci dan bisa diklik ke halaman Paket. Masih bisa diakali di HP; pindahkan ke server di Tahap 2 bersama status pembeli akses.
- [ ] Buat soal audio untuk 聴解
- [ ] Modul 自動車整備: upload buku resmi 3級 (ガソリン・エンジン, シャシ, 基礎) ke Drive `modul/jidousha`, lalu jalankan SOP korpus untuk istilah dan cek ulang fakta 15 bab (PERLU DICEK mekanik berbahasa Jepang).
- [ ] Latihan kosakata punya pilihan materi (N5+N4, N5, N4, istilah kerja SSW di `web/assets/kosakata-ssw.js`; pilihan tema dihapus atas permintaan pemilik). Baru bidang 介護 (42 istilah, PERLU DICEK); 14 bidang lain masih "segera hadir".
- [x] Buat ikon aplikasi (simbol saja, bentuk kotak): favicon, ikon aplikasi, dan gambar pratinjau link sudah ada (25 Nov 2026)
- [ ] Cek data penjelasan kartu kosakata: `web/assets/kosakata-asal.js` (arti tiap kanji, kata serapan, kanji asli kata hiragana, ko-so-a-do) dan `web/assets/kosakata-contoh.js` (asal bentuk 448 kanji `VK_JI`, alasan 447 kata gabungan `VK_GAB`, 1.283 contoh kalimat `VK_EX` dengan furigana `漢字{かんじ}`), plus 52 `VK_MNEMO` di `web/index.html`. Atas permintaan pemilik: penjelasan memakai asal huruf/asal kata/sejarah (bukan "tulis 3x"), tiap penjelasan diberi 1 contoh kalimat singkat, kata seru dan kata keterangan tanpa asal kata (やっぱり, もう, とても, ...) tidak diberi penjelasan. File contoh dimuat saat kartu pertama kali dijawab (±60 KB setelah dikompres).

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
