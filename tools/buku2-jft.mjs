/* Menyusun Buku 2 modul JFT (pola kalimat per bentuk kata) dari konten/jft/buku2/*.mjs
   ke konten/jft/jft-modul.json (bab B*) dan konten/jft/kata-bab.json.
   Pakai: node tools/buku2-jft.mjs   (lalu: node tools/jft-istilah.mjs, lalu node tools/modul-pilot.mjs ...)
   Pelajaran: konten/jft/buku2/b*.mjs ({ k, j, t, kata, poin, pola:[[rumus, arti, [[jp,id],..], waspada?]],
   sit, cek, ringkas }); susunan bab: bab.json (satu bab per bentuk kata, mengikuti dokumen sumber). */
import fs from 'node:fs';
import path from 'node:path';

const dir = 'konten/jft/buku2';
const les = {};
for (const f of fs.readdirSync(dir).filter((x) => /^b\d+\.mjs$/.test(x)).sort()) {
  const m = await import(path.resolve(dir, f));
  for (const l of m.default) les[l.k] = l;
}
const BAB = JSON.parse(fs.readFileSync(path.join(dir, 'bab.json'), 'utf8'));
const pakai = new Set();
const bab = BAB.map((b) => ({ ...b, kata: [...new Set(b.pel.flatMap((id) => { if (!les[id]) throw new Error(`pelajaran ${id} tidak ada (bab ${b.k})`); pakai.add(id); return les[id].kata; }))] }));
const out = bab.map((b) => ({
  kode: b.k, judul: b.j, tujuan: b.t, perlu: b.perlu, topik: b.topik,
  pelajaran: b.pel.map((id) => {
    const l = les[id];
    return {
      judul: l.j, tujuan: l.t, istilah: l.kata.slice(0, 6), poin: l.poin,
      pola: l.pola.map(([r, a, c, w]) => (w ? { r, a, c, w } : { r, a, c })),
      situasi: { tanya: l.sit.tanya, jawab: l.sit.jawab, alasan: l.sit.alasan, terjemah: true, kalimat: l.sit.kalimat, petunjuk: l.sit.petunjuk, kata: l.sit.kata },
      perintah: 'Baca maksudnya, lalu nilai: apakah kalimat Jepangnya tepat? ○ = tepat, × = keliru.',
      cek: l.cek.map(([q, a, why, maksud]) => ({ q, a, why, maksud })),
      ringkas: l.ringkas,
    };
  }),
}));
const tak = Object.keys(les).filter((id) => !pakai.has(id));
if (tak.length) console.log('Peringatan: pelajaran tidak dipakai di bab mana pun:', tak.join(' '));

const M = JSON.parse(fs.readFileSync('konten/jft/jft-modul.json', 'utf8'));
M.bab = [...M.bab.filter((b) => b.kode[0] === 'A'), ...out];
M.buku = { A: ['活用', 'Perubahan bentuk kata'], B: ['文型', 'Pola kalimat per bentuk kata'] };
M.urut = M.bab.map((b) => b.kode);
fs.writeFileSync('konten/jft/jft-modul.json', JSON.stringify(M, null, 1) + '\n');

const K = JSON.parse(fs.readFileSync('konten/jft/kata-bab.json', 'utf8'));
for (const k of Object.keys(K)) if (k[0] === 'B') delete K[k];
for (const b of bab) K[b.k] = b.kata;
fs.writeFileSync('konten/jft/kata-bab.json', JSON.stringify(K, null, 1) + '\n');
console.log(`Buku 2: ${out.length} bab, total bab ${M.bab.length}`);
