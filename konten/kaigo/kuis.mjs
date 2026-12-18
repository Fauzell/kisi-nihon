/* Kuis pilihan ganda per bab (satu soal per subab, urut sama dengan subab di bab-*.mjs).
   Format: q (soal), pil (4 pilihan), kunci (indeks 0-3), why (alasan). Soal ditulis sendiri dari isi subab. PERLU DICEK. */
export default {
  A1: [
    { q: 'Apa dasar dari semua dukungan perawatan lansia?', pil: ['Kemudahan bagi staf', 'Martabat manusia', 'Kecepatan kerja', 'Aturan tempat kerja'], kunci: 1, why: 'Martabat manusia adalah dasar dari semua dukungan.' },
    { q: 'Siapa pelaku utama dalam kehidupan pengguna?', pil: ['Staf perawat', 'Keluarga', 'Dokter', 'Pengguna sendiri'], kunci: 3, why: 'Pengguna bertanggung jawab atas hidupnya sendiri.' },
    { q: 'Apa arti QOL?', pil: ['Kualitas hidup', 'Kuantitas obat', 'Kecepatan pelayanan', 'Kualitas makanan'], kunci: 0, why: 'QOL adalah kualitas hidup, termasuk rasa puas dan bahagia.' },
    { q: 'Apa arti normalisasi?', pil: ['Penyandang disabilitas dibedakan dari orang lain', 'Penyandang disabilitas hidup normal tanpa prasangka', 'Penyandang disabilitas tinggal terpisah', 'Penyandang disabilitas dibatasi aktivitasnya'], kunci: 1, why: 'Normalisasi berarti hidup normal tanpa prasangka dan dengan hak asasi yang dilindungi.' },
    { q: 'Apa arti kemandirian dalam perawatan lansia?', pil: ['Pengguna tidak perlu bantuan sama sekali', 'Staf memutuskan semua hal', 'Pengguna membuat keputusan sendiri', 'Pengguna hanya menerima perintah'], kunci: 2, why: 'Kemandirian berarti pengguna memilih cara hidupnya sendiri.' },
    { q: 'Dukungan kemandirian harus disesuaikan dengan apa?', pil: ['Keinginan staf', 'Kemampuan pengguna', 'Jadwal fasilitas', 'Kebiasaan keluarga saja'], kunci: 1, why: 'Dukungan mengikuti kemampuan pengguna.' },
    { q: 'Bagaimana kehidupan pengguna sebaiknya dipahami?', pil: ['Disamakan dengan semua orang', 'Dipahami cara hidup dan ritmenya', 'Diikuti kebiasaan staf', 'Diabaikan kegiatan hariannya'], kunci: 1, why: 'Cara hidup dan ritme tiap orang berbeda.' }
  ],
  A2: [
    { q: 'Apa yang harus dicegah staf pada kondisi pengguna?', pil: ['Pemeriksaan rutin', 'Memburuknya kondisi perawatan', 'Komunikasi dengan keluarga', 'Pencatatan kegiatan'], kunci: 1, why: 'Dukungan harian bertujuan agar kondisi pengguna tidak bertambah buruk.' },
    { q: 'Mengapa privasi pengguna saat mandi harus dihormati?', pil: ['Agar pengguna tidak merasa malu', 'Agar pekerjaan lebih cepat', 'Agar pengguna tidak perlu dibantu', 'Agar staf tidak perlu hadir'], kunci: 0, why: 'Pengguna memperlihatkan kulitnya, jadi harus dijaga agar tidak malu.' },
    { q: 'Kapan informasi pribadi pengguna boleh dibagikan kepada orang lain?', pil: ['Ketika staf merasa perlu', 'Ketika pengguna sudah menyetujuinya', 'Ketika keluarga bertanya', 'Ketika sudah ada di media sosial'], kunci: 1, why: 'Informasi pribadi hanya dibagikan dengan persetujuan pengguna.' },
    { q: 'Pembatasan fisik adalah tindakan yang?', pil: ['Membantu pengguna berjalan', 'Merampas kebebasan pengguna', 'Memberi pelindung saat jatuh', 'Memberi obat'], kunci: 1, why: 'Pembatasan fisik merampas kebebasan pengguna dan dilarang.' },
    { q: 'Pengabaian perawatan lansia termasuk jenis?', pil: ['Kekerasan fisik', 'Kekerasan psikis', 'Kekerasan ekonomi', 'Kekerasan (neglect)'], kunci: 3, why: 'Pengabaian (neglect) adalah salah satu dari lima jenis kekerasan.' },
    { q: 'Dalam kerja sama tim, tindakan medis dilakukan oleh?', pil: ['Semua staf', 'Dokter dan perawat', 'Pengguna sendiri', 'Terapis'], kunci: 1, why: 'Perawatan medis dilakukan dokter dan perawat, sementara tiap profesi membantu sesuai bidangnya.' },
    { q: 'Layanan kunjungan perawatan lansia dilakukan di mana?', pil: ['Di fasilitas', 'Di rumah pengguna', 'Di rumah sakit', 'Di pusat kota'], kunci: 1, why: 'Layanan kunjungan dilakukan di rumah pengguna.' },
    { q: 'Urutan tahap perawatan lansia yang benar adalah?', pil: ['Penilaian, penyusunan rencana, pelaksanaan, evaluasi', 'Pelaksanaan, rencana, penilaian, evaluasi', 'Evaluasi, penilaian, rencana, pelaksanaan', 'Rencana, evaluasi, penilaian, pelaksanaan'], kunci: 0, why: 'Ada empat tahap, dimulai dari penilaian.' }
  ],
  A3: [
    { q: 'Apa yang dilakukan staf dalam observasi?', pil: ['Mengamati dan mencatat kondisi pengguna', 'Menunggu pengguna memanggil', 'Menghindari pengguna', 'Mengganti jadwal'], kunci: 0, why: 'Observasi berarti mengamati dengan cermat dan mencatat hasilnya.' },
    { q: 'Pencegahan jatuh dilakukan dengan cara?', pil: ['Memeriksa alat bantu sebelum dipakai', 'Membiarkan pengguna berjalan sendiri', 'Melepas alas kaki', 'Menutup pintu kamar'], kunci: 0, why: 'Alat bantu harus diperiksa sebelum dipakai agar tidak menyebabkan jatuh.' },
    { q: 'Manajemen risiko dimulai dengan apa?', pil: ['Menyalahkan staf', 'Memprediksi bahaya sebelum terjadi', 'Menunggu kecelakaan', 'Mencatat hanya kecelakaan besar'], kunci: 1, why: 'Bahaya diprediksi dan dicegah sebelum terjadi.' },
    { q: 'Tiga unsur penyakit menular adalah?', pil: ['Sumber infeksi, jalur infeksi, dan inang', 'Obat, dokter, dan rumah sakit', 'Demam, batuk, dan muntah', 'Usia, jenis kelamin, dan pekerjaan'], kunci: 0, why: 'Penyakit menular terjadi bila sumber, jalur, dan inang bertemu.' },
    { q: 'Cairan tubuh pengguna sebaiknya dianggap?', pil: ['Tidak berisiko', 'Berisiko infeksi', 'Selalu bersih', 'Hanya perlu dicatat'], kunci: 1, why: 'Kewaspadaan standar menganggap semua cairan tubuh berisiko infeksi.' },
    { q: 'Saat memindahkan pengguna, staf sebaiknya?', pil: ['Menarik pengguna dengan tangan saja', 'Mendekatkan pusat berat ke pengguna dan memakai otot besar', 'Berdiri jauh dari pengguna', 'Menahan napas sambil mengangkat'], kunci: 1, why: 'Mekanika tubuh melindungi punggung staf.' },
    { q: 'Kepada siapa kecemasan staf sebaiknya dibicarakan?', pil: ['Pengguna', 'Rekan kerja', 'Keluarga pengguna', 'Tidak perlu dibicarakan'], kunci: 1, why: 'Kecemasan dibicarakan dengan rekan kerja agar kesehatan mental terjaga.' }
  ],
  B1: [
    { q: 'Apa yang dilakukan staf untuk mendorong semangat pengguna?', pil: ['Melakukan semua hal untuk pengguna', 'Mendorong pengguna melakukan sendiri', 'Menghindari pengguna', 'Membiarkan pengguna diam'], kunci: 1, why: 'Semangat didorong dengan mendukung pengguna melakukan sendiri.' },
    { q: 'Kebutuhan apa yang harus dipenuhi lebih dulu?', pil: ['Aktualisasi diri', 'Kebutuhan dasar', 'Kebutuhan sosial', 'Hiburan'], kunci: 1, why: 'Kebutuhan dasar harus terpenuhi sebelum kebutuhan lain.' },
    { q: 'Tanda bahaya yang perlu diwaspadai pada tanda-tanda vital adalah?', pil: ['Sianosis', 'Berkeringat sedikit', 'Berjalan santai', 'Tidur cukup'], kunci: 0, why: 'Sianosis (kebiruan) adalah tanda bahaya.' },
    { q: 'Saraf otonom bekerja?', pil: ['Dengan disadari', 'Tanpa disadari', 'Hanya saat tidur', 'Hanya saat berbicara'], kunci: 1, why: 'Saraf otonom bekerja tanpa disadari.' },
    { q: 'Agar ritme harian terjaga, pengguna dianjurkan?', pil: ['Tidur siang panjang', 'Terkena cahaya pagi', 'Berada di kamar gelap siang hari', 'Tidak bergerak'], kunci: 1, why: 'Cahaya pagi membantu menjaga ritme harian.' }
  ],
  B2: [
    { q: 'Bagaimana lansia sebaiknya dirawat?', pil: ['Sama untuk semua', 'Sesuai kondisi masing-masing', 'Dengan aktivitas dibatasi', 'Dengan pola yang sama'], kunci: 1, why: 'Setiap lansia berbeda dan dirawat sesuai kondisinya.' },
    { q: 'Cara mencegah dehidrasi pada lansia?', pil: ['Memberi cairan cukup dan memantaunya', 'Membatasi minum', 'Hanya memberi makanan', 'Membiarkan pengguna tidur lama'], kunci: 0, why: 'Cairan yang cukup dan pemantauan mencegah dehidrasi.' },
    { q: 'Agar tidak terjadi aspirasi, pengguna sebaiknya?', pil: ['Berbaring setelah makan', 'Duduk setelah makan', 'Makan sambil berjalan', 'Minum banyak air saat makan'], kunci: 1, why: 'Duduk setelah makan mencegah aspirasi.' },
    { q: 'Disabilitas sebaiknya dipandang dari?', pil: ['Kekurangannya saja', 'Kemampuan pengguna', 'Usianya saja', 'Jenis obatnya'], kunci: 1, why: 'Disabilitas dipandang dari sisi kemampuan, tidak hanya kekurangan.' },
    { q: 'Saat menghadapi pengguna demensia, staf sebaiknya?', pil: ['Mengkritik setiap perkataan', 'Menerima perkataan tanpa mengkritik', 'Memaksa pengguna mengingat', 'Mengabaikan perasaannya'], kunci: 1, why: 'Perkataan pengguna diterima tanpa dikritik.' }
  ],
  C1: [
    { q: 'Komunikasi non-verbal memakai?', pil: ['Bahasa lisan', 'Gerak tubuh dan ekspresi', 'Tulisan saja', 'Kata-kata sopan'], kunci: 1, why: 'Komunikasi non-verbal memakai gerak tubuh dan ekspresi.' },
    { q: 'Berempati berarti?', pil: ['Menyuruh pengguna diam', 'Menempatkan diri pada posisi pengguna', 'Menghakimi pendapat pengguna', 'Mengabaikan perasaan pengguna'], kunci: 1, why: 'Berempati berarti memahami dari sudut pandang pengguna.' }
  ],
  C2: [
    { q: 'Menghormati nilai pengguna berarti?', pil: ['Memaksakan nilai staf', 'Menghargai pemikiran pengguna', 'Mengabaikan cara bicaranya', 'Mengubah kebiasaannya'], kunci: 1, why: 'Nilai dan pemikiran pengguna dihargai.' },
    { q: 'Pertanyaan yang sebaiknya dihindari adalah?', pil: ['Pertanyaan terbuka', 'Pertanyaan mengapa yang terus-menerus', 'Pertanyaan tertutup', 'Pertanyaan sederhana'], kunci: 1, why: 'Pertanyaan mengapa berulang bisa membuat pengguna tertekan.' },
    { q: 'Saat berbicara dengan pengguna, staf sebaiknya?', pil: ['Menyilangkan tangan', 'Melakukan kontak mata dan bicara pelan', 'Berdiri membelakangi pengguna', 'Berbicara dari jauh'], kunci: 1, why: 'Kontak mata dan bicara pelan membuat komunikasi lebih jelas.' },
    { q: 'Staf membantu pengambilan keputusan dengan?', pil: ['Memilih untuk pengguna', 'Menunjukkan pilihan beserta kelebihannya', 'Menyembunyikan pilihan', 'Memaksa pengguna memilih'], kunci: 1, why: 'Pilihan dan kelebihan-kekurangannya dijelaskan, lalu keputusan dihormati.' },
    { q: 'Untuk pengguna yang sulit melihat atau mendengar, staf sebaiknya?', pil: ['Berbicara dari belakang dengan keras', 'Memanggil nama, memperkenalkan diri, dan bicara dari depan', 'Tidak perlu menyapa', 'Hanya menulis di kertas'], kunci: 1, why: 'Sapaan, posisi di depan, dan bicara pelan membantu pengguna.' },
    { q: 'Untuk pengguna afasia, staf sebaiknya?', pil: ['Memakai kalimat panjang', 'Memakai kalimat singkat dan gambar', 'Berbicara sambil berjalan', 'Memotong pembicaraannya'], kunci: 1, why: 'Kalimat singkat dan gambar memudahkan pengguna afasia.' }
  ],
  C3: [
    { q: 'Informasi pengguna dibagikan dalam tim melalui?', pil: ['Gosip', 'Catatan dan rapat', 'Media sosial', 'Percakapan di luar kerja'], kunci: 1, why: 'Informasi dibagikan lewat catatan dan rapat.' },
    { q: 'Catatan sebaiknya ditulis?', pil: ['Beberapa hari kemudian', 'Pada hari yang sama, dengan tanggal dan waktu', 'Tanpa tanggal', 'Menurut ingatan'], kunci: 1, why: 'Catatan ditulis di hari yang sama dengan tanggal dan waktu.' },
    { q: 'Apakah informasi pribadi pengguna boleh dibicarakan di luar tempat kerja?', pil: ['Boleh jika sudah akrab', 'Tidak boleh', 'Boleh jika keluarga bertanya', 'Boleh jika nama tidak disebut'], kunci: 1, why: 'Informasi pribadi pengguna dijaga kerahasiaannya.' }
  ],
  D1: [
    { q: 'ADL adalah?', pil: ['Aktivitas dasar kehidupan sehari-hari', 'Aktivitas di masyarakat saja', 'Alat bantu jalan', 'Jenis posisi tidur'], kunci: 0, why: 'ADL mencakup gerak dasar kehidupan sehari-hari.' },
    { q: 'Posisi tubuh dasar yang termasuk adalah?', pil: ['Berdiri, duduk, dan rekumben', 'Berlari, melompat, dan merangkak', 'Tengkurap dan jongkok saja', 'Berjalan dan berlari'], kunci: 0, why: 'Posisi dasar adalah berdiri, duduk, dan rekumben.' },
    { q: 'Untuk mencegah dekubitus, yang dilakukan?', pil: ['Mengubah posisi secara berkala', 'Membiarkan pengguna diam', 'Menutup kulit dengan selimut tebal', 'Memijat keras'], kunci: 0, why: 'Dekubitus dicegah dengan mengubah posisi berkala.' },
    { q: 'Sebelum membantu pengguna bangkit, staf sebaiknya?', pil: ['Langsung menarik pengguna', 'Memeriksa kondisi, menjelaskan, dan minta persetujuan', 'Menyuruh pengguna sendiri', 'Mengabaikan kondisinya'], kunci: 1, why: 'Kondisi diperiksa dan persetujuan diminta lebih dulu.' },
    { q: 'Saat berjalan di tangga atau lereng, staf sebaiknya?', pil: ['Menjelaskan dulu dan mengatur posisi diri', 'Melepas pegangan pengguna', 'Berjalan di depan pengguna', 'Mempercepat langkah'], kunci: 0, why: 'Penjelasan dan posisi staf yang tepat membuat pengguna aman.' }
  ],
  D2: [
    { q: 'Makan penting untuk?', pil: ['Gizi dan ritme hidup', 'Hiburan saja', 'Mengurangi aktivitas', 'Menambah waktu tidur'], kunci: 0, why: 'Makan penting untuk gizi dan ritme hidup.' },
    { q: 'Saat makan, dagu pengguna sebaiknya?', pil: ['Naik ke atas', 'Tidak naik', 'Menempel rapat di dada', 'Miring ke samping'], kunci: 1, why: 'Postur dagu yang tidak naik membantu menelan dengan aman.' },
    { q: 'Setelah makan, pengguna sebaiknya?', pil: ['Langsung tidur', 'Tetap duduk sekitar 30 menit', 'Berjalan jauh', 'Berbaring telentang'], kunci: 1, why: 'Pengguna tetap duduk sekitar 30 menit setelah makan.' }
  ],
  D3: [
    { q: 'Jumlah urine normal per hari sekitar?', pil: ['100–200 ml', '1000–1500 ml', '5000–6000 ml', 'Tidak ada batasan'], kunci: 1, why: 'Urine normal sekitar 1000–1500 ml per hari.' },
    { q: 'Diare akut sebaiknya?', pil: ['Dibiarkan saja', 'Dicegah dehidrasi dan dilaporkan', 'Diberi obat sendiri tanpa lapor', 'Makanannya ditahan'], kunci: 1, why: 'Dehidrasi dicegah dan diare akut dilaporkan.' },
    { q: 'Saat membantu ekskresi, staf sebaiknya?', pil: ['Menjaga martabat dan privasi', 'Membiarkan pengguna dilihat orang lain', 'Mengabaikan kebersihan', 'Berbicara keras'], kunci: 0, why: 'Martabat dan privasi pengguna selalu dijaga.' }
  ],
  D4: [
    { q: 'Merapikan diri menunjukkan?', pil: ['Kebiasaan yang tidak penting', 'Jati diri pengguna', 'Kewajiban staf saja', 'Hal yang tidak perlu dibantu'], kunci: 1, why: 'Merapikan diri menunjukkan jati diri pengguna.' },
    { q: 'Saat memakaikan baju pada pengguna yang sisi tubuhnya sakit, yang dilakukan?', pil: ['Lepas dari sisi sakit dan pakai dari sisi sehat', 'Lepas dari sisi sehat dan pakai dari sisi sakit', 'Lepas dan pakai dari sisi sehat saja', 'Pakai dari sisi sehat dulu'], kunci: 1, why: 'Baju dilepas dari sisi sehat dan dipakai dari sisi sakit.' },
    { q: 'Gigi palsu sebaiknya disimpan?', pil: ['Di udara terbuka', 'Dalam air', 'Di saku baju', 'Di tempat panas'], kunci: 1, why: 'Gigi palsu disimpan dalam air agar tidak kering dan rusak.' }
  ],
  D5: [
    { q: 'Mandi bermanfaat untuk?', pil: ['Menyegarkan dan memperbaiki sirkulasi', 'Menambah berat badan', 'Mengurangi waktu tidur', 'Mengganti pakaian'], kunci: 0, why: 'Mandi menyegarkan dan membantu sirkulasi.' },
    { q: 'Sebelum mandi, staf sebaiknya?', pil: ['Membiarkan air dingin', 'Mengatur suhu ruangan dan air hangat', 'Mandi saat perut kosong', 'Menyuruh mandi tanpa persiapan'], kunci: 1, why: 'Suhu ruangan dan air hangat disiapkan lebih dulu.' },
    { q: 'Mandi seka dimulai dari?', pil: ['Kaki', 'Wajah', 'Punggung', 'Tangan'], kunci: 1, why: 'Mandi seka dimulai dari wajah.' }
  ],
  D6: [
    { q: 'Sebelum membuang barang pengguna, staf sebaiknya?', pil: ['Langsung membuangnya', 'Bertanya dulu kepada pengguna', 'Meminta keluarga memutuskan', 'Membuangnya saat pengguna tidur'], kunci: 1, why: 'Pengguna ditanya dulu sebelum barangnya dibuang.' },
    { q: 'Pakaian yang terkena penyakit menular sebaiknya?', pil: ['Dicuci bersama pakaian lain', 'Dicuci terpisah', 'Dibuang tanpa dicuci', 'Dijemur di ruang umum'], kunci: 1, why: 'Pakaian yang terkena penyakit menular dicuci terpisah.' }
  ]
};
