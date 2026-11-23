# Spesifikasi Teknis Final: Web Simulasi JFT-Basic

**Status:** Spesifikasi final  
**Platform:** Website responsif  
**Target pengguna:** Publik  
**Antarmuka:** CBT  
**Bahasa:** Indonesia, Jepang, Inggris

Proyek ini adalah platform simulasi JFT-Basic yang dapat digunakan masyarakat umum melalui browser, dengan akun wajib, bank soal bawaan, serta kemampuan admin untuk menambah dan mengelola soal.

Rekomendasi arsitektur adalah **modular monolith**, bukan microservices. Untuk tahap awal, microservices menambah kompleksitas pengembangan dan pemeliharaan tanpa manfaat yang sebanding.

## 1. Ringkasan konfigurasi proyek

| Komponen | Keputusan |
|---|---|
| Platform | Website responsif |
| Target pengguna | Publik |
| Autentikasi | Wajib login |
| Pengelolaan soal | Bawaan + admin |
| Tampilan ujian | CBT |
| Bahasa antarmuka | Indonesia, Jepang, Inggris |
| Jenis pengguna | Peserta dan admin |
| Mode ujian | Latihan dan simulasi penuh |
| Database | PostgreSQL |
| Penyimpanan media | Object storage |
| Deployment | Cloud hosting |

**Nama proyek sementara:** JFT Practice Platform.

## 2. Arsitektur sistem

```mermaid
flowchart TD
    A[Frontend Web: Next.js + TypeScript] --> B[Backend / Application Layer]
    B --> C[PostgreSQL]
    B --> D[Object Storage: audio dan gambar]
    B --> E[Authentication]
    E --> C
```

### Teknologi yang disarankan

| Lapisan | Teknologi |
|---|---|
| Frontend | Next.js |
| Bahasa pemrograman | TypeScript |
| Styling | Tailwind CSS |
| Komponen UI | shadcn/ui |
| Backend | Next.js Server / API |
| Database | PostgreSQL |
| ORM | Prisma |
| Autentikasi | Supabase Auth |
| Penyimpanan audio/gambar | Supabase Storage |
| Hosting | Vercel |
| Pengujian | Playwright + Vitest |

Kombinasi ini praktis untuk satu proyek yang dikembangkan bertahap, memiliki dokumentasi luas, dan tidak membutuhkan infrastruktur server yang rumit.

Penggunaan Supabase Auth dan PostgreSQL perlu dikonfigurasi dengan benar agar aturan akses data tetap aman. Jangan mengandalkan pemeriksaan hak akses hanya di frontend.

## 3. Struktur database

Database harus mendukung penambahan soal tanpa perlu mengubah kode program.

| Tabel | Fungsi |
|---|---|
| `users` | Profil peserta dan admin |
| `roles` | Hak akses pengguna |
| `subjects` | Kategori ujian |
| `questions` | Data utama soal |
| `question_options` | Pilihan jawaban |
| `question_media` | Audio dan gambar |
| `question_translations` | Terjemahan soal |
| `exams` | Konfigurasi paket ujian |
| `exam_sections` | Bagian dalam paket ujian |
| `exam_questions` | Relasi soal dengan paket ujian |
| `exam_attempts` | Riwayat pengerjaan |
| `user_answers` | Jawaban peserta |
| `exam_results` | Hasil dan nilai |
| `audit_logs` | Riwayat tindakan admin |

### Relasi database

```mermaid
erDiagram
    USERS ||--o{ EXAM_ATTEMPTS : takes
    USERS ||--o{ QUESTIONS : creates
    EXAMS ||--o{ EXAM_SECTIONS : contains
    EXAM_SECTIONS ||--o{ EXAM_QUESTIONS : contains
    QUESTIONS ||--o{ EXAM_QUESTIONS : assigned
    QUESTIONS ||--o{ QUESTION_OPTIONS : has
    QUESTIONS ||--o{ QUESTION_MEDIA : uses
    QUESTIONS ||--o{ QUESTION_TRANSLATIONS : has
    EXAM_ATTEMPTS ||--o{ USER_ANSWERS : records
    QUESTIONS ||--o{ USER_ANSWERS : answered
    EXAM_ATTEMPTS ||--o| EXAM_RESULTS : produces
```

### Ketentuan penting database

- Setiap soal memiliki ID unik.
- Soal mempunyai kategori dan tingkat kesulitan.
- Pilihan jawaban dapat berupa teks atau media.
- Soal mendukung bahasa Indonesia, Jepang, dan Inggris.
- Soal listening dapat memiliki audio.
- Soal reading dapat memiliki teks bacaan bersama.
- Soal dapat digunakan ulang dalam beberapa paket ujian.
- Jawaban benar hanya dapat diakses oleh sistem penilaian dan admin berwenang.
- Riwayat ujian peserta tidak boleh hilang ketika peserta mengikuti ujian baru.

Untuk keamanan, jawaban benar jangan dikirim ke browser sebelum ujian selesai.

## 4. Alur pengguna

### A. Alur peserta

```mermaid
flowchart TD
    A[Halaman utama] --> B[Registrasi akun]
    B --> C[Verifikasi email]
    C --> D[Login]
    D --> E[Dashboard peserta]
    E --> F{Pilih aktivitas}
    F --> G[Latihan per kategori]
    F --> H[Simulasi ujian penuh]
    G --> I[Pilih soal]
    H --> J[Petunjuk ujian]
    I --> K[Pengerjaan]
    J --> K
    K --> L[Konfirmasi selesai]
    L --> M[Perhitungan nilai]
    M --> N[Hasil ujian]
    N --> O[Riwayat dan evaluasi]
```

### B. Alur admin

```mermaid
flowchart TD
    A[Login admin] --> B[Dashboard admin]
    B --> C[Manajemen soal]
    B --> D[Manajemen ujian]
    B --> E[Manajemen pengguna]
    B --> F[Hasil peserta]
    C --> G[Tambah atau edit soal]
    G --> H[Validasi soal]
    H --> I[Publikasikan soal]
    D --> J[Atur paket ujian]
```

### C. Hak akses pengguna

| Fitur | Peserta | Admin |
|---|:---:|:---:|
| Mengerjakan ujian | Ya | Ya |
| Melihat hasil pribadi | Ya | Ya |
| Mengelola soal | Tidak | Ya |
| Mengelola paket ujian | Tidak | Ya |
| Mengelola pengguna | Tidak | Ya |
| Melihat seluruh hasil peserta | Tidak | Ya |

## 5. Spesifikasi mesin ujian (Exam Engine)

Ini bagian paling penting dari proyek.

### Pengaturan ujian

Sistem harus memiliki konfigurasi terpisah untuk setiap jenis simulasi.

| Pengaturan | Ketentuan |
|---|---|
| Durasi | Dapat diatur |
| Jumlah soal | Dapat diatur |
| Urutan kategori | Dapat diatur |
| Pengacakan soal | Opsional |
| Pengacakan pilihan | Opsional |
| Batas pemutaran audio | Dapat diatur |
| Navigasi soal | Berdasarkan aturan bagian |
| Penyimpanan jawaban | Otomatis |
| Batas percobaan | Dapat diatur |

Buat konfigurasi ujian berdasarkan versi, misalnya `JFT-2026-v1`. Dengan demikian, perubahan format ujian di masa depan tidak merusak paket simulasi yang lama.

### Jenis soal

Sistem harus mendukung setidaknya:

1. Pilihan ganda berbasis teks.
2. Pilihan ganda berbasis gambar.
3. Soal dengan audio.
4. Soal dengan bacaan panjang.
5. Soal dengan dialog.
6. Soal yang menggunakan satu stimulus untuk beberapa pertanyaan.

### Aturan pengerjaan

- Timer harus dihitung berdasarkan waktu server, bukan hanya jam pada perangkat peserta.
- Jawaban disimpan otomatis setiap kali berubah.
- Jika koneksi terputus, jawaban yang sudah tersimpan tetap aman.
- Setelah tersambung kembali, peserta dapat melanjutkan sesuai aturan sesi.
- Refresh halaman tidak boleh mengulang waktu dari awal.
- Peserta tidak dapat membuka jawaban benar melalui pemeriksaan kode browser.
- Sistem harus mencegah pengiriman jawaban ganda.
- Setelah ujian dikirim, jawaban tidak dapat diubah.

**Khusus navigasi:** jangan menganggap semua bagian JFT-Basic memiliki aturan yang sama. Simpan aturan navigasi pada konfigurasi setiap bagian ujian.

## 6. Sistem bahasa

Website menggunakan tiga bahasa:

- Bahasa Indonesia — bahasa bawaan.
- 日本語 — bahasa Jepang.
- English — bahasa Inggris.

Pengaturan bahasa berlaku untuk:

- Menu dan navigasi.
- Instruksi ujian.
- Petunjuk penggunaan.
- Dashboard.
- Hasil ujian.
- Penjelasan soal jika terjemahan tersedia.

Namun, ada aturan khusus: bahasa soal asli harus tetap dapat dipertahankan. Jangan menerjemahkan teks Jepang yang memang menjadi objek pengujian. Peserta harus bisa membedakan bahasa antarmuka dengan bahasa materi ujian.

## 7. Sistem penilaian

Buat dua jenis laporan.

### Laporan latihan

- Jumlah benar dan salah.
- Persentase jawaban benar.
- Nilai masing-masing kategori.
- Pembahasan soal.
- Rekomendasi materi yang perlu dipelajari.

### Laporan simulasi penuh

- Total jawaban benar.
- Total jawaban salah.
- Soal tidak dijawab.
- Skor latihan keseluruhan.
- Evaluasi setiap kategori.
- Riwayat pengerjaan.

Gunakan rumus skor latihan yang transparan, misalnya:

\[
\text{Persentase} =
\frac{\text{Jawaban benar}}{\text{Total soal}}\times100
\]

Jika ingin membuat estimasi yang mendekati sistem skor JFT resmi, sediakan modul terpisah yang hanya menggunakan metode dan data konversi yang telah divalidasi. Jangan membuat konversi skor resmi berdasarkan persentase sederhana.

## 8. Keamanan dan performa

Untuk platform publik, keamanan bukan fitur tambahan.

- Password harus di-hash oleh penyedia autentikasi.
- Gunakan Row Level Security (RLS) pada tabel yang relevan.
- Peserta hanya boleh membaca dan mengubah data miliknya.
- Admin memiliki hak akses berdasarkan peran.
- Validasi seluruh input di server.
- Terapkan pembatasan percobaan login.
- Lindungi API dari akses tidak sah.
- Gunakan signed URL untuk file media privat bila diperlukan.
- Terapkan pencadangan database.
- Simpan log aktivitas admin.
- Optimalkan audio agar tidak menghambat halaman ujian.
- Pastikan tampilan tetap berfungsi pada koneksi internet yang tidak stabil.

## 9. Tahapan implementasi

Pengembangan dilakukan dalam enam tahap agar AI tidak membuat terlalu banyak fitur sekaligus dan menghasilkan aplikasi yang sulit diperbaiki.

### Tahap 1: UI/UX dan struktur proyek

- Membuat desain halaman utama.
- Membuat halaman login dan registrasi.
- Membuat dashboard peserta.
- Membuat tampilan ujian CBT.
- Membuat dashboard admin.

**Output:** Prototype website.

### Tahap 2: Database dan autentikasi

- Membuat database.
- Mengimplementasikan registrasi dan login.
- Membuat sistem hak akses.
- Menghubungkan frontend dan backend.
- Membuat sistem manajemen soal.

**Output:** Sistem pengguna dan bank soal.

### Tahap 3: Exam Engine

- Timer ujian.
- Navigasi soal.
- Penyimpanan otomatis.
- Pengaturan kategori.
- Sistem perpindahan bagian.
- Pemulihan sesi ujian.

**Output:** Ujian dapat dikerjakan.

### Tahap 4: Audio dan jenis soal

- Pemutar audio.
- Soal listening.
- Soal berbasis gambar.
- Soal reading.
- Dukungan bahasa Jepang.

**Output:** Seluruh tipe soal berfungsi.

### Tahap 5: Penilaian dan administrasi

- Perhitungan nilai.
- Pembahasan.
- Riwayat ujian.
- Statistik peserta.
- Pengelolaan paket ujian.

**Output:** Sistem lengkap.

### Tahap 6: Pengujian dan deployment

- Pengujian seluruh fungsi.
- Pengujian keamanan.
- Pengujian perangkat seluler dan komputer.
- Pengujian koneksi terputus.
- Deployment website.

**Output:** Website siap digunakan publik.

## 10. Master Development Prompt untuk AI Pengembang

Salin prompt berikut ke AI pemrograman yang akan mengembangkan website.

---

# MASTER DEVELOPMENT PROMPT
## JFT-BASIC ONLINE EXAM SIMULATION PLATFORM

### A. PROJECT OVERVIEW

Develop a public web-based JFT-Basic examination simulation platform.

The application must replicate the general experience of a Computer Based Testing (CBT) examination, including examination instructions, question navigation, timers, audio playback, answer submission, and examination results.

The platform must support public registration, mandatory authentication, multiple interface languages, an administrator dashboard, and a database-driven question bank.

The application must be production-oriented, scalable, secure, responsive, and maintainable.

### B. PROJECT CONFIGURATION

- Platform: Responsive Web Application
- Target Audience: Public
- Authentication: Required
- User Roles: Participant and Administrator
- Question Management: Built-in questions and administrator-managed questions
- Examination Interface: CBT
- Interface Languages: Indonesian, Japanese, English
- Examination Modes: Practice Mode and Full Exam Simulation Mode

### C. TECHNOLOGY STACK

Use the following recommended stack:

Frontend:
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

Backend:
- Next.js API Routes or Server Actions
- Server-side validation
- Modular application architecture

Database:
- PostgreSQL
- Prisma ORM

Authentication:
- Supabase Auth

File Storage:
- Supabase Storage

Testing:
- Vitest
- Playwright

Deployment:
- Vercel

Use stable, compatible versions of all dependencies.

### D. APPLICATION MODULES

Create the following modules:

1. Authentication Module
2. User Dashboard
3. Examination Engine
4. Question Management System
5. Audio Management System
6. Scoring and Evaluation System
7. Examination History
8. Administrator Dashboard
9. Multilingual Interface
10. Security and Access Control

### E. EXAMINATION STRUCTURE

Implement four examination categories:

1. Script and Vocabulary (文字・語彙)
2. Conversation and Expression (会話・表現)
3. Listening Comprehension (聴解)
4. Reading Comprehension (読解)

Support different question formats:

- Multiple choice.
- Text-based questions.
- Image-based questions.
- Audio-based questions.
- Reading passages.
- Dialogue-based questions.
- Multiple questions sharing one passage or audio stimulus.

Make question counts, section ordering, duration, and navigation rules configurable.

Do not hardcode examination specifications that may change in future official JFT-Basic versions.

### F. CBT EXAMINATION ENGINE

Implement:

- Countdown timer.
- Server-authoritative examination timing.
- Question navigation.
- Previous and Next controls where permitted.
- Answer status indicators.
- Automatic answer saving.
- Automatic examination submission when time expires.
- Confirmation before final submission.
- Session recovery after browser refresh.
- Connection recovery.
- Section-specific navigation restrictions.
- Prevention of duplicate answer submissions.

The examination must not restart when the participant refreshes the browser.

Store examination progress on the server and synchronize it with the client.

### G. LISTENING SYSTEM

Implement an audio examination component.

Requirements:

- MP3 support.
- Audio playback controls.
- Volume adjustment.
- Playback status indicators.
- Configurable playback limits.
- Audio-question relationships.
- Audio preloading when appropriate.
- Support for Japanese audio.

The audio system must work on desktop and mobile browsers.

Do not allow participants to bypass configured playback restrictions through ordinary interface interactions.

### H. MULTILINGUAL SYSTEM

Support:

- Indonesian.
- Japanese.
- English.

Use a proper internationalization architecture.

Translate interface labels, navigation, instructions, and available explanations.

Preserve original Japanese examination content.

Do not automatically translate Japanese text that is intended to test Japanese comprehension.

### I. DATABASE DESIGN

Create relational database models for:

- Users
- Roles
- Subjects
- Questions
- Question Options
- Question Media
- Question Translations
- Exams
- Exam Sections
- Exam Questions
- Exam Attempts
- User Answers
- Exam Results
- Audit Logs

Use unique identifiers, foreign keys, timestamps, indexes, and appropriate constraints.

Question content must be manageable through the administrator dashboard.

Separate answer keys from participant-accessible question data.

### J. SCORING SYSTEM

Implement:

Practice Mode:
- Immediate or configurable feedback.
- Correct and incorrect answers.
- Explanations.
- Category-based performance.

Full Exam Simulation:
- Total correct answers.
- Total incorrect answers.
- Unanswered questions.
- Category scores.
- Overall practice score.
- Examination history.

Clearly distinguish simulation scores from official JFT-Basic scores.

Never claim that a simple percentage calculation is equivalent to the official JFT-Basic scoring methodology.

### K. ADMINISTRATOR DASHBOARD

Administrators must be able to:

- Create, edit, and delete questions.
- Upload images and audio.
- Manage answer options.
- Set correct answers.
- Write explanations.
- Manage question categories.
- Create examination packages.
- Configure examination settings.
- Publish and unpublish questions.
- Manage participant accounts.
- Review examination results.
- View examination statistics.

Implement server-side role authorization.

### L. USER INTERFACE DESIGN

Use a professional CBT examination design.

Visual direction:

- White and light-gray backgrounds.
- Red or dark-red accent colors.
- Clear typography.
- Minimalist layout.
- Japanese-compatible fonts.
- Consistent spacing.
- No distracting animations.
- Desktop-first examination interface.
- Responsive mobile layout.

The examination page must prioritize concentration and readability.

### M. SECURITY REQUIREMENTS

Implement:

- Secure authentication.
- Server-side authorization.
- Row Level Security.
- Input validation.
- Rate limiting.
- Secure session management.
- Protected answer keys.
- Secure media access.
- Database backups.
- Administrative audit logs.

Participants must only access their own private examination records.

Never expose administrator credentials, service-role keys, correct answers, or sensitive environment variables to the frontend.

### N. DEVELOPMENT WORKFLOW

Develop the application in these phases:

Phase 1: Project planning and UI/UX design.

Phase 2: Project initialization, database schema, and authentication.

Phase 3: Question management and administrator dashboard.

Phase 4: Examination engine, timer, navigation, and answer persistence.

Phase 5: Listening system and multimedia questions.

Phase 6: Scoring, results, and examination history.

Phase 7: Multilingual support and responsive optimization.

Phase 8: Security testing, functional testing, and deployment.

Do not skip phases.

Before starting each phase:
1. Explain the implementation plan.
2. Identify dependencies.
3. Define the expected output.
4. Implement the features.
5. Test the features.
6. Report completed functionality and remaining issues.

### O. QUALITY ASSURANCE

Verify the following scenarios:

- Participant registration and login.
- Administrator login and authorization.
- Creating and editing questions.
- Starting an examination.
- Timer accuracy.
- Answer persistence.
- Browser refresh during an examination.
- Internet disconnection and recovery.
- Listening audio playback.
- Examination submission.
- Automatic submission after timeout.
- Correct score calculation.
- Examination history.
- Language switching.
- Mobile and desktop compatibility.
- Unauthorized access prevention.

### P. PROJECT RULES

- Do not create decorative or non-functional controls.
- Do not use hardcoded question data as the only source of questions.
- Do not expose correct answers to participants during an examination.
- Do not hardcode official examination rules without verification.
- Do not invent official scoring conversions.
- Use modular and reusable components.
- Keep the code clean and documented.
- Provide database migrations and environment configuration examples.
- Maintain a clear README containing installation and deployment instructions.

### Q. OFFICIAL REFERENCES

Use official documentation to verify examination specifications:

https://www.jpf.go.jp/jft-basic/

https://www.prometric-jp.com/

If official examination specifications differ from previous assumptions, prioritize the latest official documentation.

### FINAL DELIVERABLE

Deliver a functional public JFT-Basic simulation website with:

1. Participant registration and authentication.
2. User dashboard.
3. CBT examination interface.
4. Four examination categories.
5. Listening audio functionality.
6. Configurable question bank.
7. Administrator dashboard.
8. Scoring and evaluation.
9. Examination history.
10. Indonesian, Japanese, and English interface.
11. Secure database architecture.
12. Deployment documentation.

The final application must be functional from registration through examination completion and result generation.

Do not present a prototype as a completed application.

---

## 11. Kriteria website dianggap selesai

Gunakan daftar berikut sebagai checklist pengujian sebelum website dinyatakan siap.

- [ ] Peserta dapat mendaftar dan login.
- [ ] Admin memiliki akses terpisah dari peserta.
- [ ] Admin dapat membuat, mengubah, dan menghapus soal.
- [ ] Soal dapat menampilkan gambar dan audio.
- [ ] Peserta dapat mengerjakan empat kategori.
- [ ] Timer berjalan sesuai waktu server.
- [ ] Jawaban tersimpan otomatis.
- [ ] Ujian dapat dilanjutkan setelah refresh.
- [ ] Ujian otomatis berakhir ketika waktu habis.
- [ ] Hasil dan pembahasan muncul dengan benar.
- [ ] Riwayat ujian tersimpan.
- [ ] Bahasa Indonesia, Jepang, dan Inggris berfungsi.
- [ ] Akses data peserta terlindungi.
- [ ] Website berfungsi pada desktop dan ponsel.

## 12. Keputusan penting sebelum mulai membangun

Ada tiga hal yang harus dipertahankan:

1. **Jangan mencampur skor resmi dan skor simulasi.** Ini penting untuk menjaga kredibilitas platform.
2. **Bank soal harus berbasis database.** Jangan membuat website yang setiap penambahan soal mengharuskan perubahan kode.
3. **Utamakan akurasi CBT.** Timer, audio, penyimpanan jawaban, dan navigasi lebih penting daripada efek visual.

Gunakan format ujian resmi yang telah diverifikasi sebagai konfigurasi tersendiri. Dengan begitu, jika Japan Foundation mengubah format ujian, kamu cukup memperbarui konfigurasi dan konten, bukan membangun ulang seluruh aplikasi.

**Rekomendasi implementasi:** Mulai dari Tahap 1 sampai Tahap 3 terlebih dahulu. Jangan lanjut ke pengisian ratusan soal sebelum mesin ujian terbukti berjalan dengan benar.
