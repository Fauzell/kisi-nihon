/* Menyusun Buku 2 modul JFT (pola kalimat per bentuk kata) dari konten/jft/buku2/*.mjs
   ke konten/jft/jft-modul.json (bab B*) dan konten/jft/kata-bab.json.
   Pakai: node tools/buku2-jft.mjs   (lalu: node tools/jft-istilah.mjs, lalu node tools/modul-pilot.mjs ...)
   Bentuk ringkas satu bab: { k, j, t, topik, perlu, kata, poin, pola:[[rumus, arti, [[jp,id],..], waspada?]],
   sit:{tanya,jawab,alasan,kalimat,petunjuk,kata}, cek:[[q,benar,alasan,maksud]], ringkas } */
import fs from 'node:fs';
import path from 'node:path';

const dir = 'konten/jft/buku2';
const bab = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mjs')).sort()) {
  const m = await import(path.resolve(dir, f));
  bab.push(...m.default);
}
const out = bab.map((b) => ({
  kode: b.k, judul: b.j, tujuan: b.t, perlu: b.perlu, topik: b.topik,
  pelajaran: [{
    judul: b.j, tujuan: b.t, istilah: b.kata.slice(0, 6), poin: b.poin,
    pola: b.pola.map(([r, a, c, w]) => (w ? { r, a, c, w } : { r, a, c })),
    situasi: { tanya: b.sit.tanya, jawab: b.sit.jawab, alasan: b.sit.alasan, terjemah: true, kalimat: b.sit.kalimat, petunjuk: b.sit.petunjuk, kata: b.sit.kata },
    perintah: 'Baca maksudnya, lalu nilai: apakah kalimat Jepangnya tepat? ○ = tepat, × = keliru.',
    cek: b.cek.map(([q, a, why, maksud]) => ({ q, a, why, maksud })),
    ringkas: b.ringkas,
  }],
}));

const M = JSON.parse(fs.readFileSync('konten/jft/jft-modul.json', 'utf8'));
M.bab = [...M.bab.filter((b) => b.kode[0] === 'A'), ...out];
M.buku = { A: ['活用', 'Perubahan bentuk kata'], B: ['文型', 'Pola kalimat per bentuk kata'] };
M.urut = M.bab.map((b) => b.kode);
fs.writeFileSync('konten/jft/jft-modul.json', JSON.stringify(M, null, 1) + '\n');

const K = JSON.parse(fs.readFileSync('konten/jft/kata-bab.json', 'utf8'));
for (const b of bab) K[b.k] = b.kata;
fs.writeFileSync('konten/jft/kata-bab.json', JSON.stringify(K, null, 1) + '\n');
console.log(`Buku 2: ${out.length} bab, total bab ${M.bab.length}`);
