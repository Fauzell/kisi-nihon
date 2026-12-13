# Alur: Module Development

Prasyarat: `peta-pengetahuan.md` dan tujuan belajar bab sudah ada (Backward Design: tujuan → bukti → aktivitas).

1. **Tujuan terukur dulu.** Rumus: `kata kerja Bloom + objek + ukuran + batas tuntas` (mis. "Menerjemahkan 5 kalimat ke bahasa Jepang dengan pola ~たことがあります, tuntas ≥ 80%"). Tanpa ini, jangan tulis isi.
2. **Selaraskan** (Constructive Alignment): tiap tujuan punya ≥1 aktivitas dan ≥1 butir evaluasi. Buat tabel penyelarasan.
3. **Tulis isi** dengan prinsip beban kognitif: satu konsep per layar, contoh bekerja sebelum latihan, hapus detail tak perlu (lihat `references/cognitive-load-theory.md`, `multimedia-learning.md`).
4. **Tulis sendiri.** Fakta dari sumber, kalimat milik sendiri. Jepang: furigana `漢字{かな}` + terjemahan.
5. **Format KISI NIHON**: ikuti kolom data proyek (lihat `docs/aturan/isi-folder.md` bagian Modul: tujuan, istilah kunci, penjelasan/`pola`, situasi, cek ○×, ringkasan). Sumber data: `konten/<bidang>/*-modul.json`. Untuk bab percobaan di luar format, pakai `templates/lesson-template.md`.
6. Tandai **PERLU DICEK** untuk fakta Jepang/teknis yang belum diperiksa pemilik.
7. Jangan menambah bagian hanya demi memenuhi daftar (`templates/module-template.md` = menu, bukan keharusan).
8. Validasi struktur: `npm run data` lalu `npm run cek` (argumen tiap langkah ada di `tools/data.mjs`).
