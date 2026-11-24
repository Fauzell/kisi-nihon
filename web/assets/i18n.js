/* ==========================================================================
   KISI NIHON · bahasa antarmuka (Indonesia / 日本語 / English)
   Cara kerja: teks antarmuka berbahasa Indonesia di halaman dicocokkan dengan
   kamus di bawah, lalu diganti sesuai bahasa pilihan. Kunci localStorage: kisi-lang.
   ATURAN (spesifikasi bagian 6):
   - Hanya ANTARMUKA yang diterjemahkan. Teks Jepang yang diujikan, isi soal,
     pembahasan, dan arti kosakata TIDAK diterjemahkan (pembahasan baru ada
     dalam bahasa Indonesia).
   - Elemen dengan lang="ja" atau data-no-i18n dilewati.
   - Teks baru di halaman? Tambahkan pasangan [Indonesia, 日本語, English] ke KAMUS.
   ========================================================================== */
(function(){
  'use strict';
  var KAMUS = [
    // --- umum & navigasi ---
    ['Beranda','ホーム','Home'], ['Latihan','練習','Practice'], ['Paket','パック','Packages'], ['Modul','モジュール','Modules'], ['Profil','プロフィール','Profile'],
    ['Simulasi JFT','JFT模擬試験','JFT Mock Test'], ['Kosakata & Kanji','語彙・漢字','Vocabulary & Kanji'], ['Modul SSW','特定技能モジュール','SSW Modules'],
    ['Mulai latihan','練習を始める','Start practicing'], ['Mode gelap','ダークモード','Dark mode'], ['Mode terang','ライトモード','Light mode'],
    ['Ganti ke mode gelap','ダークモードに切り替え','Switch to dark mode'], ['Ganti ke mode terang','ライトモードに切り替え','Switch to light mode'],
    ['Mode gelap atau terang','ダーク／ライト切り替え','Dark or light mode'], ['Gelap / terang','ダーク／ライト','Dark / light'],
    ['Buka menu','メニューを開く','Open menu'], ['Tutup menu','メニューを閉じる','Close menu'], ['Menu utama','メインメニュー','Main menu'],
    ['Navigasi aplikasi','アプリのナビゲーション','App navigation'], ['KISI NIHON, beranda','KISI NIHON ホーム','KISI NIHON, home'],
    ['KISI NIHON, ke beranda','KISI NIHON ホームへ','KISI NIHON, to home'], ['KISI NIHON, kembali ke halaman utama','KISI NIHON トップページへ戻る','KISI NIHON, back to main page'],
    ['Kembali ke halaman utama','トップページへ戻る','Back to main page'], ['Kembali ke beranda','ホームへ戻る','Back to home'], ['Kembali ke menu latihan','練習メニューへ戻る','Back to practice menu'],
    ['Kembali','戻る','Back'], ['Segera hadir','近日公開','Coming soon'], ['Segera','近日','Soon'], ['segera hadir','近日公開','coming soon'],
    ['Bahasa','言語','Language'], ['Pilih bahasa','言語を選択','Choose language'],

    // --- landing page ---
    ['Lulus JFT-Basic & SSW dengan latihan yang terarah.','目標を定めた練習で、JFT-Basicと特定技能に合格しよう。','Pass JFT-Basic & SSW with focused practice.'],
    ['Soal latihan, bank kosakata, kanji, dan modul SSW semua bidang dalam satu tempat, dengan furigana dan terjemahan bahasa Indonesia di setiap pembahasan.','練習問題、語彙バンク、漢字、全分野の特定技能モジュールをひとつに。解説にはふりがなとインドネシア語訳つき。','Practice questions, a vocabulary bank, kanji, and SSW modules for every field in one place, with furigana and Indonesian translations in every explanation.'],
    ['Mulai simulasi JFT','JFT模擬試験を始める','Start the JFT mock test'], ['Lihat modul SSW','特定技能モジュールを見る','View SSW modules'],
    ['Contoh latihan kosakata','語彙練習のサンプル','Vocabulary practice sample'],
    ['Semua yang kamu butuhkan untuk persiapan ujian','試験対策に必要なものがすべてそろう','Everything you need to prepare for the exam'],
    ['Simulasi JFT-Basic A2','JFT-Basic A2 模擬試験','JFT-Basic A2 Mock Test'],
    ['Paket soal dengan format 4 bagian ujian, lengkap dengan timer dan skor akhir.','試験の4セクション形式の問題セット。タイマーと最終スコアつき。','Question sets in the 4-section exam format, with a timer and final score.'],
    ['Bank kosakata','語彙バンク','Vocabulary bank'],
    ['Kosakata per tema dengan furigana, arti bahasa Indonesia, dan contoh kalimat.','テーマ別の語彙。ふりがな、インドネシア語の意味、例文つき。','Vocabulary by theme with furigana, Indonesian meanings, and example sentences.'],
    ['Latihan kanji','漢字練習','Kanji practice'],
    ['Kenali bacaan dan arti kanji yang sering muncul di soal JFT dan SSW.','JFTや特定技能の問題によく出る漢字の読み方と意味を覚えよう。','Learn the readings and meanings of kanji that often appear in JFT and SSW questions.'],
    ['Modul SSW per bidang','分野別 特定技能モジュール','SSW modules by field'],
    ['Materi dan soal sesuai bidang kerja tokutei ginou yang kamu tuju.','目指す特定技能の分野に合わせた教材と問題。','Materials and questions for the specified skilled worker field you are aiming for.'],
    ['Latihan mengikuti 4 bagian ujian JFT-Basic','JFT-Basicの4セクションに沿った練習','Practice that follows the 4 sections of JFT-Basic'],
    ['Kerjakan per bagian untuk mengasah kelemahan, atau ambil simulasi penuh untuk merasakan ujian sesungguhnya.','セクションごとに苦手を克服するか、本番さながらの模擬試験に挑戦しよう。','Work section by section to strengthen weak points, or take a full mock test to experience the real exam.'],
    ['Coba simulasi','模擬試験を試す','Try the mock test'],
    ['Huruf & kosakata','文字と語彙','Script & vocabulary'], ['Percakapan & ungkapan','会話と表現','Conversation & expression'], ['Mendengarkan','聴解','Listening'], ['Membaca','読解','Reading'],
    ['Modul SSW untuk setiap bidang kerja','分野ごとの特定技能モジュール','SSW modules for every field'],
    ['Pilih bidangmu, pelajari istilah kerjanya, lalu uji pemahaman dengan soal latihan.','分野を選び、仕事の用語を学んで、練習問題で理解を確かめよう。','Choose your field, learn its work terms, then test yourself with practice questions.'],
    ['Lihat 15 bidang SSW','特定技能15分野を見る','See the 15 SSW fields'],
    ['15 bidang SSW yang membuka penerimaan','受け入れ中の特定技能15分野','15 SSW fields now accepting workers'],
    ['Pilih bidang tujuanmu, pelajari istilah kerjanya, lalu uji pemahaman dengan soal latihan.','目指す分野を選び、仕事の用語を学んで、練習問題で理解を確かめよう。','Choose your target field, learn its work terms, then test yourself with practice questions.'],
    ['Materi dan soal tiap bidang sedang disiapkan. Bidang','各分野の教材と問題は準備中です。','Materials and questions for each field are being prepared. The'],
    ['(restoran) tidak ditampilkan karena penerimaan barunya sedang dihentikan.','は新規受け入れ停止中のため表示していません。','(restaurant) field is not shown because new intake is currently suspended.'],
    ['Kaigo','介護','Nursing care'], ['Pengolahan makanan','飲食料品製造業','Food manufacturing'], ['Pertanian','農業','Agriculture'], ['Konstruksi','建設','Construction'], ['Kebersihan gedung','ビルクリーニング','Building cleaning'],
    ['+ bidang lainnya','+ その他の分野','+ more fields'],
    ['Siap mulai latihan hari ini?','今日から練習を始めませんか？','Ready to start practicing today?'],
    ['Buat akun dan kerjakan paket soal pertamamu sekarang.','アカウントを作って、最初の問題セットに挑戦しよう。','Create an account and try your first question set now.'],
    ['Daftar gratis','無料で登録','Sign up free'],
    ['© 2026 KISI NIHON. Situs latihan mandiri, tidak berafiliasi dengan penyelenggara ujian JFT-Basic maupun SSW.','© 2026 KISI NIHON。独立した学習サイトです。JFT-Basic・特定技能試験の実施団体とは関係ありません。','© 2026 KISI NIHON. An independent practice site, not affiliated with the organizers of the JFT-Basic or SSW exams.'],

    // --- kartu kosakata ---
    ['Apa arti kata yang digarisbawahi?','下線の語の意味はどれですか？','What does the underlined word mean?'],
    ['Bagaimana cara membaca kata yang digarisbawahi?','下線の語の読み方はどれですか？','How is the underlined word read?'],
    ['Mana kata Jepang yang artinya sesuai?','意味に合う日本語はどれですか？','Which Japanese word matches the meaning?'],
    ['Benar.','正解。','Correct.'], ['Belum tepat.','不正解。','Not quite.'],
    ['Soal lain →','次の問題 →','Next question →'],
    ['Istilah kerja','仕事用語','Work terms'],
    ['Materi latihan','練習する内容','Practice material'],
    ['Level JLPT','JLPTレベル','JLPT level'],
    ['N5 + N4 (semua)','N5＋N4（すべて）','N5 + N4 (all)'],
    ['N5 saja','N5のみ','N5 only'],
    ['N4 saja','N4のみ','N4 only'],
    ['Istilah kerja SSW','特定技能の仕事用語','SSW work terms'],
    ['kata N5 dari daftar kosakata JLPT tidak resmi.','語（N5・非公式のJLPT語彙リストより）','N5 words from an unofficial JLPT vocabulary list.'],
    ['kata N4 dari daftar kosakata JLPT tidak resmi.','語（N4・非公式のJLPT語彙リストより）','N4 words from an unofficial JLPT vocabulary list.'],
    ['istilah kerja bidang SSW ini.','語（この分野の仕事用語）','work terms for this SSW field.'],
    ['Kanji dan kosakata','漢字と語彙','Kanji and vocabulary'],
    ['Percakapan dan ungkapan','会話と表現','Conversation and expressions'],
    ['Cari nama paket','パック名で検索','Search package name'],
    ['Demo Simulasi JFT','JFT模擬試験デモ','JFT mock test demo'],
    ['Versi singkat dengan sistem yang sama: 4 sesi · 15 menit · pembahasan dan terjemahan Indonesia','同じ仕組みの短縮版：4セクション・15分・解説とインドネシア語訳つき','Short version, same system: 4 sections · 15 min · explanations and Indonesian translations'],
    ['2 paket · 12 soal · 15 menit','2パック・12問・15分','2 packages · 12 questions · 15 min'],
    ['Saran dan masukan','ご意見・ご要望','Suggestions and feedback'],
    ['Jenis saran','種類','Type'],
    ['Fitur baru','新しい機能','New feature'],
    ['Soal atau jawaban salah','問題・正解の誤り','Wrong question or answer'],
    ['Tampilan','デザイン・表示','Design'],
    ['Lainnya','その他','Other'],
    ['Saranmu','ご意見','Your suggestion'],
    ['Tulis saran, ide fitur, atau soal yang keliru.','ご意見、機能のアイデア、問題の誤りなどを書いてください。','Write a suggestion, feature idea, or a question that is wrong.'],
    ['Tulis saranmu dulu.','ご意見を入力してください。','Please write your suggestion first.'],
    ['Email (opsional)','メール（任意）','Email (optional)'],
    ['Isi jika ingin dibalas','返信が必要な場合に入力','Fill in if you want a reply'],
    ['Kirim saran','送信する','Send suggestion'],
    ['Mengirim...','送信中…','Sending...'],
    ['Terima kasih! Saranmu sudah terkirim.','ありがとうございます！ご意見を送信しました。','Thank you! Your suggestion has been sent.'],
    ['Saran belum terkirim. Periksa koneksi internet, lalu coba lagi.','送信できませんでした。インターネット接続を確認して、もう一度お試しください。','Not sent yet. Check your internet connection and try again.'],
    ['Jangan diisi','入力しないでください','Leave empty'],
    ['Akses unggulan','おすすめのコース','Featured access'],
    ['Paket Materi','教材パック','Study material pack'],
    ['Beli materi sesuai bidang SSW-mu','自分の特定技能分野の教材を購入','Buy materials for your SSW field'],
    ['Latihan kosakata N5–N4 tanpa batas harian','N5〜N4語彙練習が毎日無制限','Unlimited daily N5–N4 vocabulary practice'],
    ['Latihan istilah kerja bidang SSW yang kamu beli','購入した特定技能分野の仕事用語練習','Work-term practice for the SSW field you buy'],
    ['Latihan soal SSW untuk bidang tersebut','その分野の特定技能試験の練習問題','SSW exam practice questions for that field'],
    ['Modul belajar bidang SSW (segera hadir)','特定技能分野の学習モジュール（近日公開）','SSW field study modules (coming soon)'],
    ['Harga:','価格：','Price:'],
    ['Lihat paket materi','教材パックを見る','See material packs'],
    ['Latihan gratis hari ini sudah habis','本日の無料練習は終了しました','Free practice for today is used up'],
    ['Lihat Paket Materi','教材パックを見る','See material packs'],
    ['Istilah kerja SSW termasuk Paket Materi','特定技能の仕事用語は教材パックに含まれます','SSW work terms are part of the material pack'],
    ['Latihan istilah kerja SSW tidak punya versi gratis. Beli Paket Materi bidang ini, atau pilih N5/N4 untuk latihan gratis.','特定技能の仕事用語には無料版がありません。この分野の教材パックを購入するか、無料練習はN5/N4を選んでください。','SSW work terms have no free version. Buy the material pack for this field, or choose N5/N4 for free practice.'],
    ['Berbayar','有料','Paid'],
    ['Tulis saran atau laporkan soal yang keliru','ご意見・問題の誤りを送る','Send a suggestion or report a wrong question'],
    ['Draf untuk versi uji coba. Diperbarui 24 November 2026.','試験運用版の草案です。2026年11月24日更新。','Draft for the trial version. Updated 24 November 2026.'],
    ['Dokumen ini masih draf dan baru tersedia dalam bahasa Indonesia.','この文書は草案で、現在はインドネシア語のみです。','This document is a draft and is currently available in Indonesian only.'],
    ['Syarat penggunaan','利用規約','Terms of use'],
    ['Kebijakan privasi','プライバシーポリシー','Privacy policy'],
    ['Simulasi lengkap termasuk Akses JFT-Basic A2: Rp35.000 sekali bayar, akses selamanya. Pembelian segera hadir. Coba gratis dulu lewat Demo.','完全版の模擬試験はJFT-Basic A2アクセスに含まれます：Rp35.000、一度の支払いでずっと使える。購入は近日公開。まずは無料のデモをどうぞ。','The full mock test is part of JFT-Basic A2 access: Rp35,000, one payment, lifetime access. Purchase coming soon. Try the free Demo first.'],
    ['Coba Demo','デモを試す','Try the Demo'],
    ['Pilih paket belajar','学習パックを選ぶ','Choose a study package'],
    ['Pembelian dibuka setelah akun dan pembayaran aktif.','購入はアカウントと決済の開始後に可能になります。','Purchases open once accounts and payments are live.'],
    ['Paket 1','パック1','Package 1'],
    ['Paket 2','パック2','Package 2'],
    ['JFT + 1 bidang SSW','JFT＋特定技能1分野','JFT + 1 SSW field'],
    ['Untuk persiapan JFT-Basic A2 sekaligus ujian keterampilan satu bidang SSW.','JFT-Basic A2と特定技能1分野の技能試験をまとめて準備できます。','Prepare for JFT-Basic A2 and the skills test of one SSW field together.'],
    ['Paket Materi 1 bidang SSW pilihanmu: istilah kerja dan latihan soal SSW','好きな特定技能1分野の教材パック：仕事用語と練習問題','Material pack for 1 SSW field of your choice: work terms and practice questions'],
    ['2 bidang SSW: utama dan cadangan','特定技能2分野：メインと予備','2 SSW fields: main and backup'],
    ['Bidang cadangan berguna jika penerimaan bidang utama sedang ditutup atau kuotanya penuh.','メイン分野の受け入れが停止中・定員に達した場合に、予備の分野が役立ちます。','A backup field helps if the main field stops accepting applicants or its quota is full.'],
    ['Paket Materi bidang SSW utama: istilah kerja dan latihan soal SSW','メイン分野の教材パック：仕事用語と練習問題','Material pack for your main SSW field: work terms and practice questions'],
    ['Paket Materi bidang SSW cadangan: istilah kerja dan latihan soal SSW','予備分野の教材パック：仕事用語と練習問題','Material pack for your backup SSW field: work terms and practice questions'],
    ['Modul belajar kedua bidang (segera hadir)','両分野の学習モジュール（近日公開）','Study modules for both fields (coming soon)'],
    ['Beli paket','パックを購入','Buy package'],
    ['Pembelian paket','パック購入','Package purchase'],
    ['Tanpa akun, kamu tetap bisa mencoba gratis: Demo Simulasi JFT dan latihan kosakata N5–N4 20 soal per hari.','アカウントがなくても無料で試せます：JFT模擬試験デモと、N5〜N4語彙練習（1日20問）。','Without an account you can still try for free: the JFT mock test demo and N5–N4 vocabulary practice (20 questions a day).'],
    ['Lihat paket','パックを見る','See packages'],
    ['Tampilkan lebih sedikit','閉じる','Show less'],
    ['Mulai simulasi ujian','模擬試験を始める','Start the mock test'],
    ['Lihat daftar SSW','特定技能の分野一覧','See the SSW fields'],
    ['Simulasi JFT lengkap dan materi satu bidang SSW pilihanmu.','JFT模擬試験の完全版と、好きな特定技能1分野の教材。','The full JFT mock test plus materials for one SSW field of your choice.'],
    ['Bidang cadangan siap saat penerimaan bidang utama ditutup.','メイン分野の受け入れが止まっても、予備の分野で備えられます。','A backup field is ready if your main field stops accepting applicants.'],
    ['Gratis','無料','Free'],
    ['Coba Demo Simulasi JFT','JFT模擬試験デモを試す','Try the JFT mock test demo'],
    ['4 sesi · 12 soal · 15 menit, dengan sistem ujian yang sama.','4セクション・12問・15分。本番と同じ仕組みです。','4 sections · 12 questions · 15 min, with the same exam system.'],
    ['Latihan terarah untuk lolos JFT-Basic & ujian skill Tokutei Ginou.','JFT-Basicと特定技能の技能試験合格をめざす、的を絞った練習。','Focused practice to pass JFT-Basic and the Tokutei Ginou skills test.'],
    ['Simulasi ujian bergaya CBT, kosakata dan istilah kerja per bidang, furigana di setiap kanji, plus pembahasan berbahasa Indonesia. Untuk peserta LPK, calon pekerja SSW, dan ex‑magang yang ingin pindah bidang.','CBT形式の模擬試験、分野別の語彙と仕事用語、すべての漢字にふりがな、インドネシア語の解説。LPKの受講生、特定技能をめざす人、分野を変えたい元技能実習生に。','CBT-style mock tests, vocabulary and work terms by field, furigana on every kanji, and explanations in Indonesian. For LPK trainees, SSW candidates, and former technical interns changing fields.'],
    ['Semua bahan persiapan ujian kerja ke Jepang, dalam satu tempat','日本で働くための試験対策を、ひとつの場所で','Everything you need for Japan work exams, in one place'],
    ['Format 4 bagian seperti ujian CBT asli, timer 60 menit, dan lembar hasil. Skor latihan, bukan skor resmi.','本番のCBTと同じ4セクション形式、60分タイマー、結果通知書つき。練習用スコアで、公式スコアではありません。','The same 4-section format as the real CBT, a 60-minute timer, and a result sheet. Practice score, not an official score.'],
    ['Kosakata dasar N5–N4 dengan furigana, arti bahasa Indonesia, asal kata, dan contoh kalimat.','N5〜N4の基本語彙。ふりがな、インドネシア語の意味、語源、例文つき。','Basic N5–N4 vocabulary with furigana, Indonesian meanings, word origins, and example sentences.'],
    ['Kuasai bacaan dan arti kanji dasar yang dipakai di soal JFT-Basic dan ujian skill.','JFT-Basicと技能試験で使われる基本漢字の読みと意味を身につける。','Master the readings and meanings of basic kanji used in JFT-Basic and skills tests.'],
    ['Istilah kerja, materi, dan latihan soal ujian skill sesuai bidang Tokutei Ginou tujuanmu.','目標の特定技能分野に合わせた仕事用語、教材、技能試験の練習問題。','Work terms, materials, and skills-test practice for the Tokutei Ginou field you are aiming for.'],
    ['Ujian bahasa untuk SSW 1 (bisa juga diganti JLPT N4). Latih per bagian untuk menutup kelemahan, lalu coba simulasi penuh supaya tidak kaget di tempat tes.','特定技能1号のための日本語試験（JLPT N4でも可）。セクションごとに弱点をなくし、フル模試で本番の会場に慣れておきましょう。','The language test for SSW 1 (JLPT N4 is also accepted). Practise section by section to fix weak spots, then take a full mock test so the test centre holds no surprises.'],
    ['15 bidang Tokutei Ginou yang membuka penerimaan','受け入れ中の特定技能15分野','15 Tokutei Ginou fields now accepting workers'],
    ['Pilih bidang tujuanmu, hafalkan istilah kerjanya, lalu uji diri dengan soal latihan ujian skill (技能試験).','目標の分野を選び、仕事用語を覚えて、技能試験の練習問題で力を確かめましょう。','Pick your target field, memorise its work terms, then test yourself with skills-test (技能試験) practice questions.'],
    ['Mulai persiapan kerja ke Jepang hari ini','日本で働く準備を、今日から','Start preparing to work in Japan today'],
    ['Coba Demo Simulasi JFT dan latihan kosakata gratis, lalu pilih paket sesuai bidangmu.','JFT模擬試験デモと語彙練習を無料で試してから、自分の分野に合うパックを選びましょう。','Try the JFT mock test demo and vocabulary practice for free, then choose the package for your field.'],
    ['Latihan lolos JFT-Basic & ujian skill SSW.','JFT-Basicと特定技能の技能試験に合格する練習。','Practice to pass JFT-Basic and the SSW skills test.'],
    ['Soal mirip ujian asli, ada furigana dan pembahasan bahasa Indonesia.','本番に近い問題。ふりがなとインドネシア語の解説つき。','Questions like the real test, with furigana and explanations in Indonesian.'],
    ['Semua bahan ujian kerja ke Jepang','日本で働くための試験対策がそろう','Everything for Japan work exams'],
    ['Format CBT asli + timer. Bukan skor resmi.','本番と同じCBT形式＋タイマー。公式スコアではありません。','Real CBT format + timer. Not an official score.'],
    ['N5–N4, furigana, dan contoh kalimat.','N5〜N4、ふりがな、例文つき。','N5–N4, furigana, and example sentences.'],
    ['Bacaan dan arti kanji dasar.','基本漢字の読みと意味。','Readings and meanings of basic kanji.'],
    ['Istilah kerja dan soal per bidang.','分野別の仕事用語と問題。','Work terms and questions for each field.'],
    ['4 bagian ujian JFT-Basic','JFT-Basicの4セクション','The 4 sections of JFT-Basic'],
    ['Ujian bahasa untuk SSW 1 (atau JLPT N4).','特定技能1号の日本語試験（JLPT N4でも可）。','The language test for SSW 1 (or JLPT N4).'],
    ['15 bidang SSW yang buka penerimaan','受け入れ中の特定技能15分野','15 SSW fields now hiring'],
    ['Pilih bidang, hafalkan istilahnya, latihan soalnya.','分野を選び、用語を覚えて、問題で練習。','Pick a field, learn its terms, practise its questions.'],
    ['Mulai persiapan hari ini','今日から準備を始めよう','Start preparing today'],
    ['Coba gratis dulu, tanpa daftar.','まずは登録なしで無料体験。','Try it free first, no sign-up.'],
    ['Coba gratis','無料で試す','Try for free'],
    ['Bidang 外食業 (restoran) tidak ditampilkan: penerimaan baru sedang dihentikan.','外食業は新規受け入れ停止中のため表示していません。','The 外食業 (restaurant) field is not shown: new intake is paused.'],
    ['Soal latihan orisinal mengikuti format ujian, lengkap dengan furigana dan pembahasan.','試験形式に沿ったオリジナル練習問題。ふりがなと解説つき。','Original practice questions in the exam format, with furigana and explanations.'],
    ['Format CBT + timer. Bukan skor resmi.','CBT形式＋タイマー。公式スコアではありません。','CBT format + timer. Not an official score.'],
    ['Jangan sampai bayar ujian JFT dua kali.','JFT-Basicの受験料を二度払わないために。','Don’t pay for the JFT exam twice.'],
    ['Latihan dulu di sini: soal orisinal format CBT, ada furigana dan pembahasan.','まずはここで練習。CBT形式のオリジナル問題、ふりがなと解説つき。','Practise here first: original CBT-format questions with furigana and explanations.'],
    ['Belajar dari HP, kapan saja','スマホで、いつでも学べる','Study on your phone, anytime'],
    ['Rasakan format CBT + timer sebelum hari-H.','本番前にCBT形式とタイマーを体験。','Get used to the CBT format and timer before test day.'],
    ['N5–N4, hafal lewat asal kata dan contoh.','N5〜N4。語源と例文で覚える。','N5–N4, learned through word origins and examples.'],
    ['Kanji dasar dengan furigana.','ふりがなつきの基本漢字。','Basic kanji with furigana.'],
    ['Istilah kerja bidangmu untuk ujian skill.','技能試験に向けた、自分の分野の仕事用語。','Work terms for your field’s skills test.'],
    ['Ujian bahasa syarat SSW 1 (atau JLPT N4).','特定技能1号に必要な日本語試験（JLPT N4でも可）。','The language test required for SSW 1 (or JLPT N4).'],
    ['Pilih bidang kerjamu','働きたい分野を選ぶ','Choose your work field'],
    ['15 bidang buka penerimaan. Siapkan juga bidang cadangan.','受け入れ中は15分野。予備の分野も準備しておこう。','15 fields are hiring. Prepare a backup field too.'],
    ['Coba gratis sebelum bayar ujian','受験料を払う前に、無料で試そう','Try it free before you pay for the exam'],
    ['Demo Simulasi JFT, tanpa daftar.','JFT模擬試験デモ。登録不要。','JFT mock test demo, no sign-up.'],
    ['Coba simulasi gratis','無料で模擬試験を試す','Try a free mock test'],
    ['Khusus JFT-Basic A2, ujian bahasa syarat SSW 1.','特定技能1号に必要な日本語試験、JFT-Basic A2専用。','JFT-Basic A2 only, the language test required for SSW 1.'],
    ['Latihan dulu di sini. Soal buatan tim kami, format CBT, ada furigana dan pembahasannya.','まずはここで練習。チームが作ったCBT形式の問題、ふりがなと解説つき。','Practise here first. Questions written by our team, CBT format, with furigana and explanations.'],
    ['Belajar cukup dari HP','スマホだけで学べる','All you need is your phone'],
    ['Biar nggak kaget pas hari-H.','本番で慌てないために。','So test day holds no surprises.'],
    ['Hafal kosakata N5–N4 lewat asal katanya.','語源でN5〜N4の語彙を覚える。','Learn N5–N4 words through their origins.'],
    ['Kanji dasar, ada furigana-nya.','基本漢字、ふりがなつき。','Basic kanji, with furigana.'],
    ['Istilah kerja buat ujian skill bidangmu.','自分の分野の技能試験に出る仕事用語。','Work terms for your field’s skills test.'],
    ['Khusus JFT-Basic A2, ujian bahasa buat SSW 1.','特定技能1号のための日本語試験、JFT-Basic A2専用。','JFT-Basic A2 only, the language test for SSW 1.'],
    ['Ada 15 bidang yang lagi buka. Siapin juga bidang cadangan, ya.','受け入れ中は15分野。予備の分野も用意しておこう。','15 fields are hiring right now. Get a backup field ready too.'],
    ['Coba gratis dulu sebelum bayar ujian','受験料を払う前に、まずは無料で','Try it free before you pay for the exam'],
    ['Langsung coba Demo JFT, nggak perlu daftar.','登録なしで、すぐJFTデモを試せる。','Jump straight into the JFT demo, no sign-up needed.'],
    ['Simulasi JFT lengkap + materi 1 bidang SSW pilihanmu.','JFT模擬試験の完全版＋好きな特定技能1分野の教材。','Full JFT mock tests + materials for 1 SSW field you pick.'],
    ['Jaga-jaga kalau bidang utamamu lagi tutup.','メイン分野の受け入れが止まったときの備えに。','Just in case your main field stops hiring.'],
    ['4 sesi · 12 soal · 15 menit. Gratis, tanpa daftar.','4セクション・12問・15分。無料、登録不要。','4 sections · 12 questions · 15 min. Free, no sign-up.'],
    ['Coba gratis sekarang','今すぐ無料で試す','Try it free now'],
    ['Coba latihannya','練習を試す','Try the practice'],
    ['Masuk dan coba gratis','入って無料で試す','Go in and try it free'],
    ['Coba semua fiturnya dulu, nggak perlu daftar.','登録なしで、まずは全機能を試せる。','Try every feature first, no sign-up needed.'],
    ['Buat akun gratis dulu, ya. Setelah itu semua latihan langsung terbuka.','まずは無料でアカウントを作ろう。作るとすべての練習が使えます。','Create a free account first. Then every practice opens up.'],
    ['Mau latihan lebih banyak?','もっと練習したい？','Want more practice?'],
    ['Buat akun gratis, semua latihan langsung terbuka.','無料アカウントを作れば、すべての練習が使えます。','Create a free account and every practice opens up.'],
    ['Tonton iklan, tambah 10 soal','広告を見て10問追加','Watch an ad, get 10 more'],
    ['Iklan berhadiah','動画広告で追加','Rewarded ad'],
    ['Akses terkunci','ロック中のコース','Locked access'],
    ['Sudah punya akun?','アカウントをお持ちの方は','Already have an account?'],
    ['Paling hemat','いちばんお得','Best value'],
    ['kalau beli terpisah','（別々に買った場合）','if bought separately'],
    ['Hemat Rp15.000 (20%)','Rp15.000お得（20%）','Save Rp15,000 (20%)'],
    ['Hemat Rp10.000','Rp10.000お得','Save Rp10,000'],
    ['Sekali bayar, akses selamanya','一度の支払いで、ずっと使える','One payment, lifetime access'],
    ['Beli satuan','単品で買う','Buy individually'],
    ['Semua paket simulasi','すべての模擬試験パック','All mock test packages'],
    ['1 bidang SSW','特定技能1分野','1 SSW field'],
    ['Paket Materi per bidang','分野ごとの教材パック','Material pack per field'],
    ['Semua harga sekali bayar, akses selamanya.','すべて一度の支払いで、ずっと使えます。','All prices are one-time payments with lifetime access.'],
    ['per bidang SSW · sekali bayar, akses selamanya','特定技能1分野あたり・一度の支払いでずっと使える','per SSW field · one payment, lifetime access'],
    ['Akun gratis tetap dapat Demo Simulasi JFT dan latihan kosakata N5–N4 20 soal per hari.','無料アカウントでも、JFT模擬試験デモとN5〜N4語彙練習（1日20問）が使えます。','A free account still gets the JFT mock test demo and N5–N4 vocabulary practice (20 questions a day).'],
    ['Belajar di HP atau laptop','スマホでもパソコンでも学べる','Study on your phone or laptop'],
    ['Jembatan keledai','覚え方のヒント','Memory trick'], ['Cara mengingat','覚え方','How to remember'],
    ['Arti tiap kanji','漢字の意味','Meaning of each kanji'], ['Asal bentuk huruf','字の成り立ち','Origin of the character'],
    ['Kata serapan','外来語','Loanword'], ['Arti gabungan kanji','熟語の成り立ち','Why these kanji'], ['Contoh','例文','Example'], ['Pola ko-so-a-do','こそあど','Ko-so-a-do pattern'], ['Asal kata','語源','Word origin'],
    ['Kata ini akan muncul lagi beberapa soal lagi.','この語は数問後にもう一度出題されます。','This word will appear again in a few questions.'], ['Pilihan jawaban','選択肢','Answer choices'],
    ['kata N5–N4 dari daftar kosakata JLPT tidak resmi.','語（N5〜N4・非公式のJLPT語彙リストより）','N5–N4 words from an unofficial JLPT vocabulary list.'],

    // --- beranda ---
    ['Selamat pagi','おはようございます','Good morning'], ['Selamat siang','こんにちは','Good day'], ['Selamat sore','こんにちは','Good afternoon'], ['Selamat malam','こんばんは','Good evening'],
    [', yuk lanjut latihan hari ini.','、今日も練習を続けましょう。',', let’s keep practicing today.'],
    ['Menu utama latihan','練習メニュー','Practice menu'], ['Mulai Latihan Soal','問題練習を始める','Start practice questions'],
    ['JFT-Basic A2 & SSW per bidang','JFT-Basic A2・分野別特定技能','JFT-Basic A2 & SSW by field'], ['Bank Kosakata','語彙バンク','Vocabulary Bank'], ['Akses Modul','モジュールを開く','Open modules'],
    ['Kata hari ini','今日のことば','Word of the day'], ['Info dan promo','お知らせ','News and promos'],
    ['[Banner info / promo]','[お知らせバナー]','[News / promo banner]'], ['Gambar 1200×500 · bisa digeser (slider)','画像 1200×500・スライド表示','Image 1200×500 · swipeable slider'],
    ['Grup Belajar Saya','学習グループ','My study groups'], ['[3] grup sesuai akses kamu','利用できるグループ：[3]','[3] groups for your access'],
    ['Tutup ▲','閉じる ▲','Close ▲'], ['Buka ▼','開く ▼','Open ▼'], ['Gabung Grup Umum KISI NIHON','KISI NIHON 公開グループに参加','Join the KISI NIHON public group'],
    ['Tanya admin lewat WhatsApp','WhatsAppで管理者に質問','Ask the admin on WhatsApp'], ['Notifikasi, 2 baru','通知（新着2件）','Notifications, 2 new'],

    // --- latihan (menu) ---
    ['Akses Anda','利用できる練習','Your access'], ['Soal latihan ujian · 10 soal · 60 menit','試験練習・10問・60分','Exam practice · 10 questions · 60 min'],
    ['Simulasi ujian · 4 sesi · 60 menit','模擬試験・4セクション・60分','Mock test · 4 sections · 60 min'], ['Mulai','開始','Start'],
    ['Demo','デモ','Demo'], ['Coba tampilan ujian','試験画面を体験','Try the exam screen'], ['Kategori Lainnya','その他のカテゴリー','Other categories'],
    ['Pembersihan Gedung','ビルクリーニング','Building cleaning'], ['Manufaktur Produk Industri','工業製品製造業','Industrial products manufacturing'],
    ['Perkapalan dan Industri Maritim','造船・舶用工業','Shipbuilding and marine industry'], ['Perawatan Mobil','自動車整備','Automobile maintenance'],
    ['Penerbangan','航空','Aviation'], ['Akomodasi','宿泊','Accommodation'], ['Perikanan','漁業','Fishery'],
    ['Manufaktur Makanan dan Minuman','飲食料品製造業','Food and beverage manufacturing'], ['Angkutan Mobil','自動車運送業','Automobile transportation'],
    ['Kereta Api','鉄道','Railway'], ['Kehutanan','林業','Forestry'], ['Industri Kayu','木材産業','Wood industry'],

    // --- masuk / daftar ---
    ['Akun KISI NIHON','KISI NIHON アカウント','KISI NIHON account'], ['Masuk ke akunmu','ログイン','Log in to your account'],
    ['Lanjutkan latihan JFT-Basic A2 dan SSW dari terakhir kali kamu berhenti.','前回の続きからJFT-Basic A2と特定技能の練習を再開できます。','Continue your JFT-Basic A2 and SSW practice where you left off.'],
    ['Daftar','登録','Sign up'], ['Masuk','ログイン','Log in'], ['Pilih masuk atau daftar','ログインまたは登録','Log in or sign up'],
    ['Nama panggilan','ニックネーム','Nickname'], ['Contoh: Dadan','例：ダダン','Example: Dadan'], ['Email','メールアドレス','Email'],
    ['Tulis email yang benar, misalnya nama@email.com.','正しいメールアドレスを入力してください（例：nama@email.com）。','Enter a valid email, for example nama@email.com.'],
    ['Kata sandi','パスワード','Password'], ['Tampilkan kata sandi','パスワードを表示','Show password'], ['Sembunyikan kata sandi','パスワードを隠す','Hide password'],
    ['Minimal 8 karakter.','8文字以上。','At least 8 characters.'], ['Kata sandi minimal 8 karakter.','パスワードは8文字以上にしてください。','Password must be at least 8 characters.'],
    ['Lupa kata sandi?','パスワードをお忘れですか？','Forgot password?'], ['Lupa kata sandi','パスワード再設定','Password reset'],
    ['Buat akun','アカウント作成','Create account'], ['Buat akun baru','新規アカウント作成','Create a new account'],
    ['Daftar gratis ','無料で登録 ','Sign up free '],
    ['Gratis. Simpan progres latihan JFT-Basic A2 dan SSW di semua perangkatmu.','無料。JFT-Basic A2と特定技能の練習記録をすべての端末で保存できます。','Free. Keep your JFT-Basic A2 and SSW progress on all your devices.'],
    ['atau','または','or'], ['Lanjut dengan Google','Googleで続ける','Continue with Google'], ['Masuk dengan Google','Googleでログイン','Log in with Google'],
    ['Prototipe: halaman ini belum terhubung ke server. Data yang kamu ketik tidak dikirim atau disimpan.','プロトタイプ：このページはまだサーバーにつながっていません。入力した内容は送信・保存されません。','Prototype: this page is not connected to a server yet. What you type is not sent or saved.'],
    ['Buka dashboard admin (prototipe)','管理画面を開く（プロトタイプ）','Open admin dashboard (prototype)'],

    // --- profil ---
    ['Akun','アカウント','Account'], ['Ubah','編集','Edit'], ['Ubah profil','プロフィール編集','Edit profile'], ['[Nama]','[名前]','[Name]'],
    ['· Peserta JFT-Basic A2','・JFT-Basic A2 受験者','· JFT-Basic A2 participant'], ['Ubah email','メールアドレス変更','Change email'],
    ['[email] · Peserta JFT-Basic A2','[email]・JFT-Basic A2 受験者','[email] · JFT-Basic A2 participant'],
    ['Data untuk sertifikat','結果通知書の情報','Details for the result sheet'],
    ['Data akun','アカウント情報','Account details'],
    ['Data akun dan data untuk sertifikat Simulasi JFT.','アカウント情報とJFT模擬試験の結果通知書用の情報です。','Account details and details for the JFT mock test certificate.'],
    ['Kembali ke profil','プロフィールに戻る','Back to profile'],
    ['Untuk sertifikat (opsional)','結果通知書用（任意）','For the certificate (optional)'],
    ['Opsional','任意','Optional'],
    ['Tidak wajib diisi. Data ini hanya untuk mempercantik lembar hasil Simulasi JFT; tanpa data ini simulasi tetap bisa dikerjakan.','入力は任意です。JFT模擬試験の結果通知書の見た目を整えるためだけに使います。未入力でも模擬試験は受けられます。','Optional. These details only decorate the JFT mock test result sheet; you can take the mock test without them.'],
    ['Data profil','プロフィール情報','Profile details'],
    ['Untuk sertifikat','結果通知書用','For the certificate'],
    ['Dipakai di lembar hasil Simulasi JFT. Isi sesuai paspor.','JFT模擬試験の結果通知書に表示されます。パスポートの通り入力してください。','Shown on the JFT mock test result sheet. Fill in as on your passport.'],
    ['Nama lengkap','氏名','Full name'], ['Kewarganegaraan','国籍','Nationality'], ['Tanggal lahir','生年月日','Date of birth'], ['Jenis kelamin','性別','Sex'],
    ['Lokasi ujian','受験地','Test location'], ['Foto','写真','Photo'], ['Foto profil','プロフィール写真','Profile photo'], ['Belum diisi','未入力','Not filled'],
    ['Riwayat latihan','練習履歴','Practice history'], ['Belum ada riwayat','履歴はまだありません','No history yet'],
    ['Skor simulasi dan kosakata yang sudah kamu kuasai akan tampil di sini setelah akun tersambung ke server.','アカウントがサーバーにつながると、模擬試験のスコアと覚えた語彙がここに表示されます。','Your mock test scores and mastered vocabulary will appear here once your account is connected to the server.'],
    ['Pengaturan','設定','Settings'], ['Indonesia','インドネシア語','Indonesian'], ['Notifikasi','通知','Notifications'], ['Pilihan bahasa','言語の選択','Language choice'],
    ['Bantuan dan akun','ヘルプとアカウント','Help and account'], ['Tanya admin','管理者に質問','Ask the admin'], ['Syarat dan privasi','利用規約とプライバシー','Terms and privacy'], ['Keluar','ログアウト','Log out'],

    // --- simulasi JFT: menu & aturan ---
    ['4 sesi · 60 menit · pembahasan dan terjemahan Indonesia','4セクション・60分・解説とインドネシア語訳つき','4 sections · 60 min · explanations and Indonesian translations'],
    ['Pilih paket soal','問題パックを選ぶ','Choose a question package'], ['Cari nama paket...','パック名で検索…','Search package name...'],
    ['Lanjutkan','続ける','Continue'], ['Hapus','削除','Delete'],
    ['Paket soal gagal dimuat','問題パックを読み込めませんでした','Question package failed to load'],
    ['Periksa koneksi internet, lalu muat ulang halaman.','インターネット接続を確認して、ページを再読み込みしてください。','Check your internet connection, then reload the page.'],
    ['Daftar paket soal gagal dimuat','パック一覧を読み込めませんでした','Package list failed to load'],
    ['Buka lewat alamat web (http/https), bukan langsung dari file. Lalu muat ulang halaman.','ファイルを直接開かず、Webアドレス（http/https）から開いて再読み込みしてください。','Open it from a web address (http/https), not directly from the file. Then reload the page.'],
    ['Aturan ujian','試験のルール','Exam rules'], ['Tanpa ujian berbicara dan menulis.','スピーキングとライティングの試験はありません。','No speaking or writing tests.'],
    ['Waktu 60 menit untuk semua sesi.','全セクションで60分です。','60 minutes for all sections.'],
    ['Jawaban boleh ditinjau selama masih di sesi yang sama.','同じセクション内なら解答を見直せます。','You may review answers while still in the same section.'],
    ['Sesi yang sudah ditinggalkan tidak bisa dibuka lagi.','終了したセクションには戻れません。','Sections you have left cannot be reopened.'],
    ['Di Chōkai, soal yang sudah lewat tidak bisa dibuka lagi. Audio bisa diputar 2× per soal.','聴解では前の問題に戻れません。音声は1問につき2回まで再生できます。','In Chōkai, earlier questions cannot be reopened. Audio can be played 2× per question.'],
    ['Mulai ujian','試験開始','Start exam'],

    // --- simulasi JFT: layar ujian ---
    ['Sisa waktu','残り時間','Time left'], ['Sesi ›','次のセクション ›','Next section ›'], ['Selesai','終了','Finish'],
    ['Daftar soal','問題一覧','Question list'], ['Terjemahan','翻訳','Translation'], ['Tandai soal','問題にマーク','Flag question'],
    ['Sebelumnya','前へ','Previous'], ['Berikutnya','次へ','Next'], ['Putar audio','音声を再生','Play audio'],
    ['Sesi listening: tidak bisa kembali ke soal sebelumnya.','聴解セクション：前の問題には戻れません。','Listening section: you cannot go back to earlier questions.'],
    ['Sedang memutar…','再生中…','Playing…'], ['Kesempatan putar habis','再生回数の上限に達しました','No plays left'],
    ['Selesaikan ujian?','試験を終了しますか？','Finish the exam?'], ['Jawaban tidak bisa diubah lagi.','解答は変更できなくなります。','Answers can no longer be changed.'],
    ['Tinjau lagi','見直す','Review again'], ['Selesaikan','終了する','Finish'], ['Pindah','進む','Move on'],

    // --- simulasi JFT: hasil & tinjau ---
    ['Tinjau jawaban','解答を見直す','Review answers'], ['Simpan hasil','結果を保存','Save result'], ['Menyimpan…','保存中…','Saving…'],
    ['Gagal menyimpan','保存に失敗しました','Save failed'], ['Gagal: tidak ada internet','失敗：インターネットに接続されていません','Failed: no internet'],
    ['Kembali ke hasil','結果へ戻る','Back to results'], ['Semua soal','すべての問題','All questions'], ['Salah & kosong saja','不正解と未解答のみ','Wrong & blank only'],
    ['Tampilkan','表示','Show'], ['Ulangi','もう一度','Retry'], ['Pilih paket soal ','問題パックを選ぶ ','Choose a question package '],
    ['Benar','正解','Correct'], ['Salah','不正解','Wrong'], ['Tidak dijawab','未解答','Not answered'],
    ['Jawaban kamu','あなたの解答','Your answer'], ['Jawaban kamu · benar','あなたの解答・正解','Your answer · correct'], ['Jawaban benar','正しい答え','Correct answer'],
    ['Pembahasan','解説','Explanation'], ['Petunjuk dan arti','指示と意味','Instructions and meaning'], ['Tata bahasa ·','文法 ·','Grammar ·'],
    ['Langkah 1 dari 2 · Coba jawab lagi tanpa melihat pembahasan','ステップ1/2・解説を見ずにもう一度答える','Step 1 of 2 · Try again without looking at the explanation'],
    ['Langkah 2 dari 2 · Pahami alasannya','ステップ2/2・理由を理解する','Step 2 of 2 · Understand why'],
    ['Lihat terjemahan','翻訳を見る','Show translation'], ['Lihat petunjuk dan arti','指示と意味を見る','Show instructions and meaning'],
    ['✓ Benar, kali ini kamu ingat.','✓ 正解。今回は思い出せました。','✓ Correct, you remembered this time.'],
    ['Saat ujian soal ini tidak kamu jawab.','試験ではこの問題に解答していませんでした。','You did not answer this question in the exam.'],
    ['Masih bingung, ulangi nanti','まだ不安：あとでもう一度','Still unsure, repeat later'], ['Paham, lanjut →','理解した、次へ →','Got it, next →'],
    ['Tutup, kembali ke tinjau jawaban','閉じて見直し画面へ戻る','Close, back to review'], ['Kembali ke tinjau jawaban','見直し画面へ戻る','Back to review'],
    ['Semua soal yang salah sudah kamu pelajari','間違えた問題をすべて復習しました','You have studied all the questions you missed'],
    ['Ulangi dari awal','最初からやり直す','Start over'],
    ['Latihan Kosakata N5 sampai N4','語彙練習 N5〜N4','Vocabulary practice N5–N4']
  ];
  /* Teks yang mengandung angka/nama: [pola, 日本語, English] ($1, $2 ... = bagian yang ditangkap) */
  var POLA = [
    [/^(\d+) soal$/, '$1問', '$1 questions'],
    [/^\+ (\d+) bidang lainnya$/, '+ ほか$1分野', '+ $1 more fields'],
    [/^\+ (\d+) bidang lain segera hadir$/, '+ ほか$1分野（近日公開）', '+ $1 more fields coming soon'],
    [/^(\d+) sesi · (\d+) soal · (\d+) menit$/, '$1セクション・$2問・$3分', '$1 sections · $2 questions · $3 min'],
    [/^(\d+) dari (\d+) dipahami · Sesi (\d+), soal (\d+)$/, '$2問中$1問 理解済み・セクション$3 第$4問', '$1 of $2 understood · Section $3, question $4'],
    [/^(\d+)\/(\d+) benar$/, '$1/$2 正解', '$1/$2 correct'],
    [/^Pelajari (\d+) soal yang salah, satu per satu$/, '間違えた$1問を1問ずつ復習する', 'Study the $1 missed questions one at a time'],
    [/^Soal (\d+) dari (\d+)$/, '第$1問（全$2問）', 'Question $1 of $2'],
    [/^benar dari (\d+) soal$/, '問正解（全$1問）', 'correct out of $1'],
    [/^Waktu (\d+) menit untuk semua sesi\.$/, '全セクションで$1分です。', '$1 minutes for all sections.'],
    [/^(\d+) soal · (\d+) menit$/, '$1問・$2分', '$1 questions · $2 min'],
    [/^Sisa latihan gratis hari ini: (\d+) dari (\d+) soal$/, '本日の無料練習：残り$1問（全$2問）', 'Free practice left today: $1 of $2 questions'],
    [/^Kamu sudah menjawab (\d+) soal hari ini\. Latihan gratis dibuka lagi besok, atau latihan tanpa batas dengan Paket Materi\.$/, '本日はすでに$1問解答しました。無料練習は明日また使えます。教材パックなら無制限で練習できます。', 'You have answered $1 questions today. Free practice opens again tomorrow, or practice without limits with a material pack.'],
    [/^Paket (.+) berbayar$/, 'パック「$1」は有料です', 'Package $1 is paid'],
    [/^(\d+) soal · Berbayar$/, '$1問・有料', '$1 questions · Paid'],
    [/^Promo (\d+)$/, 'お知らせ $1', 'Offer $1'],
    [/^(\d+) dari (\d+)$/, '$1 / $2', '$1 of $2'],
    [/^(\d+) paket · ([\d–]+) soal\/paket · (\d+) menit$/, '$1パック・1パック$2問・$3分', '$1 packages · $2 questions each · $3 min'],
    [/^Soal: (\d+)\/(\d+)$/, '問題：$1/$2', 'Question: $1/$2'],
    [/^Sesi (\d+)\/(\d+) · (.+)$/, 'セクション $1/$2・$3', 'Section $1/$2 · $3'],
    [/^Sesi (\d+) · (.+)$/, 'セクション$1・$2', 'Section $1 · $2'],
    [/^Pindah ke Sesi (\d+)\?$/, 'セクション$1に進みますか？', 'Move to Section $1?'],
    [/^Sesi (\d+) tidak bisa dibuka lagi\.$/, 'セクション$1には戻れなくなります。', 'Section $1 cannot be reopened.'],
    [/^Terjawab (\d+)\/(\d+) · (\d+) kosong$/, '解答済み $1/$2・未解答 $3', 'Answered $1/$2 · $3 blank'],
    [/^Terjawab (\d+)\/(\d+)$/, '解答済み $1/$2', 'Answered $1/$2'],
    [/^Tes: (.+)$/, 'テスト：$1', 'Test: $1'],
    [/^Simulasi (.+) belum selesai$/, '$1の模擬試験が途中です', '$1 mock test not finished'],
    [/^Sesi (\d+) · soal (\d+)$/, 'セクション$1・第$2問', 'Section $1 · question $2'],
    [/^Tekan ▶ \(maks\. (\d+)× per soal\) · audio contoh, rekaman menyusul$/, '▶を押してください（1問につき$1回まで）・サンプル音声（録音は準備中）', 'Press ▶ (max $1× per question) · sample audio, recording coming soon'],
    [/^Tekan ▶ \(maks\. (\d+)× per soal\)$/, '▶を押してください（1問につき$1回まで）', 'Press ▶ (max $1× per question)'],
    [/^(\d+) soal dipahami · (\d+) kali diulang karena masih bingung\.$/, '$1問を理解・不安のため$2回くり返し。', '$1 questions understood · repeated $2 times because still unsure.'],
    [/^✗ Belum tepat\. Jawaban benar: ([A-D])\.$/, '✗ 不正解。正しい答え：$1', '✗ Not quite. Correct answer: $1.'],
    [/^(\d+) soal dipahami\.$/, '$1問を理解しました。', '$1 questions understood.'],
    [/^(Benar|Belum tepat)\. (.+)$/, function(m, a, b){ return tr(a + '.') + ' ' + tr(b); }],
    [/^(.+): segera hadir$/, function(m, a){ return tr(a) + (KN.lang === 'ja' ? '：' : ': ') + tr('segera hadir'); }]
  ];
  var IDX = { ja: 1, en: 2 }, MAP = {};
  KAMUS.forEach(function(r){ MAP[r[0]] = r; });
  var lang = 'id';
  try { var s = localStorage.getItem('kisi-lang'); if (s === 'ja' || s === 'en') lang = s; } catch(e){}

  function tr(s){
    if (lang === 'id') return s;
    var r = MAP[s]; if (r) return r[IDX[lang]];
    for (var i = 0; i < POLA.length; i++){
      var p = POLA[i], m = s.match(p[0]);
      if (!m) continue;
      if (typeof p[1] === 'function') return p[1].apply(null, m);
      return (lang === 'ja' ? p[1] : p[2]).replace(/\$(\d)/g, function(_, n){ return m[+n]; });
    }
    return null;
  }
  var ORIG = new WeakMap(), ATTRS = ['aria-label', 'placeholder', 'title'];
  function skip(el){ return !el || el.closest('script,style,svg,[data-no-i18n],[lang="ja"]:not(html)'); }
  /* Simpan teks asli + teks yang ditampilkan. Kalau halaman sendiri mengganti teksnya
     (nilai sekarang ≠ yang terakhir kita tampilkan), nilai baru itu jadi teks asli. */
  function doText(n){
    if (skip(n.parentElement)) return;
    var rec = ORIG.get(n), cur = n.nodeValue;
    if (!rec && lang === 'id') return;
    var base = rec && cur === rec.shown ? rec.o : cur;
    var core = base.trim(); if (!core) return;
    var out = lang === 'id' ? null : tr(core);
    var shown = out == null ? base : base.replace(core, out);
    ORIG.set(n, { o: base, shown: shown });
    if (cur !== shown) n.nodeValue = shown;
  }
  function doAttrs(el){
    if (skip(el)) return;
    ATTRS.forEach(function(a){
      if (!el.hasAttribute(a)) return;
      var ko = 'data-i18n-' + a, ks = ko + '-s', cur = el.getAttribute(a);
      var o = el.getAttribute(ko), sh = el.getAttribute(ks);
      if (o == null && lang === 'id') return;
      var base = o != null && cur === sh ? o : cur;
      var out = lang === 'id' ? null : tr(base.trim());
      var shown = out == null ? base : out;
      el.setAttribute(ko, base); el.setAttribute(ks, shown);
      if (cur !== shown) el.setAttribute(a, shown);
    });
  }
  function walk(root){
    if (root.nodeType === 3){ doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    root.querySelectorAll('[aria-label],[placeholder],[title]').forEach(doAttrs);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) doText(n);
  }
  var busy = false;
  var mo = new MutationObserver(function(list){
    if (busy) return; busy = true;
    try {
      list.forEach(function(m){
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    } finally { busy = false; }
  });
  function paintSelects(){ document.querySelectorAll('select[data-lang-select]').forEach(function(s){ s.value = lang; }); }
  function set(l){
    lang = (l === 'ja' || l === 'en') ? l : 'id';
    try { localStorage.setItem('kisi-lang', lang); } catch(e){}
    document.documentElement.setAttribute('lang', lang);
    busy = true; try { walk(document.body); } finally { busy = false; }
    paintSelects();
    document.dispatchEvent(new CustomEvent('kisi:lang', { detail: lang }));
  }
  function start(){
    document.documentElement.setAttribute('lang', lang);
    if (lang !== 'id'){ busy = true; try { walk(document.body); } finally { busy = false; } }
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    document.addEventListener('change', function(e){ var s = e.target.closest && e.target.closest('select[data-lang-select]'); if (s) set(s.value); });
    paintSelects();
  }
  window.KN = { get lang(){ return lang; }, t: function(s){ var o = tr(s); return o == null ? s : o; }, set: set };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
