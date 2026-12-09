/* Menyusun modul 航空 dari konten/koukuu/bab-*.mjs ke konten/koukuu/modul.json + istilah.js.
   Pakai: node tools/koukuu-build.mjs */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/koukuu';
const BUKU = { A: ['安全・品質', 'Keselamatan dan kualitas kerja'], B: ['グランドハンドリング', 'Operasi ground handling'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
const SEMUA = les.flatMap((l) => l.kata.map((x) => [x[0], x[1]]));
/* furigana otomatis: kata dari daftar istilah (tulisan -> bacaan) diberi 漢字{かな} di poin, situasi, dan cek bila belum ditandai */
const KJ = /[一-鿿々]/;
const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const EXTRA = { '責任': 'せきにん', '周り': 'まわり', '規定値': 'きていち', '発見': 'はっけん', '問題': 'もんだい', '座席': 'ざせき', '標準': 'ひょうじゅん', '安全性': 'あんぜんせい', '機側': 'きそく' };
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
const M = { _catatan: 'Modul 航空 · Ground Handling, 2 buku, dibuat 9 Des 2026 dengan skill EBLA. Acuan topik: 特定技能評価試験テキスト 安全・品質 dan グランドハンドリング (公益社団法人日本航空技術協会, 1st Revision, dipakai dengan izin sumber: boleh disalin/diedit/diterjemahkan bebas asal dicantumkan sumber); kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, angka, bahasa Jepang) oleh praktisi ground handling.', bidang: '航空', nama: 'Ground Handling', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 航空 (ground handling). Dibuat oleh tools/koukuu-build.mjs dari konten/koukuu/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["航空"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
