/* Menyusun modul 工業製品製造業 (Manufaktur) dari konten/manufaktur/bab-*.mjs ke konten/manufaktur/modul.json + istilah.js.
   Pakai: node tools/manufaktur-build.mjs [sumber1.md sumber2.md ...]
   Sumber: slide METI manufaktur (Indonesia) + lampiran ujian Jepang.
   Buku-buku itu tidak disimpan di repo. Dengan argumen md, tiap istilah dicek: kata kunci (elemen ke-6, biasanya bacaan atau tulisan Jepangnya)
   harus muncul di salah satu buku; hasilnya ditulis ke sumber-istilah.txt. Tanpa argumen, dipakai sumber-istilah.txt yang sudah ada. */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/manufaktur';
const BUKU = { A: ['仕事の種類', 'Jenis pekerjaan manufaktur'], B: ['試験と資格', 'Ujian dan izin tinggal'], C: ['ヒヤリ・ハット', 'Nyaris celaka'], D: ['整理整頓と清掃', 'Merapikan dan membersihkan pabrik'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
/* hanya istilah yang konsepnya ada di buku sumber: kata kunci (elemen ke-6) dicari di teks buku */
const nf = (t) => t.normalize('NFKC').toLowerCase().replace(/<br>|\s+/g, '');
const md = process.argv[2] ? process.argv.slice(2).map((f) => nf(fs.readFileSync(f, 'utf8'))).join('\n') : null;
const SEMUA = les.flatMap((l) => l.kata.map((x) => [x[0], x[1]]));
const buang = [];
if (md) {
  const ok = [];
  for (const l of les) l.kata = l.kata.filter((x) => (md.includes(nf(String(x[5] || x[0]))) ? (ok.push(x[0]), true) : (buang.push(x[0]), false)));
  fs.writeFileSync(`${dir}/sumber-istilah.txt`, ok.join('\n') + '\n');
} else {
  const SUMBER = new Set(fs.readFileSync(`${dir}/sumber-istilah.txt`, 'utf8').split('\n').filter(Boolean));
  for (const l of les) l.kata = l.kata.filter((x) => SUMBER.has(x[0]) || (buang.push(x[0]), false));
}
console.log('Dibuang (konsep tidak ada di sumber):', buang.join(' '));
/* furigana otomatis: kata dari daftar istilah (tulisan -> bacaan) diberi 漢字{かな} di poin, ringkasan, dan keterangan bila belum ditandai */
const KJ = /[一-鿿々]/;
const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const EXTRA = {"読": "よ", "十倍": "じゅうばい", "意味": "いみ", "次": "つぎ", "年": "ねん", "週": "しゅう", "先週": "せんしゅう", "来週": "らいしゅう", "晩": "ばん", "着": "き", "服": "ふく", "米": "こめ", "所": "ところ", "飼": "か", "小屋": "こや", "元気": "げんき", "刈": "か", "押": "お", "道具": "どうぐ", "植物": "しょくぶつ", "反対": "はんたい", "別": "べつ", "場所": "ばしょ", "移": "うつ", "鋏": "はさみ", "洗": "あら", "六時": "ろくじ", "遠": "とお", "首": "くび", "深": "ふか", "植": "う", "丈夫": "じょうぶ", "数": "かず", "育": "そだ", "雨": "あめ", "車": "くるま", "通": "とお", "間": "あいだ", "休": "やす", "重": "おも", "緑": "みどり", "色": "いろ", "汚": "よご", "物": "もの", "確認": "かくにん", "収穫": "しゅうかく", "二人": "ふたり", "給料日": "きゅうりょうび", "午前": "ごぜん", "働": "はたら", "三月": "さんがつ", "始": "はじ", "並": "なら", "印": "しるし", "平": "たいら", "歩": "ある", "財布": "さいふ", "机": "つくえ", "椅子": "いす", "立": "た", "木": "き", "家": "うち", "手": "て", "足": "あし", "歩く": "あるく", "二階": "にかい", "東京": "とうきょう", "日本": "にほん", "毎月": "まいつき", "夜": "よる", "秋": "あき", "冬": "ふゆ", "夏": "なつ", "取": "と", "見": "み", "入": "はい", "来": "く", "出": "で", "切": "き", "食": "た", "飲": "の", "使": "つか", "作": "つく", "気": "き", "置": "お", "持": "も", "運": "はこ", "買": "か", "好": "す", "大": "おお", "高": "たか", "低": "ひく", "水": "みず", "土": "つち", "草": "くさ", "月": "げつ", "日": "にち", "金": "きん", "朝": "あさ", "昼": "ひる", "産": "う", "仕事": "しごと", "牛": "うし", "起": "お", "同": "おな", "送": "おく"};
const EXTRA2 = {"人":"ひと","一人":"ひとり","悪":"わる","会社":"かいしゃ","下が":"さが","以下":"いか","製品":"せいひん","商品":"しょうひん","品質":"ひんしつ","物理的":"ぶつりてき","化学的":"かがくてき","生物的":"せいぶつてき","石":"いし","嘔吐":"おうと","目安":"めやす","目":"め","原因":"げんいん","名前":"なまえ","消費":"しょうひ","増":"ふ","殺":"ころ","室温":"しつおん","長":"なが","方法":"ほうほう","作業中":"さぎょうちゅう","作業":"さぎょう","髪":"かみ","最後":"さいご","決":"き","外し":"はずし","外して":"はずして","外に":"そとに","破":"やぶ","落":"お","問題":"もんだい","自分":"じぶん","変":"か","管理":"かんり","書":"か","守":"まも","測":"はか","冷やす":"ひやす","冷まし":"さまし","冷":"ひ","分け":"わけ","探":"さが","鳴":"な","荷物":"にもつ","小さな":"ちいさな","合":"あ","近":"ちか","混ぜて":"まぜて","混":"ま","容器":"ようき","濡":"ぬ","床":"ゆか","怪我":"けが","熱い":"あつい","暑":"あつ","熱":"ねつ","壊":"こわ","続":"つづ","掃除":"そうじ","前":"まえ","時":"とき","体":"からだ","曲":"ま","持ち上げ":"もちあげ","上":"あ","無理":"むり","番":"ばん","呼":"よ","戻":"もど","電話":"でんわ","伝":"つた","線":"せん","検出":"けんしゅつ","機":"き","消":"け","下":"した","小":"しょう","分":"ぶん","外":"がい","食品":"しょくひん","一":"いち","出荷":"しゅっか"};
const EXTRA3 = {"工場":"こうじょう","学":"まな","三":"さん","身":"み","機械":"きかい","組":"く","加工":"かこう","削":"けず","力":"ちから","要":"い","型":"かた","流":"なが","溶":"と","箱":"はこ","接":"せつ","形":"かたち","成形":"せいけい","板":"いた","防":"ふせ","強":"つよ","鉄":"てつ","上限":"じょうげん","支援":"しえん","住":"す","連れて行く":"つれていく","資格":"しかく","受":"う","正":"ただ","誤":"あやま","答":"こた","資料":"しりょう","選":"えら","六十五":"ろくじゅうご","六十":"ろくじゅう","学科":"がっか","実技":"じつぎ","勉強":"べんきょう","試験":"しけん","満":"み","終":"お","結":"むす","申請":"しんせい","銀行口座":"ぎんこうこうざ","口座":"こうざ","契約":"けいやく","大使館":"たいしかん","必要":"ひつよう","三級":"さんきゅう","級":"きゅう","後輩":"こうはい","進":"すす","道":"みち","報告":"ほうこく","説明":"せつめい","考":"かんが","何":"なに","荷台":"にだい","天板":"てんばん","乗":"の","携帯":"けいたい","安定":"あんてい","慣":"な","滑":"すべ","冷凍庫":"れいとうこ","靴":"くつ","安全":"あんぜん","倉庫":"そうこ","積":"つ","挟まれ":"はさまれ","巻き込まれ":"まきこまれ","止":"と","完全":"かんぜん","役":"やく","集中":"しゅうちゅう","冷凍魚":"れいとうぎょ","痛":"いた","鉄板":"てっぱん","注意":"ちゅうい","鍋":"なべ","膝":"ひざ","油":"あぶら","中":"なか","専用":"せんよう","片付":"かたづ","写真":"しゃしん","整理":"せいり","棚":"たな","責任者":"せきにんしゃ","描":"か","定期的":"ていきてき","修理":"しゅうり","閉":"し","直":"なお","開":"あ","交換":"こうかん","部屋":"へや","暗":"くら","危険":"きけん","外側":"そとがわ","入口":"いりぐち","銀行":"ぎんこう","行います":"おこないます"};
const KAMUS = new Map([...SEMUA, ...Object.entries(EXTRA), ...Object.entries(EXTRA2), ...Object.entries(EXTRA3)]);
function align(w, r) {
  const seg = w.match(/[一-鿿々]+|[^一-鿿々]+/g) || [];
  const re = new RegExp('^' + seg.map((g) => (KJ.test(g) ? '(.+?)' : hira(g).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + '$');
  const m = re.exec(hira(r)); if (!m) return null;
  let i = 1; return seg.map((g) => (KJ.test(g) ? g + '{' + m[i++] + '}' : g)).join('');
}
const terms = [...KAMUS.keys()].filter((w) => KJ.test(w)).sort((a, b) => b.length - a.length);
const gagal = new Set();
function annot(t) {
  if (!t) return t;
  const ph = [];
  let out = t.replace(/[一-鿿々]+(?:[ぁ-んァ-ヶー]*[一-鿿々]+)*(?:[ぁ-んァ-ヶー]*)\{[^}]*\}(?:[ぁ-んァ-ヶー一-鿿々]*)/g, (m) => '\u0001' + (ph.push(m) - 1) + '\u0001');
  for (const w of terms) {
    if (!out.includes(w)) continue;
    const a = align(w, KAMUS.get(w)); if (!a) { gagal.add(w); continue; }
    out = out.split(w).join('\u0002' + (ph.push(a) - 1) + '\u0002');
  }
  out = out.replace(/[\u0001\u0002](\d+)[\u0001\u0002]/g, (_, i) => ph[+i]);
  const sisa = out.replace(/[一-鿿々]+\{[^}]*\}/g, '').match(/[一-鿿々]+/g);
  if (sisa) sisa.forEach((x) => gagal.add('?' + x));
  return out;
}
for (const l of les) {
  l.kata = l.kata.map((x) => { const [j, t] = x[4].split('|'); return [x[0], x[1], x[2], x[3], annot(j) + '|' + t, x[5]]; });
  l.poin = l.poin.map(annot); l.ringkas = l.ringkas.map(annot);
  l.sit = { ...l.sit, tanya: annot(l.sit.tanya), jawab: annot(l.sit.jawab), alasan: annot(l.sit.alasan) };
  l.cek = l.cek.map(([q, a, why]) => [annot(q), a, annot(why)]);
}
if (gagal.size) console.log('Furigana belum ada untuk:', [...gagal].join(' '));
const seen = new Map();
const bab = les.map((l) => {
  for (const x of l.kata) if (!seen.has(x[0])) seen.set(x[0], [...x.slice(0, 5), l.k]);
  return {
    kode: l.k, judul: l.j, tujuan: l.t,
    pelajaran: [{ judul: l.j, tujuan: l.t, istilah: l.kata.map((x) => x[0]), poin: l.poin, situasi: l.sit,
      cek: l.cek.map(([q, a, why]) => ({ q, a, why })), ringkas: l.ringkas }],
  };
});
const M = { _catatan: 'Modul 工業製品製造業 · Manufaktur, 4 buku, dibuat 4 Des 2026 dengan skill EBLA. Acuan: slide METI Penerimaan Pekerja Berketerampilan Spesifik di Industri Manufaktur (Sep 2023) dan lampiran ujian 飲食料品製造業 (contoh nyaris celaka dan 5S, berlaku juga di pabrik manufaktur); kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, bahasa Jepang) oleh praktisi manufaktur dan penutur Jepang.', bidang: '工業製品製造業', nama: 'Manufaktur', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 工業製品製造業 (manufaktur). Dibuat oleh tools/manufaktur-build.mjs dari konten/manufaktur/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["工業製品製造業"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
