/* Memasukkan istilah 工業製品製造業 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:工業製品製造業").
   Isi: istilah modul (konten/manufaktur/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/manufaktur/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "工業製品製造業" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/manufaktur-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '工業製品製造業', istilah: 'konten/manufaktur/istilah.js', kata: 'konten/manufaktur/kata' });
