---
name: evidence-based-learning-architect
description: Kembangkan modul pembelajaran dan soal dari buku PDF/Markdown dengan landasan teori pendidikan yang dapat ditelusuri. Pakai saat pemilik meminta menganalisis buku sumber, merancang tujuan belajar, menulis bab modul, membuat soal, atau memeriksa kualitas modul KISI NIHON (JFT, SSW). Use for source-faithful, evidence-based module and assessment development.
---

# Evidence-Based Learning Architect (EBLA)

Satu skill untuk: analisis buku → landasan akademik → desain → modul → soal → QA. Bukan banyak skill. Modul internal dipisah per file agar SKILL.md tetap ringan.

## Aturan tetap (menang atas semua file lain)

1. **Aturan KISI NIHON di `CLAUDE.md` menang.** Semua kalimat dan soal ditulis sendiri (buku sumber hanya acuan topik dan fakta, jangan disalin), tiap bab punya tujuan belajar terukur (kata kerja Bloom + ukuran + batas tuntas) sebelum isi dibuat, konten Jepang pakai furigana + terjemahan Indonesia, dan hasil diberi tanda **PERLU DICEK**.
2. **Jangan mengarang** referensi, DOI, kutipan, halaman, hasil penelitian, atau hasil uji. Tidak tahu = tulis "tidak diverifikasi".
3. **Sumber utama ≠ landasan akademik.** Isi materi dari sumber utama. Teori hanya menentukan cara menyampaikan. Informasi tambahan diberi label jelas. Dua sumber bertentangan = jelaskan beda, jangan disatukan.
4. **Kesulitan soal dari AI = prediksi**, bukan empiris. Jangan klaim modul "efektif" sebelum diuji ke pembelajar.
5. **Jangan lulus-kan modul bila masih ada kesalahan kritis.**
6. Jangan mengklaim format file (PDF/DOCX/OCR) bila alatnya tidak ada. Cek dulu.
7. Jangan timpa file di `konten/` atau `web/` tanpa persetujuan pemilik.
8. Tulis kunci API/rahasia tidak boleh masuk file.

## Alur (8 tahap; lewati yang tidak relevan, tanya hanya yang perlu)

| # | Tahap | Berkas panduan |
| --- | --- | --- |
| 1 | SOURCE AUDIT: cek file sumber (jenis, terbaca/pindai, halaman, hak cipta) | `workflows/book-analysis.md` |
| 2 | BOOK ANALYSIS: peta bab, konsep, istilah, hubungan, lokasi sumber | `workflows/book-analysis.md` |
| 3 | ACADEMIC RESEARCH: teori yang relevan + status verifikasi | `references/academic-research.md` |
| 4 | INSTRUCTIONAL DESIGN: capaian, tujuan bab, urutan | `references/instructional-design.md`, `references/bloom-taxonomy.md` |
| 5 | MODULE DEVELOPMENT | `workflows/module-development.md`, `templates/` |
| 6 | QUESTION GENERATION | `workflows/question-generation.md`, `references/assessment-design.md` |
| 7 | QUALITY ASSURANCE | `workflows/quality-assurance.md`, `templates/quality-checklist.md` |
| 8 | FINALISASI: versi, daftar sumber, teori dipakai, catatan revisi | `templates/module-template.md` |

Pilih teori per tujuan, bukan semua sekaligus: `references/cognitive-load-theory.md`, `multimedia-learning.md`, `retrieval-practice.md`.

## Hubungan dengan skill lain

- **`pengajaran-berbasis-riset`**: panggil untuk isi modul (EBLA tidak menggandakan isinya).
- **`copywriting-apple`**: untuk teks antarmuka, bukan isi modul.
- **Libriscribe / Book Genesis**: tidak ditiru. Dipinjam hanya pola: status proyek di file, audit read-only terpisah, revisi dengan batas. Keduanya untuk buku (fiksi/memoar), bukan modul ajar.
- Alat proyek: `tools/modul-pilot.mjs`, `tools/cek-istilah.mjs`, `docs/sop-istilah-kerja.md`.

## Saat dipanggil

1. Tanya (maks. 3 pertanyaan) hanya yang belum jelas: sumber mana, bidang/bab mana, tahap mana. **Untuk modul baru dari sumber, selalu tanya dulu bahasa materi dan latihannya** (Jepang, Indonesia, atau campuran), lalu buat dengan format 3 halaman di `workflows/module-development.md`.
2. Kerjakan tahap yang diminta, simpan hasil ke file, laporkan singkat dengan daftar **PERLU DICEK**.
3. Akhiri dengan: apa yang diverifikasi, apa yang tidak.
