/* KISI NIHON · uji asap halaman: memastikan halaman benar-benar JALAN, bukan hanya datanya benar.
   Pakai: npm run tes:halaman            (memeriksa web/, sumber yang diedit)
          npm run tes:halaman -- dist    (memeriksa hasil build, setelah npm run build)
   Memeriksa:
     1. sintaks setiap file JS milik sendiri dan setiap skrip di dalam HTML;
     2. setiap src/href lokal di HTML menunjuk file yang ada;
     3. halaman dibuka di peramban tiruan (jsdom) sebagai tamu dan sebagai pengguna masuk (mode prototipe),
        lalu tiap menu (#b, #l, #p, ...) dibuka satu per satu: tidak boleh ada error JavaScript;
     4. kartu Latihan kosakata terbuka lagi bagi pemilik akses setelah aksesnya termuat (akun palsu, tanpa Supabase);
     5. total durasi ujian tepat, label akses tidak berulang, dan elemen yang dihapus tidak muncul.
   Tanpa internet: permintaan ke luar (Supabase, Google) ditolak, file lokal disajikan dari folder yang diuji.
   Keluar dengan kode 1 bila ada yang salah. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { JSDOM, VirtualConsole, ResourceLoader } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, process.argv[2] || 'web');
if (!fs.existsSync(DIR)) { console.error(`Folder ${DIR} tidak ada (untuk dist: npm run build dulu).`); process.exit(1); }
const ASAL = 'http://kisi.test';
const gagal = [];
const rel = (f) => path.relative(ROOT, f);
const sumberIndex = fs.readFileSync(path.join(ROOT, 'web/index.html'), 'utf8');
const strukturIndex = new JSDOM(sumberIndex).window.document;
const rfList = strukturIndex.getElementById('rf-list');
if (!rfList || rfList.parentElement.id !== 'rp-list' || strukturIndex.querySelector('#rf-sec #rf-list')) {
  gagal.push('web/index.html: riwayat klaim garansi harus berada di panel Riwayat Pembayaran, bukan Profil');
}
const mdNav = strukturIndex.querySelector('#modulbaca .md-nav');
if (!mdNav || mdNav.children.length !== 2 || mdNav.children[0].id !== 'mb-prev' || mdNav.children[1].id !== 'mb-next') {
  gagal.push('web/index.html: tombol Sebelumnya dan Lanjut harus tergabung dalam satu navigasi modul');
}
const mdNavCss = sumberIndex.match(/#modulbaca \.md-nav\s*\{([^}]*)\}/);
if (!mdNavCss || !/position\s*:\s*fixed/.test(mdNavCss[1]) || !/safe-area-inset-bottom/.test(mdNavCss[1])
  || !/background\s*:\s*var\(--sunken\)/.test(mdNavCss[1]) || !/border-radius\s*:\s*var\(--r-pill\)/.test(mdNavCss[1])) {
  gagal.push('web/index.html: navigasi modul harus berupa pill netral yang melayang dan memperhitungkan safe area');
}
const mdNavHoverCss = sumberIndex.match(/#modulbaca \.md-nav \.btn:hover:not\(:disabled\)\s*\{([^}]*)\}/);
if (!mdNavHoverCss || !/border-color\s*:\s*var\(--line\)/.test(mdNavHoverCss[1])
  || !/background\s*:\s*var\(--card\)/.test(mdNavHoverCss[1])) {
  gagal.push('web/index.html: hover navigasi modul harus tetap memakai warna netral');
}
if (sumberIndex.includes('<figcaption>')) gagal.push('web/index.html: figcaption modul seharusnya tidak dirender');
for (const gambar of ['kaigo-b1-pengantar.png', 'kaigo-b1-diskusi.png', 'kaigo-b1-kemandirian.png', 'kaigo-b1-pilihan.png', 'kaigo-b1-ritme.png']) {
  if (!sumberIndex.includes(`data-kredit="${gambar}"`)) gagal.push(`web/index.html: sumber gambar modul ${gambar} harus tetap tercantum`);
}
if (!sumberIndex.includes("var nama = x.b === 'JFT' ? MD_JUDUL[x.b][0] : x.b;")) {
  gagal.push('web/index.html: nama cincin progres SSW harus memakai nama bidang kanji');
}
if (!sumberIndex.includes("var mdKaigoCard = function(q, buka, i){")
  || !sumberIndex.includes("esc(q.judul) + '</summary>'")
  || !sumberIndex.includes('var sisa = b.pelajaran.slice(md.pel + 1);')
  || !sumberIndex.includes("sisa.map(function(q, j){ return mdKaigoCard(q, false, md.pel + 1 + j); }).join('')")) {
  gagal.push('web/index.html: semua sub-bab berikutnya harus mendapat kartu tertutup');
}
if (sumberIndex.includes('class="md-card md-sticky"') || sumberIndex.includes('class="md-subbab"')) {
  gagal.push('web/index.html: daftar sub-bab md-sticky seharusnya dihapus');
}
for (const label of ['Tujuan', 'Penjelasan', 'Poin penting', 'Ringkasan']) {
  if (sumberIndex.includes(`<section class="md-card"><span class="md-lbl">${label}</span>`)) {
    gagal.push(`web/index.html: kartu ${label} Kaigo harus digabung ke kartu utama`);
  }
}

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
      if (hal.file === 'index.html') {
        const doc = dom.window.document;
        if (!doc.querySelector('#rp-list > #rf-list') || doc.querySelector('#rf-sec #rf-list'))
          errs.push('riwayat klaim harus berada di Riwayat Pembayaran, bukan Profil');
        if (!doc.querySelector('#modulbaca .md-nav > #mb-prev + #mb-next'))
          errs.push('tombol Sebelumnya dan Lanjut harus tergabung dalam satu navigasi modul');
        if (doc.getElementById('rf-habis')) errs.push('pesan #rf-habis seharusnya sudah dihapus');
        if (doc.getElementById('pr-pause')) errs.push('tombol play/pause carousel seharusnya sudah dihapus');
        if (doc.getElementById('greet-id')) errs.push('teks sapaan Indonesia di Beranda seharusnya sudah dihapus');
        if (!prototipe) {
          const expected = { '介護': [43, 60], '飲食料品製造業': [20, 70], '農業': [60, 60], '航空': [75, 75], '自動車整備': [35, 80] };
          for (const [ja, rentang] of Object.entries(expected)) {
            const el = doc.querySelector(`.vk-n[data-uj="${ja}"]`);
            const label = rentang[0] === rentang[1]
              ? `Durasi per paket soal: ${rentang[0]} menit`
              : `Durasi per paket soal: ${rentang[0]}–${rentang[1]} menit`;
            const expectedLabel = dom.window.KN ? dom.window.KN.t(label) : label;
            const aktual = dom.window.VK_UJ_DURASI?.[ja];
            if (!el || aktual?.min !== rentang[0] || aktual?.max !== rentang[1] || el.textContent !== expectedLabel)
              errs.push(`durasi per paket soal ${ja} seharusnya ${expectedLabel}`);
          }
        }
      }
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
  if (sk.src) {
    const akses = doc.querySelector('#vk-akses-list .vk-item[href="x/?b=kaigo"]');
    if (!akses) gagal.push(`${label}: akses Kaigo seharusnya tampil di daftar akses`);
    else if (akses.querySelector('.pill')) gagal.push(`${label}: label akses seharusnya tidak tampil pada Kaigo`);
    dom.window.location.hash = '#m';
    await tunggu(120);
    const modul = doc.querySelector('#md-milik [data-md="介護"]');
    if (!modul) gagal.push(`${label}: modul yang dimiliki seharusnya tampil di daftar akses`);
    else if (modul.querySelector('.pill.on') || modul.querySelector('.ms small'))
      gagal.push(`${label}: label "Buka" atau hitungan progres kecil seharusnya tidak tampil pada modul`);
  }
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
