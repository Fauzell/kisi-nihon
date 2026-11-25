/* ==========================================================================
   KISI NIHON · istilah kerja bidang 航空 (空港グランドハンドリング / Ground Handling)
   SENGAJA di luar web/: materi berbayar, tidak ikut tayang dan tidak ikut build.
   Tahap 2: dipindah ke database dan dikirim dari server ke akun pembeli.
   Rancangan dan tujuan belajar: docs/rencana-modul-gh.md

   Format per kata (sama dengan web/assets/kosakata-ssw.js, ditambah kolom ke-6):
   [tulisan, bacaan, arti, alasan/asal kata, contoh kalimat|terjemahan, kode bab]
   - tulisan kosong ("") jika kata ditulis dengan kana saja.
   - Furigana di contoh: 漢字{かんじ}.
   - Semua kalimat ditulis sendiri oleh Tim KISI NIHON (keputusan pemilik: tulis ulang total).
   Tujuan belajar istilah (tingkat Mengingat/Memahami):
   - pilih arti Indonesia yang benar dari istilah Jepang; tuntas bila benar 3x berturut-turut di >= 2 hari berbeda.
   PERLU DICEK oleh pemilik / pemeriksa bahasa Jepang (istilah, bacaan, arti, contoh).
   ========================================================================== */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["航空"] = [
/* ---- A2 · Pesawat selalu didahulukan ---- */
["制限区域","せいげんくいき","area terbatas (bagian bandara yang hanya boleh dimasuki orang berizin)","制限 (batas) + 区域 (wilayah): wilayah yang dibatasi.","制限区域{せいげんくいき}に入{はい}るときは、IDカードを見{み}せます。|Saat masuk area terbatas, tunjukkan kartu ID.","A2"],
["優先","ゆうせん","didahulukan, prioritas","優 (unggul) + 先 (duluan): yang lebih penting jalan duluan.","ランプでは航空機{こうくうき}が優先{ゆうせん}です。|Di ramp, pesawat didahulukan.","A2"],
["運航","うんこう","operasi penerbangan (pesawat terbang sesuai jadwal)","運 (menggerakkan, membawa) + 航 (berlayar, terbang): menjalankan pesawat di rutenya.","雪{ゆき}で運航{うんこう}が遅{おく}れました。|Penerbangan terlambat karena salju.","A2"],
["死角","しかく","titik buta (bagian yang tidak terlihat)","死 (mati) + 角 (sudut): sudut \"mati\" yang tidak terlihat dari tempat duduk.","操縦席{そうじゅうせき}からは死角{しかく}が多{おお}いです。|Dari kokpit banyak titik buta.","A2"],
["操縦席","そうじゅうせき","kursi pilot, kokpit","操縦 (mengemudikan pesawat) + 席 (kursi).","操縦席{そうじゅうせき}から地面{じめん}はよく見{み}えません。|Dari kokpit, tanah tidak terlihat jelas.","A2"],
["機長","きちょう","kapten (pilot yang bertanggung jawab atas pesawat)","機 (pesawat) + 長 (kepala): kepala di dalam pesawat. Bukan sembarang pilot.","荷物{にもつ}の重{おも}さを機長{きちょう}に伝{つた}えます。|Berat muatan disampaikan ke kapten.","A2"],
["誘導","ゆうどう","memandu (pesawat atau kendaraan ke tempatnya)","誘 (mengajak) + 導 (menuntun): mengajak dan menuntun ke arah yang benar.","マーシャラーが航空機{こうくうき}を誘導{ゆうどう}します。|Marshaller memandu pesawat.","A2"],
["","マーシャラー","marshaller (petugas yang memandu pesawat ke tempat parkir dengan isyarat tangan)","Dari bahasa Inggris marshaller. Di teks resmi kadang ditulis マーシャラ.","マーシャラーの合図{あいず}で航空機{こうくうき}が止{と}まります。|Pesawat berhenti dengan isyarat marshaller.","A2"],
["合図","あいず","isyarat, tanda","合 (cocok, bersama) + 図 (tanda, gambar): tanda yang dipahami bersama.","合図{あいず}を確認{かくにん}してから動{うご}きます。|Bergerak setelah memastikan isyarat.","A2"],
["衝突防止灯","しょうとつぼうしとう","lampu anti-tabrakan (lampu merah berkedip; tanda mesin akan menyala atau pesawat akan bergerak)","衝突 (tabrakan) + 防止 (mencegah) + 灯 (lampu): lampu untuk mencegah tabrakan.","衝突防止灯{しょうとつぼうしとう}がついたら、航空機{こうくうき}に近{ちか}づきません。|Kalau lampu anti-tabrakan menyala, jangan mendekati pesawat.","A2"],
["牽引車","けんいんしゃ","traktor penarik pesawat (towing tractor)","牽引 (menarik) + 車 (kendaraan): kendaraan untuk menarik atau mendorong pesawat.","牽引車{けんいんしゃ}で航空機{こうくうき}を押{お}し出{だ}します。|Pesawat didorong mundur dengan traktor penarik.","A2"],
["車輪止め","しゃりんどめ","ganjal roda (chock)","車輪 (roda) + 止め (penahan). Di lapangan disebut juga チョック, dari bahasa Inggris chock.","出発{しゅっぱつ}の前{まえ}に車輪止{しゃりんど}めを外{はず}します。|Sebelum berangkat, ganjal roda dilepas.","A2"],
/* ---- A3 · Zona bahaya mesin ---- */
["","ブラスト","semburan gas buang mesin jet (jet blast)","Dari bahasa Inggris blast (hembusan kuat). Panas, tidak terlihat, dan bisa sekencang angin topan.","エンジンの後{うし}ろはブラストが危{あぶ}ないです。|Di belakang mesin, semburan gas buangnya berbahaya.","A3"],
["排気","はいき","gas buang (udara panas yang keluar dari belakang mesin)","排 (mengeluarkan) + 気 (udara, gas).","排気{はいき}はとても熱{あつ}いです。|Gas buangnya sangat panas.","A3"],
["吸気","きゅうき","udara yang disedot masuk ke depan mesin","吸 (mengisap) + 気 (udara). Kebalikan dari 排気.","エンジンの前{まえ}は吸気{きゅうき}が強{つよ}いです。|Di depan mesin, sedotan udaranya kuat.","A3"],
["吸い込む","すいこむ","menyedot masuk; (bentuk 吸い込まれる) tersedot","吸う (mengisap) + 込む (masuk ke dalam).","帽子{ぼうし}がエンジンに吸{す}い込{こ}まれるかもしれません。|Topi bisa tersedot ke mesin.","A3"],
["危険区域","きけんくいき","zona bahaya","危険 (bahaya) + 区域 (wilayah).","危険区域{きけんくいき}に入{はい}ってはいけません。|Dilarang masuk zona bahaya.","A3"],
["吹き飛ばされる","ふきとばされる","terhempas, terlempar oleh angin","吹く (meniup) + 飛ばす (menerbangkan), bentuk pasif: diterbangkan oleh tiupan.","強{つよ}い風{かぜ}で荷物{にもつ}が吹{ふ}き飛{と}ばされました。|Barang terhempas angin kencang.","A3"]
];
