/* Menyusun modul 自動車整備 (perawatan mobil) dari konten/jidousha/bab-*.mjs ke konten/jidousha/modul.json + istilah.js.
   Pakai: node tools/jidousha-build.mjs [sumber1.md sumber2.md ...]
   Sumber: Modul.md (JICA 自動車整備の日本語), kotoba_JB_1.md (daftar kata, kolom kanji kosong), modul_bahasa_indo_1.md (modul SMK).
   Buku-buku itu tidak disimpan di repo. Dengan argumen md, tiap istilah dicek: kata kunci (elemen ke-6, biasanya bacaan atau tulisan Jepangnya)
   harus muncul di salah satu buku; hasilnya ditulis ke sumber-istilah.txt. Tanpa argumen, dipakai sumber-istilah.txt yang sudah ada. */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/jidousha';
const BUKU = { A: ['車の名前', 'Nama bagian mobil'], B: ['道具と測定', 'Alat kerja dan alat ukur'], C: ['整備の動詞', 'Kata kerja di bengkel'], D: ['部品としくみ', 'Komponen dan sistem'], E: ['安全と作業のルール', 'Keselamatan dan aturan kerja'] };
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
const EXTRA = {"子":"こ","締":"し","油":"あぶら","掃除":"そうじ","分解":"ぶんかい","痛":"いた","会":"あ","意味": "いみ", "車": "くるま", "測": "はか", "部品": "ぶひん", "動": "うご", "入れ": "いれ", "入り": "はいり", "入っ": "はいっ", "入": "い", "使": "つか", "道具": "どうぐ", "力": "ちから", "空気圧": "くうきあつ", "空気": "くうき", "気": "き", "冷まし": "さまし", "冷や": "ひや", "調整": "ちょうせい", "揺": "ゆ", "確認": "かくにん", "外": "はず", "外に": "そとに", "外径": "がいけい", "内径": "ないけい", "開": "あ", "閉": "し", "閉じ": "とじ", "回転": "かいてん", "回": "まわ", "送": "おく", "伝": "つた", "前": "まえ", "前輪": "ぜんりん", "後輪": "こうりん", "事故": "じこ", "踏": "ふ", "加速": "かそく", "電線": "でんせん", "穴": "あな", "流": "なが", "溝": "みぞ", "手": "て", "工具": "こうぐ", "付": "つ", "替": "か", "抜": "ぬ", "下ろ": "おろ", "下げ": "さげ", "下": "した", "上下運動": "じょうげうんどう", "上下": "じょうげ", "上げ": "あげ", "上": "うえ", "持ち上げ": "もちあげ", "固定": "こてい", "中": "なか", "燃料": "ねんりょう", "減": "へ", "潤滑": "じゅんかつ", "水温": "すいおん", "水": "みず", "作業内容": "さぎょうないよう", "作業": "さぎょう", "作": "つく", "小": "ちい", "重": "おも", "近": "ちか", "点検": "てんけん", "結果": "けっか", "見": "み", "残量": "ざんりょう", "出発": "しゅっぱつ", "出ま": "でま", "出": "だ", "運転": "うんてん", "運": "はこ", "人": "ひと", "席": "せき", "後部": "こうぶ", "後は": "あとは", "後": "うし", "守": "まも", "問題": "もんだい", "異常": "いじょう", "知": "し", "圧力": "あつりょく", "関係": "かんけい", "止": "と", "番号": "ばんごう", "示": "しめ", "取": "と", "六角": "ろっかく", "切": "き", "記録": "きろく", "電気": "でんき", "表面": "ひょうめん", "表": "あらわ", "充電": "じゅうでん", "決": "き", "戻": "もど", "片付": "かたづ", "元": "もと", "場所": "ばしょ", "置": "お", "磨": "みが", "床": "ゆか", "拭": "ふ", "危険": "きけん", "危": "あぶ", "注意": "ちゅうい", "新": "あたら", "熱を": "ねつを", "熱": "あつ", "確": "たし", "低": "ひく", "交換": "こうかん", "反対": "はんたい", "深": "ふか", "吸収": "きゅうしゅう", "吸": "す", "汚": "よご", "有害": "ゆうがい", "摩擦": "まさつ", "集": "あつ", "四つ": "よっつ", "同": "おな", "名前": "なまえ", "形": "かたち", "支": "ささ", "骨組み": "ほねぐみ", "終": "お", "二人": "ふたり", "両手": "りょうて", "体": "からだ", "火花": "ひばな", "火": "ひ", "触": "さわ", "安全": "あんぜん", "毎日": "まいにち", "必要": "ひつよう", "多": "おお", "座": "すわ", "服": "ふく", "針金": "はりがね", "針": "はり", "押": "お", "荷物": "にもつ", "持": "も", "大": "おお", "合格": "ごうかく", "合": "あ", "長": "なが", "面": "めん", "比重": "ひじゅう", "調": "しら", "車内": "しゃない", "洗": "あら", "古": "ふる", "捨": "す", "張": "は", "書": "か", "雪道": "ゆきみち", "強": "つよ", "軽": "かる", "変": "か", "左右": "さゆう", "風": "かぜ", "公道": "こうどう", "走": "はし", "今日": "きょう", "仕事": "しごと", "職場": "しょくば", "酸素": "さんそ", "皮膚": "ひふ", "厳禁": "げんきん", "遠": "とお", "助": "たす", "順": "じゅん", "量": "りょう", "時間": "じかん", "酸": "さん", "整": "ととの", "日": "ひ", "通": "とお", "動作": "どうさ"};
const EXTRA2 = {};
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
const M = { _catatan: 'Modul 自動車整備 · Perawatan mobil, 5 buku, dibuat 4 Des 2026 dengan skill EBLA. Acuan: buku JICA 自動車整備の日本語, daftar kata Kotoba (JB), modul Pekerjaan Dasar Otomotif SMK. Semua kalimat ditulis sendiri. PERLU DICEK.', bidang: '自動車整備', nama: 'Perawatan Mobil', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 自動車整備 (perawatan mobil). Dibuat oleh tools/jidousha-build.mjs dari konten/jidousha/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["自動車整備"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
