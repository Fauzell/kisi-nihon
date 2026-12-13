/* KISI NIHON · tes data dan konfigurasi (Node murni, tanpa dependensi). Jalankan: npm run tes
   Memeriksa: paket soal (indeks, jumlah, kunci jawaban, pembahasan, gambar), header keamanan VPS,
   tidak ada skrip/atribut sisipan di HTML. Keluar dengan kode 1 bila ada yang salah. */
import fs from 'node:fs';
import path from 'node:path';

const gagal = [];
const cek = (ok, pesan) => { if (!ok) gagal.push(pesan); };
const baca = (f) => fs.readFileSync(f, 'utf8');
const DATA = 'web/x/data';

/* 1. paket soal */
const indeks = JSON.parse(baca(path.join(DATA, 'index.json')));
let paket = 0, soal = 0;
for (const e of indeks) {
  if (!e.file) continue;
  const f = path.join(DATA, e.file);
  if (!fs.existsSync(f)) { cek(false, `index.json: ${e.n} menunjuk ${e.file} yang tidak ada`); continue; }
  const p = JSON.parse(baca(f)); paket++;
  const semua = (p.s || []).flat();
  if (e.on) cek(semua.length === e.jumlah, `${e.file}: jumlah soal ${semua.length}, index.json menulis ${e.jumlah}`);
  semua.forEach((q, i) => {
    const w = `${e.file} soal ${i + 1}`;
    if (!q) { cek(!e.on, `${w}: kosong (null) di paket aktif`); return; }
    soal++;
    cek(typeof q.q === 'string' && q.q.length > 0, `${w}: teks soal kosong`);
    cek(Array.isArray(q.o) && q.o.length >= 2, `${w}: pilihan kurang dari 2`);
    cek(Number.isInteger(q.a) && q.a >= 0 && q.a < (q.o || []).length, `${w}: kunci jawaban (a=${q.a}) di luar pilihan`);
    cek(typeof q.e === 'string' && q.e.trim().length > 0, `${w}: pembahasan (e) kosong`);
    if (q.g) {
      cek(fs.existsSync(path.join(DATA, 'img', q.g)), `${w}: gambar ${q.g} tidak ada di x/data/img/`);
      if (!/^nogyo-\d+-/.test(q.g) && !/^jidousha-/.test(q.g) && !/^inshoku-hiyari-/.test(q.g) && !/^inshoku-5s-/.test(q.g) && !/^(soba|shatsu|jimushitsu|kawaii)-/.test(q.g)) cek(q.gc && q.gc.length > 0, `${w}: gambar tanpa atribusi (gc)`); /* Pertanian, 自動車整備, Pengolahan Makanan (hiyari-hatto) & catatan ujian JFT (soba/shatsu/jimushitsu/kawaii): izin pemilik, tanpa kredit publik */
      cek(q.ga && q.ga.length > 0, `${w}: gambar tanpa teks alt (ga)`);
    }
  });
}
for (const e of indeks) if (e.srv) cek(!e.demo && !e.bidang && !e.gratis, `index.json: ${e.n} bertanda srv padahal demo/gratis/bidang (hanya paket JFT berbayar yang dikirim dari server)`);
for (const e of indeks) if (e.bahasa) cek(['id', 'ja'].includes(e.bahasa) && e.bidang, `index.json: ${e.n} punya bahasa tidak sah (id|ja, dan wajib paket bidang)`);
for (const e of indeks) if (e.bidang === 'kaigo' && e.file) for (const [i, q] of JSON.parse(baca(path.join(DATA, e.file))).s.flat().entries()) cek(q.src, `${e.file} soal ${i + 1}: tidak ada src (asal butir sumber)`);
/* soal kaigo tidak boleh sama (teks pertanyaan, dinormalisasi) di paket mana pun */
const kgLihat = new Map();
for (const e of indeks) if (e.bidang === 'kaigo' && e.file) for (const [i, q] of JSON.parse(baca(path.join(DATA, e.file))).s.flat().entries()) {
  const k = String(q.q).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  cek(!kgLihat.has(k), `${e.file} soal ${i + 1}: pertanyaan sama dengan ${kgLihat.get(k)}`);
  kgLihat.set(k, `${e.file} soal ${i + 1}`);
}
/* soal Pertanian tidak boleh sama (teks pertanyaan, dinormalisasi) di paket mana pun */
const ngLihat = new Map();
for (const e of indeks) if (e.bidang === 'nogyo' && e.file) for (const [i, q] of JSON.parse(baca(path.join(DATA, e.file))).s.flat().entries()) {
  const k = String(q.q).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  if (q.g || q.k) continue; /* gambar/benar-salah: teks pendek yang wajar berulang, dibedakan oleh gambar atau isi */
  cek(!ngLihat.has(k), `${e.file} soal ${i + 1}: pertanyaan sama dengan ${ngLihat.get(k)}`);
  ngLihat.set(k, `${e.file} soal ${i + 1}`);
}
/* gambar yatim (ada berkas, tidak dipakai soal mana pun) */
const dipakai = new Set();
for (const e of indeks) if (e.file) for (const q of JSON.parse(baca(path.join(DATA, e.file))).s.flat()) if (q && q.g) dipakai.add(q.g);
if (fs.existsSync(path.join(DATA, 'img'))) for (const f of fs.readdirSync(path.join(DATA, 'img'))) cek(dipakai.has(f), `img/${f}: tidak dipakai soal mana pun`);

/* gambar soal harus punya kredit di halaman Syarat (web/index.html, data-kredit) */
const idx = baca('web/index.html');
for (const g of dipakai) if (!/^nogyo-\d+-/.test(g) && !/^jidousha-/.test(g) && !/^inshoku-hiyari-/.test(g) && !/^inshoku-5s-/.test(g) && !/^(soba|shatsu|jimushitsu|kawaii)-/.test(g)) cek(idx.includes(`data-kredit="${g}"`), `${g}: tidak ada di daftar Gambar dan hak cipta (web/index.html, data-kredit)`);

/* 2. header VPS (deploy/vps/): CSP ketat ada, dan tiap location yang menambah header ikut memuat header keamanan
   (add_header di dalam location mengganti semua add_header dari luar, jadi yang lupa include kehilangan CSP) */
{
  const { situs } = await import('./lib/nginx-header.mjs');
  const { lokasi } = situs();
  const csp = (baca('deploy/vps/kisi-headers.conf').match(/Content-Security-Policy\s+"([^"]+)"/) || [])[1] || '';
  const skrip = (csp.match(/script-src([^;]*)/) || [])[1] || '';
  cek(csp.includes("default-src 'none'"), "deploy/vps/kisi-headers.conf: CSP tanpa default-src 'none'");
  cek(skrip.trim() === "'self'", `deploy/vps/kisi-headers.conf: script-src harus 'self' saja (sekarang:${skrip})`);
  for (const l of lokasi) if (!l.status) cek(l.header['Content-Security-Policy'] === csp, `deploy/vps/nginx-kisinihon.conf: location ${l.jenis} ${l.pola} tidak memuat header keamanan (include snippets/kisi-umum.conf atau kisi-headers.conf)`);
  cek(lokasi.length > 5, 'deploy/vps/nginx-kisinihon.conf: blok location tidak terbaca');
}

/* 3. HTML: tanpa atribut on*= dan tanpa skrip sisipan (build juga menolak ini; di sini lebih cepat) */
for (const f of ['web/index.html', 'web/x/index.html', 'web/404.html']) {
  if (!fs.existsSync(f)) continue;
  const h = baca(f);
  cek(!/\son[a-z]+\s*=\s*["']/i.test(h.replace(/<script[\s\S]*?<\/script>/gi, '')), `${f}: ada atribut on*=`);
}

/* 4. data kosakata dan modul tidak boleh hilang (pengaman bila alat atau suntingan tangan memotong file) */
{
  const vm = await import('node:vm');
  const muat = (f) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(baca(f) + ';window.__=this', c); return c; };
  const { URUT } = await import('./lib/ssw-latihan.mjs');
  const ssw = muat('web/assets/kosakata-ssw.js').VK_SSWDATA || {};
  for (const b of URUT) {
    const rows = ssw[b] || [];
    cek(rows.length > 0, `kosakata-ssw.js: blok "${b}" hilang atau kosong (buat ulang: npm run data)`);
    const kosong = rows.filter((x) => !x[4]).length;
    cek(kosong <= rows.length * 0.1, `kosakata-ssw.js: ${kosong} istilah "${b}" tanpa contoh kalimat (buat ulang: npm run data)`);
  }
  for (const f of fs.readdirSync('web/assets').filter((n) => /^kosakata-(modul|[a-z]+-kata|jft-kata)/.test(n))) {
    const c = muat('web/assets/' + f);
    const v = Object.keys(c).find((k) => /^(VK_MODUL_|KATA_)/.test(k));
    const d = v && c[v];
    const isi = d && (d.bab ? d.bab.length : (d.kk || []).length + (d.kb || []).length);
    cek(isi > 0, `${f}: data kosong atau variabel VK_MODUL_/KATA_ tidak ditemukan (buat ulang: npm run data)`);
  }
}

console.log(`tes-data: ${paket} paket, ${soal} soal diperiksa`);
/* 5. CLAUDE.md tetap pendek: catatan baru masuk docs/aturan/riwayat-perubahan.md, bukan CLAUDE.md */
const ukuranClaude = fs.statSync('CLAUDE.md').size;
cek(ukuranClaude <= 45000, `CLAUDE.md ${Math.round(ukuranClaude / 1000)} KB, batasnya 45 KB. Pindahkan catatan ke docs/aturan/riwayat-perubahan.md`);
for (const f of ['isi-folder', 'landing', 'daftar-tugas', 'riwayat-perubahan']) cek(fs.existsSync(`docs/aturan/${f}.md`), `docs/aturan/${f}.md hilang (dirujuk CLAUDE.md)`);

if (gagal.length) { console.error(`\n${gagal.length} masalah:\n- ` + gagal.join('\n- ')); process.exit(1); }
console.log('tes-data: semua lolos');
