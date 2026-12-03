/* Buku 2 · bentuk biasa, syarat, potensial, maksud, pasif, kausatif, hormat. PERLU DICEK. */
export default [
{ k:'B15', j:'Pendapat, kabar, dan dugaan', t:'Kamu bisa menyampaikan pendapat, kutipan, dan dugaan dengan bentuk biasa.', topik:'〜と思います · 〜と言います · 〜でしょう · 〜かもしれません', perlu:['A7'],
  kata:['思う','言う','大丈夫','雪','先生','忙しい'],
  poin:['**[bentuk biasa]と思{おも}います** = saya kira .... **〜と言{い}います** = (dia) mengatakan bahwa ....','**〜でしょう** = mungkin / bukan? **〜かもしれません** = mungkin saja ....','Bentuk biasa = kata kerja, kata sifat, dan kata benda dalam bentuk tidak sopan (行く, 高い, 学生{がくせい}だ).'],
  pola:[
   ['[bentuk biasa] + と 思{おも}います','Saya kira ....',[['明日{あした}は雨{あめ}が降{ふ}ると思{おも}います。','Saya kira besok hujan.'],['この仕事{しごと}は大変{たいへん}だと思{おも}います。','Saya kira pekerjaan ini berat.']],'Kata benda / sifat-な memakai だ sebelum と.'],
   ['[bentuk biasa] + と 言{い}います','Mengatakan bahwa ....',[['田中{たなか}さんは明日{あした}来{く}ると言{い}いました。','Pak Tanaka bilang akan datang besok.']]],
   ['[bentuk biasa] + と 伝{つた}えていただけませんか','Bisakah Anda menyampaikan bahwa ...?',[['田中{たなか}さんに、明日{あした}は行{い}けないと伝{つた}えていただけませんか。','Bisakah Anda menyampaikan ke Pak Tanaka bahwa besok saya tidak bisa pergi?']],'Pesan titipan yang sopan, sering dipakai di telepon kerja.'],
   ['[bentuk biasa] + でしょう / かもしれません','Mungkin ... / bisa jadi ....',[['明日{あした}は雪{ゆき}が降{ふ}るかもしれません。','Besok mungkin turun salju.'],['あの人{ひと}は先生{せんせい}でしょう。','Orang itu mungkin guru.']],'かもしれません lebih lemah dari でしょう.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya kira pekerjaan ini berat. Atasan bilang besok mungkin turun hujan." Pakai: 〜と思います · 〜と言いました · 〜かもしれません.',jawab:'この仕事{しごと}は大変{たいへん}だと思{おも}います。上司{じょうし}は明日{あした}は雨{あめ}が降{ふ}るかもしれないと言{い}いました。',alasan:'Pendapat: と思います. Kutipan: と言いました. Dugaan: かもしれない.',kalimat:'Saya kira pekerjaan ini berat. Atasan bilang besok mungkin turun hujan.',petunjuk:'〜と思います · 〜と言いました · 〜かもしれません',kata:[['大変{たいへん}','berat, repot'],['上司{じょうし}','atasan'],['雨{あめ}','hujan']]},
  cek:[['明日{あした}は 雨{あめ}が 降{ふ}ると 思{おも}います。',true,'Biasa + と思います.','Saya kira besok hujan.'],['彼{かれ}は 来{こ}ないかも しれません。',true,'ない + かもしれません.','Dia mungkin tidak datang.'],['この 仕事{しごと}は 大変{たいへん}ですと 思{おも}います。',false,'Sebelum と pakai bentuk biasa: 大変だと.','Saya kira ini berat.'],['先生{せんせい}は 来週{らいしゅう} 行{い}くと 言{い}いました。',true,'Biasa + と言いました.','Guru bilang akan pergi minggu depan.']],
  ringkas:['Bentuk biasa + と思います = saya kira; + と言います = mengatakan bahwa.','+ でしょう / かもしれません = mungkin.','Kata benda dan sifat-な memakai だ.'] },

{ k:'B16', j:'Kabar, kesan, alasan, dan kontras', t:'Kamu bisa menyampaikan kabar, kesan, alasan, dan "padahal" dengan bentuk biasa.', topik:'〜そうです (kabar) · 〜ようです · 〜んです · 〜ので · 〜のに · 〜ため', perlu:['A7','B15'],
  kata:['遅れる','事故','用事','約束','台風','止まる'],
  poin:['**[biasa]そうです** = katanya ... (kabar). **〜ようです** = rupanya ... (dugaan dari petunjuk).','**〜んです** = penjelasan alasan. **〜ので / 〜ため** = karena .... **〜のに** = padahal ....','Awas **そう**: ます- + そう = tampaknya akan; biasa + そう = katanya.'],
  pola:[
   ['[biasa] + そうです / ようです','Katanya .... / Rupanya ....',[['明日{あした}は雨{あめ}が降{ふ}るそうです。','Katanya besok hujan.'],['外{そと}は雨{あめ}が降{ふ}っているようです。','Sepertinya di luar hujan.']]],
   ['[biasa] + んです','Soalnya ... (penjelasan).',[['どうして遅{おく}れたんですか。','Mengapa terlambat?'],['電車{でんしゃ}が遅{おく}れたんです。','Soalnya keretanya terlambat.']]],
   ['[biasa] + ので / ため','Karena ....',[['雨{あめ}が降{ふ}っているので、出{で}かけません。','Karena hujan, saya tidak keluar.'],['台風{たいふう}が来{き}たため、電車{でんしゃ}が止{と}まりました。','Karena topan, kereta berhenti.']],'ので lebih lembut dari から; ため lebih resmi.'],
   ['[biasa] + のに','Padahal ....',[['約束{やくそく}したのに、彼{かれ}は来{き}ませんでした。','Padahal sudah berjanji, dia tidak datang.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Maaf, saya terlambat. Soalnya keretanya berhenti karena kecelakaan." Pakai: 〜んです · 〜ため.',jawab:'すみません、遅{おく}れました。事故{じこ}のため、電車{でんしゃ}が止{と}まったんです。',alasan:'Alasan: ため. Penjelasan: んです.',kalimat:'Maaf, saya terlambat. Soalnya keretanya berhenti karena kecelakaan.',petunjuk:'〜ため · 〜んです',kata:[['遅{おく}れます','terlambat'],['事故{じこ}','kecelakaan'],['止{と}まります','berhenti']]},
  cek:[['明日{あした}は 雨{あめ}が 降{ふ}るそうです。',true,'Biasa + そうです = katanya.','Katanya besok hujan.'],['雨{あめ}が 降{ふ}りそうです。',true,'ます- + そうです = tampaknya.','Tampaknya akan hujan.'],['約束{やくそく}したのに、彼{かれ}は 来{き}ました。',false,'のに = padahal; hasilnya harus berlawanan (来ませんでした).','Padahal berjanji, dia datang.'],['用事{ようじ}が あるので、先{さき}に 帰{かえ}ります。',true,'ので = karena.','Karena ada urusan, saya pulang dulu.']],
  ringkas:['Biasa + そうです = katanya; ます- + そうです = tampaknya.','ので / ため = karena; んです = penjelasan.','のに = padahal.'] },

{ k:'B17', j:'Syarat dan sekalipun', t:'Kamu bisa membedakan 〜ば, 〜たら, 〜なら, dan 〜ても dalam kalimat.', topik:'〜ば · 〜たら · 〜なら · 〜ても', perlu:['A10','B7'],
  kata:['時間','安い','暇','手伝う','試合'],
  poin:['**〜ば** = kalau (syarat umum). **〜たら** = kalau / setelah. **〜なら** = kalau memang (menanggapi).','**〜ても** = sekalipun .... Pakai untuk "tetap".','Kalau ragu, 〜たら paling aman untuk percakapan sehari-hari.'],
  pola:[
   ['[ば] / [た + ら]','Kalau ....',[['時間{じかん}があれば、行{い}きます。','Kalau ada waktu, saya pergi.'],['家{いえ}に帰{かえ}ったら、電話{でんわ}します。','Setelah pulang, saya telepon.']]],
   ['[biasa] + なら','Kalau memang ... (menanggapi lawan bicara).',[['日本{にほん}へ行{い}くなら、京都{きょうと}がいいです。','Kalau ke Jepang, Kyoto bagus.']]],
   ['[bentuk て] + も','Sekalipun ....',[['雨{あめ}が降{ふ}っても、試合{しあい}をします。','Sekalipun hujan, pertandingan jalan.'],['高{たか}くても、買{か}います。','Sekalipun mahal, saya beli.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Kalau ada waktu, tolong bantu saya. Sekalipun hujan, saya tetap pergi." Pakai: 〜ば · 〜ても.',jawab:'時間{じかん}があれば、手伝{てつだ}ってください。雨{あめ}が降{ふ}っても、行{い}きます。',alasan:'Kalau: ば. Sekalipun: ても.',kalimat:'Kalau ada waktu, tolong bantu saya. Sekalipun hujan, saya tetap pergi.',petunjuk:'〜ば · 〜ても',kata:[['時間{じかん}','waktu'],['手伝{てつだ}います','membantu'],['雨{あめ}','hujan']]},
  cek:[['時間{じかん}が あれば、行{い}きます。',true,'ば = kalau.','Kalau ada waktu, pergi.'],['雨{あめ}が 降{ふ}っても、試合{しあい}を します。',true,'ても = sekalipun.','Sekalipun hujan, tetap bertanding.'],['安{やす}くたら、買{か}います。',false,'Sifat-い + ば / かったら: 安ければ.','Kalau murah, saya beli.'],['日本{にほん}へ 行{い}くなら、京都{きょうと}が いいです。',true,'なら = kalau memang.','Kalau ke Jepang, Kyoto bagus.']],
  ringkas:['ば / たら = kalau; なら = kalau memang.','て + も = sekalipun.','Percakapan sehari-hari: たら paling aman.'] },

];
