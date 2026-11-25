# Rancangan Modul 自動車整備 (Perawatan Mobil)

Dibuat 25 Nov 2026. Data: `konten/ssw/jidousha-modul.json` (15 bab) dan `konten/ssw/jidousha-istilah.js` (228 istilah). Contoh gratis di web: bab **C2 Alat dan alat ukur** (`web/assets/kosakata-modul-jidousha.js`, variabel `VK_MODUL_JD`, dibuat otomatis).

## Sumber (Drive `modul/jidousha`) dan cara pakainya

| File | Isi | Dipakai sebagai |
| --- | --- | --- |
| `20240324_3c.pdf` | Soal ujian nasional 三級自動車シャシ (24 Mar 2024) | Acuan topik sasis (bab B). Tidak disalin. |
| `Automobil Practic.pdf` | Contoh resmi soal praktik SSW 1号 (kepala silinder, multimeter, mikrometer) | Acuan topik bab C1–C3 dan pilot C2. Tidak disalin. |
| `Automotive-Vocabs-List.xlsx` | ±385 kata (Inggris/Tagalog) dari pihak lain | Daftar topik saja. Banyak salah: 非常 "Informal", 荷重 dibaca におも, 全部霧灯 (seharusnya 前部霧灯), 液圧 えきあつプレス. |
| `Soal 4 Mobil bensin.pdf`, `SOAL SOAL SSW CAR MAINTENANCE PRAKTEK.pdf` | Tangkapan layar kursus berbayar pihak lain (berisi nama akun orang lain) | **Tidak dipakai** (materi pihak lain, keputusan konten: bahan LPK/pihak lain tidak disalin). |

Level ujian SSW 1号 自動車整備 setara ujian mekanik 3級 (dokumen MLIT). Situs MLIT tidak bisa dibuka dari sesi ini, jadi rincian 出題範囲 belum dicocokkan langsung.

## Keterbatasan (jujur)

- **Belum ada buku resmi 3級** (JASPA: ガソリン・エンジン, シャシ, 基礎) di Drive. Karena itu daftar istilah **belum** disusun dengan SOP korpus (`docs/sop-istilah-kerja.md`: hitung frekuensi + sebaran bab). Cakupan kata belum terukur.
- Semua fakta teknis, angka, dan bahasa Jepang **PERLU DICEK** oleh mekanik berbahasa Jepang.
- Langkah berikutnya bila buku resmi tersedia: jalankan SOP korpus, tambah kata Inti yang belum ada, sesuaikan bab.

## Bab dan tujuan belajar (Bloom + ukuran + batas tuntas ≥ 80% cek cepat)

Kelompok (tampil sebagai "Buku"): A = Mesin bensin (ガソリン・エンジン), B = Sasis (シャシ), C = Dasar dan praktik (基礎・実技).

| Kode | Bab | Tujuan (kata kerja terukur) |
| --- | --- | --- |
| A1 | Cara kerja mesin 4 langkah | Mengurutkan 4 langkah; menghitung rasio kompresi |
| A2 | Badan mesin | Mencocokkan 5 komponen dengan fungsinya; memilih 2 aturan bongkar kepala silinder |
| A3 | Pelumasan dan pendinginan | Memilih cara aman cek oli/air pendingin; menjelaskan kapan termostat membuka |
| A4 | Bahan bakar, udara, gas buang | Mengurutkan jalur bensin dan udara; menyebut CO, HC, NOx |
| A5 | Pengapian, starter, aki | Memilih fungsi 4 komponen; mengurutkan pemasangan kabel jumper |
| A6 | Sensor dan kontrol elektronik | Mencocokkan 4 sensor dengan yang diukur; memilih langkah saat lampu peringatan menyala |
| B1 | Kopling dan transmisi | Memilih 2 penyebab kopling selip; menjelaskan sinkromes dan torque converter |
| B2 | Gardan, poros, bearing | Menghitung rasio reduksi akhir; memilih alat ukur backlash |
| B3 | Suspensi | Membedakan fungsi pegas dan shock absorber; mengenali 2 tanda kerusakan |
| B4 | Kemudi, roda, ban | Memilih cara ukur tekanan/alur ban dan urutan mur roda; membaca tanda spooring meleset |
| B5 | Rem | Mengurutkan jalur tekanan rem; membedakan fading dan vapor lock |
| B6 | Lampu, rangka, aturan | Mencocokkan 5 lampu dengan namanya; membedakan pemeriksaan harian/berkala/shaken |
| C1 | Keselamatan kerja | Mengurutkan langkah aman mengangkat mobil; memilih alat pelindung |
| C2 | Alat dan alat ukur (pilot) | Mencocokkan 4 alat ukur; menyiapkan multimeter untuk tegangan aki |
| C3 | Dasar listrik, bongkar pasang | Menghitung V = I × R; memilih 3 aturan bongkar pasang |

Setiap bab: 1 pelajaran 6 langkah (template `docs/rencana-modul.html`), 4–5 cek cepat ○×, 3 ringkasan. Cek cepat dibuat campuran benar/salah dan menghindari petunjuk kata mutlak.
