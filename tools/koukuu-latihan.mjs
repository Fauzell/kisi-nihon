/* Memasukkan istilah 航空 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:航空").
   Isi: 70 istilah modul (konten/koukuu/istilah.js). Aman diulang: hanya blok "航空" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/koukuu-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '航空', istilah: 'konten/koukuu/istilah.js' });
