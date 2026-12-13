/* Memasukkan istilah 介護 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:介護").
   Isi: istilah modul (konten/kaigo/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/kaigo/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "介護" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/kaigo-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '介護', istilah: 'konten/kaigo/istilah.js', kata: 'konten/kaigo/kata', gabungLama: true });
