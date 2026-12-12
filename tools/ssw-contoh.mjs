/* Mengisi asal kata + contoh kalimat istilah kuis SSW yang masih kosong di web/assets/kosakata-ssw.js.
   Sumber: konten/ssw/kuis-contoh/<bidang>.tsv, satu baris per istilah:
     tulisan <TAB> bacaan <TAB> asal kata <TAB> contoh|terjemahan   (baris diawali # = komentar)
   Hanya kolom yang KOSONG yang diisi; istilah yang sudah punya asal/contoh tidak disentuh.
   Pencocokan istilah memakai tulisan + bacaan persis.
   Jalankan lagi SETELAH tools/*-latihan.mjs, karena alat itu membuat ulang blok bidangnya dengan kolom kosong.
   Pakai: node tools/ssw-contoh.mjs [--cek]   (--cek = hanya memeriksa, tidak menulis) */
import fs from 'node:fs';
import vm from 'node:vm';

const BIDANG = {
  kaigo: '介護', hotel: '宿泊', chikusan: '畜産', nogyo: '農業', inshoku: '飲食料品製造業',
  truk: '自動車運送業', jidousha: '自動車整備', manufaktur: '工業製品製造業',
};
const cekSaja = process.argv.includes('--cek');
const f = 'web/assets/kosakata-ssw.js';
const s = fs.readFileSync(f, 'utf8');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(s + ';window.D=VK_SSWDATA', ctx);
const D = ctx.window.D;

const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const polos = (t) => t.replace(/\{[^}]*\}/g, '');           // buang furigana
const bacaPolos = (t) => t.replace(/([一-鿿々]+)\{([^}]*)\}/g, '$2'); // kanji -> bacaannya
/* bagian istilah yang harus muncul di contoh: kata kerja tanpa する / tanpa huruf terakhir */
function inti(tulis, baca) {
  let w = tulis || baca;
  w = w.replace(/する$/, '');
  if (/[一-鿿]/.test(w) && /[ぁ-ゖ]$/.test(w) && w.length > 1) w = w.replace(/[ぁ-ゖ]+$/, (m) => m.length > 1 ? m.slice(0, -1) : '');
  else if (!/[\u4e00-\u9fff]/.test(w) && /[うくぐすつぬぶむる]$/.test(w) && w.length >= 2) w = w.slice(0, -1);
  return w;
}

let salah = 0, isi = 0;
const lapor = (b, x, m) => { salah++; console.log(`✗ ${b} · ${x[0] || x[1]}: ${m}`); };
for (const [slug, bidang] of Object.entries(BIDANG)) {
  const p = `konten/ssw/kuis-contoh/${slug}.tsv`;
  if (!fs.existsSync(p) || !D[bidang]) continue;
  const src = new Map();
  for (const l of fs.readFileSync(p, 'utf8').split('\n')) {
    if (!l.trim() || l[0] === '#') continue;
    const c = l.split('\t');
    if (c.length !== 4) { lapor(bidang, c, `jumlah kolom ${c.length}, harus 4`); continue; }
    const [tulis, baca, asal, contoh] = c;
    const [jp, id] = contoh.split('|');
    if (!id) lapor(bidang, c, 'contoh tanpa terjemahan');
    if (asal.length > 140) lapor(bidang, c, `asal terlalu panjang (${asal.length})`);
    const tanpa = [...jp.matchAll(/[一-鿿々]+(\{)?/g)].filter((m) => !m[1]).map((m) => m[0]);
    if (tanpa.length) lapor(bidang, c, `kanji tanpa furigana: ${tanpa.join(' ')}`);
    const k = /ditulis hiragana/.test(asal) ? inti('', baca) : inti(tulis, baca);
    const ada = /[\u4e00-\u9fff]/.test(tulis) && !/ditulis hiragana/.test(asal) ? polos(jp).includes(k) : hira(bacaPolos(jp)).includes(hira(k));
    if (!ada) lapor(bidang, c, `istilah "${k}" tidak ada di contoh`);
    if (/[0-9０-９]/.test(polos(jp).replace(/119番/g, '').replace(/[0-9０-９]+(時|分|円)/g, ''))) lapor(bidang, c, 'angka Arab selain jam/harga (pakai kanji)');
    if (src.has(tulis + '|' + baca)) lapor(bidang, c, 'baris ganda');
    src.set(tulis + '|' + baca, [asal, contoh]);
  }
  const dipakai = new Set();
  let n = 0, sisa = 0;
  for (const x of D[bidang]) {
    if (x[3] && x[4]) continue;
    const k = x[0] + '|' + x[1], v = src.get(k);
    if (!v) { sisa++; continue; }
    dipakai.add(k);
    if (!x[3]) x[3] = v[0];
    if (!x[4]) x[4] = v[1];
    n++;
  }
  for (const k of src.keys()) if (!dipakai.has(k) && !D[bidang].some((x) => x[0] + '|' + x[1] === k)) lapor(bidang, k.split('|'), 'tidak ada di daftar kuis');
  isi += n;
  console.log(`${bidang}: ${n} diisi, ${sisa} masih kosong`);
}

if (salah) { console.log(`\n${salah} kesalahan, file tidak ditulis`); process.exit(1); }
if (!cekSaja) {
  const i = s.indexOf('var VK_SSWDATA = {');
  const body = Object.keys(D).map((b) => `"${b}": [\n${D[b].map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n');
  fs.writeFileSync(f, s.slice(0, i) + 'var VK_SSWDATA = {\n' + body + '\n};\n');
}
console.log(`\nSemua lolos · ${isi} istilah ${cekSaja ? 'siap diisi' : 'diisi'}`);
