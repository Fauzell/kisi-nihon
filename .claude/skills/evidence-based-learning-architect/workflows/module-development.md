# Alur: Module Development

Prasyarat: `peta-pengetahuan.md` dan tujuan belajar bab sudah ada (Backward Design: tujuan → bukti → aktivitas).

1. **Tujuan terukur dulu.** Rumus: `kata kerja Bloom + objek + ukuran + batas tuntas` (mis. "Menerjemahkan 5 kalimat ke bahasa Jepang dengan pola ~たことがあります, tuntas ≥ 80%"). Tanpa ini, jangan tulis isi.
2. **Selaraskan** (Constructive Alignment): tiap tujuan punya ≥1 aktivitas dan ≥1 butir evaluasi. Buat tabel penyelarasan.
3. **Tulis isi** dengan prinsip beban kognitif: satu konsep per layar, contoh bekerja sebelum latihan, hapus detail tak perlu (lihat `references/cognitive-load-theory.md`, `multimedia-learning.md`).
4. **Tulis sendiri.** Fakta dari sumber, kalimat milik sendiri. Jepang: furigana `漢字{かな}` + terjemahan.
5. **Format KISI NIHON = 3 halaman per bab** (16 Des 2026, permintaan pemilik; format lama 6 langkah tidak dipakai lagi): **Kosakata** (kata yang sering muncul di bab: furigana, arti, satu contoh), **Isi bab** (kolom `baca`: bacaan utuh dalam paragraf pendek, bukan ringkasan; kotak "Poin penting" 1–3 baris dari kolom `poin` di akhir), **Kuis singkat** (kolom `kuis`: 3–8 soal pilihan ganda tentang isi bab, tiap soal ada `why`, tuntas ≥ 80%). Rinciannya di `templates/lesson-template.md`; contoh jadi: 介護 bab A1 di `konten/kaigo/bab-a.mjs`.
   - **Bahasa materi dan latihan ditanyakan dulu ke pemilik sebelum menulis apa pun** (bahasa Jepang, bahasa Indonesia, atau campuran), per buku sumber. Contoh: kaigo punya buku untuk ujian bahasa Jepang kaigo dan buku untuk ujian keahlian yang diujikan dalam bahasa Indonesia, jadi bahasanya berbeda.
   - Bahasa Jepang: level bahasa mengikuti sumber (untuk SSW setara JFT-Basic A2); istilah kerja di atas level itu diberi furigana dan arti; arti Indonesia tiap kalimat muncul saat kalimat diketuk.
   - Bahasa Indonesia: penjelasan bahasa Indonesia utuh, istilah kunci tetap dalam bahasa Jepang ber-furigana. Tampilan Isi bab berbahasa Indonesia belum ada di `web/index.html`; tambahkan saat modul berbahasa Indonesia pertama dibuat.
6. Tandai **PERLU DICEK** untuk fakta Jepang/teknis yang belum diperiksa pemilik.
7. Jangan menambah bagian di luar 3 halaman itu hanya demi memenuhi daftar (`templates/module-template.md` = menu, bukan keharusan).
8. Validasi struktur: `npm run data` lalu `npm run cek` (argumen tiap langkah ada di `tools/data.mjs`).
