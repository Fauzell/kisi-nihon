/* Buat salinan pratinjau untuk Artifact (claude.ai) dari web/, dengan sakelar "Gratis ⇄ Akses penuh".
   Pakai:  node tools/pratinjau.mjs <folder-keluaran>
   Lalu terbitkan <folder-keluaran>/index.html sebagai halaman artifact, dan file lain lewat `files`.

   PENTING (keamanan materi):
   - Sakelar akses penuh HANYA ada di salinan ini. web/ dan dist/ (situs asli) tidak berubah, karena sakelar
     berbasis localStorage di situs asli = siapa pun bisa membuka materi berbayar.
   - Salinan ini memuat materi lengkap dari konten/ (semua bab modul + semua istilah bidang yang punya modul). Artifact-nya harus
     tetap PRIVAT (hanya pemilik). Jangan dibagikan ke publik.
   Sakelar disimpan di localStorage `kisi-pratinjau-akses` ("penuh" atau kosong); ganti = muat ulang halaman. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const OUT = process.argv[2];
if (!OUT) { console.error('Pakai: node tools/pratinjau.mjs <folder-keluaran>'); process.exit(1); }
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('web', OUT, { recursive: true });
const tulis = (f, s) => fs.writeFileSync(path.join(OUT, f), s);
const baca = (f) => fs.readFileSync(path.join(OUT, f), 'utf8');
function ganti(s, lama, baru, f) {
  const n = s.split(lama).length - 1;
  if (n !== 1) throw new Error(`${f}: pola ditemukan ${n}x (harus 1): ${lama.slice(0, 60)}`);
  return s.replace(lama, () => baru);
}

const BENDERA = `<script>window.KISI_PROTOTIPE=true;try{window.KISI_PENUH=localStorage.getItem('kisi-pratinjau-akses')==='penuh'}catch(e){window.KISI_PENUH=false}</script>`;
const SAKELAR = `<style>
.pv-akses{position:fixed;z-index:80;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(76px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;border:2px solid var(--red,#A52A32);background:var(--card,#FBF9F4);color:var(--ink,#171717);font:700 13px/1 system-ui,sans-serif;box-shadow:0 6px 20px -8px rgba(0,0,0,.45);cursor:pointer}
.pv-akses b{color:var(--acc,#A52A32)}
@media (min-width:1024px){.pv-akses{bottom:24px}}
</style>
<button type="button" class="pv-akses" id="pv-akses" aria-label="Ganti mode pratinjau: gratis atau akses penuh">Pratinjau: <b id="pv-akses-l"></b></button>
<script>(function(){var b=document.getElementById('pv-akses'),l=document.getElementById('pv-akses-l');l.textContent=window.KISI_PENUH?'Akses penuh':'Gratis';
b.addEventListener('click',function(){try{if(window.KISI_PENUH)localStorage.removeItem('kisi-pratinjau-akses');else localStorage.setItem('kisi-pratinjau-akses','penuh')}catch(e){}location.reload()});})();</script>
`;

/* 1. halaman utama: kerangka dokumen dibuang (artifact memberi kerangkanya sendiri), lalu kunci dibuat ikut sakelar */
let h = baca('index.html');
for (const re of [/<!DOCTYPE html>\s*/i, /<html[^>]*>\s*/i, /<head>\s*/i, /<\/head>\s*/i, /<body[^>]*>\s*/i, /<\/body>\s*/i, /<\/html>\s*/i, /<meta charset="utf-8">\s*/i, /<meta name="viewport"[^>]*>\s*/i]) h = h.replace(re, '');
h = h.replace(/<title>.*?<\/title>/, '<title>KISI NIHON</title>' + BENDERA);
h = ganti(h, "var VK_FREE = 20,", "var VK_FREE = window.KISI_PENUH ? 1e9 : 20,", 'index.html');
h = ganti(h, "    var s = 'Sisa latihan gratis hari ini: ' +", "    if (window.KISI_PENUH){ el.textContent = 'Pratinjau akses penuh: latihan tanpa batas.'; return; }\n    var s = 'Sisa latihan gratis hari ini: ' +", 'index.html');
h = ganti(h, `'<option value="s:' + esc(s[1]) + '" disabled>'`, `'<option value="s:' + esc(s[1]) + '"' + (window.KISI_PENUH ? '' : ' disabled') + '>'`, 'index.html');
h = ganti(h, `' (' + esc(T('Berbayar')) + ')</option>'`, `' (' + (window.KISI_PENUH ? 'akses penuh' : esc(T('Berbayar'))) + ')</option>'`, 'index.html');
h = ganti(h, "vkHub.setPool(a, v.indexOf('s:') === 0);", "vkHub.setPool(a, v.indexOf('s:') === 0 && !window.KISI_PENUH);", 'index.html');
h = h.replace(/(\s*)$/, '\n' + SAKELAR);
tulis('index.html', h);

/* 2. Simulasi JFT: paket berbayar terbuka saat akses penuh */
let x = baca('x/index.html');
x = ganti(x, '<script src="../assets/lindung.js">', BENDERA + '<script src="../assets/lindung.js">', 'x/index.html');
x = ganti(x, '</body>', SAKELAR + '</body>', 'x/index.html');
tulis('x/index.html', x);
tulis('x/app.js', ganti(baca('x/app.js'), 'paid=!p.demo,', 'paid=!p.demo&&!window.KISI_PENUH,', 'x/app.js'));

/* 3. Modul: isi semua bab dari konten/, bab non-pilot dibuka hanya saat akses penuh (satu file per bidang, lihat MD_FILES) */
const MODUL = [
  ['konten/jft/jft-modul.json', 'konten/jft/jft-istilah.js', 'assets/kosakata-modul-jft.js', 'VK_MODUL_JFT'],
  ['konten/hotel/modul.json', 'konten/hotel/istilah.js', 'assets/kosakata-modul-hotel.js', 'VK_MODUL_HOTEL'],
  ['konten/chikusan/modul.json', 'konten/chikusan/istilah.js', 'assets/kosakata-modul-chikusan.js', 'VK_MODUL_CHIKUSAN'],
  ['konten/nogyo/modul.json', 'konten/nogyo/istilah.js', 'assets/kosakata-modul-nogyo.js', 'VK_MODUL_NOGYO'],
  ['konten/inshoku/modul.json', 'konten/inshoku/istilah.js', 'assets/kosakata-modul-inshoku.js', 'VK_MODUL_INSHOKU'],
  ['konten/truk/modul.json', 'konten/truk/istilah.js', 'assets/kosakata-modul-truk.js', 'VK_MODUL_TRUK'],
  ['konten/jidousha/modul.json', 'konten/jidousha/istilah.js', 'assets/kosakata-modul-jidousha.js', 'VK_MODUL_JIDOUSHA'],
  ['konten/kaigo/modul.json', 'konten/kaigo/istilah.js', 'assets/kosakata-modul-kaigo.js', 'VK_MODUL_KAIGO'],
  ['konten/manufaktur/modul.json', 'konten/manufaktur/istilah.js', 'assets/kosakata-modul-manufaktur.js', 'VK_MODUL_MANUFAKTUR'],
];
for (const [mf, isf, out, nama] of MODUL) {
  const M = JSON.parse(fs.readFileSync(mf, 'utf8'));
  const pilot = new Set(M.pilot);
  const tmp = path.join(OUT, '_semua.json'), tmpOut = path.join(OUT, '_semua.js');
  fs.writeFileSync(tmp, JSON.stringify({ ...M, pilot: M.bab.map((b) => b.kode) }));
  execFileSync('node', ['tools/modul-pilot.mjs', tmp, isf + ',konten/ssw/umum-istilah.js', tmpOut, nama], { stdio: 'ignore' });
  const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(tmpOut, 'utf8'), ctx);
  const V = JSON.parse(JSON.stringify(ctx[nama]));
  V.bab.forEach((b) => { b.pilot = pilot.has(b.kode); b.buka = b.pilot; });
  tulis(out, `/* PRATINJAU (tools/pratinjau.mjs): semua bab; bab non-pilot terbuka hanya saat akses penuh. */
var ${nama} = ${JSON.stringify(V)};
if (window.KISI_PENUH) ${nama}.bab.forEach(function(b){ b.buka = true; });
`);
  fs.rmSync(tmp); fs.rmSync(tmpOut);
}

/* 4. Istilah kerja lengkap untuk kartu Latihan (pilihan "s:<bidang>", terkunci saat gratis) */
tulis('assets/kosakata-ssw.js', [baca('assets/kosakata-ssw.js'), ...MODUL.map((m) => fs.readFileSync(m[1], 'utf8'))].join('\n'));

/* 5. file yang tidak perlu ikut ke artifact */
fs.rmSync(path.join(OUT, 'assets/fonts/OFL-Outfit.txt'), { force: true });
const daftar = [];
(function jalan(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) jalan(p); else daftar.push(path.relative(OUT, p)); } })(OUT);
console.log(`pratinjau: ${daftar.length} file -> ${OUT}`);
