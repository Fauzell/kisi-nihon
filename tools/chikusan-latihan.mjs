/* Memasukkan istilah 畜産 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:畜産").
   Isi: istilah modul (konten/chikusan/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/chikusan/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "畜産" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/chikusan-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '畜産', istilah: 'konten/chikusan/istilah.js', kata: 'konten/chikusan/kata' });
