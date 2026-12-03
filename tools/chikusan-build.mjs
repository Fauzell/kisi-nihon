/* Menyusun modul 畜産 dari konten/chikusan/bab-*.mjs ke konten/chikusan/modul.json + istilah.js.
   Pakai: node tools/chikusan-build.mjs [buku-sumber.md]
   Buku sumber (PETERNAKAN_1.md, NCA 2019, versi Indonesia, hampir tanpa teks Jepang) tidak disimpan di repo. Dengan argumen md,
   tiap istilah dicek: kata kunci Indonesia-nya (elemen ke-6) harus muncul di buku; hasilnya ditulis ke sumber-istilah.txt.
   Tanpa argumen, dipakai sumber-istilah.txt yang sudah ada. */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/chikusan';
const BUKU = { A: ['乳牛', 'Sapi perah'], B: ['肉牛', 'Sapi pedaging'], C: ['豚', 'Babi'], D: ['鶏', 'Ayam petelur dan pedaging'], E: ['馬・蜂', 'Kuda dan lebah madu'], F: ['衛生・安全', 'Sanitasi dan keselamatan kerja'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
/* hanya istilah yang konsepnya ada di buku sumber: kata kunci (elemen ke-6) dicari di teks buku */
const md = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8').toLowerCase() : null;
const SEMUA = les.flatMap((l) => l.kata.map((x) => [x[0], x[1]]));
const buang = [];
if (md) {
  const ok = [];
  for (const l of les) l.kata = l.kata.filter((x) => (md.includes(String(x[5] || x[2]).toLowerCase()) ? (ok.push(x[0]), true) : (buang.push(x[0]), false)));
  fs.writeFileSync(`${dir}/sumber-istilah.txt`, ok.join('\n') + '\n');
} else {
  const SUMBER = new Set(fs.readFileSync(`${dir}/sumber-istilah.txt`, 'utf8').split('\n').filter(Boolean));
  for (const l of les) l.kata = l.kata.filter((x) => SUMBER.has(x[0]) || (buang.push(x[0]), false));
}
console.log('Dibuang (konsep tidak ada di sumber):', buang.join(' '));
/* furigana otomatis: kata dari daftar istilah (tulisan -> bacaan) diberi 漢字{かな} di poin, ringkasan, dan keterangan bila belum ditandai */
const KJ = /[一-鿿々]/;
const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const EXTRA = {"牛": "うし", "日": "にち", "生": "う", "月": "げつ", "成牛": "せいぎゅう", "言": "い", "一": "ひと", "水": "みず", "飲": "の", "先": "さき", "乳": "ちち", "質": "しつ", "調": "しら", "項目": "こうもく", "度": "ど", "低": "ひく", "温度": "おんど", "冷": "ひ", "強": "つよ", "暑": "あつ", "風": "かぜ", "送": "おく", "前": "まえ", "絞": "しぼ", "続": "つづ", "周期": "しゅうき", "観察": "かんさつ", "昼": "ひる", "経営": "けいえい", "売": "う", "仕事": "しごと", "日本": "にほん", "使": "つか", "体重": "たいじゅう", "減": "へ", "寒": "さむ", "毛": "け", "切": "き", "作業": "さぎょう", "責任者": "せきにんしゃ", "報告": "ほうこく", "黄色": "きいろ", "呼吸器": "こきゅうき", "病気": "びょうき", "高": "たか", "疑": "うたが", "光": "ひか", "栄養": "えいよう", "悪": "わる", "三": "みっ", "産": "う", "力": "ちから", "下": "さ", "日後": "にちご", "頭": "あたま", "内臓": "ないぞう", "肉": "にく", "容器": "ようき", "入": "い", "入らない": "はいらない", "大": "おお", "効率": "こうりつ", "方法": "ほうほう", "弱": "よわ", "授乳中": "じゅにゅうちゅう", "事故": "じこ", "起": "お", "汗": "あせ", "体": "からだ", "原因": "げんいん", "卵": "たまご", "始": "はじ", "回復": "かいふく", "確認": "かくにん", "鶏": "にわとり", "作": "つく", "夏": "なつ", "動物性": "どうぶつせい", "防": "ふせ", "成長": "せいちょう", "行": "おこな", "同": "おな", "新鮮": "しんせん", "一日": "いちにち", "何回": "なんかい", "足": "た", "新": "あたら", "平": "たい", "平方": "へいほう", "広": "ひろ", "約": "やく", "週間": "しゅうかん", "毎日": "まいにち", "少": "すこ", "羽": "わ", "熱": "ねつ", "一度": "いちど", "替": "か", "馬": "うま", "短": "みじか", "草": "くさ", "好": "す", "砂糖水": "さとうみず", "群": "む", "花": "はな", "蜜": "みつ", "食": "た", "機械": "きかい", "役": "やく", "立": "た", "敵": "てき", "外国": "がいこく", "肉製品": "にくせいひん", "持": "も", "込": "こ", "家畜": "かちく", "様子": "ようす", "秒": "びょう", "入口": "いりぐち", "朝": "あさ", "餌": "えさ", "交換": "こうかん"};
const KAMUS = new Map([...SEMUA, ...Object.entries(EXTRA)]);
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
const M = { _catatan: 'Modul 畜産 · Peternakan, 6 buku, dibuat 3 Des 2026 dengan skill EBLA. Acuan topik dan fakta: buku teks 畜産農業全般 (NCA, 2019, versi Indonesia, hampir tanpa teks Jepang, jadi istilah Jepang ditulis sendiri); kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, angka, bahasa Jepang) oleh praktisi peternakan.', bidang: '畜産', nama: 'Peternakan', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 畜産 (peternakan). Dibuat oleh tools/chikusan-build.mjs dari konten/chikusan/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["畜産"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
