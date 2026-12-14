/* KISI NIHON · uji asap halaman: memastikan halaman benar-benar JALAN, bukan hanya datanya benar.
   Pakai: npm run tes:halaman            (memeriksa web/, sumber yang diedit)
          npm run tes:halaman -- dist    (memeriksa hasil build, setelah npm run build)
   Memeriksa:
     1. sintaks setiap file JS milik sendiri dan setiap skrip di dalam HTML;
     2. setiap src/href lokal di HTML menunjuk file yang ada;
     3. halaman dibuka di peramban tiruan (jsdom) sebagai tamu dan sebagai pengguna masuk (mode prototipe),
        lalu tiap menu (#b, #l, #p, ...) dibuka satu per satu: tidak boleh ada error JavaScript;
     4. kartu Latihan kosakata terbuka lagi bagi pemilik akses setelah aksesnya termuat (akun palsu, tanpa Supabase).
   Tanpa internet: permintaan ke luar (Supabase, Google) ditolak, file lokal disajikan dari folder yang diuji.
   Keluar dengan kode 1 bila ada yang salah. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { JSDOM, VirtualConsole, ResourceLoader } from 'jsdom';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, process.argv[2] || 'web');
if (!fs.existsSync(DIR)) { console.error(`Folder ${DIR} tidak ada (untuk dist: npm run build dulu).`); process.exit(1); }
const ASAL = 'http://kisi.test';
const gagal = [];
const rel = (f) => path.relative(ROOT, f);

/* halaman dan menu yang dibuka. Menu = hash di web/index.html (lihat fungsi route). */
const HALAMAN = [
  { file: 'index.html', menu: ['', '#syarat', '#masuk', '#b', '#l', '#p', '#m', '#u', '#s', '#e', '#mb', '#mg', '#rp', '#kredit'],
    /* bagian yang WAJIB tampil (bukti skrip halaman benar-benar jalan): [tamu, pengguna masuk] */
    tampil: { '': ['landing', 'landing'], '#syarat': ['syarat', 'syarat'], '#b': ['masuk', 'beranda'], '#l': ['masuk', 'latihan'], '#p': ['masuk', 'paket'], '#u': ['masuk', 'profil'] } },
  { file: 'x/index.html', menu: [''], cari: ['', '?d=1'] },
  { file: 'admin/index.html', menu: [''], tamuSaja: true },
  { file: 'progres.html', menu: [''] },
  { file: '404.html', menu: [''] },
];

/* 1. sintaks */
const semuaFile = (d) => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.join(e.parentPath ?? e.path, e.name));
const files = semuaFile(DIR);
for (const f of files.filter((f) => f.endsWith('.js') && !f.includes(`${path.sep}vendor${path.sep}`))) {
  try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: rel(f) }); }
  catch (e) { gagal.push(`${rel(f)}: sintaks salah: ${e.message}`); }
}
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type=["']?(application\/ld\+json|application\/json|module)/.test(m[1])) continue;
    try { new vm.Script(m[2], { filename: rel(f) }); }
    catch (e) { gagal.push(`${rel(f)}: skrip di dalam halaman sintaks salah: ${e.message}`); }
  }
  /* 2. tautan lokal */
  for (const m of h.matchAll(/\s(?:src|href)=["']([^"'#?]+)[^"']*["']/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(u) || u.includes('${') || u.includes("'+") || u === '/') continue;
    const target = u.startsWith('/') ? path.join(DIR, u) : path.join(path.dirname(f), u);
    if (!fs.existsSync(target) && !fs.existsSync(path.join(target, 'index.html'))) gagal.push(`${rel(f)}: menunjuk ${u}, file tidak ada`);
  }
}

/* 3. jalankan halaman */
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.dat': 'text/plain', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const keFile = (u) => {
  const url = new URL(u, ASAL + '/');
  if (url.origin !== ASAL) return null;
  let p = path.join(DIR, decodeURIComponent(url.pathname));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  return fs.existsSync(p) ? p : null;
};
class Pemuat extends ResourceLoader {
  constructor(tambahan) { super(); this.tambahan = tambahan || {}; }
  fetch(url, opt) {
    const f = keFile(url);
    /* skenario: kode tambahan di akhir file tertentu (mis. akun palsu setelah assets/akun.js) */
    const ekor = f && this.tambahan[path.relative(DIR, f).split(path.sep).join('/')];
    if (ekor) { const p = Promise.resolve(Buffer.from(fs.readFileSync(f, 'utf8') + '\n;' + ekor)); p.abort = () => {}; return p; }
    if (!f) return url.startsWith(ASAL) ? Promise.reject(new Error('tidak ada: ' + url)) : null; /* luar: abaikan diam-diam */
    return super.fetch('file://' + f, opt);
  }
}
/* error yang memang tidak bisa terjadi di peramban asli (jsdom tidak punya fitur ini) */
const ABAIKAN = /Not implemented|getContext|Could not load link|Could not parse CSS|scrollTo|IntersectionObserver|ResizeObserver/;

function siapkan(win, prototipe, errs) {
  if (prototipe) { win.KISI_PROTOTIPE = true; win.localStorage.setItem('kisi-sesi', String(Date.now())); } /* masuk tiruan, sama dengan tombol Google di mode prototipe */
  win.matchMedia = win.matchMedia || ((q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
  win.scrollTo = () => {}; win.Element.prototype.scrollIntoView = () => {}; win.Element.prototype.scrollTo = () => {};
  for (const n of ['IntersectionObserver', 'ResizeObserver']) win[n] = win[n] || class { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } };
  win.HTMLCanvasElement.prototype.getContext = () => null;
  win.fetch = (u, o) => {
    const f = keFile(String(u && typeof u === "object" && u.url ? u.url : u));
    if (!f) return Promise.reject(new TypeError('Failed to fetch (tes: tanpa internet)'));
    const body = fs.readFileSync(f);
    return Promise.resolve({ ok: true, status: 200, headers: { get: (h) => (h.toLowerCase() === 'content-type' ? MIME[path.extname(f)] || 'text/plain' : null) },
      json: async () => JSON.parse(body.toString('utf8')), text: async () => body.toString('utf8'), arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.length) });
  };
  win.addEventListener('error', (e) => { const m = e.error ? String(e.error.stack || e.error.message).split('\n').slice(0, 2).join(' | ') : e.message; if (!ABAIKAN.test(m)) errs.push(m); });
}

const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
/* Janji (promise) halaman yang selesai setelah jendela ditutup akan melempar galat "document undefined".
   Itu bukan bug halaman, jadi diabaikan; galat lain dari halaman yang masih terbuka tetap dicatat. */
let galatTerbuka = null;
process.on('uncaughtException', (e) => {
  const s = String(e && e.stack || e);
  if (!s.includes(ASAL)) throw e;
  if (galatTerbuka) galatTerbuka.push(e.message + ' ' + s.split('\n').slice(0, 2).join(' | '));
});
let dibuka = 0;
for (const hal of HALAMAN) {
  const f = path.join(DIR, hal.file);
  if (!fs.existsSync(f)) { gagal.push(`${hal.file}: tidak ada`); continue; }
  for (const prototipe of hal.tamuSaja ? [false] : [false, true]) {
    for (const cari of hal.cari || ['']) {
      const errs = [];
      galatTerbuka = errs;
      const vc = new VirtualConsole();
      vc.on('jsdomError', (e) => { const m = String(e.detail?.stack || e.detail || e.message); if (!ABAIKAN.test(e.message + m)) errs.push(e.message + ' ' + m.split('\n').slice(0, 2).join(' | ')); });
      const url = `${ASAL}/${hal.file}${cari}`;
      const dom = new JSDOM(fs.readFileSync(f, 'utf8'), {
        url, runScripts: 'dangerously', resources: new Pemuat(), pretendToBeVisual: true, virtualConsole: vc,
        beforeParse: (win) => siapkan(win, prototipe, errs),
      });
      const label = `${hal.file}${cari} (${prototipe ? 'pengguna masuk' : 'tamu'})`;
      await new Promise((r) => { dom.window.addEventListener('load', r); setTimeout(r, 5000); });
      await tunggu(150);
      for (const m of hal.menu) {
        if (m) { dom.window.location.hash = m; await tunggu(80); }
        dibuka++;
        const harus = hal.tampil && hal.tampil[m] && hal.tampil[m][prototipe ? 1 : 0];
        if (harus) { const el = dom.window.document.getElementById(harus); if (!el || el.hidden) errs.push(`bagian #${harus} seharusnya tampil, tapi tersembunyi (skrip halaman tidak jalan atau rute rusak)`); }
        for (const e of errs.splice(0)) gagal.push(`${label} ${m || '(awal)'}: error JavaScript: ${e}`);
      }
      await tunggu(300);
      for (const e of errs.splice(0)) gagal.push(`${label} (setelah menunggu): error JavaScript: ${e}`);
      galatTerbuka = null;
      dom.window.close();
    }
  }
}

/* 4. Pemilik akses yang sudah menjawab lebih dari jatah gratis hari ini, lalu membuka halaman di perangkat yang daftar
   aksesnya masih kosong (mis. baru masuk lagi setelah keluar di perangkat lain). Saat halaman dibuka kartu Latihan
   kosakata terkunci "jatah habis"; setelah akses akun termuat kartu harus terbuka lagi tanpa muat ulang (bug 15 Des 2026).
   Juga: materi istilah SSW yang dipilih sebelumnya dipakai lagi setelah aksesnya termuat. Akun Supabase diganti akun palsu. */
const AKUN_PALSU = `Object.assign(window.kisiAkun, {
  punyaToken: function(){ return true; },
  mulai: function(){ return Promise.resolve({ masuk: true, uid: 'tes', perangkat: 'ok' }); },
  peran: function(){ return Promise.resolve(null); }, statusAkun: function(){ return Promise.resolve(null); },
  sinkron: function(){ return new Promise(function(r){ setTimeout(function(){ localStorage.setItem('kisi-akses', JSON.stringify(window.__aksesNanti)); r(); }, 200); }); },
  akses: function(){ return Promise.resolve(JSON.parse(localStorage.getItem('kisi-akses') || '[]')); },
  simpanKuota: function(){}, simpanKosakata: function(){}, simpanStreak: function(){}, simpanModul: function(){}
});`;
for (const sk of [
  { nama: 'pemilik JFT, jatah gratis hari ini sudah terpakai', akses: ['jft'], src: null },
  { nama: 'pemilik 介護, materi istilah 介護 dipilih sebelumnya', akses: ['ssw:kaigo'], src: 's:介護' },
]) {
  const errs = [];
  galatTerbuka = errs;
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => { const m = String(e.detail?.stack || e.detail || e.message); if (!ABAIKAN.test(e.message + m)) errs.push(e.message + ' ' + m.split('\n').slice(0, 2).join(' | ')); });
  const d = new Date(), hari = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const dom = new JSDOM(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), {
    url: `${ASAL}/index.html#l`, runScripts: 'dangerously', resources: new Pemuat({ 'assets/akun.js': AKUN_PALSU }), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse: (win) => {
      siapkan(win, false, errs);
      win.__aksesNanti = sk.akses;
      win.localStorage.setItem('kisi-sesi', String(Date.now()));
      win.localStorage.setItem('kisi-vk-kuota', JSON.stringify({ d: hari, n: 25 }));
      if (sk.src) win.localStorage.setItem('kisi-vk-src', sk.src);
    },
  });
  const label = `index.html #l (${sk.nama})`;
  await new Promise((r) => { dom.window.addEventListener('load', r); setTimeout(r, 5000); });
  await tunggu(900);
  dibuka++;
  const doc = dom.window.document, opts = doc.getElementById('vk-opts');
  if (doc.querySelector('#vk-card .vk-lock:not([hidden])') || opts.hidden || !opts.children.length)
    gagal.push(`${label}: kartu Latihan kosakata masih terkunci setelah akses akun termuat`);
  if (sk.src && doc.getElementById('vk-src').value !== sk.src)
    gagal.push(`${label}: materi ${sk.src} tidak dipakai lagi setelah akses termuat (terpilih: ${doc.getElementById('vk-src').value})`);
  for (const e of errs.splice(0)) gagal.push(`${label}: error JavaScript: ${e}`);
  galatTerbuka = null;
  dom.window.close();
}

if (gagal.length) {
  console.error(`tes-halaman (${rel(DIR)}): ${gagal.length} masalah`);
  for (const g of gagal.slice(0, 60)) console.error('  - ' + g);
  if (gagal.length > 60) console.error(`  ... dan ${gagal.length - 60} lagi`);
  process.exit(1);
}
console.log(`tes-halaman (${rel(DIR)}): ${files.length} file, ${dibuka} tampilan dibuka, semua lolos`);
