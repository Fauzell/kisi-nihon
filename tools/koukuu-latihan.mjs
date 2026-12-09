/* Memasukkan istilah 航空 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:航空").
   Isi: 70 istilah modul (konten/koukuu/istilah.js). Aman diulang: hanya blok "航空" yang diganti, bidang lain tidak disentuh.
   Pakai: node tools/koukuu-latihan.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('konten/koukuu/istilah.js', 'utf8') + ';window.D=VK_SSWDATA', ctx);
const rows = new Map();
const kunci = (t, b) => t || b;
for (const x of ctx.window.D['航空']) rows.set(kunci(x[0], x[1]), x.slice(0, 5));
const f = 'web/assets/kosakata-ssw.js';
const s = fs.readFileSync(f, 'utf8');
const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(s + ';window.D=VK_SSWDATA', c2);
const D = c2.window.D;
D['航空'] = [...rows.values()];
const i = s.indexOf('var VK_SSWDATA = {');
const body = Object.keys(D).map((b) => `"${b}": [\n${D[b].map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n');
fs.writeFileSync(f, s.slice(0, i) + 'var VK_SSWDATA = {\n' + body + '\n};\n');
console.log('航空:', rows.size, 'kata; bidang:', Object.keys(D).join(' '));
