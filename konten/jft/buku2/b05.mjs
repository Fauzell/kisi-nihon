/* Buku 2 · pelajaran tambahan (N1–N8): て (sebab, sekalipun), potensial, maksud, imperatif, larangan, pasif, kausatif, hormat. PERLU DICEK. */
export default [
{ k:'N1', j:'Sebab dan sekalipun (なくて, ても)', t:'Kamu bisa menyebut sebab perasaan dengan 〜なくて dan "sekalipun" dengan 〜ても.',
  kata:['家族','疲れる','忙しい','雨','毎日','勉強'],
  poin:['**[bentuk ない → なくて]** = karena tidak ... (sebab yang berujung perasaan atau ketidakmampuan).','**[bentuk て]も** = sekalipun ...; bagian akhir tetap jalan.','Sifat-い: 〜くても (忙{いそが}しくても). Kata benda / sifat-な: 〜でも.'],
  pola:[
   ['[bentuk ない → なくて]','Karena tidak ....',[['家族{かぞく}に会{あ}えなくて、寂{さび}しいです。','Saya kesepian karena tidak bisa bertemu keluarga.'],['お金{かね}がなくて、買{か}えません。','Saya tidak bisa beli karena tidak punya uang.']],'Bagian akhir berisi perasaan atau keadaan, bukan perintah.'],
   ['[bentuk て] + も','Sekalipun ....',[['雨{あめ}が降{ふ}っても、行{い}きます。','Sekalipun hujan, saya tetap pergi.'],['忙{いそが}しくても、毎日{まいにち}勉強{べんきょう}します。','Sekalipun sibuk, saya belajar tiap hari.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya capek karena tidak bisa tidur. Sekalipun sibuk, saya tetap belajar." Pakai: 〜なくて · 〜ても.',jawab:'寝{ね}られなくて、疲{つか}れました。忙{いそが}しくても、勉強{べんきょう}します。',alasan:'Sebab: なくて. Sekalipun: ても (sifat-い → くても).',kalimat:'Saya capek karena tidak bisa tidur. Sekalipun sibuk, saya tetap belajar.',petunjuk:'〜なくて · 〜ても',kata:[['寝{ね}られます','bisa tidur'],['疲{つか}れます','capek'],['忙{いそが}しい','sibuk']]},
  cek:[['家族{かぞく}に 会{あ}えなくて、寂{さび}しいです。',true,'なくて = sebab perasaan.','Kesepian karena tidak bisa bertemu keluarga.'],['雨{あめ}が 降{ふ}っても、行{い}きます。',true,'ても = sekalipun.','Sekalipun hujan, tetap pergi.'],['忙{いそが}しいても、勉強{べんきょう}します。',false,'Sifat-い: 忙しくても.','Sekalipun sibuk, tetap belajar.'],['お金{かね}が なくて、買{か}えません。',true,'なくて = karena tidak.','Tidak bisa membeli karena tidak punya uang.']],
  ringkas:['なくて = karena tidak (berujung perasaan / ketidakmampuan).','て + も = sekalipun.','Sifat-い → くても; kata benda / sifat-な → でも.'] },

{ k:'N2', j:'Bisa melakukan (bentuk potensial)', t:'Kamu bisa mengubah kata kerja ke bentuk potensial dan memakainya untuk menyatakan kemampuan.',
  kata:['できる','話す','作る','見える','聞こえる','買う'],
  poin:['Kelompok I: akhiran **u → e + る** (話{はな}す → 話{はな}せる). Kelompok II: **る → られる** (食{た}べる → 食{た}べられる).','Kelompok III: する → **できる**, 来{く}る → **来{こ}られる**.','Objek biasanya pakai **が** (日本語{にほんご}**が**話{はな}せます).'],
  pola:[
   ['[bentuk potensial]','Bisa ... / mampu ....',[['私{わたし}は日本語{にほんご}が話{はな}せます。','Saya bisa berbahasa Jepang.'],['この店{みせ}で魚{さかな}が買{か}えます。','Ikan bisa dibeli di toko ini.']]],
   ['[bentuk potensial] + ように なります / します','Jadi bisa .... / Berusaha agar bisa ....',[['漢字{かんじ}が読{よ}めるようになりました。','Saya jadi bisa membaca kanji.'],['日本語{にほんご}が話{はな}せるように、毎日{まいにち}練習{れんしゅう}します。','Saya berlatih tiap hari agar bisa berbahasa Jepang.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya bisa memasak sendiri. Saya berlatih tiap hari agar bisa bicara bahasa Jepang." Pakai: bentuk potensial · 〜ように.',jawab:'一人{ひとり}で料理{りょうり}が作{つく}れます。日本語{にほんご}が話{はな}せるように、毎日{まいにち}練習{れんしゅう}します。',alasan:'Bisa: 作れます (potensial). Agar bisa: 話せるように.',kalimat:'Saya bisa memasak sendiri. Saya berlatih tiap hari agar bisa bicara bahasa Jepang.',petunjuk:'bentuk potensial · 〜ように',kata:[['作{つく}れます','bisa membuat'],['話{はな}せます','bisa bicara'],['練習{れんしゅう}','latihan']]},
  cek:[['日本語{にほんご}が 話{はな}せます。',true,'Kelompok I: 話す → 話せる.','Bisa berbahasa Jepang.'],['魚{さかな}が 食{た}べれます。',false,'Kelompok II: 食べられます.','Bisa makan ikan.'],['漢字{かんじ}が 読{よ}める ように なりました。',true,'Potensial + ようになりました.','Jadi bisa membaca kanji.'],['この 店{みせ}で 魚{さかな}を 買{か}えます。',true,'Boleh を atau が; ini wajar.','Ikan bisa dibeli di toko ini.']],
  ringkas:['Kelompok I: u → eる; kelompok II: る → られる; する → できる; 来る → 来られる.','Objek biasanya が.','Potensial + ようになります = jadi bisa.'] },

{ k:'N3', j:'Ajakan dan niat (bentuk maksud)', t:'Kamu bisa mengubah kata kerja ke bentuk maksud dan memakainya untuk ajakan, niat, dan rencana.',
  kata:['将来','来年','休む','帰る','一緒','夢'],
  poin:['Kelompok I: akhiran **u → お + う** (行{い}く → 行{い}こう). Kelompok II: **る → よう** (食{た}べる → 食{た}べよう). する → しよう, 来{く}る → 来{こ}よう.','**〜ようと思{おも}います** = berniat; **〜ようと思{おも}っています** = sudah berencana.','**〜ようか** = bagaimana kalau kita ...? (teman dekat).'],
  pola:[
   ['[bentuk maksud]','Ayo ... / akan ....',[['もう帰{かえ}ろう。','Ayo pulang.'],['一緒{いっしょ}に昼{ひる}ご飯{はん}を食{た}べよう。','Ayo makan siang bersama.']],'Santai; ke atasan pakai ましょう.'],
   ['[bentuk maksud] + と 思{おも}います / 思{おも}っています','Berniat .... / Sudah berencana ....',[['来年{らいねん}、日本{にほん}へ行{い}こうと思{おも}います。','Saya berniat ke Jepang tahun depan.'],['将来{しょうらい}、自分{じぶん}の店{みせ}を開{ひら}こうと思{おも}っています。','Saya berencana membuka toko sendiri.']]],
   ['[bentuk maksud] + か','Bagaimana kalau ...?',[['ちょっと休{やす}もうか。','Bagaimana kalau istirahat sebentar?']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Tahun depan saya berniat ke Jepang. Bagaimana kalau kita istirahat sebentar?" Pakai: 〜ようと思います · 〜ようか.',jawab:'来年{らいねん}、日本{にほん}へ行{い}こうと思{おも}います。ちょっと休{やす}もうか。',alasan:'Niat: ようと思います. Ajakan santai: ようか.',kalimat:'Tahun depan saya berniat ke Jepang. Bagaimana kalau kita istirahat sebentar?',petunjuk:'〜ようと思います · 〜ようか',kata:[['来年{らいねん}','tahun depan'],['休{やす}みます','istirahat']]},
  cek:[['もう 帰{かえ}ろう。',true,'Kelompok I: 帰る → 帰ろう.','Ayo pulang.'],['一緒{いっしょ}に 食{た}べろう。',false,'Kelompok II: 食べよう.','Ayo makan bersama.'],['来年{らいねん}、日本{にほん}へ 行{い}こうと 思{おも}います。',true,'Maksud + と思います.','Berniat ke Jepang tahun depan.'],['ちょっと 休{やす}もうか。',true,'Maksud + か.','Bagaimana kalau istirahat?']],
  ringkas:['Kelompok I: u → おう; kelompok II: る → よう.','Maksud + と思います = berniat; + と思っています = sudah berencana.','Maksud + か = bagaimana kalau ...?'] },

{ k:'N4', j:'Perintah keras (bentuk imperatif)', t:'Kamu bisa mengenali bentuk perintah keras yang kamu dengar dari atasan atau rambu.',
  kata:['早い','急ぐ','書く','止まる','注意','来る'],
  poin:['Kelompok I: akhiran **u → e** (書{か}く → 書{か}け). Kelompok II: **る → ろ** (食{た}べる → 食{た}べろ).','する → **しろ**, 来{く}る → **来{こ}い**.','Bentuk ini **kasar**. Kenali untuk mendengar; jangan dipakai ke orang lain.'],
  pola:[
   ['[bentuk imperatif]','Lakukan! (keras)',[['早{はや}く来{こ}い。','Cepat datang!'],['ここに名前{なまえ}を書{か}け。','Tulis nama di sini!']],'Dipakai atasan yang marah, pelatih, rambu "止{と}まれ" (berhenti).'],
  ],
  sit:{tanya:'Kamu mendengar bos berteriak "急{いそ}げ!". Apa artinya, dan sopan atau kasar?',jawab:'急{いそ}げ = "Cepat!" (kasar). Versi sopan: 急{いそ}いでください。',alasan:'Imperatif 急ぐ → 急げ; sopan memakai て + ください.',kalimat:'Cepat! (kasar). Versi sopan: tolong cepat.',petunjuk:'bentuk imperatif',kata:[['急{いそ}げ','Cepat!'],['急{いそ}いでください','tolong cepat']]},
  cek:[['早{はや}く 来{こ}い。',true,'来る → 来い.','Cepat datang!'],['ここに 書{か}け。',true,'書く → 書け.','Tulis di sini!'],['食{た}べるろ。',false,'Kelompok II: 食べろ (る diganti ろ).','Makan!'],['社長{しゃちょう}に 「来{こ}い」と 言{い}います。',false,'Ke atasan jangan pakai imperatif.','Berkata "datang" ke direktur.']],
  ringkas:['Kelompok I: u → e; kelompok II: る → ろ; する → しろ; 来る → 来い.','Bentuk ini kasar.','Kenali saja; jangan dipakai ke orang lain.'] },

{ k:'N5', j:'Larangan keras (〜な)', t:'Kamu bisa mengenali larangan keras 〜な yang sering terlihat di rambu dan terdengar di tempat kerja.',
  kata:['入る','危ない','規則','守る','止まる','注意'],
  poin:['**[bentuk kamus]な** = jangan ...! (keras).','Contoh rambu: 入{はい}るな (jangan masuk), 触{さわ}るな (jangan sentuh).','Lebih sopan: **〜ないでください** (lihat Bab 3).'],
  pola:[
   ['[bentuk kamus] + な','Jangan ...! (keras)',[['ここに入{はい}るな。','Jangan masuk ke sini!'],['触{さわ}るな。','Jangan sentuh!']],'Mirip bentuk perintah: kasar. Cukup kenali.'],
  ],
  sit:{tanya:'Di mesin tertulis 「触{さわ}るな」. Apa artinya, dan apa versi sopannya?',jawab:'Artinya "Jangan sentuh!". Versi sopan: 触{さわ}らないでください。',alasan:'Larangan keras: kamus + な. Sopan: ない + でください.',kalimat:'Artinya "Jangan sentuh!". Versi sopan: tolong jangan menyentuh.',petunjuk:'〜な · 〜ないでください',kata:[['触{さわ}ります','menyentuh'],['入{はい}ります','masuk']]},
  cek:[['ここに 入{はい}るな。',true,'Kamus + な.','Jangan masuk!'],['触{さわ}りますな。',false,'Pakai bentuk kamus: 触るな.','Jangan sentuh!'],['社長{しゃちょう}に 「行{い}くな」と 言{い}います。',false,'Terlalu kasar ke atasan.','Berkata "jangan pergi" ke direktur.'],['ここに 入{はい}らないで ください。',true,'Versi sopan larangan.','Tolong jangan masuk.']],
  ringkas:['Kamus + な = jangan! (keras).','Dilihat di rambu dan didengar dari atasan marah.','Versi sopan: 〜ないでください.'] },

{ k:'N6', j:'Dikenai tindakan (bentuk pasif)', t:'Kamu bisa membentuk kalimat pasif dan membedakan pelaku (に) dari yang dikenai.',
  kata:['叱る','褒める','建てる','読む','使う','作る'],
  poin:['Kelompok I: **u → a + れる** (叱{しか}る → 叱{しか}られる). Kelompok II: **る → られる** (褒{ほ}める → 褒{ほ}められる).','Pelaku pakai **に**: 先生{せんせい}にほめられました.','Benda yang dikenai bisa jadi subjek: 建物{たてもの}は建{た}てられました.'],
  pola:[
   ['[orang] は [pelaku] に + [bentuk pasif]','Saya dikenai tindakan (oleh pelaku).',[['私{わたし}は先生{せんせい}にほめられました。','Saya dipuji guru.'],['私{わたし}は弟{おとうと}にパソコンを使{つか}われました。','Komputer saya dipakai adik (saya terganggu).']]],
   ['[benda] は + [bentuk pasif]','Benda dikenai tindakan.',[['この建物{たてもの}は200年{ねん}前{まえ}に建{た}てられました。','Bangunan ini dibangun 200 tahun lalu.'],['この本{ほん}は多{おお}くの人{ひと}に読{よ}まれています。','Buku ini dibaca banyak orang.']]],
   ['[benda] + から / で + 作{つく}られます','Dibuat dari ....',[['ワインはぶどうから作{つく}られます。','Anggur dibuat dari buah anggur.'],['この机{つくえ}は木{き}で作{つく}られています。','Meja ini dibuat dari kayu.']],'から = bahan berubah wujud; で = bahan masih terlihat.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang: "Saya dimarahi atasan. Meja ini dibuat dari kayu." Pakai: 〜られます.',jawab:'私{わたし}は上司{じょうし}に叱{しか}られました。この机{つくえ}は木{き}で作{つく}られています。',alasan:'Dimarahi: 叱られる (pelaku に). Dibuat dari: 作られる.',kalimat:'Saya dimarahi atasan. Meja ini dibuat dari kayu.',petunjuk:'〜られます',kata:[['叱{しか}られます','dimarahi'],['上司{じょうし}','atasan'],['作{つく}られます','dibuat']]},
  cek:[['私{わたし}は 先生{せんせい}に ほめられました。',true,'Pasif: pelaku pakai に.','Saya dipuji guru.'],['この 建物{たてもの}は 建{た}てました。',false,'Benda dikenai: 建てられました.','Bangunan ini dibangun.'],['ワインは ぶどうから 作{つく}られます。',true,'から = bahan berubah.','Anggur dibuat dari buah anggur.'],['私{わたし}は 先生{せんせい}を ほめられました。',false,'Pelaku pakai に: 先生に.','Saya dipuji guru.']],
  ringkas:['Kelompok I: u → aれる; kelompok II: る → られる.','Pelaku pakai に.','Dibuat dari: から (berubah) / で (tetap).'] },

{ k:'N7', j:'Menyuruh dan meminta izin (bentuk kausatif)', t:'Kamu bisa membentuk kalimat kausatif untuk menyuruh, membiarkan, dan meminta izin dengan sopan.',
  kata:['食べる','野菜','早退','休む','帰る','会議室'],
  poin:['Kelompok I: **u → a + せる** (帰{かえ}る → 帰{かえ}らせる). Kelompok II: **る → させる** (食{た}べる → 食{た}べさせる).','する → **させる**, 来{く}る → **来{こ}させる**.','**〜させていただけませんか** = bolehkah saya ...? (izin ke atasan).'],
  pola:[
   ['[bentuk kausatif]','Menyuruh / membiarkan ....',[['母{はは}は子{こ}どもに野菜{やさい}を食{た}べさせました。','Ibu menyuruh anak makan sayur.'],['先生{せんせい}は学生{がくせい}を早{はや}く帰{かえ}らせました。','Guru membiarkan murid pulang lebih awal.']],'Artinya menyuruh atau mengizinkan, tergantung hubungan dan konteks.'],
   ['[kausatif て] + いただけませんか','Bolehkah saya ...?',[['今日{きょう}は早{はや}く帰{かえ}らせていただけませんか。','Bolehkah saya pulang lebih awal hari ini?'],['少{すこ}し休{やす}ませていただけませんか。','Bolehkah saya istirahat sebentar?']],'Sangat sopan; dipakai ke atasan.'],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang (ke atasan): "Bolehkah saya istirahat sebentar? Hari ini saya ingin pulang lebih awal." Pakai: 〜させていただけませんか.',jawab:'少{すこ}し休{やす}ませていただけませんか。今日{きょう}は早{はや}く帰{かえ}らせていただけませんか。',alasan:'Meminta izin ke atasan: kausatif て + いただけませんか.',kalimat:'Bolehkah saya istirahat sebentar? Hari ini saya ingin pulang lebih awal.',petunjuk:'〜させていただけませんか',kata:[['休{やす}ませます','membiarkan istirahat'],['帰{かえ}らせます','membiarkan pulang']]},
  cek:[['母{はは}は 子{こ}どもに 野菜{やさい}を 食{た}べさせました。',true,'Kausatif kelompok II.','Ibu menyuruh anak makan sayur.'],['今日{きょう}は 早{はや}く 帰{かえ}らせて いただけませんか。',true,'Meminta izin sopan.','Bolehkah pulang lebih awal hari ini?'],['野菜{やさい}を 食{た}べられせました。',false,'Kausatif 食べる → 食べさせる.','Menyuruh makan sayur.'],['上司{じょうし}に 「休{やす}んで いただけませんか」と 言{い}います。',false,'Izin untuk diri sendiri: 休ませていただけませんか.','Meminta izin istirahat ke atasan.']],
  ringkas:['Kelompok I: u → aせる; kelompok II: る → させる.','Kausatif = menyuruh / mengizinkan.','Ke atasan: させていただけませんか.'] },

{ k:'N8', j:'Bahasa hormat dan merendah (敬語)', t:'Kamu bisa memakai pola hormat dan merendah untuk berbicara dengan atasan dan tamu.',
  kata:['社長','案内','持つ','帰る','言う','行く'],
  poin:['**お + ます- + になります** = tindakan orang yang dihormati. **お + ます- + します** = tindakan saya sendiri (merendah).','Kata khusus: いらっしゃいます (datang / ada), 召{め}し上{あ}がります (makan), 申{もう}します (berkata, saya), 伺{うかが}います (datang, saya).','Pakai hormat untuk **orang lain**, merendah untuk **diri sendiri**. Jangan dibalik.'],
  pola:[
   ['お + [ます-] + に なります (hormat)','Tindakan orang yang dihormati.',[['社長{しゃちょう}はもうお帰{かえ}りになりました。','Direktur sudah pulang.']]],
   ['お + [ます-] + します (merendah)','Tindakan saya.',[['私{わたし}がお持{も}ちします。','Saya yang akan membawakan.'],['私{わたし}がご案内{あんない}します。','Saya yang akan mengantar.']],'Kata benda Tionghoa pakai ご (ご案内{あんない}).'],
   ['Kata kerja khusus','Pengganti kata biasa.',[['先生{せんせい}はいらっしゃいます。','Guru datang / ada.'],['私{わたし}が申{もう}します。','Saya yang menyampaikan.'],['私{わたし}が伺{うかが}います。','Saya yang akan datang / bertanya.']]],
  ],
  sit:{tanya:'Terjemahkan ke bahasa Jepang (ke tamu): "Pak Direktur sudah pulang. Saya yang akan mengantar Anda." Pakai: お〜になります · お〜します.',jawab:'社長{しゃちょう}はもうお帰{かえ}りになりました。私{わたし}がご案内{あんない}します。',alasan:'Orang dihormati: おになります. Tindakan saya: お / ご〜します.',kalimat:'Pak Direktur sudah pulang. Saya yang akan mengantar Anda.',petunjuk:'お〜になります · お〜します',kata:[['社長{しゃちょう}','direktur'],['案内{あんない}','mengantar'],['お帰{かえ}りになります','pulang (hormat)']]},
  cek:[['社長{しゃちょう}は もう お帰{かえ}りに なりました。',true,'お + ます- + になります.','Direktur sudah pulang.'],['私{わたし}が お持{も}ちに なります。',false,'Tindakan saya: お持ちします.','Saya yang bawakan.'],['先生{せんせい}は いらっしゃいます。',true,'Kata khusus hormat.','Guru datang / ada.'],['私{わたし}が いらっしゃいます。',false,'Untuk diri sendiri: 伺います / 参ります.','Saya datang.']],
  ringkas:['お〜になります = hormat; お〜します = merendah.','Kata khusus: いらっしゃる, 召し上がる, 申す, 伺う.','Hormat untuk orang lain; merendah untuk diri sendiri.'] },
];
