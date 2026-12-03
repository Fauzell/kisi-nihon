/* Buku 2 · bentuk て. Disusun sendiri dari kumpulan tata bahasa per bentuk kata (pemilik). PERLU DICEK. */
export default [
{ k:'B1', j:'Minta tolong dan minta izin', t:'Kamu bisa meminta, mempersilakan, mengizinkan, dan melarang dengan bentuk て.', topik:'〜てください · 〜てもいいです · 〜てはいけません', perlu:['A3'],
  kata:['名前','写真','辞書','漢字','教える','手伝う'],
  poin:['**[bentuk て]ください** = tolong / silakan .... Tanya izin: **〜てもいいですか**.','**〜てもいいです** = boleh. **〜てはいけません** = tidak boleh.','Makin sopan: **〜てくださいませんか** → **〜ていただけませんか**.'],
  pola:[
   ['[bentuk て] + ください','Tolong ..., silakan ....',[['ここに名前{なまえ}を書{か}いてください。','Tolong tulis nama di sini.'],['もう少{すこ}しゆっくり話{はな}してください。','Tolong bicara sedikit lebih pelan.']],'Ada dua cara memakainya: meminta dan mempersilakan.'],
   ['[bentuk て] + も いいです / は いけません','Boleh .... / Tidak boleh ....',[['ここで写真{しゃしん}を撮{と}ってもいいですか。','Bolehkah memotret di sini?'],['この部屋{へや}に入{はい}ってはいけません。','Tidak boleh masuk ke ruangan ini.']],'Jawaban tidak boleh biasanya: すみません、ちょっと…。'],
   ['[bentuk て] + くださいませんか / くれませんか','Bisakah ...? (lebih halus dari ください)',[['もう一度{いちど}説明{せつめい}してくださいませんか。','Bisakah Anda menjelaskan sekali lagi?'],['窓{まど}を開{あ}けてくれませんか。','Bisakah kamu membuka jendela?']],'くれませんか untuk teman dekat; くださいませんか untuk orang yang lebih tua.'],
   ['[bentuk て] + いただけませんか','Bisakah Anda berkenan ...? (paling halus)',[['使{つか}い方{かた}を教{おし}えていただけませんか。','Bisakah Anda berkenan mengajarkan cara pakainya?']],'Pakai ke atasan dan pelanggan.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang (pada atasan): "Maaf, bisakah Anda mengajarkan cara pakai mesin ini? Bolehkah saya memotretnya?" Pakai: 〜ていただけませんか · 〜てもいいですか.',jawab:'すみません、この機械{きかい}の使{つか}い方{かた}を教{おし}えていただけませんか。写真{しゃしん}を撮{と}ってもいいですか。',alasan:'Ke atasan: ていただけませんか. Minta izin: てもいいですか.',kalimat:'Maaf, bisakah Anda mengajarkan cara pakai mesin ini? Bolehkah saya memotretnya?',petunjuk:'〜ていただけませんか · 〜てもいいですか',kata:[['機械{きかい}','mesin'],['使{つか}い方{かた}','cara pakai'],['教{おし}えます','mengajarkan'],['写真{しゃしん}を撮{と}ります','memotret']]},
  cek:[['ここに 名前{なまえ}を 書{か}いて ください。',true,'て + ください.','Tolong tulis nama di sini.'],['ここで たばこを 吸{す}っては いけます。',false,'Larangan: ては いけません.','Tidak boleh merokok di sini.'],['社長{しゃちょう}、これを 見{み}て くれませんか。',false,'Ke atasan pakai ていただけませんか.','Pak Direktur, bisakah Anda melihat ini?'],['辞書{じしょ}を 使{つか}っても いいですか。',true,'ても + いいですか = minta izin.','Bolehkah memakai kamus?']],
  ringkas:['て + ください = tolong; ても いいです = boleh; ては いけません = tidak boleh.','Makin halus: くれませんか → くださいませんか → いただけませんか.','Ke atasan dan pelanggan pakai ていただけませんか.'] },

{ k:'B2', j:'Sedang melakukan dan keadaan sekarang', t:'Kamu bisa menyebut kegiatan yang sedang berlangsung dan keadaan akibat suatu tindakan dengan 〜ています dan 〜てあります.', topik:'〜ています · 〜てあります · 〜ていません · 〜てしまいます', perlu:['A3','B1'],
  kata:['電話','電気','つける','消す','壊れる','地図'],
  poin:['**〜ています** = sedang ... atau keadaannya masih begitu (電気{でんき}がついています = lampu menyala).','**〜てあります** = sudah dilakukan dengan sengaja, hasilnya terlihat (地図{ちず}が貼{は}ってあります).','**〜てしまいます** = sudah selesai, atau terlanjur (penyesalan). **〜ていません** = belum.'],
  pola:[
   ['[bentuk て] + います','Sedang ...; atau keadaan yang masih berlanjut.',[['ミラーさんは今{いま}、電話{でんわ}をかけています。','Pak Miller sedang menelepon.'],['電気{でんき}がついています。','Lampunya menyala.']],'Kata kerja perubahan (つく, 割{わ}れる, 壊{こわ}れる) → keadaan hasilnya.'],
   ['[bentuk て] + あります','Sudah dibuat begitu (sengaja).',[['壁{かべ}に地図{ちず}が貼{は}ってあります。','Peta sudah ditempel di dinding.'],['机{つくえ}の上{うえ}に書類{しょるい}が置{お}いてあります。','Dokumen sudah diletakkan di atas meja.']],'あります butuh kata kerja yang punya pelaku (貼る, 置く); bendanya pakai が.'],
   ['[bentuk て] + しまいます / いません','Sudah selesai / terlanjur. / Belum.',[['宿題{しゅくだい}をしてしまいました。','Saya sudah menyelesaikan PR.'],['まだ昼{ひる}ご飯{はん}を食{た}べていません。','Saya belum makan siang.']],'しまいました bisa terasa menyesal: 財布{さいふ}を忘{わす}れてしまいました.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Lampunya menyala. Saya terlanjur lupa mematikannya." Pakai: 〜ています · 〜てしまいました.',jawab:'電気{でんき}がついています。消{け}すのを忘{わす}れてしまいました。',alasan:'Keadaan: ついています. Terlanjur: 忘れてしまいました.',kalimat:'Lampunya menyala. Saya terlanjur lupa mematikannya.',petunjuk:'〜ています · 〜てしまいました',kata:[['電気{でんき}','lampu, listrik'],['つきます','menyala'],['消{け}します','mematikan'],['忘{わす}れます','lupa']]},
  cek:[['窓{まど}が 壊{こわ}れて います。',true,'Keadaan hasil: 壊れています.','Jendelanya rusak.'],['壁{かべ}に 地図{ちず}が 貼{は}って います。',false,'Sengaja ditempel: 貼ってあります.','Peta ditempel di dinding.'],['まだ ご飯{はん}を 食{た}べて いません。',true,'Belum = 〜ていません.','Belum makan.'],['宿題{しゅくだい}を して しまいました。',true,'しまいました = sudah selesai.','Sudah menyelesaikan PR.']],
  ringkas:['て + います = sedang / keadaan sekarang; て + いません = belum.','て + あります = sengaja sudah dibuat, hasilnya terlihat.','て + しまいます = selesai atau terlanjur.'] },

{ k:'B3', j:'Urutan, persiapan, dan mencoba', t:'Kamu bisa menyebut urutan kegiatan, persiapan, dan percobaan dengan 〜てから, 〜ておきます, 〜てみます, 〜てきます.', topik:'〜てから · 〜ておきます · 〜てみます · 〜てきます / 〜ていきます · 〜とおりに', perlu:['A3','B2'],
  kata:['会議','予約','準備','説明','飲み物','買い物'],
  poin:['**〜てから** = setelah .... **〜ておきます** = melakukan dulu sebagai persiapan.','**〜てみます** = mencoba. **〜てきます** = pergi lalu kembali; **〜ていきます** = pergi sambil membawa / terus ke depan.','**〜とおりに** = sesuai dengan ...; boleh て atau た di depannya.'],
  pola:[
   ['[bentuk て] + から','Setelah ....',[['ご飯{はん}を食{た}べてから、勉強{べんきょう}します。','Setelah makan, saya belajar.'],['シャワーを浴{あ}びてから、寝{ね}ます。','Setelah mandi, saya tidur.']],'Dua kegiatan berurutan; yang kedua di akhir kalimat.'],
   ['[bentuk て] + おきます / みます','Disiapkan dulu. / Dicoba.',[['会議{かいぎ}の前{まえ}に、資料{しりょう}をコピーしておきます。','Sebelum rapat, saya menggandakan bahan dulu.'],['この料理{りょうり}を食{た}べてみます。','Saya akan mencoba makanan ini.']]],
   ['[bentuk て] + きます / いきます','Pergi lalu kembali. / Pergi sambil membawa.',[['ちょっと飲{の}み物{もの}を買{か}ってきます。','Saya beli minuman sebentar lalu kembali.'],['荷物{にもつ}を持{も}っていきます。','Saya akan membawa barangnya.']]],
   ['[bentuk て / た] + とおりに','Sesuai dengan ....',[['私{わたし}が言{い}ったとおりにしてください。','Tolong lakukan seperti yang saya katakan.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Sebelum rapat, saya menyiapkan bahan dulu. Setelah itu saya beli minuman sebentar." Pakai: 〜ておきます · 〜てきます.',jawab:'会議{かいぎ}の前{まえ}に、資料{しりょう}を準備{じゅんび}しておきます。それから、飲{の}み物{もの}を買{か}ってきます。',alasan:'Persiapan: ておきます. Pergi-kembali: てきます.',kalimat:'Sebelum rapat, saya menyiapkan bahan dulu. Setelah itu saya beli minuman sebentar.',petunjuk:'〜ておきます · 〜てきます',kata:[['会議{かいぎ}','rapat'],['資料{しりょう}','bahan, dokumen'],['準備{じゅんび}します','menyiapkan'],['飲{の}み物{もの}','minuman']]},
  cek:[['仕事{しごと}が 終{お}わってから、帰{かえ}ります。',true,'てから = setelah.','Setelah kerja selesai, saya pulang.'],['旅行{りょこう}の 前{まえ}に、ホテルを 予約{よやく}して おきます。',true,'ておきます = persiapan.','Sebelum bepergian, saya pesan hotel dulu.'],['銀行{ぎんこう}へ 行{い}って みます。',false,'Pergi-kembali = 行ってきます, bukan みます.','Saya pergi ke bank lalu kembali.'],['ちょっと 飲{の}み物{もの}を 買{か}って きます。',true,'てきます = pergi lalu kembali.','Beli minuman sebentar lalu kembali.']],
  ringkas:['て + から = setelah; て + おきます = persiapan; て + みます = mencoba.','て + きます = pergi lalu kembali; て + いきます = pergi sambil membawa.','て / た + とおりに = sesuai dengan ....'] },

{ k:'B4', j:'Memberi dan menerima bantuan', t:'Kamu bisa menyebut siapa yang membantu siapa dengan 〜てあげます, 〜てもらいます, 〜てくれます.', topik:'〜てあげます · 〜てもらいます · 〜てくれます', perlu:['A3','B1'],
  kata:['あげる','もらう','くれる','親切','世話','連絡'],
  poin:['**〜てあげます** = melakukan sesuatu untuk orang lain (aku → dia).','**〜てもらいます** = menerima bantuan; yang membantu pakai に. **〜てくれます** = orang lain membantu aku; yang membantu pakai が.','Kunci: lihat siapa yang bekerja dan dari sudut siapa kalimat dibuat.'],
  pola:[
   ['[orang]に + [bentuk て] + あげます','Melakukan ... untuk (orang).',[['私{わたし}は妹{いもうと}に日本語{にほんご}を教{おし}えてあげました。','Saya mengajari adik bahasa Jepang.']],'Ke atasan pakai あげる dengan hati-hati; terasa memberi jasa.'],
   ['[orang]に + [bentuk て] + もらいます','Saya dibantu (orang).',[['私{わたし}は先生{せんせい}に作文{さくぶん}を直{なお}してもらいました。','Saya dibantu guru memperbaiki karangan.'],['友達{ともだち}に駅{えき}まで送{おく}ってもらいました。','Saya diantar teman sampai stasiun.']]],
   ['[orang]が + [bentuk て] + くれます','(Orang) melakukan ... untuk saya.',[['友達{ともだち}が日本語{にほんご}を教{おし}えてくれました。','Teman mengajari saya bahasa Jepang.'],['兄{あに}が自転車{じてんしゃ}を直{なお}してくれました。','Kakak memperbaiki sepeda saya.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Rekan kerja mengajari saya cara kerja mesin. Saya mengantar teman sampai stasiun." Pakai: 〜てくれました · 〜てあげました.',jawab:'同僚{どうりょう}が機械{きかい}の使{つか}い方{かた}を教{おし}えてくれました。私{わたし}は友達{ともだち}を駅{えき}まで送{おく}ってあげました。',alasan:'Orang lain → saya: てくれました. Saya → orang lain: てあげました.',kalimat:'Rekan kerja mengajari saya cara kerja mesin. Saya mengantar teman sampai stasiun.',petunjuk:'〜てくれました · 〜てあげました',kata:[['同僚{どうりょう}','rekan kerja'],['機械{きかい}','mesin'],['教{おし}えます','mengajarkan'],['送{おく}ります','mengantar']]},
  cek:[['先輩{せんぱい}が 仕事{しごと}を 教{おし}えて くれました。',true,'Yang membantu pakai が + くれました.','Senior mengajari saya pekerjaan.'],['私{わたし}は 先生{せんせい}が 作文{さくぶん}を 直{なお}して もらいました。',false,'Pakai に: 先生に直してもらいました.','Saya dibantu guru memperbaiki karangan.'],['私{わたし}は 友達{ともだち}に 荷物{にもつ}を 持{も}って あげました。',true,'あげました = saya membantu.','Saya membawakan barang teman.'],['母{はは}が 料理{りょうり}を 作{つく}って くれました。',true,'Ibu membuat untuk saya.','Ibu membuatkan masakan untuk saya.']],
  ringkas:['あげます = saya → orang; くれます = orang → saya (が); もらいます = saya dibantu (に).','Lihat dulu siapa yang bekerja.','Ke atasan, hati-hati memakai あげます.'] },
];
