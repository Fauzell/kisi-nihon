/* Memasukkan istilah 宿泊 ke web/assets/kosakata-ssw.js (sumber kartu Latihan kosakata, materi "s:宿泊").
   Isi: 115 istilah modul (konten/hotel/istilah.js, lengkap dengan asal kata dan contoh) + semua kata kerja dan kata benda
   dari buku sumber (konten/hotel/kata/*.txt). Aman diulang (blok "宿泊" diganti). Pakai: node tools/hotel-latihan.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('konten/hotel/istilah.js', 'utf8') + ';window.D=VK_SSWDATA', ctx);
const rows = new Map();
const kunci = (t, b) => t || b;
for (const x of ctx.window.D['宿泊']) rows.set(kunci(x[0], x[1]), x.slice(0, 5));
const baca = (f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
for (const [k, r, , a] of baca('konten/hotel/kata/kerja.txt')) if (!rows.has(k)) rows.set(k, [k, r, a, '', '']);
for (const [r, k, a] of baca('konten/hotel/kata/benda.txt')) { const t = k || ''; if (!rows.has(kunci(t, r)) && !rows.has(t)) rows.set(kunci(t, r), [t, r, a, '', '']); }
const f = 'web/assets/kosakata-ssw.js';
let s = fs.readFileSync(f, 'utf8');
const i = s.indexOf(',\n"宿泊": ['); if (i >= 0) s = s.slice(0, i) + '\n};\n'; 
s = s.replace(/\n\]\n\};\n?$/, '\n]\n');
s = s.replace(/\n?\]\n$/, '\n]') + `,\n"宿泊": [\n${[...rows.values()].map((x) => JSON.stringify(x)).join(',\n')}\n]\n};\n`;
fs.writeFileSync(f, s);
vm.runInContext(s, ctx); console.log('宿泊:', rows.size, 'kata; bidang:', Object.keys(ctx.VK_SSWDATA || vm.runInContext('VK_SSWDATA', ctx)).join(' '));
