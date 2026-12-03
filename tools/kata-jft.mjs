/* Membuat web/assets/kosakata-jft-kata.js (var KATA_JFT) dari konten/jft/kata/kerja.txt dan benda.txt.
   Pakai: node tools/kata-jft.mjs [berkas-sumber.md ...]   (berkas sumber opsional: bila diberi, tiap kata dicek ada di sumber)
   Bentuk kata kerja dibuat dengan aturan (bukan ditulis tangan): masu, kamus, te, ta, nai, maksud, syarat, potensial. */
import fs from 'node:fs';
const I = { う: 'い', く: 'き', ぐ: 'ぎ', す: 'し', つ: 'ち', ぬ: 'に', ぶ: 'び', む: 'み', る: 'り' };
const A = { う: 'わ', く: 'か', ぐ: 'が', す: 'さ', つ: 'た', ぬ: 'な', ぶ: 'ば', む: 'ま', る: 'ら' };
const E = { う: 'え', く: 'け', ぐ: 'げ', す: 'せ', つ: 'て', ぬ: 'ね', ぶ: 'べ', む: 'め', る: 'れ' };
const O = { う: 'お', く: 'こ', ぐ: 'ご', す: 'そ', つ: 'と', ぬ: 'の', ぶ: 'ぼ', む: 'も', る: 'ろ' };
const TE = { う: ['って', 'った'], つ: ['って', 'った'], る: ['って', 'った'], む: ['んで', 'んだ'], ぶ: ['んで', 'んだ'], ぬ: ['んで', 'んだ'], く: ['いて', 'いた'], ぐ: ['いで', 'いだ'], す: ['して', 'した'] };
export function bentuk(r, g) {
  const h = r.slice(0, -1), l = r.slice(-1);
  if (g === 3) {
    if (r.endsWith('する')) { const p = r.slice(0, -2); return { masu: p + 'します', kamus: r, te: p + 'して', ta: p + 'した', nai: p + 'しない', maksud: p + 'しよう', syarat: p + 'すれば', potensial: p + 'できる' }; }
    if (r.endsWith('くる')) { const p = r.slice(0, -2); return { masu: p + 'きます', kamus: r, te: p + 'きて', ta: p + 'きた', nai: p + 'こない', maksud: p + 'こよう', syarat: p + 'くれば', potensial: p + 'こられる' }; }
    throw new Error('kelompok 3 tak dikenal: ' + r);
  }
  if (g === 2) return { masu: h + 'ます', kamus: r, te: h + 'て', ta: h + 'た', nai: h + 'ない', maksud: h + 'よう', syarat: h + 'れば', potensial: h + 'られる' };
  if (!I[l]) throw new Error('bukan bentuk kamus: ' + r);
  let [te, ta] = TE[l];
  if (r.endsWith('いく')) { te = 'って'; ta = 'った'; }
  const nai = r === 'ある' ? 'ない' : h + A[l] + 'ない';
  const nai1 = l === 'う' ? h + 'わない' : nai;
  return {
    masu: h + I[l] + 'ます', kamus: r,
    te: l === 'す' ? h + 'して' : h + te, ta: l === 'す' ? h + 'した' : h + ta,
    nai: nai1, maksud: h + O[l] + 'う', syarat: h + E[l] + 'ば', potensial: h + E[l] + 'る',
  };
}
const OPT = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const DIR = OPT.dir || 'konten/jft/kata', OUT = OPT.out || 'web/assets/kosakata-jft-kata.js', VAR = OPT.var || 'KATA_JFT';
const kerja = fs.readFileSync(DIR + '/kerja.txt', 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
const benda = fs.readFileSync(DIR + '/benda.txt', 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
const src = process.argv.slice(2).filter((a) => !a.startsWith('--')).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const tak = [];
const cek = (w) => !src || w.some((x) => x && src.includes(x));
/* bentuk ます versi kanji, untuk dicocokkan dengan sumber (sumber memuat bentuk ます, bukan bentuk kamus) */
function masuK(k, g) {
  if (g === 3) return k.endsWith('する') ? k.slice(0, -2) + 'します' : k.replace(/来る$/, '来ます');
  return g === 2 ? k.slice(0, -1) + 'ます' : k.slice(0, -1) + I[k.slice(-1)] + 'ます';
}
const kk = [], kb = [], seen = new Set();
for (const [k, r, g, a] of kerja) {
  if (!cek(OPT.longgar ? [k.endsWith('する') ? k.slice(0, -2) : k.slice(0, -1)] : [masuK(k, +g), bentuk(r, +g).masu])) { tak.push('kerja ' + k); continue; }
  const key = k + '|' + r; if (seen.has(key)) continue; seen.add(key);
  const f = bentuk(r, +g);
  /* bentuk ber-kanji: ganti bagian depan yang sama dengan bacaan */
  /* kata kerja keadaan tidak punya bentuk potensial (ある, できる, 見える, 聞こえる, 分かる, 似る); ある juga tanpa bentuk maksud */
  if (['ある', 'できる', 'みえる', 'きこえる', 'わかる', 'にる'].includes(r)) f.potensial = '';
  if (r === 'ある') f.maksud = '';
  kk.push([+g, k, r, a, f.masu, f.kamus, f.te, f.ta, f.nai, f.maksud, f.syarat, f.potensial]);
}
seen.clear();
for (const [r, k, a] of benda) {
  if (!cek([k, r])) { tak.push('benda ' + (k || r)); continue; }
  const key = r + '|' + k + '|' + a; if (seen.has(key)) continue; seen.add(key);
  kb.push([r, k, a]);
}
if (tak.length) console.log('Tidak ditemukan di sumber (' + tak.length + '):', tak.join(' '));
fs.writeFileSync(OUT, `/* DIBUAT OTOMATIS oleh tools/kata-jft.mjs dari ${DIR}/. Jangan diedit manual. PERLU DICEK.
   kk: [kelompok, kanji, bacaan, arti, masu, kamus, te, ta, nai, maksud, syarat, potensial]; kb: [bacaan, kanji, arti] */
var ${VAR} = ${JSON.stringify({ kk, kb })};
`);
console.log(`kata kerja ${kk.length} (${[1, 2, 3].map((g) => kk.filter((x) => x[0] === g).length).join('/')}), kata benda ${kb.length}`);
