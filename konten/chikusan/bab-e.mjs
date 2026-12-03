/* Buku E · 馬・蜂 (kuda tipe ringan dan lebah madu). Acuan topik: buku teks 畜産農業全般 (NCA, 2019, versi Indonesia). PERLU DICEK. */
export default [
{ k:'E1', j:'Kuda tipe ringan dan perawatannya', t:'Kamu bisa menyebut 3 pekerjaan merawat kuda: suhu tubuh, tapal kuda, dan area merumput (tuntas ≥ 80%).',
  kata:[
   ['軽種馬','けいしゅば','kuda tipe ringan','軽 (ringan) + 種 (jenis) + 馬 (kuda).','日本{にほん}の軽種馬{けいしゅば}は、サラブレッドが中心{ちゅうしん}です。|Kuda tipe ringan di Jepang terutama Thoroughbred.','kuda tipe ringan'],
   ['競走馬','きょうそうば','kuda pacu','競走 (balapan) + 馬 (kuda).','サラブレッドの多{おお}くは競走馬{きょうそうば}になります。|Kebanyakan Thoroughbred menjadi kuda pacu.','kuda pacu'],
   ['蹄鉄','ているつ','tapal kuda','蹄 (kuku kuda) + 鉄 (besi).','3週間{しゅうかん}から1か月{げつ}ごとに蹄鉄{ているつ}を替{か}えます。|Tapal kuda diganti tiap 3 pekan sampai 1 bulan.','tapal kuda'],
   ['放牧','ほうぼく','merumput (dilepas di padang)','放 (melepas) + 牧 (padang).','馬{うま}を昼間{ひるま}に放牧{ほうぼく}します。|Kuda dilepas merumput di siang hari.','merumput'],
   ['厩舎','きゅうしゃ','kandang kuda (istal)','厩 (kandang kuda) + 舎 (bangunan).','夜{よる}は、馬{うま}を厩舎{きゅうしゃ}に入{い}れます。|Malam hari kuda dimasukkan ke istal.','istal'],
  ],
  poin:['Thoroughbred ±7.000 ekor lahir per tahun (2018), terutama di Hokkaido, Tohoku, dan Kyushu. Kebanyakan menjadi **競走馬**; yang boleh balapan hanya yang lahir dari kawin alami, bukan inseminasi buatan.','Suhu rektal normal kuda 37,5~38,4°C; di atas 38,5°C dianggap demam. Periksa keempat kaki karena mudah bengkak oleh infeksi dari luka. Kuku cepat menyusut saat dilatih, jadi dipasang **蹄鉄**, diganti tiap 3 pekan sampai 1 bulan.','Area **放牧** dipangkas rutin supaya rumput pendek, karena kuda suka rumput pendek. Kotoran dikumpulkan untuk mencegah infeksi parasit. Alas lantai **厩舎** memakai jerami, serutan kayu, atau serbuk gergaji.'],
  sit:{tanya:'Suhu rektal seekor kuda 38,8°C. Bagaimana kamu menilainya?',jawab:'熱がある',alasan:'Suhu normal 37,5~38,4°C. Di atas 38,5°C dianggap demam, jadi laporkan.'},
  cek:[['サラブレッドは、軽種馬の一つです。',true,'Thoroughbred adalah kuda tipe ringan utama di Jepang.'],['蹄鉄は、一度つけたら替えません。',false,'Tapal kuda diganti sekitar tiap 3 pekan sampai 1 bulan.'],['馬は、短い草が好きです。',true,'Kuda menyukai rumput yang pendek.']],
  ringkas:['Thoroughbred = 軽種馬 utama; 競走馬 lahir dari kawin alami.','Suhu normal 37,5~38,4°C; > 38,5°C demam.','蹄鉄 diganti 3 pekan~1 bulan.'] },

{ k:'E2', j:'Lebah madu dan sarangnya', t:'Kamu bisa menyebut isi satu kotak sarang, makanan lebah, dan jarak mencari makan (tuntas ≥ 80%).',
  kata:[
   ['蜜蜂','みつばち','lebah madu','蜜 (madu) + 蜂 (lebah).','蜜蜂{みつばち}は花{はな}の蜜{みつ}を集{あつ}めます。|Lebah madu mengumpulkan madu bunga.','lebah'],
   ['巣箱','すばこ','kotak sarang','巣 (sarang) + 箱 (kotak).','一{ひと}つの巣箱{すばこ}を一群{いちぐん}と数{かぞ}えます。|Satu kotak sarang dihitung satu koloni.','kotak sarang'],
   ['巣枠','すわく','bingkai sarang','巣 (sarang) + 枠 (bingkai).','巣箱{すばこ}に巣枠{すわく}を8〜10枚{まい}入{い}れます。|Kotak sarang diisi 8~10 bingkai.','bingkai sarang'],
   ['花粉','かふん','serbuk sari','花 (bunga) + 粉 (serbuk).','花粉{かふん}は、たんぱく質{しつ}とミネラルのもとです。|Serbuk sari sumber protein dan mineral.','serbuk sari'],
   ['腐蛆病','ふそびょう','penyakit busuk (busuk Amerika/Eropa)','腐 (busuk) + 蛆 (larva) + 病 (penyakit).','腐蛆病{ふそびょう}の巣箱{すばこ}は、焼{や}いて処分{しょぶん}します。|Kotak sarang berpenyakit busuk dibakar dan dibuang.','penyakit busuk'],
  ],
  poin:['Lebah dipelihara dalam **巣箱** (1 kotak = 1 koloni), biasanya diisi 8~10 **巣枠** dan ±20.000 lebah. Jumlah bingkai menentukan besar koloni.','Makanan lebah hanya madu bunga (energi) dan **花粉** (mineral dan protein). Royal jelly untuk ratu dan larva dibuat lebah pekerja yang makan serbuk sari. Jika madu bunga kurang, beri air gula. Lebah terbang mencari makan sekitar radius 2 km.','**腐蛆病** (busuk Amerika dan Eropa) membunuh larva dan pupa; koloni yang terinfeksi harus dibakar. Penyakit tungau Varroa disebabkan parasit yang mengisap darah lebah; di Jepang ada obat pembunuh tungau yang diakui.'],
  sit:{tanya:'Bunga di sekitar sarang sedang tidak ada. Apa yang bisa kamu berikan agar koloni bertahan?',jawab:'砂糖水',alasan:'Saat madu bunga tidak terkumpul, lebah diberi pakan tambahan berupa air gula.'},
  cek:[['巣箱ひとつが、一つの群れです。',true,'Satu kotak sarang dihitung satu koloni.'],['蜜蜂は、花の蜜と花粉を食べます。',true,'Makanan lebah: madu bunga dan serbuk sari.'],['腐蛆病の巣箱は、そのまま使い続けます。',false,'Koloni terinfeksi harus dibakar dan dibuang.']],
  ringkas:['巣箱 1 kotak = 1 koloni; 8~10 巣枠.','Makanan: madu bunga + 花粉.','腐蛆病 → koloni dibakar.'] },

{ k:'E3', j:'Pekerjaan peternakan lebah', t:'Kamu bisa menyebut 4 alat peternakan lebah dan urutan kerja panen madu (tuntas ≥ 80%).',
  kata:[
   ['燻煙器','くんえんき','alat pengasap','燻煙 (asap) + 器 (alat).','燻煙器{くんえんき}で煙{けむり}を出{だ}します。|Saya mengeluarkan asap dengan alat pengasap.','alat pengasap'],
   ['採蜜','さいみつ','panen madu','採 (mengambil) + 蜜 (madu).','夏{なつ}に採蜜{さいみつ}をします。|Saya memanen madu di musim panas.','mengambil madu'],
   ['遠心分離機','えんしんぶんりき','ekstraktor madu (mesin sentrifugal)','遠心 (sentrifugal) + 分離 (memisah) + 機 (mesin).','遠心分離機{えんしんぶんりき}で、蜜{みつ}をとります。|Madu diambil dengan ekstraktor sentrifugal.','pengekstrak'],
   ['受粉','じゅふん','penyerbukan','受 (menerima) + 粉 (serbuk).','蜜蜂{みつばち}は、イチゴの受粉{じゅふん}にも使{つか}います。|Lebah dipakai juga untuk penyerbukan stroberi.','serbuk sari'],
   ['スズメバチ','すずめばち','tabuhan (hornet)','Dari "suzume" (burung pipit) + "hachi" (lebah): tabuhan besar.','スズメバチは蜜蜂{みつばち}の敵{てき}です。|Tabuhan adalah musuh lebah madu.','tabuhan'],
  ],
  poin:['Saat memeriksa sarang atau memanen, pakai tudung muka dan pakaian pelindung. **燻煙器** meniupkan asap untuk mengurangi daya serang lebah; hive tool (spatula besi) membongkar bingkai yang lengket; sikat lebah mengusir lebah dari bingkai.','**採蜜**: iris tutup madu dengan pisau tajam yang dihangatkan, putar bingkai di **遠心分離機**, saring madu, lalu ukur kadar gula dengan alat pengukur.','Selain madu, lebah berguna untuk **受粉** tanaman seperti stroberi. Di musim panas hingga gugur, tabuhan (**スズメバチ**) perlu dibasmi.'],
  sit:{tanya:'Kamu akan membuka kotak sarang dan lebah terlihat agresif. Apa yang kamu pakai untuk menenangkannya?',jawab:'燻煙器',alasan:'Asap dari alat pengasap mengurangi daya serang lebah.'},
  cek:[['遠心分離機は、蜜をとるための機械です。',true,'Ekstraktor memisahkan madu dengan gaya sentrifugal.'],['蜜蜂は、受粉には役に立ちません。',false,'Lebah dipakai untuk penyerbukan, mis. stroberi.'],['スズメバチは、蜜蜂の敵です。',true,'Tabuhan musuh lebah dan dibasmi.']],
  ringkas:['Alat: 燻煙器, hive tool, sikat, 遠心分離機.','採蜜: iris tutup → putar → saring → ukur gula.','受粉 dan basmi スズメバチ.'] },
]
