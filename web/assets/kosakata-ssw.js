/* ==========================================================================
   KISI NIHON · istilah kerja per bidang SSW untuk kartu Latihan kosakata.
   Format per kata: [tulisan, bacaan, arti, alasan/asal kata, contoh kalimat|terjemahan]
   - tulisan kosong ("") jika kata ditulis dengan kana saja.
   - Furigana di contoh: 漢字{かんじ}.
   Baru bidang 介護. Bidang lain menyusul.
   PERLU DICEK oleh pemilik / pemeriksa bahasa Jepang (istilah, bacaan, arti, contoh).
   ========================================================================== */
var VK_SSWDATA = {
"介護": [
["介護","かいご","perawatan (lansia / penyandang disabilitas)","介 (membantu, perantara) + 護 (melindungi): membantu dan menjaga orang yang butuh bantuan sehari-hari.","祖母{そぼ}の介護{かいご}をしています。|Saya merawat nenek."],
["介護福祉士","かいごふくしし","pekerja perawatan bersertifikat nasional","介護 (perawatan) + 福祉 (kesejahteraan) + 士 (ahli): ahli perawatan dan kesejahteraan.","介護福祉士{かいごふくしし}の資格{しかく}を取{と}りたいです。|Saya ingin mendapat sertifikasi pekerja perawatan."],
["利用者","りようしゃ","pengguna layanan (lansia yang dirawat)","利用 (memakai) + 者 (orang): orang yang memakai layanan perawatan.","利用者{りようしゃ}さんに声{こえ}をかけます。|Saya menyapa pengguna layanan."],
["施設","しせつ","fasilitas (panti perawatan)","施 (menyediakan) + 設 (mendirikan): tempat yang didirikan untuk melayani orang.","この施設{しせつ}には50人{にん}の利用者{りようしゃ}がいます。|Di fasilitas ini ada 50 pengguna layanan."],
["職員","しょくいん","staf, pegawai","職 (pekerjaan) + 員 (anggota): anggota yang bekerja di suatu tempat.","職員{しょくいん}は朝{あさ}8時{じ}に集{あつ}まります。|Staf berkumpul pukul 8 pagi."],
["介助","かいじょ","membantu (gerakan atau kegiatan)","介 (membantu) + 助 (menolong): menolong langsung, misalnya saat makan atau berjalan.","トイレの介助{かいじょ}をします。|Saya membantu (pengguna) ke toilet."],
["食事介助","しょくじかいじょ","membantu makan","食事 (makan) + 介助 (bantuan): membantu orang saat makan.","ゆっくり食事介助{しょくじかいじょ}をしてください。|Tolong bantu makan dengan pelan-pelan."],
["入浴","にゅうよく","mandi berendam","入 (masuk) + 浴 (mandi): masuk ke bak mandi.","入浴{にゅうよく}は午後{ごご}2時{じ}からです。|Mandi berendam mulai pukul 2 siang."],
["入浴介助","にゅうよくかいじょ","membantu mandi","入浴 (mandi berendam) + 介助 (bantuan): membantu orang mandi.","入浴介助{にゅうよくかいじょ}の前{まえ}に体温{たいおん}を測{はか}ります。|Sebelum membantu mandi, saya mengukur suhu tubuh."],
["排泄","はいせつ","buang air (kecil/besar)","排 (mengeluarkan) + 泄 (bocor, keluar): mengeluarkan kotoran dari tubuh.","排泄{はいせつ}の介助{かいじょ}をします。|Saya membantu (pengguna) buang air."],
["","おむつ","popok","Kata asli Jepang, dari おむつき (kain pembungkus). Biasa ditulis hiragana.","おむつを交換{こうかん}します。|Saya mengganti popok."],
["車いす","くるまいす","kursi roda","車 (roda) + いす (kursi): kursi beroda.","車{くるま}いすで食堂{しょくどう}へ行{い}きます。|Saya pergi ke ruang makan dengan kursi roda."],
["歩行","ほこう","berjalan kaki","歩 (berjalan) + 行 (pergi): berjalan.","歩行{ほこう}の練習{れんしゅう}をしましょう。|Mari berlatih berjalan."],
["移乗","いじょう","memindahkan (mis. dari kasur ke kursi roda)","移 (pindah) + 乗 (naik): pindah dan naik ke tempat lain.","ベッドから車{くるま}いすへの移乗{いじょう}を手伝{てつだ}います。|Saya membantu memindahkan dari kasur ke kursi roda."],
["体位変換","たいいへんかん","mengubah posisi tubuh (saat berbaring)","体位 (posisi tubuh) + 変換 (mengubah): mengubah posisi orang yang berbaring.","2時間{じかん}ごとに体位変換{たいいへんかん}をします。|Setiap 2 jam saya mengubah posisi tubuh (pengguna)."],
["褥瘡","じょくそう","luka tekan (dekubitus)","褥 (kasur) + 瘡 (luka): luka karena terlalu lama berbaring di kasur.","褥瘡{じょくそう}を防{ふせ}ぐために体位変換{たいいへんかん}をします。|Untuk mencegah luka tekan, posisi tubuh diubah."],
["誤嚥","ごえん","tersedak (makanan masuk ke saluran napas)","誤 (salah) + 嚥 (menelan): salah menelan sehingga masuk ke saluran napas.","誤嚥{ごえん}に気{き}をつけてください。|Hati-hati jangan sampai tersedak."],
["転倒","てんとう","jatuh terguling","転 (berguling) + 倒 (roboh): jatuh.","廊下{ろうか}で転倒{てんとう}しないように見守{みまも}ります。|Saya mengawasi agar tidak jatuh di lorong."],
["認知症","にんちしょう","demensia","認知 (kemampuan mengenali) + 症 (gejala penyakit): penyakit yang menurunkan daya ingat dan pikir.","認知症{にんちしょう}の利用者{りようしゃ}さんと話{はな}します。|Saya berbicara dengan pengguna layanan yang menderita demensia."],
["麻痺","まひ","kelumpuhan","麻 (mati rasa) + 痺 (kesemutan): bagian tubuh tidak bisa digerakkan atau dirasakan.","右手{みぎて}に麻痺{まひ}があります。|Tangan kanannya lumpuh."],
["片麻痺","かたまひ","lumpuh sebelah badan","片 (sebelah) + 麻痺 (kelumpuhan): lumpuh di satu sisi tubuh.","片麻痺{かたまひ}の方{かた}の着替{きが}えを手伝{てつだ}います。|Saya membantu orang yang lumpuh sebelah berganti pakaian."],
["血圧","けつあつ","tekanan darah","血 (darah) + 圧 (tekanan): tekanan darah.","毎朝{まいあさ}血圧{けつあつ}を測{はか}ります。|Setiap pagi saya mengukur tekanan darah."],
["体温","たいおん","suhu tubuh","体 (tubuh) + 温 (hangat): suhu tubuh.","体温{たいおん}は36.5度{ど}です。|Suhu tubuhnya 36,5 derajat."],
["脈拍","みゃくはく","denyut nadi","脈 (pembuluh darah) + 拍 (ketukan): ketukan di pembuluh darah.","脈拍{みゃくはく}を測{はか}ります。|Saya mengukur denyut nadi."],
["記録","きろく","catatan","記 (mencatat) + 録 (merekam): mencatat dan menyimpan.","食事{しょくじ}の量{りょう}を記録{きろく}します。|Saya mencatat jumlah makanan."],
["報告","ほうこく","laporan","報 (kabar) + 告 (memberitahukan): memberitahukan kabar.","すぐにリーダーに報告{ほうこく}してください。|Segera laporkan kepada pemimpin regu."],
["申し送り","もうしおくり","serah terima tugas (antar-shift)","申し (menyampaikan) + 送り (mengirim): menyampaikan informasi ke shift berikutnya.","夜勤{やきん}の人{ひと}に申{もう}し送{おく}りをします。|Saya melakukan serah terima tugas kepada petugas shift malam."],
["見守り","みまもり","pengawasan (menjaga dari dekat)","見 (melihat) + 守り (menjaga): menjaga dengan terus memperhatikan.","食事中{しょくじちゅう}は見守{みまも}りが必要{ひつよう}です。|Saat makan perlu diawasi."],
["声かけ","こえかけ","menyapa, mengajak bicara (sebelum membantu)","声 (suara) + かけ (memberi): memberi suara kepada orang lain.","介助{かいじょ}の前{まえ}に声{こえ}かけをします。|Sebelum membantu, saya menyapa dulu."],
["尊厳","そんげん","martabat","尊 (mulia) + 厳 (agung): kehormatan diri seseorang.","利用者{りようしゃ}さんの尊厳{そんげん}を守{まも}ります。|Saya menjaga martabat pengguna layanan."],
["自立","じりつ","mandiri","自 (diri) + 立 (berdiri): berdiri dengan kaki sendiri.","利用者{りようしゃ}さんの自立{じりつ}を支援{しえん}します。|Saya mendukung kemandirian pengguna layanan."],
["清潔","せいけつ","bersih, higienis","清 (jernih) + 潔 (bersih): bersih dan suci.","部屋{へや}を清潔{せいけつ}にしておきます。|Saya menjaga kamar tetap bersih."],
["感染","かんせん","infeksi, penularan","感 (merasakan, terkena) + 染 (mewarnai, menular): terkena penyakit yang menular.","感染{かんせん}を防{ふせ}ぐために手{て}を洗{あら}います。|Untuk mencegah penularan, saya mencuci tangan."],
["手洗い","てあらい","cuci tangan","手 (tangan) + 洗い (mencuci): mencuci tangan.","介助{かいじょ}の後{あと}は手洗{てあら}いをします。|Setelah membantu, saya mencuci tangan."],
["着替え","きがえ","ganti pakaian","着 (memakai) + 替え (mengganti): mengganti pakaian.","朝{あさ}の着替{きが}えを手伝{てつだ}います。|Saya membantu ganti pakaian di pagi hari."],
["口腔ケア","こうくうケア","perawatan mulut","口腔 (rongga mulut) + ケア (dari bahasa Inggris \"care\"): merawat kebersihan mulut.","食事{しょくじ}の後{あと}に口腔{こうくう}ケアをします。|Setelah makan, saya melakukan perawatan mulut."],
["義歯","ぎし","gigi palsu","義 (pengganti, buatan) + 歯 (gigi): gigi buatan.","寝{ね}る前{まえ}に義歯{ぎし}を洗{あら}います。|Sebelum tidur, saya mencuci gigi palsu."],
["杖","つえ","tongkat","木 (kayu) + 丈 (ukuran tinggi orang): batang kayu setinggi pinggang untuk berjalan.","杖{つえ}を使{つか}って歩{ある}きます。|Berjalan dengan memakai tongkat."],
["介護保険","かいごほけん","asuransi perawatan jangka panjang","介護 (perawatan) + 保険 (asuransi): asuransi untuk biaya perawatan.","介護保険{かいごほけん}のサービスを使{つか}っています。|Saya memakai layanan asuransi perawatan."],
["夜勤","やきん","shift malam","夜 (malam) + 勤 (bekerja): bekerja di malam hari.","今週{こんしゅう}は夜勤{やきん}が2回{かい}あります。|Minggu ini ada dua kali shift malam."],
["水分補給","すいぶんほきゅう","pemberian cairan (minum)","水分 (cairan) + 補給 (menambah persediaan): menambah cairan tubuh.","夏{なつ}はこまめに水分補給{すいぶんほきゅう}をします。|Di musim panas, saya sering memberi minum."],
["寝たきり","ねたきり","terbaring terus di tempat tidur","寝た (berbaring) + きり (terus begitu saja): terus berbaring dan tidak bisa bangun sendiri.","寝{ね}たきりの方{かた}の体位変換{たいいへんかん}をします。|Saya mengubah posisi tubuh orang yang terbaring terus."]
]
};
