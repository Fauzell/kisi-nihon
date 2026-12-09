/* Menyusun Buku A (機械金属加工) modul 工業製品製造業 dari konten/manufaktur-kikai/bab-*.mjs ke modul.json + istilah.js.
   Pakai: node tools/manufaktur-kikai-build.mjs */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/manufaktur-kikai';
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => num(a.k) - num(b.k));
const SEMUA = les.flatMap((l) => l.kata.map((x) => [x[0], x[1]]));
const KJ = /[一-鿿々]/;
const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const EXTRA = { '製品':'せいひん','作業':'さぎょう','材料':'ざいりょう','機械':'きかい','確認':'かくにん','使用':'しよう','着用':'ちゃくよう','必要':'ひつよう','安全':'あんぜん','危険':'きけん','場合':'ばあい','方法':'ほうほう','問題':'もんだい','重要':'じゅうよう','部品':'ぶひん','数値':'すうち','標準':'ひょうじゅん','判断':'はんだん','対応':'たいおう','金属':'きんぞく','内部':'ないぶ','表面':'ひょうめん','種類':'しゅるい','工場':'こうじょう','全員':'ぜんいん','義務':'ぎむ',
  '加工':'かこう','掃除':'そうじ','清掃':'せいそう','清潔':'せいけつ','躾':'しつけ','三定':'さんてい','人':'ひと','現場':'げんば','現物':'げんぶつ','現実':'げんじつ','七':'なな','道具':'どうぐ','管理図':'かんりず','散布図':'さんぷず','破壊検査':'はかいけんさ','非破壊検査':'ひはかいけんさ','放射線透過検査':'ほうしゃせんとうかけんさ','磁粉探傷検査':'じふんたんしょうけんさ','視覚':'しかく','聴覚':'ちょうかく','嗅覚':'きゅうかく','触覚':'しょっかく','味覚':'みかく','硬':'かた','通':'とお','側':'がわ','止':'と','限界':'げんかい','活動':'かつどう' };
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
  l.poin = l.poin.map(annot); l.ringkas = l.ringkas.map(annot);
  l.sit = { ...l.sit, tanya: annot(l.sit.tanya), jawab: annot(l.sit.jawab), alasan: annot(l.sit.alasan) };
  l.cek = l.cek.map(([q, a, why]) => [annot(q), a, annot(why)]);
}
if (gagal.size) console.log('Furigana belum ada untuk:', [...gagal].join(' '));
const seen = new Map();
const bab = les.map((l) => {
  for (const x of l.kata) if (!seen.has(x[0])) seen.set(x[0], [...x, l.k]);
  const p = { judul: l.j, tujuan: l.t, istilah: l.kata.map((x) => x[0]), poin: l.poin, situasi: l.sit,
    cek: l.cek.map(([q, a, why]) => ({ q, a, why })), ringkas: l.ringkas };
  if (l.gambar) p.gambar = l.gambar;
  return { kode: l.k, judul: l.j, tujuan: l.t, pelajaran: [p] };
});
const BUKU = { A: ['機械金属加工', 'Mesin dan logam'] };
const M = { _catatan: 'Modul 工業製品製造業, Buku A 機械金属加工 (Buku B/C menyusul), dibuat 9 Des 2026 dengan skill EBLA. Acuan topik: 製造分野特定技能1号評価試験 学習用参考テキスト（機械金属加工区分）2026年7月 第二版, AOTS/JAIM (一般財団法人海外産業人材育成協会 / 一般社団法人工業製品製造技能人材機構). Kalimat dan soal ditulis sendiri, bukan disalin. Furigana: 漢字{かな}. PERLU DICEK (fakta, angka, bahasa Jepang) oleh praktisi permesinan logam dan penutur Jepang.', bidang: '工業製品製造業', nama: 'Manufaktur', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 工業製品製造業 (Buku A 機械金属加工; Buku B/C menyusul). Dibuat oleh tools/manufaktur-kikai-build.mjs dari konten/manufaktur-kikai/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["工業製品製造業"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
