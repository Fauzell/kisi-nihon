/* Susun daftar kata modul JFT (konten/jft/jft-istilah.js) dari daftar kata per bab.
   Pakai: node tools/jft-istilah.mjs
   - konten/jft/kata-bab.json   : { "A1": ["名前", ...], ... } (urut bab; kata yang muncul lagi di bab lain dipakai sekali, di bab pertama)
   - Arti, bacaan, asal kata, dan contoh diambil dari data kosakata web yang sudah ada (VK_DATA di web/index.html,
     assets/kosakata-asal.js, assets/kosakata-contoh.js) supaya satu kata = satu penjelasan di seluruh situs.
   - Kata yang belum ada di data web ditulis manual di konten/jft/kata-tambahan.json.
   Hasil berformat sama dengan istilah SSW (6 kolom), lalu dicek dengan node tools/cek-istilah.mjs. */
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('web/index.html', 'utf8');
const VK_DATA = vm.runInNewContext(html.match(/var VK_DATA = (\[[\s\S]*?\]);\r?\n/)[1]);
const ctx = {}; vm.createContext(ctx);
for (const f of ['web/assets/kosakata-asal.js', 'web/assets/kosakata-contoh.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
const { VK_KANJI, VK_KATA, VK_HIRA, VK_EX, VK_GAB } = ctx;
const idx = {};
for (const x of VK_DATA) for (const k of [...x[1].split('・'), ...x[2].split('・')]) if (k && !idx[k]) idx[k] = x;
const BAB = JSON.parse(fs.readFileSync('konten/jft/kata-bab.json', 'utf8'));
const TAMBAH = JSON.parse(fs.readFileSync('konten/jft/kata-tambahan.json', 'utf8'));

function asal(k, r) {
  if (k && VK_GAB[k]) return VK_GAB[k];
  const w = k || r;
  if (VK_KATA[w]) { const [bhs, asli] = VK_KATA[w]; return `${bhs}: ${asli}.`; }
  if (VK_HIRA[w]) return VK_HIRA[w];
  const ks = [...k].filter((c) => VK_KANJI[c]);
  if (ks.length) return ks.map((c) => `${c} (${VK_KANJI[c]})`).join(' + ') + '.';
  return 'Kata asli Jepang.';
}
const seen = new Set(), out = [], kurang = [];
for (const [bab, kata] of Object.entries(BAB)) {
  for (const w of kata) {
    if (seen.has(w)) continue;
    seen.add(w);
    if (TAMBAH[w]) { out.push([...TAMBAH[w], bab]); continue; }
    const x = idx[w];
    if (!x) { kurang.push(`${bab}:${w}`); continue; }
    const k = x[1].split('・')[0], r = x[2].split('・')[0];
    const ex = VK_EX[k || r];
    if (!ex) { kurang.push(`${bab}:${w} (tanpa contoh)`); continue; }
    out.push([k, r, x[3], asal(k, r).slice(0, 140), ex, bab]);
  }
}
if (kurang.length) { console.log('Belum ada datanya, tulis di kata-tambahan.json:\n' + kurang.join('\n')); process.exit(1); }
fs.writeFileSync('konten/jft/jft-istilah.js', `/* DIBUAT OTOMATIS oleh tools/jft-istilah.mjs dari konten/jft/kata-bab.json. Jangan diedit manual.
   Kosakata Modul JFT-Basic A2 per bab (A = Buku 1 入門, B = Buku 2 初級1, C = Buku 3 初級2). Materi berbayar, di luar web/.
   Format sama dengan istilah SSW: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["JFT"] = [
${out.map((x) => JSON.stringify(x)).join(',\n')}
];
`);
console.log(`JFT: ${out.length} kata -> konten/jft/jft-istilah.js`);
