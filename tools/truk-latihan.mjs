/* Memasukkan istilah 自動車運送業 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:自動車運送業").
   Isi: istilah modul (konten/truk/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/truk/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "自動車運送業" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/truk-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '自動車運送業', istilah: 'konten/truk/istilah.js', kata: 'konten/truk/kata' });
