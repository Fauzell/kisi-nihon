/* Menyusun modul 宿泊 dari konten/hotel/bab-*.mjs ke konten/hotel/modul.json + istilah.js.
   Pakai: node tools/hotel-build.mjs */
import fs from 'node:fs';
import path from 'node:path';
const dir = 'konten/hotel';
const BUKU = { A: ['接客', 'Melayani tamu'], B: ['フロント', 'Resepsionis'], C: ['レストラン', 'Restoran dan makan'], D: ['安全衛生', 'Keselamatan dan kebersihan'], E: ['企画・広報', 'Informasi dan tamu asing'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(path.resolve(dir, f))).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
/* hanya istilah yang tercantum di buku sumber (konten/hotel/sumber-istilah.txt, hasil pencocokan ke file Perhotelan 1 dan 2) */
const SUMBER = new Set(fs.readFileSync(`${dir}/sumber-istilah.txt`, 'utf8').split('\n').filter(Boolean));
const buang = [];
for (const l of les) l.kata = l.kata.filter((x) => SUMBER.has(x[0]) || (buang.push(x[0]), false));
console.log('Dibuang (tidak ada di sumber):', buang.join(' '));
const seen = new Map();
const bab = les.map((l) => {
  for (const x of l.kata) if (!seen.has(x[0])) seen.set(x[0], [...x, l.k]);
  return {
    kode: l.k, judul: l.j, tujuan: l.t,
    pelajaran: [{ judul: l.j, tujuan: l.t, istilah: l.kata.map((x) => x[0]), poin: l.poin, situasi: l.sit,
      cek: l.cek.map(([q, a, why]) => ({ q, a, why })), ringkas: l.ringkas }],
  };
});
const M = { _catatan: 'Modul 宿泊 · Perhotelan dan akomodasi, 5 buku, dibuat 3 Des 2026 dengan skill EBLA. Acuan topik: buku teks 宿泊分野 tingkat 1 (2024); kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, angka, bahasa Jepang) oleh praktisi perhotelan.', bidang: '宿泊', nama: 'Perhotelan', buku: BUKU, pilot: ['A1'], bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 宿泊 (perhotelan). Dibuat oleh tools/hotel-build.mjs dari konten/hotel/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["宿泊"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
