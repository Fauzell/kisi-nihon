/* ==========================================================================
   KISI NIHON · istilah kerja bidang 宿泊 (Akomodasi / Perhotelan)
   SENGAJA di luar web/: materi berbayar, tidak ikut tayang dan tidak ikut build.
   Rancangan: docs/rencana-modul-shukuhaku.md
   Format per kata: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]
   Kode bab: A = kerja front desk, B = layanan tamu dan restoran, C = rencana, humas, keselamatan dasar,
             D = lanjutan (materi tingkat 2).
   Semua kalimat ditulis sendiri oleh Tim KISI NIHON. Sumber (dua buku teks 宿泊分野 tahun 2024, tingkat 1 dan 2,
   hasil OCR dua bahasa) hanya acuan topik dan fakta; BELUM disusun dengan hitungan korpus SOP.
   Periksa format dengan: node tools/cek-istilah.mjs
   PERLU DICEK oleh pemilik / pekerja perhotelan berbahasa Jepang (istilah, bacaan, arti, contoh).
   ========================================================================== */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["宿泊"] = [
/* ---- A1 ---- */
["フロント", "ふろんと", "resepsionis, front desk", "Dari kata Inggris front (depan): meja yang menghadap tamu.", "フロントで受付{うけつけ}をします。|Saya menerima tamu di front desk.", "A1"],
["予約管理", "よやくかんり", "pengelolaan reservasi", "予約 (reservasi) + 管理 (pengelolaan).", "予約管理{よやくかんり}は大切{たいせつ}な仕事{しごと}です。|Pengelolaan reservasi adalah pekerjaan penting.", "A1"],
["チェックイン", "ちぇっくいん", "check-in, lapor masuk menginap", "Dari bahasa Inggris check in.", "チェックインは3時{じ}からです。|Check-in mulai pukul 3.", "A1"],
["チェックアウト", "ちぇっくあうと", "check-out, lapor keluar", "Dari bahasa Inggris check out.", "チェックアウトは10時{じ}です。|Check-out pukul 10.", "A1"],
["満室", "まんしつ", "kamar penuh", "満 (penuh) + 室 (kamar).", "今日{きょう}は満室{まんしつ}です。|Hari ini kamar penuh.", "A1"],
["空室", "くうしつ", "kamar kosong", "空 (kosong) + 室 (kamar).", "空室{くうしつ}があります。|Ada kamar kosong.", "A1"],
/* ---- A2 ---- */
["宿泊税", "しゅくはくぜい", "pajak penginapan", "宿泊 (menginap) + 税 (pajak).", "宿泊税{しゅくはくぜい}がかかります。|Dikenakan pajak penginapan.", "A2"],
["入湯税", "にゅうとうぜい", "pajak pemandian air panas", "入 (masuk) + 湯 (air panas) + 税 (pajak).", "入湯税{にゅうとうぜい}は別{べつ}にかかります。|Pajak pemandian air panas dikenakan terpisah.", "A2"],
["サービス料", "さーびすりょう", "biaya layanan", "サービス (layanan) + 料 (biaya).", "サービス料{りょう}が含{ふく}まれています。|Biaya layanan sudah termasuk.", "A2"],
["ノーショー", "のーしょー", "no-show, tamu yang tidak datang tanpa kabar", "Dari bahasa Inggris no-show.", "ノーショーを防{ふせ}ぎます。|Kami mencegah tamu yang tidak datang.", "A2"],
["キャンセルポリシー", "きゃんせるぽりしー", "kebijakan pembatalan", "Dari bahasa Inggris cancellation policy.", "キャンセルポリシーを確認{かくにん}します。|Saya memeriksa kebijakan pembatalan.", "A2"],
["キャンセル料", "きゃんせるりょう", "biaya pembatalan", "キャンセル (batal) + 料 (biaya).", "キャンセル料{りょう}をお支払{しはら}いください。|Mohon bayar biaya pembatalan.", "A2"],
/* ---- A3 ---- */
["ルームキー", "るーむきー", "kunci kamar", "Dari bahasa Inggris room key.", "ルームキーを両手{りょうて}で渡{わた}します。|Saya menyerahkan kunci kamar dengan dua tangan.", "A3"],
["館内", "かんない", "di dalam gedung (fasilitas)", "館 (gedung) + 内 (dalam).", "館内{かんない}をご案内{あんない}します。|Saya antar Anda berkeliling fasilitas.", "A3"],
["設備", "せつび", "peralatan, fasilitas", "設 (menyiapkan) + 備 (melengkapi).", "設備{せつび}を説明{せつめい}します。|Saya menjelaskan peralatannya.", "A3"],
["パスポート", "ぱすぽーと", "paspor", "Dari bahasa Inggris passport.", "パスポートを見{み}せてください。|Mohon tunjukkan paspor Anda.", "A3"],
["身だしなみ", "みだしなみ", "penampilan rapi dan bersih", "身 (diri) + だしなみ (kepantasan).", "身{み}だしなみを整{ととの}えます。|Saya merapikan penampilan.", "A3"],
/* ---- A4 ---- */
["ドアマン", "どあまん", "petugas pintu (penyambut tamu)", "Dari bahasa Inggris doorman.", "ドアマンがお客様{きゃくさま}を迎{むか}えます。|Petugas pintu menyambut tamu.", "A4"],
["ハウスキーパー", "はうすきーぱー", "petugas kebersihan kamar", "Dari bahasa Inggris housekeeper.", "ハウスキーパーが客室{きゃくしつ}を掃除{そうじ}します。|Housekeeper membersihkan kamar.", "A4"],
["仲居", "なかい", "pelayan ryokan (mengantar ke kamar dan menyajikan makan)", "仲 (di antara) + 居 (berada): orang yang melayani tamu di ryokan.", "仲居{なかい}が部屋{へや}へ案内{あんない}します。|Nakai mengantar tamu ke kamar.", "A4"],
["コンシェルジュ", "こんしぇるじゅ", "concierge, petugas info dan pengaturan untuk tamu", "Dari bahasa Prancis concierge.", "コンシェルジュに相談{そうだん}します。|Saya berkonsultasi dengan concierge.", "A4"],
["ルームサービス", "るーむさーびす", "layanan antar makanan dan minuman ke kamar", "Dari bahasa Inggris room service.", "ルームサービスを注文{ちゅうもん}します。|Saya memesan room service.", "A4"],
/* ---- A5 ---- */
["館内利用", "かんないりよう", "pemakaian layanan di dalam fasilitas di luar paket", "館内 (dalam fasilitas) + 利用 (pemakaian).", "館内利用{かんないりよう}を確認{かくにん}します。|Saya mengecek pemakaian layanan di fasilitas.", "A5"],
["会計", "かいけい", "kasir, pembayaran, akuntansi", "会 (mencocokkan) + 計 (menghitung).", "会計{かいけい}をお願{ねが}いします。|Mohon proses pembayarannya.", "A5"],
["請求明細書", "せいきゅうめいさいしょ", "rincian tagihan", "請求 (tagihan) + 明細 (rincian) + 書 (surat).", "請求明細書{せいきゅうめいさいしょ}を見{み}せます。|Saya menunjukkan rincian tagihan.", "A5"],
["領収書", "りょうしゅうしょ", "kuitansi", "領収 (menerima) + 書 (surat): bukti menerima uang.", "領収書{りょうしゅうしょ}をお渡{わた}しします。|Saya serahkan kuitansinya.", "A5"],
["チップ", "ちっぷ", "tip", "Dari bahasa Inggris tip.", "日本{にほん}にはチップの習慣{しゅうかん}がありません。|Di Jepang tidak ada kebiasaan memberi tip.", "A5"],
/* ---- B1 ---- */
["いらっしゃいませ", "いらっしゃいませ", "selamat datang", "Sapaan hormat dari いらっしゃる (datang, bentuk hormat).", "いらっしゃいませ。ようこそ。|Selamat datang.", "B1"],
["ありがとうございました", "ありがとうございました", "terima kasih (saat tamu pulang)", "Bentuk lampau sopan dari ありがとう: berterima kasih atas yang sudah terjadi.", "ありがとうございました。またお待{ま}ちしております。|Terima kasih. Kami menunggu kedatangan Anda lagi.", "B1"],
["かしこまりました", "かしこまりました", "baik, saya mengerti (menyanggupi permintaan tamu)", "Bentuk rendah hati dari わかりました.", "はい、かしこまりました。|Baik, saya mengerti.", "B1"],
["申し訳ございません", "もうしわけございません", "mohon maaf", "申し訳 (alasan membela diri) + ございません (tidak ada): tidak ada alasan.", "申{もう}し訳{わけ}ございません。|Mohon maaf.", "B1"],
["恐れ入りますが", "おそれいりますが", "maaf, permisi (sebelum meminta sesuatu)", "恐れ入る (merasa segan) + が: pembuka sopan sebelum meminta.", "恐{おそ}れ入{い}りますが、こちらでお待{ま}ちください。|Maaf, mohon menunggu di sini.", "B1"],
["お待たせいたしました", "おまたせいたしました", "maaf membuat Anda menunggu", "待たせる (membuat menunggu) dalam bentuk rendah hati いたす.", "お待{ま}たせいたしました。|Maaf membuat Anda menunggu.", "B1"],
["少々お待ちください", "しょうしょうおまちください", "mohon tunggu sebentar", "少々 (sedikit) + お待ちください (mohon tunggu).", "少々{しょうしょう}お待{ま}ちください。|Mohon tunggu sebentar.", "B1"],
["失礼します", "しつれいします", "permisi (masuk atau meninggalkan kamar atau meja)", "失礼 (tidak sopan) + します: minta maaf atas gangguan.", "失礼{しつれい}します。お料理{りょうり}をお持{も}ちしました。|Permisi. Saya antarkan hidangan Anda.", "B1"],
["お疲れさまでした", "おつかれさまでした", "terima kasih atas kerja kerasnya (ke rekan yang pulang)", "疲れ (lelah) + さま: menghargai kerja keras orang lain.", "お疲{つか}れさまでした。|Terima kasih atas kerja kerasnya.", "B1"],
["お先に失礼します", "おさきにしつれいします", "saya pamit pulang duluan", "先 (lebih dulu) + 失礼します (permisi).", "お先{さき}に失礼{しつれい}します。|Saya pamit pulang duluan.", "B1"],
/* ---- B2 ---- */
["敬語", "けいご", "bahasa hormat", "敬 (hormat) + 語 (bahasa).", "お客様{きゃくさま}には敬語{けいご}を使{つか}います。|Kepada tamu kami memakai bahasa hormat.", "B2"],
["尊敬語", "そんけいご", "bahasa hormat yang meninggikan lawan bicara", "尊敬 (menghormati) + 語 (bahasa).", "尊敬語{そんけいご}で話{はな}します。|Saya bicara dengan sonkeigo.", "B2"],
["謙譲語", "けんじょうご", "bahasa rendah hati (merendahkan diri sendiri)", "謙譲 (rendah hati) + 語 (bahasa).", "謙譲語{けんじょうご}を使{つか}います。|Saya memakai kenjougo.", "B2"],
["丁寧語", "ていねいご", "bahasa sopan (です・ます)", "丁寧 (sopan) + 語 (bahasa).", "丁寧語{ていねいご}で話{はな}します。|Saya bicara dengan teineigo.", "B2"],
["おもてなし", "おもてなし", "keramahtamahan khas Jepang (hospitality)", "Dari もてなす (menjamu); awalan お untuk hormat.", "おもてなしの心{こころ}を大切{たいせつ}にします。|Saya menjaga semangat keramahtamahan.", "B2"],
/* ---- B3 ---- */
["会釈", "えしゃく", "membungkuk ringan ±15°", "会 (bertemu) + 釈 (menjelaskan): salam singkat.", "お客様{きゃくさま}に会釈{えしゃく}をします。|Saya membungkuk ringan kepada tamu.", "B3"],
["普通礼", "ふつうれい", "membungkuk biasa ±30°", "普通 (biasa) + 礼 (hormat).", "普通礼{ふつうれい}でお迎{むか}えします。|Saya menyambut dengan bungkukan biasa.", "B3"],
["最敬礼", "さいけいれい", "membungkuk paling hormat ±45°", "最 (paling) + 敬礼 (hormat).", "最敬礼{さいけいれい}でお見送{みおく}りします。|Saya mengantar dengan bungkukan paling hormat.", "B3"],
["基本姿勢", "きほんしせい", "sikap tubuh dasar", "基本 (dasar) + 姿勢 (sikap tubuh).", "基本姿勢{きほんしせい}は背筋{せすじ}を伸{の}ばすことです。|Sikap dasar adalah punggung lurus.", "B3"],
/* ---- B4 ---- */
["声がけ", "こえがけ", "menyapa untuk menawarkan bantuan", "声 (suara) + かけ (menujukan).", "お客様{きゃくさま}に声{こえ}がけをします。|Saya menyapa tamu.", "B4"],
["手荷物", "てにもつ", "barang bawaan, bagasi tamu", "手 (tangan) + 荷物 (barang bawaan).", "手荷物{てにもつ}を部屋{へや}までお持{も}ちします。|Saya bawakan bagasi sampai kamar.", "B4"],
["歩調", "ほちょう", "irama langkah", "歩 (langkah) + 調 (irama).", "お客様{きゃくさま}の歩調{ほちょう}に合{あ}わせます。|Saya menyesuaikan dengan irama langkah tamu.", "B4"],
/* ---- B5 ---- */
["バリアフリー", "ばりあふりー", "bebas hambatan bagi penyandang disabilitas", "Dari bahasa Inggris barrier-free: tanpa penghalang.", "バリアフリーの部屋{へや}があります。|Ada kamar yang ramah disabilitas.", "B5"],
["車いす", "くるまいす", "kursi roda", "車 (roda) + いす (kursi).", "車{くるま}いすのお客様{きゃくさま}をご案内{あんない}します。|Saya memandu tamu berkursi roda.", "B5"],
["盲導犬", "もうどうけん", "anjing pemandu tunanetra", "盲 (buta) + 導 (memandu) + 犬 (anjing).", "盲導犬{もうどうけん}をお連{つ}れのお客様{きゃくさま}です。|Ini tamu yang membawa anjing pemandu.", "B5"],
["手話", "しゅわ", "bahasa isyarat", "手 (tangan) + 話 (bicara).", "手話{しゅわ}で案内{あんない}します。|Saya memandu dengan bahasa isyarat.", "B5"],
["筆談", "ひつだん", "berkomunikasi dengan menulis", "筆 (pena) + 談 (bercakap).", "筆談{ひつだん}で説明{せつめい}します。|Saya menjelaskan lewat tulisan.", "B5"],
/* ---- B6 ---- */
["取り次ぐ", "とりつぐ", "menyambungkan (telepon), meneruskan", "取 (mengambil) + 次 (berikutnya): meneruskan ke orang berikutnya.", "電話{でんわ}を部長{ぶちょう}に取{と}り次{つ}ぎます。|Saya menyambungkan telepon ke kepala bagian.", "B6"],
["保留", "ほりゅう", "menahan sementara (telepon)", "保 (menahan) + 留 (menetap).", "電話{でんわ}を保留{ほりゅう}にします。|Saya menahan telepon sebentar.", "B6"],
["クレーム", "くれーむ", "komplain, keluhan", "Dari bahasa Inggris claim; di Jepang berarti keluhan pelanggan.", "クレームに丁寧{ていねい}に対応{たいおう}します。|Saya menangani keluhan dengan sopan.", "B6"],
["責任者", "せきにんしゃ", "penanggung jawab, atasan yang berwenang", "責任 (tanggung jawab) + 者 (orang).", "責任者{せきにんしゃ}に報告{ほうこく}します。|Saya melapor ke penanggung jawab.", "B6"],
/* ---- B7 ---- */
["ヘアネット", "へあねっと", "jaring rambut", "Dari bahasa Inggris hair net.", "髪{かみ}が長{なが}いのでヘアネットを使{つか}います。|Rambut saya panjang, jadi saya pakai jaring rambut.", "B7"],
["清潔感", "せいけつかん", "kesan bersih", "清潔 (bersih) + 感 (kesan).", "清潔感{せいけつかん}のある服装{ふくそう}にします。|Saya berpakaian yang memberi kesan bersih.", "B7"],
["制服", "せいふく", "seragam", "制 (aturan) + 服 (pakaian).", "制服{せいふく}のボタンをとめます。|Saya mengancingkan seragam.", "B7"],
/* ---- B8 ---- */
["配膳", "はいぜん", "membawa dan menyajikan hidangan ke meja", "配 (mengantar) + 膳 (nampan makan).", "配膳{はいぜん}をお願{ねが}いします。|Mohon bantu menyajikan hidangan.", "B8"],
["提供", "ていきょう", "menyajikan, menyediakan", "提 (menyodorkan) + 供 (menyediakan).", "料理{りょうり}を提供{ていきょう}します。|Saya menyajikan hidangan.", "B8"],
["指紋", "しもん", "sidik jari", "指 (jari) + 紋 (pola).", "お皿{さら}に指紋{しもん}をつけません。|Saya tidak meninggalkan sidik jari di piring.", "B8"],
/* ---- B9 ---- */
["旬", "しゅん", "musim terbaik sebuah bahan makanan", "Kata Jepang untuk saat bahan paling segar dan enak.", "旬{しゅん}の食材{しょくざい}を使{つか}います。|Kami memakai bahan musiman terbaik.", "B9"],
["一汁三菜", "いちじゅうさんさい", "satu sup dan tiga lauk (susunan makan dasar washoku)", "一 (satu) + 汁 (sup) + 三 (tiga) + 菜 (lauk).", "一汁三菜{いちじゅうさんさい}が基本{きほん}です。|Susunan satu sup tiga lauk adalah dasarnya.", "B9"],
["地産地消", "ちさんちしょう", "memakai hasil bumi setempat", "地 (setempat) + 産 (menghasilkan) + 地 (setempat) + 消 (mengonsumsi).", "地産地消{ちさんちしょう}を大切{たいせつ}にします。|Kami mengutamakan hasil lokal.", "B9"],
["懐石料理", "かいせきりょうり", "hidangan kaiseki, masakan berurutan di ryokan", "懐 (dada, saku) + 石 (batu) + 料理 (masakan).", "旅館{りょかん}で懐石料理{かいせきりょうり}を食{た}べます。|Saya makan kaiseki di ryokan.", "B9"],
["前菜", "ぜんさい", "hidangan pembuka", "前 (depan) + 菜 (lauk).", "前菜{ぜんさい}をお出{だ}しします。|Saya sajikan hidangan pembuka.", "B9"],
["椀盛", "わんもり", "hidangan berkuah dalam mangkuk", "椀 (mangkuk) + 盛 (menyajikan).", "椀盛{わんもり}は温{あたた}かいうちに出{だ}します。|Wanmori disajikan selagi hangat.", "B9"],
["お造り", "おつくり", "sashimi", "造 (membuat) dengan awalan お: ikan mentah yang diiris.", "お造{つく}りは新鮮{しんせん}です。|Sashimi-nya segar.", "B9"],
["焼き物", "やきもの", "hidangan panggang", "焼 (memanggang) + 物 (benda).", "焼{や}き物{もの}をお持{も}ちしました。|Saya antarkan hidangan panggang.", "B9"],
["煮物", "にもの", "hidangan rebus", "煮 (merebus) + 物 (benda).", "煮物{にもの}は味{あじ}がしみています。|Hidangan rebus ini rasanya meresap.", "B9"],
["揚物", "あげもの", "hidangan goreng", "揚 (menggoreng) + 物 (benda).", "揚物{あげもの}は熱{あつ}いうちにどうぞ。|Silakan makan gorengan selagi panas.", "B9"],
["酢の物", "すのもの", "hidangan sayur dengan cuka", "酢 (cuka) + の + 物 (benda).", "酢{す}の物{もの}はさっぱりしています。|Sunomono rasanya segar.", "B9"],
["水菓子", "みずがし", "buah atau penutup segar (hidangan terakhir kaiseki)", "水 (air, segar) + 菓子 (kudapan).", "最後{さいご}に水菓子{みずがし}が出{で}ます。|Di akhir disajikan penutup.", "B9"],
/* ---- B10 ---- */
["オードブル", "おーどぶる", "hidangan pembuka (Barat)", "Dari bahasa Prancis hors-d'œuvre.", "オードブルの後{あと}にスープが出{で}ます。|Setelah hidangan pembuka, sup disajikan.", "B10"],
["コース料理", "こーすりょうり", "hidangan berurutan (course)", "コース (rangkaian) + 料理 (masakan).", "コース料理{りょうり}を予約{よやく}します。|Saya memesan menu course.", "B10"],
["カトラリー", "かとらりー", "alat makan (pisau, garpu, sendok)", "Dari bahasa Inggris cutlery.", "カトラリーを並{なら}べます。|Saya menata alat makan.", "B10"],
["バタースプレッダー", "ばたーすぷれっだー", "pisau kecil untuk mengoles mentega", "Dari bahasa Inggris butter spreader.", "バタースプレッダーでパンにバターをぬります。|Saya mengoles mentega ke roti dengan pisau mentega.", "B10"],
/* ---- B11 ---- */
["アレルゲン", "あれるげん", "alergen, zat pemicu alergi", "Dari bahasa Jerman Allergen.", "卵{たまご}はアレルゲンの一{ひと}つです。|Telur adalah salah satu alergen.", "B11"],
["アナフィラキシーショック", "あなふぃらきしーしょっく", "syok anafilaksis (reaksi alergi berat)", "Dari bahasa Inggris anaphylactic shock.", "アナフィラキシーショックは命{いのち}にかかわります。|Syok anafilaksis dapat mengancam nyawa.", "B11"],
["食中毒", "しょくちゅうどく", "keracunan makanan", "食 (makan) + 中毒 (keracunan).", "食中毒{しょくちゅうどく}を予防{よぼう}します。|Kami mencegah keracunan makanan.", "B11"],
["調理場", "ちょうりば", "dapur", "調理 (memasak) + 場 (tempat).", "調理場{ちょうりば}に情報{じょうほう}を伝{つた}えます。|Saya menyampaikan informasi ke dapur.", "B11"],
/* ---- B12 ---- */
["シルバー", "しるばー", "alat makan logam (pisau, garpu, dan sejenisnya)", "Dari bahasa Inggris silver (perak).", "シルバーを磨{みが}きます。|Saya menggosok alat makan.", "B12"],
["カスターセット", "かすたーせっと", "set bumbu di meja", "Dari bahasa Inggris caster set.", "カスターセットを補充{ほじゅう}します。|Saya mengisi ulang set bumbu.", "B12"],
["ウェルカムドリンク", "うぇるかむどりんく", "minuman penyambutan", "Dari bahasa Inggris welcome drink.", "ウェルカムドリンクをどうぞ。|Silakan minuman penyambutnya.", "B12"],
["メインディッシュ", "めいんでぃっしゅ", "hidangan utama", "Dari bahasa Inggris main dish.", "メインディッシュは肉料理{にくりょうり}です。|Hidangan utamanya daging.", "B12"],
["ブッフェ", "ぶっふぇ", "prasmanan (buffet)", "Dari bahasa Prancis buffet.", "朝食{ちょうしょく}はブッフェです。|Sarapannya prasmanan.", "B12"],
["アラカルト", "あらかると", "memesan per hidangan dari menu", "Dari bahasa Prancis à la carte.", "アラカルトで注文{ちゅうもん}します。|Saya memesan satu per satu.", "B12"],
["ソムリエ", "そむりえ", "ahli anggur yang menyarankan anggur", "Dari bahasa Prancis sommelier.", "ソムリエがワインを勧{すす}めます。|Sommelier menyarankan anggur.", "B12"],
["テイクアウト", "ていくあうと", "membawa pulang makanan", "Dari bahasa Inggris takeout.", "テイクアウトもできます。|Bisa dibawa pulang.", "B12"],
["ハラール", "はらーる", "halal, makanan yang dibolehkan hukum Islam", "Dari bahasa Arab halal: diperbolehkan.", "ハラールの料理{りょうり}はありますか。|Apakah ada hidangan halal?", "B12"],
["ベジタリアン", "べじたりあん", "vegetarian, tidak makan daging", "Dari bahasa Inggris vegetarian.", "ベジタリアンのお客様{きゃくさま}です。|Tamu ini vegetarian.", "B12"],
/* ---- C1 ---- */
["1泊2食", "いっぱくにしょく", "satu malam dengan dua kali makan (malam dan pagi)", "1泊 (satu malam) + 2食 (dua kali makan).", "1泊{いっぱく}2食{にしょく}のプランです。|Ini paket satu malam dua kali makan.", "C1"],
["B&B", "びーあんどびー", "menginap dengan sarapan saja (bed and breakfast)", "Singkatan bahasa Inggris bed and breakfast.", "このホテルはB&Bです。|Hotel ini menjual kamar dengan sarapan saja.", "C1"],
["連泊", "れんぱく", "menginap dua malam atau lebih berturut-turut", "連 (berturut-turut) + 泊 (menginap).", "連泊{れんぱく}すると割引{わりびき}があります。|Kalau menginap berturut-turut ada diskon.", "C1"],
["ウォークイン", "うぉーくいん", "tamu datang tanpa reservasi (walk-in)", "Dari bahasa Inggris walk-in.", "ウォークインのお客様{きゃくさま}です。|Ini tamu tanpa reservasi.", "C1"],
["預り金", "あずかりきん", "uang jaminan, deposit", "預 (menitipkan) + 金 (uang).", "預{あず}かり金{きん}をいただきます。|Kami menerima uang jaminan.", "C1"],
["オールインクルーシブ", "おーるいんくるーしぶ", "paket yang semua layanannya sudah termasuk tarif", "Dari bahasa Inggris all-inclusive.", "オールインクルーシブのプランです。|Ini paket semua termasuk.", "C1"],
["リピーター", "りぴーたー", "tamu yang kembali berkali-kali", "Dari bahasa Inggris repeater.", "リピーターのお客様{きゃくさま}が多{おお}いです。|Banyak tamu yang kembali lagi.", "C1"],
["客層", "きゃくそう", "lapisan atau kelompok pelanggan", "客 (tamu) + 層 (lapisan).", "客層{きゃくそう}に合{あ}わせたプランを作{つく}ります。|Kami membuat paket yang cocok dengan kelompok tamu.", "C1"],
/* ---- C2 ---- */
["ダイレクトブッキング", "だいれくとぶっきんぐ", "pemesanan langsung ke fasilitas tanpa perantara", "Dari bahasa Inggris direct booking.", "ダイレクトブッキングは手数料{てすうりょう}が少{すく}ないです。|Pemesanan langsung komisinya lebih kecil.", "C2"],
["OTA", "おーてぃーえー", "agen perjalanan online", "Singkatan Online Travel Agent.", "OTAに手数料{てすうりょう}を払{はら}います。|Kami membayar komisi ke OTA.", "C2"],
["FIT", "えふあいてぃー", "wisatawan individu yang tidak ikut paket tur", "Singkatan Free Independent Traveler.", "FITのお客様{きゃくさま}が増{ふ}えています。|Wisatawan FIT bertambah.", "C2"],
["ダイナミックプライシング", "だいなみっくぷらいしんぐ", "harga yang naik-turun menurut permintaan", "Dari bahasa Inggris dynamic pricing.", "ダイナミックプライシングで料金{りょうきん}が変{か}わります。|Tarif berubah dengan dynamic pricing.", "C2"],
["稼働率", "かどうりつ", "tingkat hunian kamar (OCC)", "稼働 (beroperasi) + 率 (tingkat).", "稼働率{かどうりつ}は80%です。|Tingkat huniannya 80%.", "C2"],
["ADR", "えーでぃーあーる", "rata-rata harga jual per kamar", "Singkatan Average Daily Rate.", "ADRが高{たか}いと収益{しゅうえき}が増{ふ}えます。|Kalau ADR tinggi, pendapatan naik.", "C2"],
/* ---- C3 ---- */
["広報業務", "こうほうぎょうむ", "pekerjaan humas", "広報 (humas) + 業務 (pekerjaan).", "広報業務{こうほうぎょうむ}を担当{たんとう}します。|Saya bertugas di humas.", "C3"],
["ステークホルダー", "すてーくほるだー", "pihak berkepentingan", "Dari bahasa Inggris stakeholder.", "ステークホルダーに情報{じょうほう}を伝{つた}えます。|Kami menyampaikan informasi ke pihak berkepentingan.", "C3"],
["SEO", "えすいーおー", "optimasi mesin pencari", "Singkatan Search Engine Optimization.", "SEOで検索{けんさく}の順位{じゅんい}を上{あ}げます。|Kami menaikkan peringkat pencarian dengan SEO.", "C3"],
["口コミ", "くちこみ", "ulasan dari mulut ke mulut", "口 (mulut) + コミ (dari コミュニケーション, komunikasi).", "口{くち}コミを読{よ}みます。|Saya membaca ulasan tamu.", "C3"],
["オンライン予約システム", "おんらいんよやくしすてむ", "sistem reservasi online", "オンライン (online) + 予約 (reservasi) + システム (sistem).", "オンライン予約{よやく}システムを入{い}れます。|Kami memasang sistem reservasi online.", "C3"],
/* ---- C4 ---- */
["ハッシュタグ", "はっしゅたぐ", "tagar", "Dari bahasa Inggris hashtag.", "ハッシュタグをつけて投稿{とうこう}します。|Saya mengunggah dengan tagar.", "C4"],
["コンテンツ戦略", "こんてんつせんりゃく", "strategi isi konten", "コンテンツ (isi) + 戦略 (strategi).", "コンテンツ戦略{せんりゃく}を立{た}てます。|Saya menyusun strategi konten.", "C4"],
["お客様生成コンテンツ", "おきゃくさませいせいこんてんつ", "konten buatan tamu (foto, ulasan)", "お客様 (tamu) + 生成 (menghasilkan) + コンテンツ (isi).", "お客様{きゃくさま}生成{せいせい}コンテンツを活用{かつよう}します。|Kami memanfaatkan konten buatan tamu.", "C4"],
/* ---- C5 ---- */
["避難訓練", "ひなんくんれん", "latihan evakuasi", "避難 (mengungsi) + 訓練 (latihan).", "避難訓練{ひなんくんれん}に参加{さんか}します。|Saya ikut latihan evakuasi.", "C5"],
["非常口", "ひじょうぐち", "pintu darurat", "非常 (darurat) + 口 (pintu).", "非常口{ひじょうぐち}を案内{あんない}します。|Saya menunjukkan pintu darurat.", "C5"],
["2方向避難", "にほうこうひなん", "jalur evakuasi ke dua arah", "2方向 (dua arah) + 避難 (evakuasi).", "2方向避難{にほうこうひなん}を確認{かくにん}します。|Saya memeriksa jalur evakuasi dua arah.", "C5"],
["火災報知器", "かさいほうちき", "alarm kebakaran", "火災 (kebakaran) + 報知器 (alat pemberi tahu).", "火災報知器{かさいほうちき}の場所{ばしょ}を覚{おぼ}えます。|Saya menghafal letak alarm kebakaran.", "C5"],
["消火器", "しょうかき", "alat pemadam api ringan", "消火 (memadamkan api) + 器 (alat).", "消火器{しょうかき}の使{つか}い方{かた}を知{し}っています。|Saya tahu cara memakai pemadam api.", "C5"],
["個人情報", "こじんじょうほう", "data pribadi", "個人 (pribadi) + 情報 (informasi).", "個人情報{こじんじょうほう}を守{まも}ります。|Kami menjaga data pribadi.", "C5"],
["不審物", "ふしんぶつ", "benda mencurigakan", "不審 (mencurigakan) + 物 (benda).", "不審物{ふしんぶつ}を見{み}つけました。|Saya menemukan benda mencurigakan.", "C5"],
/* ---- C6 ---- */
["初期消火", "しょきしょうか", "pemadaman api tahap awal", "初期 (tahap awal) + 消火 (memadamkan api).", "初期消火{しょきしょうか}をします。|Saya melakukan pemadaman awal.", "C6"],
["非常階段", "ひじょうかいだん", "tangga darurat", "非常 (darurat) + 階段 (tangga).", "非常階段{ひじょうかいだん}で避難{ひなん}します。|Kami mengungsi lewat tangga darurat.", "C6"],
["119番", "ひゃくじゅうきゅうばん", "nomor darurat pemadam kebakaran dan ambulans di Jepang", "119 + 番 (nomor).", "119番{ばん}に電話{でんわ}します。|Saya menelepon 119.", "C6"],
["急病人", "きゅうびょうにん", "orang yang mendadak sakit", "急 (mendadak) + 病人 (orang sakit).", "急病人{きゅうびょうにん}が出{で}ました。|Ada orang yang mendadak sakit.", "C6"],
/* ---- C7 ---- */
["衛生管理", "えいせいかんり", "pengelolaan kebersihan dan kesehatan", "衛生 (kebersihan, kesehatan) + 管理 (pengelolaan).", "衛生管理{えいせいかんり}を徹底{てってい}します。|Kami menjalankan higiene dengan ketat.", "C7"],
["施設管理", "しせつかんり", "pengelolaan fasilitas", "施設 (fasilitas) + 管理 (pengelolaan).", "施設管理{しせつかんり}は大切{たいせつ}です。|Pengelolaan fasilitas itu penting.", "C7"],
["不備", "ふび", "kekurangan, kerusakan, ketidaklengkapan", "不 (tidak) + 備 (lengkap).", "不備{ふび}を見{み}つけたら報告{ほうこく}します。|Kalau menemukan kerusakan, saya laporkan.", "C7"],
["省エネルギー", "しょうえねるぎー", "hemat energi", "省 (menghemat) + エネルギー (energi).", "省{しょう}エネルギーに努{つと}めます。|Kami berusaha hemat energi.", "C7"],
["分別", "ぶんべつ", "memilah (sampah)", "分 (membagi) + 別 (membedakan).", "ごみを分別{ぶんべつ}します。|Saya memilah sampah.", "C7"],
/* ---- D1 ---- */
["旅館業法", "りょかんぎょうほう", "undang-undang usaha penginapan", "旅館業 (usaha penginapan) + 法 (undang-undang).", "旅館業法{りょかんぎょうほう}を守{まも}ります。|Kami mematuhi undang-undang usaha penginapan.", "D1"],
["許可", "きょか", "izin", "許 (mengizinkan) + 可 (boleh).", "許可{きょか}を取{と}ります。|Saya mengurus izin.", "D1"],
["簡易宿所営業", "かんいしゅくしょえいぎょう", "usaha penginapan sederhana dan murah", "簡易 (sederhana) + 宿所 (penginapan) + 営業 (usaha).", "簡易宿所営業{かんいしゅくしょえいぎょう}は料金{りょうきん}が安{やす}いです。|Penginapan sederhana tarifnya murah.", "D1"],
["下宿営業", "げしゅくえいぎょう", "usaha hunian sewa jangka panjang", "下宿 (indekos) + 営業 (usaha).", "下宿営業{げしゅくえいぎょう}は長期{ちょうき}の宿泊{しゅくはく}です。|Usaha indekos untuk tinggal jangka panjang.", "D1"],
["保健所", "ほけんじょ", "kantor kesehatan masyarakat yang mengawasi penginapan", "保健 (kesehatan) + 所 (kantor).", "保健所{ほけんじょ}が検査{けんさ}に来{き}ます。|Kantor kesehatan datang memeriksa.", "D1"],
["営業停止", "えいぎょうていし", "penghentian usaha", "営業 (usaha) + 停止 (penghentian).", "営業停止{えいぎょうていし}を命{めい}じられました。|Kami diperintahkan menghentikan usaha.", "D1"],
/* ---- D2 ---- */
["宿泊者名簿", "しゅくはくしゃめいぼ", "daftar tamu penginap", "宿泊者 (penginap) + 名簿 (daftar nama).", "宿泊者名簿{しゅくはくしゃめいぼ}を保管{ほかん}します。|Kami menyimpan daftar tamu.", "D2"],
["レジストレーションカード", "れじすとれーしょんかーど", "kartu registrasi yang diisi tamu saat check-in", "Dari bahasa Inggris registration card; juga disebut 宿帳.", "レジストレーションカードに記入{きにゅう}してください。|Mohon isi kartu registrasi.", "D2"],
["VIP", "ぶいあいぴー", "tamu yang sangat penting", "Singkatan Very Important Person.", "VIPのお客様{きゃくさま}をご案内{あんない}します。|Saya memandu tamu VIP.", "D2"],
["アップセル", "あっぷせる", "menawarkan kamar atau layanan yang lebih mahal", "Dari bahasa Inggris upsell.", "アップセルで売上{うりあげ}が増{ふ}えます。|Penjualan naik lewat upsell.", "D2"],
/* ---- D3 ---- */
["オーバーブッキング", "おーばーぶっきんぐ", "menerima reservasi melebihi jumlah kamar", "Dari bahasa Inggris overbooking.", "オーバーブッキングは戦略{せんりゃく}です。|Overbooking adalah sebuah strategi.", "D3"],
["ダブルブッキング", "だぶるぶっきんぐ", "reservasi ganda untuk kamar yang sama (kesalahan)", "Dari bahasa Inggris double booking.", "ダブルブッキングが起{お}きました。|Terjadi pemesanan ganda.", "D3"],
["リザベーション係", "りざべーしょんがかり", "petugas yang menerima reservasi", "リザベーション (reservasi) + 係 (petugas).", "リザベーション係{がかり}が電話{でんわ}に出{で}ます。|Petugas reservasi menjawab telepon.", "D3"],
/* ---- D4 ---- */
["PMS", "ぴーえむえす", "sistem pengelolaan properti hotel", "Singkatan Property Management System.", "PMSで予約{よやく}を管理{かんり}します。|Kami mengelola reservasi dengan PMS.", "D4"],
["ブッキングエンジン", "ぶっきんぐえんじん", "sistem reservasi online di situs fasilitas sendiri", "Dari bahasa Inggris booking engine.", "ブッキングエンジンで予約{よやく}を受{う}けます。|Kami menerima reservasi lewat booking engine.", "D4"],
["ベストレート保証", "べすとれーとほしょう", "jaminan tarif terbaik di situs resmi", "ベストレート (tarif terbaik) + 保証 (jaminan).", "ベストレート保証{ほしょう}があります。|Ada jaminan tarif terbaik.", "D4"],
["インバウンド", "いんばうんど", "wisatawan asing yang datang ke Jepang", "Dari bahasa Inggris inbound: ke arah dalam.", "インバウンドのお客様{きゃくさま}が増{ふ}えています。|Tamu mancanegara bertambah.", "D4"],
/* ---- D5 ---- */
["イールドマネジメント", "いーるどまねじめんと", "strategi penjualan untuk memaksimalkan pendapatan", "Dari bahasa Inggris yield management.", "イールドマネジメントで収益{しゅうえき}を考{かんが}えます。|Kami memikirkan pendapatan dengan yield management.", "D5"],
["収益", "しゅうえき", "pendapatan, keuntungan", "収 (menerima) + 益 (untung).", "収益{しゅうえき}を増{ふ}やします。|Kami menaikkan pendapatan.", "D5"],
["需要", "じゅよう", "permintaan pasar", "需 (membutuhkan) + 要 (penting).", "需要{じゅよう}が少{すく}ない日{ひ}です。|Hari ini permintaan sedikit.", "D5"],
/* ---- D6 ---- */
["ブランディング", "ぶらんでぃんぐ", "membangun merek", "Dari bahasa Inggris branding.", "ブランディングで認知度{にんちど}を上{あ}げます。|Kami menaikkan pengenalan lewat branding.", "D6"],
["プレスリリース", "ぷれすりりーす", "siaran pers", "Dari bahasa Inggris press release.", "プレスリリースを出{だ}します。|Kami menerbitkan siaran pers.", "D6"],
["セグメンテーション", "せぐめんてーしょん", "membagi pasar menjadi kelompok", "Dari bahasa Inggris segmentation.", "セグメンテーションで市場{しじょう}を分{わ}けます。|Kami membagi pasar dengan segmentasi.", "D6"],
["ターゲティング", "たーげてぃんぐ", "memilih kelompok sasaran", "Dari bahasa Inggris targeting.", "ターゲティングで客層{きゃくそう}を決{き}めます。|Kami menentukan kelompok tamu lewat targeting.", "D6"],
/* ---- D7 ---- */
["日本酒", "にほんしゅ", "sake, minuman beras Jepang", "日本 (Jepang) + 酒 (minuman keras).", "日本酒{にほんしゅ}は和食{わしょく}に合{あ}います。|Sake cocok dengan washoku.", "D7"],
["冷酒", "れいしゅ", "sake dingin", "冷 (dingin) + 酒 (sake).", "冷酒{れいしゅ}をお願{ねが}いします。|Mohon sake dingin.", "D7"],
["燗酒", "かんしゅ", "sake hangat", "燗 (menghangatkan sake) + 酒 (sake).", "燗酒{かんしゅ}は冬{ふゆ}に人気{にんき}です。|Sake hangat populer di musim dingin.", "D7"],
["ワイン", "わいん", "anggur (wine)", "Dari bahasa Inggris wine.", "洋食{ようしょく}にはワインが合{あ}います。|Wine cocok dengan masakan Barat.", "D7"],
["ABC分析", "えーびーしーぶんせき", "analisis peringkat menu berdasarkan penjualan dan margin", "ABC + 分析 (analisis).", "ABC分析{ぶんせき}でメニューを見直{みなお}します。|Kami meninjau menu dengan analisis ABC.", "D7"],
["FL率", "えふえるりつ", "persentase biaya bahan dan tenaga kerja terhadap penjualan", "F = Food (bahan), L = Labor (tenaga), 率 = persentase.", "FL率{りつ}を60%以下{いか}にします。|Kami menjaga FL ratio di bawah 60%.", "D7"],
/* ---- D8 ---- */
["HACCP", "はさっぷ", "metode manajemen keamanan pangan", "Singkatan bahasa Inggris Hazard Analysis and Critical Control Point.", "HACCPで衛生管理{えいせいかんり}をします。|Kami mengelola higiene dengan HACCP.", "D8"],
["ノロウイルス", "のろういるす", "norovirus", "Dari bahasa Inggris norovirus.", "ノロウイルスは冬{ふゆ}に流行{りゅうこう}します。|Norovirus mewabah di musim dingin.", "D8"],
["サルモネラ菌", "さるもねらきん", "bakteri Salmonella", "サルモネラ (Salmonella) + 菌 (bakteri).", "サルモネラ菌{きん}は卵{たまご}に注意{ちゅうい}します。|Waspadai Salmonella pada telur.", "D8"],
["O157", "おーいちごうなな", "bakteri E. coli O157", "Nama jenis bakteri E. coli (O157).", "O157は生{なま}の肉{にく}に注意{ちゅうい}します。|Waspadai O157 pada daging mentah.", "D8"],
["食中毒予防の三原則", "しょくちゅうどくよぼうのさんげんそく", "tiga prinsip pencegahan keracunan makanan", "食中毒予防 (pencegahan keracunan) + 三 (tiga) + 原則 (prinsip).", "食中毒予防{しょくちゅうどくよぼう}の三原則{さんげんそく}を覚{おぼ}えます。|Saya menghafal tiga prinsip pencegahan keracunan makanan.", "D8"],
/* ---- D9 ---- */
["消防訓練", "しょうぼうくんれん", "latihan penanggulangan kebakaran", "消防 (pemadam kebakaran) + 訓練 (latihan).", "消防訓練{しょうぼうくんれん}は年{ねん}に2回{かい}です。|Latihan kebakaran dua kali setahun.", "D9"],
["自動火災報知設備", "じどうかさいほうちせつび", "sistem alarm kebakaran otomatis", "自動 (otomatis) + 火災 (kebakaran) + 報知 (pemberitahuan) + 設備 (peralatan).", "自動火災報知設備{じどうかさいほうちせつび}を点検{てんけん}します。|Kami memeriksa sistem alarm kebakaran otomatis.", "D9"],
["ユニバーサルデザイン", "ゆにばーさるでざいん", "desain universal yang mudah dipakai semua orang", "Dari bahasa Inggris universal design.", "ユニバーサルデザインの施設{しせつ}です。|Ini fasilitas dengan desain universal.", "D9"],
["吐瀉物", "としゃぶつ", "muntahan", "吐 (muntah) + 瀉 (mengalir keluar) + 物 (benda).", "吐瀉物{としゃぶつ}はマスクをして片{かた}づけます。|Muntahan dibersihkan dengan memakai masker.", "D9"],
["次亜塩素酸ナトリウム", "じあえんそさんなとりうむ", "natrium hipoklorit (disinfektan)", "次亜 (hipo) + 塩素酸 (asam klorat) + ナトリウム (natrium).", "次亜塩素酸{じあえんそさん}ナトリウムで消毒{しょうどく}します。|Saya mendisinfeksi dengan natrium hipoklorit.", "D9"],
];
