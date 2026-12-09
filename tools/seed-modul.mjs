/* Isi tabel modul_bab di Supabase dari konten/ (materi berbayar: semua bab selain bab contoh/pilot).
   Jalankan di VPS (repo sudah ada di sana), kunci rahasia tidak pernah disimpan di berkas atau riwayat:
     read -rsp "Secret key: " SB_KEY; echo
     SB_KEY="$SB_KEY" node tools/seed-modul.mjs
   Tanpa jaringan, hanya cek isi:  node tools/seed-modul.mjs --cek   (tambahan --json=<berkas> menyimpan barisnya untuk uji)
   Aman diulang (upsert); jalankan lagi setiap isi modul di konten/ berubah. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const URL = 'https://lqhyfmqodilzpbnlbzro.supabase.co';
const CEK = process.argv.includes('--cek');
const KEY = process.env.SB_KEY || '';
if (!CEK && !KEY) { console.error('Isi SB_KEY dulu (lihat komentar di atas berkas ini), atau pakai --cek.'); process.exit(1); }

const MODUL = [
  ['konten/jft/jft-modul.json', 'konten/jft/jft-istilah.js', 'VK_MODUL_JFT', 'JFT', 'jft'],
  ['konten/hotel/modul.json', 'konten/hotel/istilah.js', 'VK_MODUL_HOTEL', '宿泊', 'ssw:shukuhaku'],
  ['konten/chikusan/modul.json', 'konten/chikusan/istilah.js', 'VK_MODUL_CHIKUSAN', '畜産', 'ssw:chikusan'],
  ['konten/nogyo/modul.json', 'konten/nogyo/istilah.js', 'VK_MODUL_NOGYO', '農業', 'ssw:nogyo'],
  ['konten/inshoku/modul.json', 'konten/inshoku/istilah.js', 'VK_MODUL_INSHOKU', '飲食料品製造業', 'ssw:inshoku'],
  ['konten/truk/modul.json', 'konten/truk/istilah.js', 'VK_MODUL_TRUK', '自動車運送業', 'ssw:truk'],
  ['konten/jidousha/modul.json', 'konten/jidousha/istilah.js', 'VK_MODUL_JIDOUSHA', '自動車整備', 'ssw:jidousha'],
  ['konten/kaigo/modul.json', 'konten/kaigo/istilah.js', 'VK_MODUL_KAIGO', '介護', 'ssw:kaigo'],
  ['konten/manufaktur-kikai/modul.json', 'konten/manufaktur-kikai/istilah.js', 'VK_MODUL_MANUFAKTUR', '工業製品製造業', 'ssw:manufaktur'],
  ['konten/koukuu/modul.json', 'konten/koukuu/istilah.js', 'VK_MODUL_KOUKUU', '航空', 'ssw:koukuu'],
];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kisi-seed-'));
const baris = [];
for (const [mf, isf, nama, bidang, produk] of MODUL) {
  const M = JSON.parse(fs.readFileSync(mf, 'utf8'));
  if (M.bidang !== bidang) throw new Error(`${mf}: bidang "${M.bidang}" tidak sama dengan "${bidang}"`);
  const pilot = new Set(M.pilot || []);
  const t1 = path.join(tmp, 'semua.json'), t2 = path.join(tmp, 'semua.js');
  fs.writeFileSync(t1, JSON.stringify({ ...M, pilot: M.bab.map((b) => b.kode) }));
  execFileSync('node', ['tools/modul-pilot.mjs', t1, isf + ',konten/ssw/umum-istilah.js', t2, nama], { stdio: 'ignore' });
  const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(t2, 'utf8'), ctx);
  const V = JSON.parse(JSON.stringify(ctx[nama]));
  let n = 0, byte = 0;
  for (const b of V.bab) {
    if (pilot.has(b.kode)) continue;
    const isi = { pelajaran: b.pelajaran, kata: b.kata };
    if (b.fungsi) isi.fungsi = b.fungsi;
    if (b.daftar) isi.daftar = b.daftar;
    byte += JSON.stringify(isi).length; n++;
    baris.push({ bidang, kode: b.kode, produk, isi });
  }
  console.log(`${bidang}: ${n} bab berbayar (${pilot.size} bab contoh dilewati), ${(byte / 1024).toFixed(0)} KB, produk ${produk}`);
}
fs.rmSync(tmp, { recursive: true, force: true });
const jf = process.argv.find((x) => x.startsWith('--json='));
if (jf) fs.writeFileSync(jf.slice(7), JSON.stringify(baris));
if (CEK) { console.log(`Cek selesai: ${baris.length} baris, tidak ada yang dikirim.`); process.exit(0); }

const kepala = { 'Content-Type': 'application/json', apikey: KEY, Prefer: 'resolution=merge-duplicates,return=minimal' };
if (KEY.startsWith('eyJ')) kepala.Authorization = 'Bearer ' + KEY;
for (let i = 0; i < baris.length; i += 10) {
  const r = await fetch(`${URL}/rest/v1/modul_bab?on_conflict=bidang,kode`, { method: 'POST', headers: kepala, body: JSON.stringify(baris.slice(i, i + 10)) });
  if (!r.ok) { console.error('Gagal', r.status, (await r.text()).slice(0, 300)); process.exit(1); }
  console.log(`terkirim ${Math.min(i + 10, baris.length)}/${baris.length}`);
}
console.log('Selesai.');
