/* Langkah 2–3 SOP istilah kerja: hitung kata di korpus buku resmi, lalu ukur cakupan daftar istilah.
   Pakai:  npm i --no-save kuromoji@0.1.2      (pemotong kata bahasa Jepang, tidak masuk package.json)
           node tools/korpus-istilah.mjs konten/ssw/koukuu-gh-istilah.js konten/korpus/anzen.json konten/korpus/gh.json
   Hasil:  konten/korpus/laporan-<bidang>.md (cakupan + daftar kandidat yang belum ada)

   Cara hitung:
   - Kata isi saja: kata benda (tanpa angka, kata ganti, kata benda bantu), kata kerja, kata sifat. Partikel dan
     kata bantu tidak dihitung. Nama tempat/negara/orang dicatat terpisah dan tidak wajib dipelajari.
   - "Sudah dikenal" = ada di daftar N5–N4 web (VK_DATA di web/index.html) atau di daftar istilah bidang ini.
     Kata majemuk di daftar istilah (mis. 制限区域) dihitung mencakup kata-kata penyusunnya.
   - Cakupan = persen kemunculan kata isi di korpus yang sudah dikenal. Target 98%: di bawah itu pembaca
     belum bisa paham teks tanpa bantuan (Hu & Nation, 2000; Laufer, 1989 menyebut 95% sebagai batas bawah).
   - Sebaran = jumlah bab tempat kata muncul. Kata yang muncul di banyak bab lebih penting daripada kata
     yang sering muncul tapi hanya di satu bab (prinsip frekuensi + sebaran, seperti Academic Word List). */
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const kuromoji = require('kuromoji');
/* argumen 1: satu atau beberapa file istilah dipisah koma (file bidang dulu, lalu umum-istilah.js) */
const [istilahArg, ...korpusFiles] = process.argv.slice(2);
if (!istilahArg || !korpusFiles.length) { console.error('Pakai: node tools/korpus-istilah.mjs <istilah.js>[,umum.js] <korpus.json>...'); process.exit(1); }

/* daftar N5–N4 dari web */
const html = fs.readFileSync('web/index.html', 'utf8');
const VK_DATA = JSON.parse(html.match(/var VK_DATA = (\[\[.*?\]\]);/s)[1]);
const n4 = new Set();
for (const [, k, r] of VK_DATA) { k.split('・').forEach((w) => n4.add(w)); r.split('・').forEach((w) => n4.add(w)); }

/* daftar istilah bidang */
let bidang = '', daftar = [];
for (const f of istilahArg.split(',')) {
  if (!fs.existsSync(f)) continue;
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, 'utf8') + ';window.__D=VK_SSWDATA;', ctx);
  for (const [b, d] of Object.entries(ctx.window.__D)) { if (!bidang) bidang = b; daftar = daftar.concat(d); }
}
const istilah = new Set(); for (const x of daftar) { if (x[0]) istilah.add(x[0]); istilah.add(x[1]); }

const tokenizer = await new Promise((ok, err) => kuromoji.builder({ dicPath: 'node_modules/kuromoji/dict' }).build((e, t) => (e ? err(e) : ok(t))));
const BENDA_BUANG = new Set(['数', '代名詞', '非自立', '接尾', '特殊']);
const isi = (t) => (t.pos === '名詞' && !BENDA_BUANG.has(t.pos_detail_1)) || (t.pos === '動詞' && t.pos_detail_1 === '自立') || t.pos === '形容詞';
const lemma = (t) => (t.basic_form && t.basic_form !== '*' ? t.basic_form : t.surface_form);
const ok = (w) => /[\u3040-\u30ff\u4e00-\u9fff]/.test(w) && !/^[\u3040-\u309f]$/.test(w) && !['ない', 'よい', 'いい', '無い'].includes(w);

const kata = new Map(); // lemma -> {n, bab:Set, baca, nama, contoh}
const majemuk = new Map(); // kata benda majemuk -> {n, bab:Set}
for (const f of korpusFiles) {
  for (const h of JSON.parse(fs.readFileSync(f, 'utf8')).halaman) {
    const teks = h.teks.normalize('NFKC');
    const tok = tokenizer.tokenize(teks);
    let run = [];
    const tutup = () => {
      if (run.length > 1) {
        const w = run.map((t) => t.surface_form).join('');
        if (ok(w)) { const m = majemuk.get(w) || { n: 0, bab: new Set() }; m.n++; m.bab.add(h.bab); majemuk.set(w, m); }
      }
      run = [];
    };
    tok.forEach((t, i) => {
      if (t.pos === '名詞' && t.pos_detail_1 !== '数' && t.pos_detail_1 !== '代名詞') run.push(t);
      else if (!(t.surface_form === '・' && run.length)) tutup();
      if (!isi(t)) return;
      const w = lemma(t);
      if (!ok(w)) return;
      const e = kata.get(w) || { n: 0, bab: new Set(), baca: tokenizer.tokenize(w).map((x) => x.reading || x.surface_form).join(''), nama: t.pos_detail_1 === '固有名詞', contoh: '' };
      e.n++; e.bab.add(h.bab);
      if (!e.contoh) {
        const s = teks.lastIndexOf('。', teks.indexOf(t.surface_form)) + 1;
        e.contoh = teks.slice(s, teks.indexOf('。', s) + 1 || s + 60).trim().slice(0, 70);
      }
      kata.set(w, e);
    });
    tutup();
  }
}

/* kata penyusun istilah majemuk dihitung dikenal (制限区域 -> 制限, 区域; A・B -> A, B) */
const dariMajemuk = new Set();
for (const w of istilah) {
  for (const t of tokenizer.tokenize(w)) if (isi(t)) dariMajemuk.add(lemma(t));
  if (w.includes('・')) w.split('・').forEach((b) => dariMajemuk.add(b));
}
/* keputusan pilah yang dicatat (SOP langkah 4): kata yang diabaikan dan entri yang dipertahankan */
const keputusanFile = 'konten/korpus/abaikan.json';
const keputusan = fs.existsSync(keputusanFile) ? JSON.parse(fs.readFileSync(keputusanFile, 'utf8')) : { abaikan: {}, pertahankan: {} };
/* ejaan lain: 行き先 = 行先 (kanji sama, okurigana beda); hanya untuk kerangka kanji >= 2 huruf */
const rangka = (w) => w.replace(/[^\u4e00-\u9fff]/g, '');
const rangkaKenal = new Set([...n4, ...istilah, ...dariMajemuk].map(rangka).filter((r) => r.length >= 2));
/* katakana tanpa ー di akhir (サービサ = サービサー, フィルタ = フィルター) */
const kenal = (w) => n4.has(w) || istilah.has(w) || dariMajemuk.has(w) || istilah.has(w + 'ー') || dariMajemuk.has(w + 'ー')
  || (rangka(w).length >= 2 && rangkaKenal.has(rangka(w)));

let total = 0, tahu = 0;
const kandidat = [];
for (const [w, e] of kata) {
  if (e.nama || keputusan.abaikan[w]) continue;
  total += e.n;
  if (kenal(w)) tahu += e.n; else kandidat.push([w, e]);
}
kandidat.sort((a, b) => b[1].bab.size - a[1].bab.size || b[1].n - a[1].n);
/* kurva: berapa kata (urut sebaran, lalu frekuensi) yang perlu ditambah untuk mencapai target */
const kurva = []; let acc = tahu;
kandidat.forEach(([, e], i) => { acc += e.n; for (const t of [90, 95, 98]) if (!kurva.find((k) => k.t === t) && acc >= total * t / 100) kurva.push({ t, n: i + 1 }); });
const kandMaj = [...majemuk].filter(([w, m]) => m.n >= 2 && !istilah.has(w)).sort((a, b) => b[1].n - a[1].n);
const cakupan = (100 * tahu / total).toFixed(1);
const inti = kandidat.filter(([, e]) => e.n >= 3 || e.bab.size >= 3);
/* entri daftar yang tidak muncul di korpus: boleh tetap ada hanya bila alasannya dicatat */
const diKorpus = new Set(kata.keys());
const korpusTeks = korpusFiles.map((f) => JSON.parse(fs.readFileSync(f, 'utf8')).halaman.map((h) => h.teks).join('')).join('').normalize('NFKC');
const tidakMuncul = daftar.filter((x) => !diKorpus.has(x[0] || x[1]) && !korpusTeks.includes(x[0] || x[1])).map((x) => x[0] || x[1]).filter((w) => !keputusan.pertahankan[w]);
const kurang = Math.max(0, Math.ceil(0.98 * total - tahu));

let md = `# Laporan korpus · ${bidang}\n\nDibuat oleh \`tools/korpus-istilah.mjs\` (SOP: \`docs/sop-istilah-kerja.md\`). Jangan diedit manual.\n\n`;
md += `- Korpus: ${korpusFiles.join(', ')}\n- Kata isi di korpus: ${total} kemunculan, ${kata.size} kata berbeda\n`;
md += `- Daftar istilah: ${daftar.length} kata\n- **Cakupan: ${cakupan}%** (target 98%; kurang ±${kurang} kemunculan)\n\n`;
md += `- **Inti tersisa: ${inti.length}** (muncul ≥ 3 kali atau di ≥ 3 bab, belum ada di daftar; target 0)\n`;
md += `- Ada di daftar tapi tidak muncul di korpus (${tidakMuncul.length}): ${tidakMuncul.join(' ') || '-'}\n\n`;
md += `Kurva cakupan (tambah kandidat sesuai urutan di bawah): ` + kurva.map((k) => `${k.t}% = +${k.n} kata`).join(' · ') + `\n\n`;
md += `## Kandidat kata tunggal yang belum dikenal (${kandidat.length})\n\nUrut dari sebaran bab, lalu frekuensi.\n\n| Kata | Baca | Muncul | Bab | Contoh di korpus |\n| --- | --- | --- | --- | --- |\n`;
md += kandidat.map(([w, e]) => `| ${w} | ${e.baca} | ${e.n} | ${[...e.bab].sort().join(' ')} | ${e.contoh.replace(/\|/g, '/')} |`).join('\n');
md += `\n\n## Kata benda majemuk yang muncul ≥ 2 kali dan belum ada di daftar (${kandMaj.length})\n\n| Majemuk | Muncul | Bab |\n| --- | --- | --- |\n`;
md += kandMaj.map(([w, m]) => `| ${w} | ${m.n} | ${[...m.bab].sort().join(' ')} |`).join('\n') + '\n';
const out = `konten/korpus/laporan-${bidang}.md`;
fs.writeFileSync(out, md);
console.log(kurva.map((k) => `${k.t}%: +${k.n}`).join('  '));
console.log(`Inti tersisa: ${inti.length} · tidak muncul di korpus: ${tidakMuncul.length}`);
console.log(`${bidang}: cakupan ${cakupan}% (${tahu}/${total}), kandidat tunggal ${kandidat.length}, majemuk ${kandMaj.length} -> ${out}`);
