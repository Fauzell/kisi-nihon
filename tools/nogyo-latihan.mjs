/* Memasukkan istilah 農業 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:農業").
   Isi: istilah modul (konten/nogyo/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/nogyo/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "農業" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/nogyo-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '農業', istilah: 'konten/nogyo/istilah.js', kata: 'konten/nogyo/kata' });
