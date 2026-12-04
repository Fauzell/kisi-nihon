/* Isi tabel soal_paket di Supabase dari web/x/data (paket Simulasi JFT berbayar: entri index.json dengan "srv":1).
   Jalankan di VPS (repo sudah ada di sana), kunci rahasia tidak pernah disimpan di berkas atau riwayat:
     read -rsp "Secret key: " SB_KEY; echo
     SB_KEY="$SB_KEY" node tools/seed-soal.mjs
   Tanpa jaringan, hanya cek isi:  node tools/seed-soal.mjs --cek   (--json=<berkas> menyimpan barisnya untuk uji)
   Aman diulang (upsert); jalankan lagi setiap soal berbayar berubah. Setelah supabase/soal.sql dijalankan. */
import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://lqhyfmqodilzpbnlbzro.supabase.co';
const CEK = process.argv.includes('--cek');
const KEY = process.env.SB_KEY || '';
if (!CEK && !KEY) { console.error('Isi SB_KEY dulu (lihat komentar di atas berkas ini), atau pakai --cek.'); process.exit(1); }

const DATA = 'web/x/data';
const indeks = JSON.parse(fs.readFileSync(path.join(DATA, 'index.json'), 'utf8'));
const baris = [];
for (const e of indeks) {
  if (!e.srv) continue;
  const paket = e.file.replace(/\.json$/, '');
  const soal = JSON.parse(fs.readFileSync(path.join(DATA, e.file), 'utf8'));
  const semua = soal.s.flat();
  const rusak = semua.some((q) => !q || !Number.isInteger(q.a) || !q.e);
  if (rusak && e.on) throw new Error(`${e.file}: ada soal kosong atau tanpa kunci/pembahasan`);
  if (rusak) console.log(`  (peringatan: ${e.file} belum lengkap, paket belum aktif)`);
  baris.push({ paket, produk: 'jft', soal });
  console.log(`${paket}: ${semua.length} soal, ${(JSON.stringify(soal).length / 1024).toFixed(0)} KB`);
}
const jf = process.argv.find((x) => x.startsWith('--json='));
if (jf) fs.writeFileSync(jf.slice(7), JSON.stringify(baris));
if (CEK) { console.log(`Cek selesai: ${baris.length} paket, tidak ada yang dikirim.`); process.exit(0); }

const kepala = { 'Content-Type': 'application/json', apikey: KEY, Prefer: 'resolution=merge-duplicates,return=minimal' };
if (KEY.startsWith('eyJ')) kepala.Authorization = 'Bearer ' + KEY;
for (let i = 0; i < baris.length; i += 3) {
  const r = await fetch(`${URL}/rest/v1/soal_paket?on_conflict=paket`, { method: 'POST', headers: kepala, body: JSON.stringify(baris.slice(i, i + 3)) });
  if (!r.ok) { console.error('Gagal', r.status, (await r.text()).slice(0, 300)); process.exit(1); }
  console.log(`terkirim ${Math.min(i + 3, baris.length)}/${baris.length}`);
}
console.log('Selesai.');
