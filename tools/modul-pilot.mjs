/* Cek modul bidang SSW lalu buat file pilot untuk web.
   Pakai: node tools/modul-pilot.mjs konten/jft/jft-modul.json konten/jft/jft-istilah.js web/assets/kosakata-modul-jft.js VK_MODUL_JFT
   Argumen ke-4 = nama variabel global (bawaan VK_MODUL). Tiap bidang wajib nama sendiri, karena build
   menyandikan tiap file kosakata-*.js terpisah per nama variabel (tools/build.mjs); daftar di MD_FILES (web/index.html).
   - Cek: tiap bab punya tujuan + pelajaran; tiap pelajaran punya tujuan, 1–3 poin, setiap istilah kunci ada di daftar istilah.
     Format modul (16 Des 2026, permintaan pemilik): 3 halaman (Kosakata, Isi bab = kolom `baca`, Kuis singkat = kolom `kuis`).
     Pelajaran lama tanpa `baca` (6 langkah: situasi, ≥ 3 cek cepat ○×, 3 ringkasan) masih dicek supaya isi lama tidak rusak,
     tapi format itu tidak dipakai lagi untuk bab baru. Semua kanji di bacaan, kuis, dan cek wajib ber-furigana {..}.
   - Hasil: file web berisi DAFTAR semua bab (judul, tujuan, jumlah pelajaran/istilah) tapi ISI hanya untuk bab "pilot".
     Isi lengkap tetap di konten/ (materi berbayar, Tahap 2 dikirim dari server).
   Nama file harus kosakata-*.js supaya build menyandikannya (tools/build.mjs). */
import fs from 'node:fs';
import vm from 'node:vm';

const [modulFile, istilahArg, outFile, varName = 'VK_MODUL'] = process.argv.slice(2);
if (!modulFile || !istilahArg || !outFile) { console.error('Pakai: node tools/modul-pilot.mjs <modul.json> <istilah.js>[,umum.js] <keluaran.js>'); process.exit(1); }
const M = JSON.parse(fs.readFileSync(modulFile, 'utf8'));
const istilah = new Map();
for (const f of istilahArg.split(',')) {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(f, 'utf8') + ';window.__D=VK_SSWDATA;', ctx);
  for (const d of Object.values(ctx.window.__D)) for (const x of d) istilah.set(x[0] || x[1], x);
}
/* istilah per bab (kolom ke-6 daftar istilah bidang) */
const perBab = {};
for (const [k, x] of istilah) if (x[5] && x[5] !== 'U') (perBab[x[5]] = perBab[x[5]] || []).push(k);
let salah = 0;
const lapor = (w, m) => { salah++; console.log(`✗ ${w}: ${m}`); };
const KANJI = /[一-鿿々]+(\{)?/g;
let nPel = 0, nCek = 0;
for (const b of M.bab) {
  if (!b.tujuan || !b.pelajaran?.length) lapor(b.kode, 'bab tanpa tujuan atau pelajaran');
  for (const p of b.pelajaran || []) {
    nPel++;
    const w = `${b.kode} · ${p.judul}`;
    if (!p.tujuan) lapor(w, 'tanpa tujuan');
    if (!p.poin?.length || p.poin.length > 3) lapor(w, `poin harus 1–3 (ada ${p.poin?.length || 0})`);
    if (!p.baca) { /* format lama 6 langkah (hanya untuk isi lama yang belum dipindah) */
      if (!p.situasi?.tanya || !p.situasi?.jawab || !p.situasi?.alasan) lapor(w, 'situasi kerja belum lengkap');
      if (!p.cek || p.cek.length < 3) lapor(w, 'cek cepat kurang dari 3');
      if (!p.ringkas || p.ringkas.length !== 3) lapor(w, 'ringkasan harus 3 poin');
    }
    for (const k of p.istilah || []) if (!istilah.has(k)) lapor(w, `istilah kunci tidak ada di daftar: ${k}`);
    /* kartu pola (modul JFT): rumus, arti, >= 2 contoh ber-furigana */
    for (const o of p.pola || []) {
      if (!o.r || !o.a || !(o.c || []).length) lapor(w, `kartu pola belum lengkap: ${o.r || '?'}`);
      for (const [jp, id] of o.c || []) {
        if (!id) lapor(w, `contoh tanpa terjemahan: ${jp}`);
        const tanpa = [...jp.matchAll(KANJI)].filter((m) => !m[1]).map((m) => m[0]);
        if (tanpa.length) lapor(w, `kanji tanpa furigana di contoh pola: ${tanpa.join(' ')}`);
      }
    }
    /* bacaan Jepang (opsional): paragraf berisi [kalimat ber-furigana, terjemahan]; kata baru [kata, arti] */
    if (p.baca) {
      if (!Array.isArray(p.baca) || !p.baca.length || p.baca.some((par) => !Array.isArray(par) || !par.length)) lapor(w, 'bacaan harus berisi paragraf yang tidak kosong');
      for (const [jp, id] of [...(p.baca || []).flat(), ...(p.bacaKata || [])]) {
        if (!jp || !id) lapor(w, `bacaan/kata baru tanpa teks atau arti: ${jp || id}`);
        const tanpa = [...String(jp).matchAll(KANJI)].filter((m) => !m[1]).map((m) => m[0]);
        if (tanpa.length) lapor(w, `kanji tanpa furigana di bacaan: ${tanpa.join(' ')}`);
      }
      /* modul 3 halaman (Kosakata, Isi bab, Kuis singkat): kuis wajib 3–8 soal pilihan ganda ber-furigana */
      if (!p.kuis || p.kuis.length < 3 || p.kuis.length > 8) lapor(w, `kuis singkat harus 3–8 soal (ada ${p.kuis?.length || 0})`);
      for (const k of p.kuis || []) {
        if (!k.q || !Array.isArray(k.p) || k.p.length < 3 || !Number.isInteger(k.a) || !k.p[k.a] || !k.why) lapor(w, `soal kuis belum lengkap: ${k.q || '?'}`);
        const tanpa = [k.q, ...(k.p || [])].flatMap((t) => [...String(t).matchAll(KANJI)].filter((m) => !m[1]).map((m) => m[0]));
        if (tanpa.length) lapor(w, `kanji tanpa furigana di kuis: ${tanpa.join(' ')}`);
      }
    }
    for (const c of p.cek || []) {
      nCek++;
      if (typeof c.a !== 'boolean' || !c.why) lapor(w, `cek tanpa jawaban/alasan: ${c.q}`);
      const tanpa = [...c.q.matchAll(KANJI)].filter((m) => !m[1]).map((m) => m[0]);
      if (tanpa.length) lapor(w, `kanji tanpa furigana: ${tanpa.join(' ')}`);
    }
  }
}
const pilot = new Set(M.pilot || []);
const web = {
  bidang: M.bidang, nama: M.nama, buku: M.buku, urut: M.urut, kelompok: M.kelompok,
  bab: M.bab.map((b) => {
    /* kosakata bab = istilah kunci pelajaran + semua istilah yang kode babnya sama (untuk kartu latihan) */
    const n = (b.pelajaran || []).length, kata = [...new Set([...(b.pelajaran || []).flatMap((p) => p.istilah || []), ...(perBab[b.kode] || [])])];
    const o = { kode: b.kode, judul: b.judul, tujuan: b.tujuan, nPel: n, nIstilah: kata.length, buka: pilot.has(b.kode) };
    if (b.perlu) o.perlu = b.perlu;
    if (b.topik) o.topik = b.topik;
    if (b.kel) o.kel = b.kel;
    /* nama pola (rumus saja, bukan isi) untuk indeks "Cari pola kalimat" di semua bab, termasuk yang terkunci */
    const pr = (b.pelajaran || []).flatMap((p) => (p.pola || []).map((x) => x.r));
    if (pr.length) o.pr = pr;
    if (o.buka) {
      o.pelajaran = b.pelajaran;
      if (b.fungsi) o.fungsi = b.fungsi;
      if (b.daftar) o.daftar = b.daftar;
      o.kata = kata.map((k) => istilah.get(k));
    }
    return o;
  }),
};
if (salah) { console.log(`\n${salah} kesalahan, file web tidak dibuat`); process.exit(1); }
fs.writeFileSync(outFile, `/* DIBUAT OTOMATIS oleh tools/modul-pilot.mjs dari ${modulFile}. Jangan diedit manual.
   Hanya bab pilot (${[...pilot].join(', ')}) yang berisi materi; bab lain hanya judul dan tujuan. PERLU DICEK. */
var ${varName} = ${JSON.stringify(web)};
`);
console.log(`${M.bidang}: ${M.bab.length} bab, ${nPel} pelajaran, ${nCek} cek cepat · pilot: ${[...pilot].join(', ')} -> ${outFile} (${fs.statSync(outFile).size} byte)`);
