/* Cek data istilah kerja SSW sebelum dipakai.
   Jalankan: node tools/cek-istilah.mjs [file...]
   Tanpa argumen: memeriksa web/assets/kosakata-ssw.js dan semua file di konten/ssw/.
   Yang dicek: jumlah kolom, kolom wajib terisi, bacaan hanya kana, contoh punya "|" terjemahan,
   setiap kanji di contoh punya furigana {..}, duplikat dalam satu bidang, panjang teks
   (minat baca rendah: arti <= 80 huruf, asal kata <= 140 huruf), kode bab (kolom ke-6, jika ada).
   Keluar dengan kode 1 bila ada kesalahan. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const files = process.argv.slice(2).length ? process.argv.slice(2) : [
  'web/assets/kosakata-ssw.js',
  ...fs.readdirSync('konten/ssw').filter((f) => f.endsWith('.js')).map((f) => path.join('konten/ssw', f)),
  ...fs.readdirSync('konten/jft').filter((f) => f.endsWith('.js')).map((f) => path.join('konten/jft', f)),
];
const KANA = /^[ぁ-ゟ゠-ヿー・A-Za-z ]+$/;
const KANJI = /[\u4e00-\u9fff\u3005]+(\{)?/g;
const BAB = /^([A-Z]\d{1,2}|U)$/; // U = kata umum SSW
let salah = 0;
const lapor = (f, b, i, x, m) => { salah++; console.log(`✗ ${f} · ${b} #${i + 1} ${x[0] || x[1]}: ${m}`); };

for (const f of files) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, 'utf8') + '\n;window.__D = VK_SSWDATA;', ctx);
  const data = ctx.window.__D;
  for (const [bidang, daftar] of Object.entries(data)) {
    const seen = new Set(), perBab = {};
    daftar.forEach((x, i) => {
      if (x.length !== 5 && x.length !== 6) return lapor(f, bidang, i, x, `jumlah kolom ${x.length}, harus 5 atau 6`);
      const [tulis, baca, arti, asal, contoh, bab] = x;
      if (!baca || !arti || !asal || !contoh) lapor(f, bidang, i, x, 'ada kolom wajib yang kosong');
      if (baca && !KANA.test(baca)) lapor(f, bidang, i, x, `bacaan bukan kana: ${baca}`);
      if (arti.length > 80) lapor(f, bidang, i, x, `arti terlalu panjang (${arti.length})`);
      if (asal.length > 140) lapor(f, bidang, i, x, `asal kata terlalu panjang (${asal.length})`);
      const [jp, id] = String(contoh).split('|');
      if (!id) lapor(f, bidang, i, x, 'contoh tanpa terjemahan (pemisah |)');
      const tanpa = [...jp.matchAll(KANJI)].filter((m) => !m[1]).map((m) => m[0]);
      if (tanpa.length) lapor(f, bidang, i, x, `kanji tanpa furigana di contoh: ${tanpa.join(' ')}`);
      if (x.length === 6 && !BAB.test(bab)) lapor(f, bidang, i, x, `kode bab tidak sah: ${bab}`);
      const key = tulis + '|' + baca;
      if (seen.has(key)) lapor(f, bidang, i, x, 'duplikat');
      seen.add(key);
      if (bab) perBab[bab] = (perBab[bab] || 0) + 1;
    });
    const rinci = Object.keys(perBab).length ? ' · ' + Object.entries(perBab).map(([b, n]) => `${b}:${n}`).join(' ') : '';
    console.log(`${f} · ${bidang}: ${daftar.length} istilah${rinci}`);
  }
}
console.log(salah ? `\n${salah} kesalahan` : '\nSemua lolos');
process.exit(salah ? 1 : 0);
