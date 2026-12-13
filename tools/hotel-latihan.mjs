/* Memasukkan istilah 宿泊 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:宿泊").
   Isi: 115 istilah modul (konten/hotel/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   dari buku sumber (konten/hotel/kata/*.txt). Aman diulang: hanya blok "宿泊" yang diganti, bidang lain tidak disentuh. Pakai: node tools/hotel-latihan.mjs */
/* Isi blok dibuat oleh tools/lib/ssw-latihan.mjs (satu alat untuk semua bidang), yang juga mengisi lagi contoh kalimat
   lewat tools/ssw-contoh.mjs. Untuk membuat ulang semua data sekaligus: npm run data. */
import { pasang } from './lib/ssw-latihan.mjs';
pasang({ bidang: '宿泊', istilah: 'konten/hotel/istilah.js', kata: 'konten/hotel/kata' });
