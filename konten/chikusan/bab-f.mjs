/* Buku F · 衛生・安全 (sanitasi, keselamatan, kerja harian). Acuan topik: buku teks 畜産農業全般 (NCA, 2019, versi Indonesia). PERLU DICEK. */
export default [
{ k:'F1', j:'Penyakit menular ternak yang ganas', t:'Kamu bisa menyebut 3 penyakit menular ternak di Jepang beserta tahunnya dan 3 hal yang harus dilakukan pekerja (tuntas ≥ 80%).',
  kata:[
   ['家畜伝染病','かちくでんせんびょう','penyakit menular ternak (wajib lapor)','家畜 (ternak) + 伝染病 (penyakit menular).','家畜伝染病{かちくでんせんびょう}は、法律{ほうりつ}で決{き}められています。|Penyakit menular ternak diatur undang-undang.','epidemik'],
   ['鳥インフルエンザ','とりいんふるえんざ','flu burung','鳥 (burung) + インフルエンザ (influenza).','鳥{とり}インフルエンザは、2007年{ねん}に日本{にほん}で出{で}ました。|Flu burung muncul di Jepang tahun 2007.','flu burung'],
   ['豚流行性下痢','ぶたりゅうこうせいげり','diare epidemik babi (PED)','豚 (babi) + 流行性 (menyebar) + 下痢 (diare).','豚流行性下痢{ぶたりゅうこうせいげり}は、2013年{ねん}からひろがりました。|Diare epidemik babi menyebar sejak 2013.','diare babi'],
   ['ウイルス','ういるす','virus','Dari kata Inggris "virus".','この病気{びょうき}は、ウイルスが原因{げんいん}です。|Penyakit ini disebabkan virus.','virus'],
   ['防疫','ぼうえき','pencegahan epidemi','防 (mencegah) + 疫 (wabah).','防疫{ぼうえき}のため、入口{いりぐち}で消毒{しょうどく}します。|Untuk pencegahan epidemi, saya disinfeksi di pintu masuk.','pencegahan'],
  ],
  poin:['Tiga penyakit menular ganas di Jepang: penyakit mulut dan kuku (2010, banyak babi dan sapi dimusnahkan), **鳥インフルエンザ** yang sangat patogenik (2007), dan **豚流行性下痢** (sejak 2013). Ketiganya disebabkan **ウイルス**.','Keluar-masuk orang dan barang antarnegara membuat risiko masuknya penyakit makin besar. Karena itu **防疫** dijaga ketat: disinfeksi sepatu panjang dan pakaian kerja saat keluar-masuk kandang.','Pekerja wajib: amati ternak dengan baik dan lapor ke pemilik bila ada yang tidak normal; cegah burung liar dan tikus masuk; basmi lalat. Setelah masuk Jepang, jangan masuk kandang selama seminggu dan jangan membawa produk daging atau pakaian kerja dari luar negeri.'],
  sit:{tanya:'Kamu baru tiba di Jepang tiga hari lalu. Bolehkah masuk kandang ternak?',jawab:'まだ入らない',alasan:'Pada dasarnya, selama seminggu setelah masuk ke Jepang jangan memasuki kandang atau area sekitarnya.'},
  cek:[['鳥インフルエンザも、ウイルスの病気です。',true,'Flu burung disebabkan virus.'],['外国から肉製品を持ち込んでもいいです。',false,'Produk daging tanpa sertifikat inspeksi tidak boleh dibawa masuk.'],['家畜の様子がおかしいときは、すぐ報告します。',true,'Segera lapor ke pemilik atau penanggung jawab.']],
  ringkas:['PMK 2010; flu burung 2007; diare epidemik babi sejak 2013.','Disinfeksi sepatu dan pakaian saat keluar-masuk kandang.','Ada yang aneh: langsung lapor.'] },

{ k:'F2', j:'Area ternak dan disinfeksi', t:'Kamu bisa menyebut 2 area di lahan ternak dan 4 alat disinfeksi beserta aturan pemakaiannya (tuntas ≥ 80%).',
  kata:[
   ['消毒槽','しょうどくそう','tangki disinfeksi','消毒 (disinfeksi) + 槽 (tangki).','長靴{ながぐつ}を消毒槽{しょうどくそう}につけます。|Saya merendam sepatu panjang di tangki disinfeksi.','tangki disinfeksi'],
   ['消毒薬','しょうどくやく','cairan disinfektan','消毒 + 薬 (obat).','消毒薬{しょうどくやく}は、使{つか}う直前{ちょくぜん}に作{つく}ります。|Cairan disinfektan dibuat tepat sebelum dipakai.','disinfektan'],
   ['長靴','ながぐつ','sepatu bot panjang','長 (panjang) + 靴 (sepatu).','牛舎{ぎゅうしゃ}に入{はい}る前{まえ}に長靴{ながぐつ}をはきます。|Sebelum masuk kandang saya memakai sepatu bot.','sepatu panjang'],
   ['防護服','ぼうごふく','pakaian pelindung','防護 (melindungi) + 服 (pakaian).','防護服{ぼうごふく}を正{ただ}しく着{き}ます。|Saya memakai pakaian pelindung dengan benar.','pakaian pelindung'],
   ['消石灰','しょうせっかい','kapur kalsium hidroksida','消 + 石灰 (kapur).','入口{いりぐち}に消石灰{しょうせっかい}をまきます。|Kapur ditebar di pintu masuk.','calcium hydroxide'],
  ],
  poin:['Lahan ternak dibagi dua area: area ternak (kandang, area bermain) dan area pengelolaan (tangki pakan, gudang pakan, tempat kendaraan). Keduanya adalah area pengelolaan sanitasi untuk mencegah masuknya patogen.','Orang: rendam sepatu panjang 15~30 detik di **消毒槽**. Kendaraan: lewat gerbang disinfeksi, alat semprot, atau tangki disinfeksi (jalankan pelan, ban harus terendam). **消石灰** disebar di pintu keluar-masuk.','Aturan **消毒薬**: patuhi cara pakai dan dosis, buat tepat sebelum dipakai, dan ganti sering karena efeknya menurun seiring waktu. Pakai **防護服** dengan benar; tamu diminta memakai boots cover dan pakaian kerja.'],
  sit:{tanya:'Cairan di tangki pijakan sudah keruh dan dipakai sejak kemarin. Apa yang kamu lakukan?',jawab:'消毒薬を入れかえる',alasan:'Efek disinfektan menurun seiring waktu, jadi cairan harus diganti secara berkala.'},
  cek:[['長靴は、消毒槽に15〜30秒つけます。',true,'Rendam 15~30 detik.'],['消毒薬は、前の日に作っておくのがいいです。',false,'Cairan disinfektan dibuat tepat sebelum dipakai.'],['入口に消石灰をまくことがあります。',true,'Zona kapur dipakai di pintu keluar-masuk.']],
  ringkas:['Dua area: ternak dan pengelolaan.','長靴 direndam 15~30 detik di 消毒槽.','消毒薬 dibuat saat dipakai dan diganti sering.'] },

{ k:'F3', j:'Keselamatan di kandang', t:'Kamu bisa menyebut 3 bahaya di kandang (api, listrik, lantai licin) dan cara mencegahnya (tuntas ≥ 80%).',
  kata:[
   ['燃料','ねんりょう','bahan bakar','燃 (membakar) + 料 (bahan).','燃料{ねんりょう}の近{ちか}くで火{ひ}を使{つか}いません。|Saya tidak memakai api dekat bahan bakar.','bahan bakar'],
   ['火災','かさい','kebakaran','火 (api) + 災 (bencana).','たばこの火{ひ}で火災{かさい}になることがあります。|Api rokok bisa menyebabkan kebakaran.','kebakaran'],
   ['漏電','ろうでん','kebocoran arus listrik (korsleting)','漏 (bocor) + 電 (listrik).','コンセントがぬれると、漏電{ろうでん}の危険{きけん}があります。|Colokan yang basah berisiko korsleting.','korsleting'],
   ['コンセント','こんせんと','stop kontak, colokan listrik','Dari kata Inggris "concentric plug".','そうじのとき、コンセントをぬらしません。|Saat membersihkan, saya tidak membasahi colokan.','colokan'],
   ['転倒','てんとう','terpeleset, jatuh','転 (berguling) + 倒 (roboh).','通路{つうろ}がぬれていると、転倒{てんとう}します。|Jika lorong basah, orang bisa terpeleset.','licin'],
  ],
  poin:['Saat memakai **燃料** (minyak bumi, bensin), pastikan tidak ada sumber api di sekitar. Waspada api rokok dan pemantik karena bisa menyebabkan **火災**; jangan mendekatinya.','Colokan listrik yang basah berisiko **漏電**. Saat membersihkan kandang, jaga **コンセント** tetap kering.','Lorong yang dilewati sapi harus bersih dan tidak licin; lantai kandang bersih dan kering mencegah **転倒** (dan luka kaki sapi).'],
  sit:{tanya:'Kamu akan menyemprot lantai kandang dengan air. Apa yang harus dicek dulu?',jawab:'コンセントがぬれないか',alasan:'Colokan yang basah berisiko korsleting.'},
  cek:[['燃料のそばで、たばこをすってもいいです。',false,'Api rokok bisa menyebabkan kebakaran.'],['コンセントは、水でぬらさないようにします。',true,'Colokan basah berisiko korsleting.'],['通路は、きれいで、すべらないようにします。',true,'Lorong licin berbahaya bagi sapi dan pekerja.']],
  ringkas:['Jauhkan api dari 燃料.','Jaga コンセント tetap kering (漏電).','Lorong bersih dan tidak licin.'] },

{ k:'F4', j:'Pekerjaan harian di kandang', t:'Kamu bisa menyebut 5 pekerjaan harian di kandang sapi perah dan alasannya (tuntas ≥ 80%).',
  kata:[
   ['通路','つうろ','lorong','通 (lewat) + 路 (jalan).','通路{つうろ}をきれいにしておきます。|Saya menjaga lorong tetap bersih.','lorong'],
   ['飼槽','しそう','wadah pakan','飼 (memberi makan) + 槽 (wadah).','朝{あさ}、飼槽{しそう}をそうじします。|Pagi hari saya membersihkan wadah pakan.','wadah pakan'],
   ['敷料','しきりょう','alas kandang','敷 (menghampar) + 料 (bahan).','敷料{しきりょう}をこまめに交換{こうかん}します。|Alas kandang diganti sering.','alas kandang'],
   ['異常','いじょう','ketidaknormalan, gejala aneh','異 (lain) + 常 (biasa).','牛{うし}に異常{いじょう}があれば、報告{ほうこく}します。|Kalau ada yang tidak normal pada sapi, saya melapor.','ketidaknormalan'],
   ['害虫','がいちゅう','hama serangga','害 (merugikan) + 虫 (serangga).','ハエなどの害虫{がいちゅう}をふやさないようにします。|Saya menjaga agar lalat dan hama tidak berkembang.','lalat'],
  ],
  poin:['Pekerjaan inti: pemerahan, pemberian pakan, menyapu pakan ke dekat mulut sapi, membersihkan **飼槽**, tangki air, **通路**, dan menangani kotoran. Pagi hari, bersihkan wadah pakan dan tangki air sebelum memberi pakan; permukaan wadah ideal licin tanpa lubang.','Lantai kandang dijaga bersih dan kering, dengan **敷料** supaya elastis dan mengurangi luka kaki. Di musim dingin cegah celah angin; di musim panas alirkan udara dengan kipas.','Cegah lalat (**害虫**) dengan membersihkan kotoran, mengganti **敷料**, dan membuang pakan busuk. Amati sapi: persaingan antar sapi, sapi kurang sehat, luka; ada **異常** langsung lapor.'],
  sit:{tanya:'Pagi ini ada pakan lama bersisa di wadah. Apa yang kamu lakukan sebelum memberi pakan baru?',jawab:'飼槽をそうじする',alasan:'Bersihkan wadah pakan setiap pagi agar sapi makan pakan yang bersih dan tidak berjamur.'},
  cek:[['朝、飼槽をそうじしてから餌をやります。',true,'Bersihkan wadah pakan dulu.'],['敷料は、ほとんど交換しません。',false,'Alas kandang diganti untuk menjaga lantai bersih dan kering.'],['牛に異常があったら、報告します。',true,'Lapor ke pemilik atau penanggung jawab.']],
  ringkas:['Pagi: bersihkan 飼槽 dan tangki air, lalu beri pakan.','Lantai bersih, kering, 敷料 diganti; lalat dicegah.','Ada 異常: laporkan.'] },
]
