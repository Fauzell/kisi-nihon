/* Menyusun modul 自動車運送業 (Pertanian) dari konten/truk/bab-*.mjs ke konten/truk/modul.json + istilah.js.
   Pakai: node tools/truk-build.mjs [sumber1.md sumber2.md ...]
   Sumber: Kotoba_Pertanian.md (daftar kata kerja ladang) + ASAT_JP_id_1.md (buku teks bahasa Jepang 自動車運送業技能測定試験, versi Indonesia).
   Buku-buku itu tidak disimpan di repo. Dengan argumen md, tiap istilah dicek: kata kunci (elemen ke-6, biasanya bacaan atau tulisan Jepangnya)
   harus muncul di salah satu buku; hasilnya ditulis ke sumber-istilah.txt. Tanpa argumen, dipakai sumber-istilah.txt yang sudah ada. */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/truk';
const BUKU = { A: ['基本と心構え', 'Dasar dan sikap pengemudi'], B: ['安全運転の基本', 'Dasar berkendara aman'], C: ['運行管理と緊急時', 'Manajemen operasi dan keadaan darurat'], D: ['積み荷と荷役', 'Muatan dan bongkar muat'], E: ['危険予知', 'Prediksi bahaya (KYT)'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
/* hanya istilah yang konsepnya ada di buku sumber: kata kunci (elemen ke-6) dicari di teks buku */
const nf = (t) => t.normalize('NFKC').toLowerCase().replace(/<br>|\s+|`/g, '');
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
const EXTRA2 = {"下げ":"さげ","下り":"おり","上げ":"あげ","行かせ":"いかせ","空い":"すい","安全": "あんぜん", "走": "はし", "届": "とど", "止": "と", "店": "みせ", "商品": "しょうひん", "人々": "ひとびと", "生活": "せいかつ", "支": "ささ", "困": "こま", "自分": "じぶん", "転": "ころ", "私": "わたし", "渋滞": "じゅうたい", "最後": "さいご", "多": "おお", "社会": "しゃかい", "与": "あた", "会社": "かいしゃ", "強": "つよ", "守": "まも", "十分": "じゅうぶん", "悪": "わる", "関係": "かんけい", "整": "ととの", "客様": "きゃくさま", "丁寧": "ていねい", "保": "たも", "空き": "あき", "缶": "かん", "危": "あぶ", "絶対": "ぜったい", "体": "からだ", "残": "のこ", "前": "まえ", "下": "した", "超": "こ", "落": "お", "道": "みち", "注意": "ちゅうい", "先": "さき", "行": "おこな", "巻き込ま": "まきこま", "左右": "さゆう", "上": "うえ", "長": "なが", "短": "みじか", "踏": "ふ", "進": "すす", "距離": "きょり", "効": "き", "空走": "くうそう", "制動": "せいどう", "合計": "ごうけい", "防": "ふせ", "電話": "でんわ", "横": "よこ", "近": "ちか", "速": "はや", "譲": "ゆず", "左": "ひだり", "寄": "よ", "鳴": "な", "後": "うし", "従": "したが", "急": "きゅう", "受": "う", "伝": "つた", "調子": "ちょうし", "言": "い", "限度": "げんど", "出発前": "しゅっぱつまえ", "出発": "しゅっぱつ", "時刻": "じこく", "書": "か", "眠": "ねむ", "連絡先": "れんらくさき", "連絡": "れんらく", "聞": "き", "小": "ちい", "確保": "かくほ", "無理": "むり", "凍": "こお", "状態": "じょうたい", "感": "かん", "心配": "しんぱい", "時": "とき", "覚": "おぼ", "指示": "しじ", "中": "なか", "忘": "わす", "降": "お", "左側": "ひだりがわ", "正": "ただ", "積": "つ", "原因": "げんいん", "縛": "しば", "締": "し", "緩衝材": "かんしょうざい", "空気圧": "くうきあつ", "圧": "あつ", "作業": "さぎょう", "痛": "いた", "傷": "いた", "決": "き", "一人": "ひとり", "開": "あ", "三点": "さんてん", "飛": "と", "制限": "せいげん", "考": "かんが", "方法": "ほうほう", "練習": "れんしゅう", "子": "こ", "加速": "かそく", "追": "お", "越": "こ", "陰": "かげ", "業": "ぎょう", "発": "はつ", "明": "あき", "必": "かなら"};
const KAMUS = new Map([...SEMUA, ...Object.entries(EXTRA), ...Object.entries(EXTRA2)]);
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
const M = { _catatan: 'Modul 自動車運送業 · Angkutan truk, 5 buku, dibuat 4 Des 2026 dengan skill EBLA. Acuan topik dan kosakata: buku teks resmi 自動車運送業 (OTAFF) dan daftar kata Kotoba Pengolahan Makanan 1 dan 2; kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, bahasa Jepang) oleh praktisi angkutan truk dan penutur Jepang.', bidang: '自動車運送業', nama: 'Angkutan Truk', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 自動車運送業 (pertanian). Dibuat oleh tools/truk-build.mjs dari konten/truk/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["自動車運送業"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
