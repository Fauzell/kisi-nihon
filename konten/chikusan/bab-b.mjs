/* Buku B · 肉牛 (sapi pedaging). Acuan topik: buku teks 畜産農業全般 (NCA, 2019, versi Indonesia). PERLU DICEK. */
export default [
{ k:'B1', j:'Tiga jenis sapi pedaging dan bentuk usahanya', t:'Kamu bisa menyebut 3 jenis sapi pedaging di Jepang dan 3 bentuk manajemen usaha sapi pedaging (tuntas ≥ 80%).',
  kata:[
   ['肉牛','にくぎゅう','sapi pedaging','肉 (daging) + 牛 (sapi).','肉牛{にくぎゅう}を育{そだ}てています。|Saya memelihara sapi pedaging.','sapi pedaging'],
   ['和牛','わぎゅう','wagyu (sapi hitam Jepang)','和 (Jepang) + 牛 (sapi).','和牛{わぎゅう}は、日本{にほん}の牛{うし}の品種{ひんしゅ}です。|Wagyu adalah varietas sapi Jepang.','wagyu'],
   ['繁殖','はんしょく','perkembangbiakan','繁 (banyak) + 殖 (bertambah).','繁殖{はんしょく}経営{けいえい}は、子牛{こうし}を売{う}ります。|Usaha perkembangbiakan menjual pedet.','perkembangbiakan'],
   ['肥育','ひいく','penggemukan','肥 (gemuk) + 育 (membesarkan).','肥育{ひいく}した牛{うし}を出荷{しゅっか}します。|Sapi yang digemukkan dikirim untuk dijual.','penggemukan'],
   ['一貫経営','いっかんけいえい','manajemen terpadu','一貫 (menyeluruh) + 経営 (usaha).','一貫経営{いっかんけいえい}は、繁殖{はんしょく}と肥育{ひいく}の両方{りょうほう}をします。|Manajemen terpadu mengerjakan perkembangbiakan dan penggemukan.','manajemen terpadu'],
  ],
  poin:['Sapi pedaging utama di Jepang ada tiga: **和牛** (sapi hitam Jepang), sapi perah kastrasi (Holstein), dan sapi blasteran Wagyu × Holstein (F1).','Tiga bentuk usaha: **繁殖** (memelihara induk, pedet dijual ke pasar ternak sebagai sapi bakalan ±10 bulan), **肥育** (membeli sapi bakalan lalu menggemukkan), dan **一貫経営** (keduanya dalam satu usaha).','Induk wagyu ditargetkan melahirkan 1 pedet per tahun, rata-rata ±7 kali. Wagyu dikirim pada umur 27~30 bulan dengan bobot 650~700 kg.'],
  sit:{tanya:'Peternakan A membeli sapi bakalan, menggemukkannya, lalu menjualnya. Usaha apa ini?',jawab:'肥育',alasan:'Membeli sapi bakalan lalu menggemukkannya untuk dikirim disebut 肥育 (penggemukan).'},
  cek:[['繁殖経営は、子牛を売る仕事です。',true,'Perkembangbiakan menjual pedet sebagai sapi bakalan.'],['一貫経営は、肥育だけをします。',false,'Manajemen terpadu mengerjakan perkembangbiakan dan penggemukan.'],['和牛は、日本の肉牛の品種です。',true,'Wagyu adalah salah satu dari tiga sapi pedaging utama.']],
  ringkas:['Tiga sapi: 和牛, Holstein kastrasi, F1.','繁殖 = pedet; 肥育 = menggemukkan; 一貫経営 = keduanya.','Target induk: 1 pedet per tahun.'] },

{ k:'B2', j:'Pakan sapi pedaging', t:'Kamu bisa menyebut urutan pakan pedet dan bahan pakan sapi bakalan Wagyu dan Holstein kastrasi (tuntas ≥ 80%).',
  kata:[
   ['代用乳','だいようにゅう','susu pengganti','代用 (pengganti) + 乳 (susu).','子牛{こうし}に代用乳{だいようにゅう}をやります。|Saya memberi pedet susu pengganti.','susu pengganti'],
   ['稲わら','いなわら','jerami padi','稲 (padi) + わら (jerami).','和牛{わぎゅう}に稲{いな}わらをやります。|Saya memberi wagyu jerami padi.','jerami'],
   ['サイレージ','さいれーじ','silase (hijauan awetan)','Dari kata Inggris "silage".','サイレージを牛{うし}に食{た}べさせます。|Saya memberi sapi silase.','silase'],
   ['育成','いくせい','pemeliharaan sapi muda','育 (membesarkan) + 成 (menjadi).','育成{いくせい}の牛{うし}を別{べつ}の牛舎{ぎゅうしゃ}に入{い}れます。|Sapi muda dipindah ke kandang lain.','pembibitan'],
   ['増体','ぞうたい','penambahan bobot','増 (bertambah) + 体 (badan).','増体{ぞうたい}がよい牛{うし}を育{そだ}てます。|Saya memelihara sapi yang bobotnya naik baik.','bobot'],
  ],
  poin:['Pakan pedet berganti sesuai umur: dimulai dari susu induk, lalu **代用乳**, dan seterusnya sampai sapi muda (**育成**).','Pada masa penggemukan, wagyu terutama diberi pakan campuran dan **稲わら**. Sapi perah kastrasi diberi **サイレージ** (silase padi, silase rumput, dan lain-lain).','Pengelolaan harian yang penting: **増体** yang merata di semua kelompok sapi dan jumlah makan yang stabil, supaya sapi tidak berebut pakan.'],
  sit:{tanya:'Sapi Holstein kastrasi sedang digemukkan. Kamu mau memberinya silase. Apa katanya dalam bahasa Jepang?',jawab:'サイレージ',alasan:'Silase (サイレージ) adalah pakan utama sapi perah kastrasi pada masa penggemukan.'},
  cek:[['子牛には、先に代用乳をやります。',true,'Pedet diberi susu induk dan susu pengganti di awal.'],['和牛の肥育には、稲わらも使います。',true,'Wagyu diberi pakan campuran dan jerami.'],['増体は、牛の体重が減ることです。',false,'増体 berarti penambahan bobot.']],
  ringkas:['Pedet: susu induk → 代用乳 → pakan muda (育成).','和牛: pakan campuran + 稲わら. Holstein kastrasi: サイレージ.','増体 yang merata, jumlah makan stabil.'] },

{ k:'B3', j:'Kesehatan pedet dan perawatannya', t:'Kamu bisa menyebut 2 penyakit utama pedet dan 3 pekerjaan perawatan pedet (tuntas ≥ 80%).',
  kata:[
   ['肺炎','はいえん','radang paru-paru','肺 (paru) + 炎 (radang).','子牛{こうし}が肺炎{はいえん}になりました。|Pedetnya terkena radang paru-paru.','radang paru'],
   ['下痢','げり','diare','下 (turun) + 痢 (diare).','子牛{こうし}が下痢{げり}をしています。|Pedetnya diare.','diare'],
   ['保温','ほおん','menjaga tetap hangat','保 (menjaga) + 温 (hangat).','寒{さむ}い日{ひ}は、子牛{こうし}を保温{ほおん}します。|Di hari dingin, pedet dijaga tetap hangat.','penghangat'],
   ['除角','じょかく','potong tanduk','除 (membuang) + 角 (tanduk).','子牛{こうし}の除角{じょかく}をします。|Saya memotong tanduk pedet.','potong tanduk'],
   ['去勢','きょせい','kastrasi','去 (membuang) + 勢 (tenaga).','去勢{きょせい}した牛{うし}を肥育{ひいく}します。|Sapi yang dikastrasi digemukkan.','kastrasi'],
  ],
  poin:['Pedet mudah terkena **肺炎** dan **下痢**. Karena itu amati pedet setiap hari, rawat, dan obati bila perlu.','Jaga pedet tetap hangat dengan kain penghangat (**保温**), terutama saat udara dingin.','Dua pekerjaan rutin pada pedet pedaging: **除角** (potong tanduk) dan **去勢** (kastrasi, untuk jantan yang akan digemukkan).'],
  sit:{tanya:'Di pagi yang dingin, pedet terlihat gemetar. Apa yang kamu lakukan?',jawab:'保温する',alasan:'Pedet mudah sakit saat dingin. Jaga tetap hangat dan lapor bila ada tanda sakit.'},
  cek:[['子牛は、肺炎や下痢になりやすいです。',true,'Radang paru-paru dan diare sering menyerang pedet.'],['寒い日は、子牛を保温します。',true,'Menjaga kehangatan mencegah pedet sakit.'],['除角は、牛の毛を切る作業です。',false,'除角 berarti memotong tanduk, bukan bulu.']],
  ringkas:['Pedet rentan 肺炎 dan 下痢.','Cuaca dingin: 保温 (kain penghangat).','Rutin: 除角 dan 去勢.'] },

{ k:'B4', j:'Memeriksa kesehatan sapi', t:'Kamu bisa menyebut 5 tanda pada sapi yang perlu dilaporkan: pakan, mata/hidung, napas, suhu, dan bulu (tuntas ≥ 80%).',
  kata:[
   ['食欲','しょくよく','nafsu makan','食 (makan) + 欲 (keinginan).','牛{うし}の食欲{しょくよく}がありません。|Sapinya tidak nafsu makan.','nafsu makan'],
   ['鼻水','はなみず','ingus','鼻 (hidung) + 水 (air).','牛{うし}が黄色{きいろ}い鼻水{はなみず}を出{だ}しています。|Sapi mengeluarkan ingus kekuningan.','ingus'],
   ['咳','せき','batuk','Kata asli Jepang untuk batuk.','牛{うし}が咳{せき}をしています。|Sapinya batuk.','batuk'],
   ['直腸温','ちょくちょうおん','suhu rektal','直腸 (rektum) + 温 (suhu).','牛{うし}の直腸温{ちょくちょうおん}を測{はか}ります。|Saya mengukur suhu rektal sapi.','suhu rektal'],
   ['被毛','ひもう','bulu tubuh','被 (menutupi) + 毛 (bulu).','被毛{ひもう}がぼさぼさです。|Bulu tubuhnya kusut.','bulu'],
  ],
  poin:['Tanda perlu waspada: tidak mendekat ke wadah pakan, banyak sisa pakan, memisahkan diri dari kelompok (kemungkinan penyakit pencernaan, demam). Mata berair dan banyak kotoran mata, atau **鼻水** kuning keputihan/kehijauan, bisa tanda penyakit pernapasan.','Napas dengan mulut terbuka atau cepat dan **咳** menandakan penyakit pernapasan. Jika **直腸温** di atas 40°C atau tubuh gemetar, curigai penyakit pernapasan. Kotoran menempel di pangkal ekor menandakan diare.','**被毛** kasar tidak berkilau = nutrisi buruk; panjang dan kusut = parasit; rontok = penyakit kulit. Ada gejala apa pun, laporkan ke pemilik peternakan.'],
  sit:{tanya:'Kamu lihat sapi dengan ingus kuning kehijauan dan napas cepat. Apa yang kamu lakukan?',jawab:'責任者に報告する',alasan:'Itu tanda penyakit pernapasan. Laporkan ke penanggung jawab peternakan, jangan menunggu.'},
  cek:[['黄色い鼻水は、呼吸器の病気のサインです。',true,'Ingus kuning keputihan atau kehijauan menandakan penyakit pernapasan.'],['直腸温が40度より高いときは、病気を疑います。',true,'Demam di atas 40°C perlu dicurigai.'],['被毛がきれいに光っていると、栄養が悪いです。',false,'Bulu yang kasar dan tidak berkilau yang menandakan nutrisi buruk.']],
  ringkas:['Amati nafsu makan, mata, hidung, napas, suhu, bulu.','直腸温 di atas 40°C = waspada.','Ada gejala: lapor ke pemilik/penanggung jawab.'] },
]
