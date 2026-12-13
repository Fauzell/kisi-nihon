/* KISI NIHON · build untuk deploy (deploy/vps/deploy.sh menjalankan `npm run build`, lalu menayangkan dist/).
   Folder web/ tetap jadi sumber yang dibaca dan diedit. Build ini:
   1. Menyalin web/ ke dist/.
   2. Menyandikan data soal (x/data/*.json → *.dat) dan data kosakata (assets/kosakata-*.js).
   3. Mengacak (obfuscate) kode JS milik sendiri, termasuk skrip di dalam HTML.
      Pustaka pihak ketiga di assets/vendor/ tidak diubah.
   4. Membuang komentar dari HTML dan CSS.
   Catatan: ini menyulitkan penyalinan, tapi tidak mustahil dibongkar. Perlindungan utama
   materi berbayar tetap di server (Tahap 2). */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import JavaScriptObfuscator from 'javascript-obfuscator';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'web'), OUT = path.join(ROOT, 'dist');
const KEY = 1 + crypto.randomInt(126);   /* kunci baru setiap build */

/* jumlah bab tiap modul (MD_JUMLAH di web/index.html dan web/admin/index.html, dipakai untuk persen) harus sama dengan datanya */
{
  const lit = (html, nama) => { const m = new RegExp('var ' + nama + ' = (\\{[\\s\\S]*?\\});').exec(html); if (!m) throw new Error(nama + ' tidak ditemukan'); return Function('return ' + m[1])(); };
  const F = lit(fs.readFileSync(path.join(SRC, 'index.html'), 'utf8'), 'MD_FILES');
  for (const halaman of ['index.html', 'admin/index.html']) {
    const J = lit(fs.readFileSync(path.join(SRC, halaman), 'utf8'), 'MD_JUMLAH');
    for (const [bidang, [berkas, nama]] of Object.entries(F)) {
      const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(SRC, berkas), 'utf8'), ctx);
      const n = ctx[nama].bab.length;
      if (J[bidang] !== n) throw new Error(`${halaman}: MD_JUMLAH["${bidang}"] = ${J[bidang]} tetapi ${berkas} punya ${n} bab. Perbarui MD_JUMLAH.`);
    }
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });

/* sandi per huruf (XOR), hasilnya ditulis sebagai string JS/JSON yang aman */
const xs = (obj) => { const s = JSON.stringify(obj); let o = ''; for (let i = 0; i < s.length; i++) o += String.fromCharCode(s.charCodeAt(i) ^ KEY); return o; };
const enc = (obj) => JSON.stringify(xs(obj));
const OBF = {
  compact: true, simplify: true, target: 'browser',
  identifierNamesGenerator: 'hexadecimal', renameGlobals: false,
  /* Tanpa sandi base64 pada string: diukur di HP lambat (CPU 4x lebih pelan) base64 menambah
     ±120 ms kerja skrip per buka halaman. Nama dan string tetap diacak; data soal/kosakata tetap tersandi. */
  stringArray: true, stringArrayEncoding: [], stringArrayThreshold: 0.75,
  stringArrayRotate: true, stringArrayShuffle: true,
  controlFlowFlattening: false, deadCodeInjection: false, selfDefending: false,
  unicodeEscapeSequence: false, transformObjectKeys: false, numbersToExpressions: false,
  sourceMap: false,
};
const obf = (code) => JavaScriptObfuscator.obfuscate(code, OBF).getObfuscatedCode();
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const rel = (f) => path.relative(OUT, f);
const report = [];

/* 2-0. paket Simulasi berbayar (index.json "srv":1) hanya ada di server (supabase/soal.sql, diisi tools/seed-soal.mjs):
        tidak ikut ke dist, supaya soal dan kunci jawabannya tidak bisa diunduh tanpa membeli. */
const idxSoal = JSON.parse(fs.readFileSync(path.join(SRC, 'x', 'data', 'index.json'), 'utf8'));
for (const e of idxSoal) if (e.srv) {
  fs.rmSync(path.join(OUT, 'x', 'data', e.file), { force: true });
  report.push('server ' + 'x/data/' + e.file);
}

/* 2a. data soal JSON → .dat (file .json dihapus dari hasil deploy) */
for (const f of walk(path.join(OUT, 'x', 'data')).filter((f) => f.endsWith('.json'))) {
  fs.writeFileSync(f.replace(/\.json$/, '.dat'), xs(JSON.parse(fs.readFileSync(f, 'utf8'))));
  fs.rmSync(f);
  report.push('sandi  ' + rel(f));
}

for (const e of idxSoal) if (e.srv) {
  const sisa = [e.file, e.file.replace(/\.json$/, '.dat')].filter((n) => fs.existsSync(path.join(OUT, 'x', 'data', n)));
  if (sisa.length) throw new Error('soal berbayar masih ada di dist: ' + sisa.join(', '));
}

/* 2b. data kosakata: jalankan file di sandbox, ambil variabel globalnya, tulis ulang tersandi */
for (const f of walk(path.join(OUT, 'assets')).filter((f) => /kosakata-.*\.js$/.test(f))) {
  const src = fs.readFileSync(f, 'utf8');
  const names = [...src.matchAll(/^var\s+([A-Z_]+)\s*=/gm)].map((m) => m[1]);
  const ctx = {}; vm.createContext(ctx); vm.runInContext(src, ctx);
  fs.writeFileSync(f, names.map((n) => 'var ' + n + '=KD(' + enc(ctx[n]) + ');').join('\n'));
  report.push('sandi  ' + rel(f) + ' (' + names.join(', ') + ')');
}

/* 3a. kunci sandi dan ENC = true di lindung.js, lalu semua JS milik sendiri diacak */
const lind = path.join(OUT, 'assets', 'lindung.js');
let lsrc = fs.readFileSync(lind, 'utf8');
if (!lsrc.includes('var ENC = false, KEY = 7;')) throw new Error('penanda ENC/KEY tidak ditemukan di lindung.js');
fs.writeFileSync(lind, lsrc.replace('var ENC = false, KEY = 7;', 'var ENC = true, KEY = ' + KEY + ';'));

for (const f of walk(OUT).filter((f) => f.endsWith('.js') && !f.includes(path.sep + 'vendor' + path.sep) && !/kosakata-.*\.js$/.test(f))) {
  const before = fs.statSync(f).size;
  fs.writeFileSync(f, obf(fs.readFileSync(f, 'utf8')));
  report.push('acak   ' + rel(f) + ' ' + before + ' → ' + fs.statSync(f).size + ' B');
}

/* 3b + 4. HTML: skrip di dalam halaman diacak lalu DIPINDAH ke file terpisah
   (assets/halaman-<hash>.js), supaya CSP bisa melarang semua skrip sisipan (tanpa 'unsafe-inline').
   Nama file memakai hash isi, jadi aman di-cache lama (lihat deploy/vps/nginx-kisinihon.conf). Buang komentar HTML. */
for (const f of walk(OUT).filter((f) => f.endsWith('.html'))) {
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<script>([\s\S]*?)<\/script>/g, (m, code) => {
    const js = obf(code), hash = crypto.createHash('sha256').update(js).digest('hex').slice(0, 10);
    const file = path.join(OUT, 'assets', 'halaman-' + hash + '.js');
    fs.writeFileSync(file, js);
    report.push('pisah  ' + rel(f) + ' → ' + rel(file));
    return '<script src="' + path.relative(path.dirname(f), file).split(path.sep).join('/') + '"></script>';
  });
  if (/<script>/.test(h) || /\son[a-z]+\s*=\s*["']/i.test(h)) throw new Error('masih ada skrip sisipan di ' + rel(f) + ' (CSP akan memblokirnya)');
  h = h.replace(/<!--(?!\[if)[\s\S]*?-->/g, '');
  fs.writeFileSync(f, h);
  report.push('html   ' + rel(f));
}
for (const f of walk(OUT).filter((f) => f.endsWith('.css'))) {
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''));
}

console.log(report.join('\n'));
console.log('build selesai: dist/');
