/* Menyaring daftar kata kerja dan kata benda 畜産 menurut kemunculan konsepnya di buku sumber (PETERNAKAN_1.md, versi Indonesia).
   Kata kerja: kata kunci Indonesia muncul >= 1x. Kata benda: >= 2x (sama dengan aturan modul 宿泊).
   Masukan: konten/chikusan/kata/kerja-sumber.txt (kanji|bacaan|kelompok|arti|kunci) dan benda-sumber.txt (bacaan|kanji|arti|kunci).
   Keluaran: kerja.txt dan benda.txt (format yang dipakai tools/kata-jft.mjs). Pakai: node tools/chikusan-kata.mjs <PETERNAKAN_1.md> */
import fs from 'node:fs';
/* pengaman: tanpa buku sumber, semua kata dianggap tidak muncul dan daftar konten/chikusan/kata/*.txt akan tertimpa kosong */
if (process.argv.length < 3) { console.error('Butuh berkas buku sumber (.md). Pakai: node tools/chikusan-kata.mjs <buku.md> [...]. Tidak ada yang diubah.'); process.exit(1); }
const md = fs.readFileSync(process.argv[2], 'utf8').toLowerCase();
const cnt = (k) => md.split(k.toLowerCase()).length - 1;
const dir = 'konten/chikusan/kata';
const baca = (f) => fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
const head = '(bentuk kamus). Konsep ada di buku sumber Peternakan Umum (NCA, 2019, versi Indonesia, tanpa teks Jepang); kanji, bacaan, dan arti ditulis sendiri. PERLU DICEK.';
const out = (f, h, rows) => fs.writeFileSync(`${dir}/${f}`, h + '\n' + rows.join('\n') + '\n');
const drop = [];
const kerja = baca('kerja-sumber.txt').filter((r) => (cnt(r[4]) >= 1 ? true : (drop.push(r[0]), false)));
const benda = []; const seen = new Set();
for (const r of baca('benda-sumber.txt')) { const key = (r[1] || r[0]); if (seen.has(key + '|' + r[0])) continue; seen.add(key + '|' + r[0]); if (cnt(r[3]) >= 2) benda.push(r); else drop.push(r[1] || r[0]); }
out('kerja.txt', '# kanji|bacaan|kelompok|arti  ' + head, kerja.map((r) => r.slice(0, 4).join('|')));
out('benda.txt', '# bacaan|kanji (boleh kosong)|arti  ' + head, benda.map((r) => r.slice(0, 3).join('|')));
console.log('kata kerja', kerja.length, '| kata benda', benda.length, '| dibuang:', drop.join(' '));
