/* Menyaring daftar kata kerja dan kata benda 自動車整備 menurut kemunculannya di buku sumber (Modul.md (JICA) + kotoba_JB_1.md + modul_bahasa_indo_1.md).
   Kata kerja: kunci muncul >= 1x. Kata benda: kunci muncul >= 2x (sama dengan aturan modul 宿泊).
   Masukan: konten/jidousha/kata/kerja-sumber.txt (kanji|bacaan|kelompok|arti|kunci) dan benda-sumber.txt (bacaan|kanji|arti|kunci).
   Keluaran: kerja.txt dan benda.txt (format tools/kata-jft.mjs). Pakai: node tools/jidousha-kata.mjs <sumber1.md> <sumber2.md> */
import fs from 'node:fs';
/* pengaman: tanpa buku sumber, semua kata dianggap tidak muncul dan daftar konten/jidousha/kata/*.txt akan tertimpa kosong */
if (process.argv.length < 3) { console.error('Butuh berkas buku sumber (.md). Pakai: node tools/jidousha-kata.mjs <buku.md> [...]. Tidak ada yang diubah.'); process.exit(1); }
const nf = (t) => t.normalize('NFKC').toLowerCase().replace(/<br>|\s+|`/g, '');
const md = process.argv.slice(2).map((f) => nf(fs.readFileSync(f, 'utf8'))).join('\n');
const cnt = (k) => md.split(nf(k)).length - 1;
const dir = 'konten/jidousha/kata';
const baca = (f) => fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
const head = '(bentuk kamus). Diambil dari buku JICA 自動車整備の日本語, daftar kata Kotoba (JB), dan modul SMK; arti ditulis sendiri. PERLU DICEK.';
const out = (f, h, rows) => fs.writeFileSync(`${dir}/${f}`, h + '\n' + rows.join('\n') + '\n');
const drop = [];
const kerja = baca('kerja-sumber.txt').filter((r) => (cnt(r[4]) >= 1 ? true : (drop.push(r[0]), false)));
const benda = []; const seen = new Set();
for (const r of baca('benda-sumber.txt')) { const key = (r[1] || r[0]); if (seen.has(key + '|' + r[0])) continue; seen.add(key + '|' + r[0]); if (cnt(r[3]) >= 2 || (r[4] === 'K' && cnt(r[3]) >= 1)) benda.push(r); else drop.push(r[1] || r[0]); }
out('kerja.txt', '# kanji|bacaan|kelompok|arti  ' + head, kerja.map((r) => r.slice(0, 4).join('|')));
out('benda.txt', '# bacaan|kanji (boleh kosong)|arti  ' + head, benda.map((r) => r.slice(0, 3).join('|')));
console.log('kata kerja', kerja.length, '| kata benda', benda.length, '| dibuang:', drop.join(' '));
