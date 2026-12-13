/* Memasukkan istilah 自動車整備 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:自動車整備").
   Isi: istilah modul (konten/jidousha/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/jidousha/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "自動車整備" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/jidousha-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '自動車整備', istilah: 'konten/jidousha/istilah.js', kata: 'konten/jidousha/kata' });
