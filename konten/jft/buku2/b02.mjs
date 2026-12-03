/* Buku 2 · bentuk た dan ない. PERLU DICEK. */
export default [
{ k:'B5', j:'Pengalaman dan saran', t:'Kamu bisa bercerita tentang pengalaman, daftar kegiatan, dan memberi saran dengan bentuk た.', topik:'〜たことがあります · 〜たり〜たりします · 〜たほうがいいです', perlu:['A6'],
  kata:['経験','映画','日曜日','病院','早い','健康'],
  poin:['**〜たことがあります** = pernah .... Belum pernah: **〜たことがありません**.','**〜たり、〜たりします** = melakukan hal seperti ... dan ... (contoh, bukan daftar lengkap).','**〜たほうがいいです** = sebaiknya ... (saran).'],
  pola:[
   ['[bentuk た] + ことが あります','Pernah ....',[['日本{にほん}へ行{い}ったことがあります。','Saya pernah pergi ke Jepang.'],['すしを食{た}べたことがありません。','Saya belum pernah makan sushi.']],'Bukan "sudah"; artinya pengalaman sepanjang hidup.'],
   ['[bentuk た] + り、[bentuk た] + り します','Melakukan hal seperti ..., ....',[['日曜日{にちようび}は映画{えいが}を見{み}たり、本{ほん}を読{よ}んだりします。','Hari Minggu saya menonton film, membaca buku, dan sebagainya.']],'Kata kerja terakhir tetap diikuti します.'],
   ['[bentuk た] + ほうが いいです','Sebaiknya ....',[['早{はや}く寝{ね}たほうがいいです。','Sebaiknya tidur lebih awal.'],['病院{びょういん}へ行{い}ったほうがいいです。','Sebaiknya pergi ke rumah sakit.']],'Larangan halus: 〜ないほうがいいです (lihat B9).'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Kamu demam. Sebaiknya pergi ke rumah sakit. Saya pernah ke sana sekali." Pakai: 〜たほうがいいです · 〜たことがあります.',jawab:'熱{ねつ}があります。病院{びょういん}へ行{い}ったほうがいいです。私{わたし}は一度{いちど}行{い}ったことがあります。',alasan:'Saran: たほうがいいです. Pengalaman: たことがあります.',kalimat:'Kamu demam. Sebaiknya pergi ke rumah sakit. Saya pernah ke sana sekali.',petunjuk:'〜たほうがいいです · 〜たことがあります',kata:[['熱{ねつ}','demam'],['病院{びょういん}','rumah sakit'],['一度{いちど}','satu kali']]},
  cek:[['日本{にほん}へ 行{い}った ことが あります。',true,'た + ことが あります.','Pernah ke Jepang.'],['早{はや}く 寝{ね}る ほうが いいです。',false,'Saran memakai bentuk た: 寝たほうが.','Sebaiknya tidur cepat.'],['休{やす}みの日{ひ}は 掃除{そうじ}したり、買{か}い物{もの}したり します。',true,'たり、たり + します.','Hari libur membersihkan dan berbelanja.'],['すしを 食{た}べる ことが ありません。',false,'Pengalaman: 食べたことがありません.','Belum pernah makan sushi.']],
  ringkas:['た + ことが あります = pernah.','たり、たり します = contoh kegiatan.','た + ほうが いいです = sebaiknya.'] },

{ k:'B6', j:'Setelah, tetap, dan baru saja', t:'Kamu bisa menyebut urutan waktu dan keadaan dengan 〜たあとで, 〜たまま, 〜たところです, 〜たばかりです.', topik:'〜たあとで · 〜たまま · 〜たところです · 〜たばかりです', perlu:['A6','B5'],
  kata:['会社','薬','靴','駅','昼','電気'],
  poin:['**〜たあとで** = setelah .... **〜たまま** = tetap dalam keadaan itu.','**〜たところです** = baru saja selesai (beberapa menit lalu).','**〜たばかりです** = baru (menurut perasaan pembicara; bisa sebulan lalu).'],
  pola:[
   ['[bentuk た] + あとで','Setelah ....',[['ご飯{はん}を食{た}べたあとで、薬{くすり}を飲{の}みます。','Setelah makan, saya minum obat.']]],
   ['[bentuk た] + まま','Dengan keadaan tetap ....',[['電気{でんき}をつけたまま、出{で}かけました。','Saya pergi dengan lampu masih menyala.']],'Keadaan itu biasanya tidak diharapkan.'],
   ['[bentuk た] + ところです / ばかりです','Baru saja ....',[['今{いま}、駅{えき}に着{つ}いたところです。','Saya baru saja sampai di stasiun.'],['この会社{かいしゃ}に入{はい}ったばかりです。','Saya baru masuk perusahaan ini.']],'ところ = beberapa menit; ばかり = rentang yang terasa "baru".'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya baru masuk perusahaan ini. Saya pulang setelah rapat selesai." Pakai: 〜たばかりです · 〜たあとで.',jawab:'この会社{かいしゃ}に入{はい}ったばかりです。会議{かいぎ}が終{お}わったあとで、帰{かえ}ります。',alasan:'Baru: たばかり. Setelah: たあとで.',kalimat:'Saya baru masuk perusahaan ini. Saya pulang setelah rapat selesai.',petunjuk:'〜たばかりです · 〜たあとで',kata:[['会社{かいしゃ}','perusahaan'],['会議{かいぎ}','rapat'],['終{お}わります','selesai']]},
  cek:[['靴{くつ}を はいた まま 部屋{へや}に 入{はい}らないで ください。',true,'たまま = tetap memakai.','Jangan masuk dengan sepatu.'],['今{いま}、昼{ひる}ご飯{はん}を 食{た}べる ところです。',false,'Baru selesai = 食べたところ.','Baru saja makan siang.'],['日本{にほん}に 来{き}た ばかりです。',true,'た + ばかり.','Baru datang ke Jepang.'],['仕事{しごと}が 終{お}わる あとで、友達{ともだち}に 会{あ}います。',false,'あとで didahului bentuk た.','Setelah kerja, bertemu teman.']],
  ringkas:['た + あとで = setelah; た + まま = tetap.','た + ところです = baru saja (menit lalu).','た + ばかりです = baru (perasaan).'] },

{ k:'B7', j:'Kalau, ketika, dan setelah (たら)', t:'Kamu bisa menyebut syarat dan waktu dengan 〜たら, serta bertanya apa yang sebaiknya dilakukan.', topik:'〜たら · 〜たらいいですか · bentuk た + kata benda', perlu:['A6','B5'],
  kata:['雨','天気','休む','出る','電話','切符'],
  poin:['**[bentuk た]ら** = kalau / begitu / setelah ... (syarat atau waktu).','**〜たらいいですか** = sebaiknya bagaimana? (minta saran).','Bentuk た juga bisa menerangkan benda: **昨日{きのう}買{か}った本{ほん}** = buku yang dibeli kemarin.'],
  pola:[
   ['[bentuk た] + ら','Kalau ..., setelah ....',[['雨{あめ}が降{ふ}ったら、出{で}かけません。','Kalau hujan, saya tidak keluar.'],['仕事{しごと}が終{お}わったら、電話{でんわ}してください。','Setelah kerja selesai, tolong telepon.']]],
   ['[bentuk た] + ら いいですか','Sebaiknya bagaimana?',[['どこで切符{きっぷ}を買{か}ったらいいですか。','Sebaiknya beli tiket di mana?'],['何{なに}を持{も}っていったらいいですか。','Sebaiknya membawa apa?']],'Sering dipakai untuk bertanya ke senior dan atasan.'],
   ['[bentuk た] + [benda]','... yang sudah ....',[['昨日{きのう}買{か}った本{ほん}はおもしろいです。','Buku yang saya beli kemarin menarik.']],'Kalimat penerang selalu di depan bendanya.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Kalau hujan, saya tidak pergi. Sebaiknya saya telepon siapa?" Pakai: 〜たら · 〜たらいいですか.',jawab:'雨{あめ}が降{ふ}ったら、行{い}きません。誰{だれ}に電話{でんわ}したらいいですか。',alasan:'Syarat: たら. Minta saran: たらいいですか.',kalimat:'Kalau hujan, saya tidak pergi. Sebaiknya saya telepon siapa?',petunjuk:'〜たら · 〜たらいいですか',kata:[['雨{あめ}','hujan'],['降{ふ}ります','turun (hujan)'],['電話{でんわ}','telepon']]},
  cek:[['雨{あめ}が 降{ふ}ったら、行{い}きません。',true,'た + ら.','Kalau hujan, tidak pergi.'],['どこで 買{か}うら いいですか。',false,'Benar: 買ったらいいですか.','Sebaiknya beli di mana?'],['昨日{きのう} 見{み}た 映画{えいが}は 面白{おもしろ}かったです。',true,'た + benda.','Film kemarin menarik.'],['家{いえ}に 帰{かえ}ったら、連絡{れんらく}します。',true,'たら = setelah.','Setelah pulang, saya kabari.']],
  ringkas:['た + ら = kalau / setelah.','た + らいいですか = sebaiknya bagaimana?','た + benda = benda yang sudah ....'] },

{ k:'B8', j:'Harus, tidak perlu, dan jangan', t:'Kamu bisa menyatakan kewajiban, tidak perlu, dan larangan dengan bentuk ない.', topik:'〜ないでください · 〜なければなりません · 〜なくてもいいです · 〜ないといけません', perlu:['A4'],
  kata:['薬','注意','規則','忘れる','遅れる','守る'],
  poin:['**〜ないでください** = jangan ....','**〜なければなりません** / **〜ないといけません** = harus ... (bukan kalimat negatif).','**〜なくてもいいです** = tidak perlu ....'],
  pola:[
   ['[bentuk ない] + で ください','Jangan ....',[['ここで写真{しゃしん}を撮{と}らないでください。','Jangan memotret di sini.'],['心配{しんぱい}しないでください。','Jangan khawatir.']]],
   ['[bentuk ない] + なければ なりません / ないと いけません','Harus ....',[['毎日{まいにち}薬{くすり}を飲{の}まなければなりません。','Harus minum obat setiap hari.'],['もう帰{かえ}らないといけません。','Saya harus segera pulang.']],'ないと いけません lebih santai di percakapan.'],
   ['[bentuk ない] + なくても いいです','Tidak perlu ....',[['明日{あした}来{こ}なくてもいいです。','Besok tidak perlu datang.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Aturan: harus pakai helm. Tidak perlu membawa sarung tangan. Jangan lupa." Pakai: 〜なければなりません · 〜なくてもいいです · 〜ないでください.',jawab:'規則{きそく}です。ヘルメットをかぶらなければなりません。手袋{てぶくろ}は持{も}ってこなくてもいいです。忘{わす}れないでください。',alasan:'Harus: なければなりません. Tidak perlu: なくてもいいです. Jangan: ないでください.',kalimat:'Aturan: harus pakai helm. Tidak perlu membawa sarung tangan. Jangan lupa.',petunjuk:'〜なければなりません · 〜なくてもいいです · 〜ないでください',kata:[['規則{きそく}','aturan'],['ヘルメット','helm'],['手袋{てぶくろ}','sarung tangan'],['忘{わす}れます','lupa']]},
  cek:[['毎日{まいにち} 薬{くすり}を 飲{の}まなければ なりません。',true,'なければ なりません = harus.','Harus minum obat tiap hari.'],['明日{あした} 来{こ}なくても いいです。',true,'なくても いいです = tidak perlu.','Besok tidak perlu datang.'],['ここで 写真{しゃしん}を 撮{と}らないで いけません。',false,'Larangan: 撮ってはいけません / 撮らないでください.','Jangan memotret di sini.'],['早{はや}く 起{お}きなければ いいです。',false,'Salah gabungan; benar: 起きなければなりません.','Harus bangun pagi.']],
  ringkas:['ない + で ください = jangan.','ない + なければ なりません / ないと いけません = harus.','ない + なくても いいです = tidak perlu.'] },

{ k:'B9', j:'Niat, tanpa, dan agar tidak', t:'Kamu bisa menyatakan niat tidak melakukan, melakukan tanpa ..., dan "agar tidak ..." dengan bentuk ない.', topik:'〜ないつもりです · 〜ないで · 〜ないほうがいいです · 〜ないように', perlu:['A4','B8'],
  kata:['朝ご飯','遅い','無理','出かける','頑張る'],
  poin:['**〜ないつもりです** = berniat tidak ....','**〜ないで** = tanpa melakukan .... **〜ないほうがいいです** = sebaiknya jangan ....','**〜ないように** = agar tidak .... **〜ないようにしています** = membiasakan diri tidak ....'],
  pola:[
   ['[bentuk ない] + つもりです','Berniat tidak ....',[['今日{きょう}は出{で}かけないつもりです。','Hari ini saya berniat tidak keluar.']]],
   ['[bentuk ない] + で','Tanpa ... (lalu ...).',[['朝{あさ}ご飯{はん}を食{た}べないで、学校{がっこう}へ行{い}きました。','Saya ke sekolah tanpa sarapan.']]],
   ['[bentuk ない] + ほうが いいです','Sebaiknya jangan ....',[['夜{よる}遅{おそ}くコーヒーを飲{の}まないほうがいいです。','Sebaiknya jangan minum kopi larut malam.']]],
   ['[bentuk ない] + ように (します)','Agar tidak .... (membiasakan agar tidak ....)',[['忘{わす}れないように、メモします。','Saya mencatat agar tidak lupa.'],['遅{おく}れないように、早{はや}く出{で}ます。','Saya berangkat lebih awal agar tidak terlambat.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya mencatat agar tidak lupa. Hari ini saya berniat tidak lembur." Pakai: 〜ないように · 〜ないつもりです.',jawab:'忘{わす}れないように、メモします。今日{きょう}は残業{ざんぎょう}しないつもりです。',alasan:'Agar tidak: ないように. Berniat tidak: ないつもり.',kalimat:'Saya mencatat agar tidak lupa. Hari ini saya berniat tidak lembur.',petunjuk:'〜ないように · 〜ないつもりです',kata:[['忘{わす}れます','lupa'],['メモします','mencatat'],['残業{ざんぎょう}','lembur']]},
  cek:[['遅{おく}れないように、早{はや}く 出{で}ます。',true,'ないように = agar tidak.','Berangkat awal agar tidak terlambat.'],['朝{あさ}ご飯{はん}を 食{た}べないで、学校{がっこう}へ 行{い}きました。',true,'ないで = tanpa.','Ke sekolah tanpa sarapan.'],['夜{よる}遅{おそ}く 食{た}べない ほうが いいです。',true,'ないほうがいい = sebaiknya jangan.','Sebaiknya jangan makan larut malam.'],['お酒{さけ}は 飲{の}まない ように つもりです。',false,'Benar: 飲まないつもりです.','Berniat tidak minum alkohol.']],
  ringkas:['ない + つもり = berniat tidak; ない + で = tanpa.','ない + ほうが いい = sebaiknya jangan.','ない + ように = agar tidak.'] },
];
