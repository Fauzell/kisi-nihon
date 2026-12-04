# Alur celah soal (ide pemilik, 4 Des 2026)

Tujuan: topik yang sering muncul di soal latihan pemilik harus ada di modul.

## Alur

1. Pemilik mengirim soal latihan. Claude mencari jawabannya di modul (`konten/<bidang>/`) dan buku sumber. Bila tidak ada di modul, tulis "tidak ditemukan di modul", jangan menebak. Bila modul dan buku berbeda, tampilkan keduanya.
2. Tiap soal dicatat topiknya di `konten/<bidang>/celah-soal.md`: topik, jumlah muncul, ada atau tidak di modul.
3. Topik yang muncul 2 kali atau lebih dan belum ada di modul diusulkan jadi bab baru. Pemilik menyetujui dulu.
4. Bab ditulis dengan skill EBLA: kalimat sendiri dari buku sumber, tujuan terukur, furigana, tanda PERLU DICEK. Lalu dipasang seperti bab lain (naikkan `MD_JUMLAH` di `web/index.html` dan `web/admin/index.html`, jalankan build dan uji).
5. Pemilik menjalankan `deploy.sh` dan `node tools/seed-modul.mjs` di VPS supaya bab baru terisi.

## Batasan

- Frekuensi di sampel soal pemilik adalah sinyal, bukan bukti topik itu keluar di ujian resmi.
- Jangan ditulis di web seolah bocoran. Tetap materi latihan.
- Jangan menyalin soal ke modul. Yang masuk hanya konsep dan kosakata di baliknya, ditulis sendiri.
- Jawaban dari Claude perlu diverifikasi pemilik.

## Antrean

- Kaigo: bab F6 "ADL dan IADL" belum ada. Sumber: `Buku_pink.md` sekitar baris 2984–3002 dan 4837. Menunggu persetujuan pemilik.
