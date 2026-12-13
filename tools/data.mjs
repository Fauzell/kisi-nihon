/* KISI NIHON · membuat ulang SEMUA data turunan dari konten/, berurutan, dengan satu perintah.
     npm run data       → jalankan semua langkah di folder ini, lalu tampilkan file yang berubah
     npm run data:cek   → jalankan di salinan sementara dan bandingkan; TIDAK mengubah apa pun.
                          Gagal (kode 1) bila hasilnya beda dengan yang tersimpan: berarti ada file turunan yang diedit
                          tangan, atau sumber di konten/ diubah tanpa membuat ulang datanya. CI menjalankan ini.
   Aturan: file turunan (web/assets/kosakata-*.js, konten/<bidang>/modul.json + istilah.js, konten/jft/jft-istilah.js)
   jangan diedit tangan. Ubah sumbernya (konten/<bidang>/bab-*.mjs, kata/*.txt, konten/ssw/kuis-contoh/*.tsv), lalu npm run data.
   Tidak termasuk: tools/<bidang>-kata.mjs (butuh buku sumber .md di luar repo) dan seed-*.mjs (mengisi database). */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cekSaja = process.argv.includes('--cek');

/* bidang SSW: folder konten, nama variabel modul, sumber modul (manufaktur tayang dari Buku A 機械金属加工) */
const BIDANG = [
  { id: 'chikusan', v: 'CHIKUSAN' },
  { id: 'hotel', v: 'HOTEL' },
  { id: 'inshoku', v: 'INSHOKU' },
  { id: 'jidousha', v: 'JIDOUSHA' },
  { id: 'kaigo', v: 'KAIGO' },
  { id: 'koukuu', v: 'KOUKUU', tanpaKata: true },
  { id: 'manufaktur', v: 'MANUFAKTUR', modul: 'manufaktur-kikai' },
  { id: 'nogyo', v: 'NOGYO' },
  { id: 'truk', v: 'TRUK' },
];

const LANGKAH = [
  /* 1. JFT */
  ['buku2-jft.mjs'],
  ['jft-istilah.mjs'],
  ['modul-pilot.mjs', 'konten/jft/jft-modul.json', 'konten/jft/jft-istilah.js', 'web/assets/kosakata-modul-jft.js', 'VK_MODUL_JFT'],
  ['kata-jft.mjs'],
  /* 2. modul tiap bidang: bab-*.mjs → modul.json + istilah.js */
  ...BIDANG.map((b) => [`${b.id}-build.mjs`]),
  ['manufaktur-kikai-build.mjs'],
  /* 3. modul pilot untuk web */
  ...BIDANG.map((b) => { const m = b.modul || b.id; return ['modul-pilot.mjs', `konten/${m}/modul.json`, `konten/${m}/istilah.js`, `web/assets/kosakata-modul-${b.id}.js`, `VK_MODUL_${b.v}`]; }),
  /* 4. tabel kata kerja/benda tiap bidang */
  ...BIDANG.filter((b) => !b.tanpaKata).map((b) => ['kata-jft.mjs', `--dir=konten/${b.id}/kata`, `--out=web/assets/kosakata-${b.id}-kata.js`, `--var=KATA_${b.v}`, '--longgar']),
  /* 5. kuis istilah SSW: blok per bidang, LALU isi asal kata + contoh kalimat (urutan ini wajib) */
  ...BIDANG.map((b) => [`${b.id}-latihan.mjs`]),
  ['ssw-contoh.mjs'],
  /* 6. pemeriksaan */
  ['ssw-contoh.mjs', '--cek'],
  ['cek-istilah.mjs'],
];

/* folder yang diperiksa: semua file turunan ada di sini */
const PANTAU = ['konten', 'web/assets'];

function sidik(dir) {
  const hasil = new Map();
  for (const p of PANTAU) {
    const awal = path.join(dir, p);
    if (!fs.existsSync(awal)) continue;
    for (const e of fs.readdirSync(awal, { recursive: true, withFileTypes: true })) {
      if (!e.isFile()) continue;
      const f = path.join(e.parentPath ?? e.path, e.name);
      hasil.set(path.relative(dir, f), crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex'));
    }
  }
  return hasil;
}

function jalankan(dir) {
  for (const [alat, ...arg] of LANGKAH) {
    try {
      execFileSync(process.execPath, [path.join('tools', alat), ...arg], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (e) {
      console.error(`\n✗ Gagal di langkah: node tools/${alat} ${arg.join(' ')}`);
      console.error(String(e.stdout || '').slice(-1500) + String(e.stderr || '').slice(-1500));
      process.exit(1);
    }
  }
}

function beda(a, b) {
  const semua = new Set([...a.keys(), ...b.keys()]);
  return [...semua].filter((f) => a.get(f) !== b.get(f)).sort();
}

if (cekSaja) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kisi-data-'));
  try {
    for (const p of ['tools', 'konten', 'web', 'package.json']) fs.cpSync(path.join(ROOT, p), path.join(tmp, p), { recursive: true });
    const sebelum = sidik(tmp);
    jalankan(tmp);
    const ubah = beda(sebelum, sidik(tmp));
    if (ubah.length) {
      console.error('data:cek GAGAL. Membuat ulang data mengubah file berikut:');
      for (const f of ubah) console.error('  - ' + f);
      console.error('\nArtinya: file turunan diedit tangan, atau sumbernya diubah tanpa `npm run data`.');
      console.error('Perbaiki: ubah sumbernya di konten/, jalankan `npm run data`, periksa `git diff`, lalu commit keduanya.');
      process.exit(1);
    }
    console.log(`data:cek: ${LANGKAH.length} langkah, data turunan sama dengan sumbernya. Lolos.`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
} else {
  const sebelum = sidik(ROOT);
  jalankan(ROOT);
  const ubah = beda(sebelum, sidik(ROOT));
  console.log(`data: ${LANGKAH.length} langkah selesai.`);
  if (ubah.length) { console.log('File yang berubah (periksa dengan git diff sebelum commit):'); for (const f of ubah) console.log('  - ' + f); }
  else console.log('Tidak ada file yang berubah.');
}
