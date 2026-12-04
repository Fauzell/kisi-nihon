/* Memasukkan istilah 工業製品製造業 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:工業製品製造業").
   Isi: istilah modul (konten/manufaktur/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   (konten/manufaktur/kata/kerja.txt, benda.txt). Tanpa duplikat. Aman diulang: hanya blok "工業製品製造業" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/manufaktur-latihan.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('konten/manufaktur/istilah.js', 'utf8') + ';window.D=VK_SSWDATA', ctx);
const rows = new Map();
const kunci = (t, b) => t || b;
for (const x of ctx.window.D['工業製品製造業']) rows.set(kunci(x[0], x[1]), x.slice(0, 5));
const baca = (f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
for (const [k, r, , a] of baca('konten/manufaktur/kata/kerja.txt')) if (!rows.has(k)) rows.set(k, [k, r, a, '', '']);
for (const [r, k, a] of baca('konten/manufaktur/kata/benda.txt')) { const t = k || ''; if (!rows.has(kunci(t, r)) && !rows.has(t)) rows.set(kunci(t, r), [t, r, a, '', '']); }
const f = 'web/assets/kosakata-ssw.js';
const s = fs.readFileSync(f, 'utf8');
const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(s + ';window.D=VK_SSWDATA', c2);
const D = c2.window.D;
D['工業製品製造業'] = [...rows.values()];
const i = s.indexOf('var VK_SSWDATA = {');
const body = Object.keys(D).map((b) => `"${b}": [\n${D[b].map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n');
fs.writeFileSync(f, s.slice(0, i) + 'var VK_SSWDATA = {\n' + body + '\n};\n');
console.log('工業製品製造業:', rows.size, 'kata; bidang:', Object.keys(D).join(' '));
