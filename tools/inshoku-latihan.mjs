/* Memasukkan istilah 飲食料品製造業 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:飲食料品製造業").
   Isi: istilah modul (konten/inshoku/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/inshoku/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "飲食料品製造業" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/inshoku-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '飲食料品製造業', istilah: 'konten/inshoku/istilah.js', kata: 'konten/inshoku/kata' });
