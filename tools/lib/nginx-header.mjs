/* KISI NIHON · membaca header dari konfigurasi nginx VPS (deploy/vps/), satu-satunya sumber header situs.
   Dipakai server uji lokal (tools/serve.mjs) dan tes (tools/tes-data.mjs). Hanya memahami bentuk yang
   dipakai di nginx-kisinihon.conf: location (=, ~, ~*, awalan), include snippets/..., add_header, return. */
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'deploy/vps';
const buang = (t) => t.replace(/#[^\n]*/g, '');

/* isi berkas snippet (include snippets/x.conf -> deploy/vps/x.conf), include di dalamnya ikut dibuka */
function header(teks, kunjungan = new Set()) {
  const h = {};
  for (const m of buang(teks).matchAll(/\b(include\s+snippets\/([\w.-]+)|add_header\s+([\w-]+)\s+"([^"]*)")/g)) {
    if (m[2]) {
      if (kunjungan.has(m[2])) continue;
      kunjungan.add(m[2]);
      Object.assign(h, header(fs.readFileSync(path.join(DIR, m[2]), 'utf8'), kunjungan));
    } else h[m[3]] = m[4];
  }
  return h;
}

/* blok server situs utama (server_name kisinihon.my.id) */
export function situs(berkas = path.join(DIR, 'nginx-kisinihon.conf')) {
  const t = buang(fs.readFileSync(berkas, 'utf8'));
  const srv = t.split(/\bserver\s*\{/).slice(1).find((b) => /server_name\s+kisinihon\.my\.id\s*;/.test(b));
  if (!srv) throw new Error(`${berkas}: blok server kisinihon.my.id tidak ditemukan`);
  const lokasi = [];
  for (const m of srv.matchAll(/location\s+(=|~\*|~)?\s*(\S+)\s*\{([^{}]*)\}/g)) {
    const [, jenis = '', pola, isi] = m;
    lokasi.push({ jenis, pola, isi, header: header(isi), status: +((isi.match(/return\s+(\d+)/) || [])[1] || 0) });
  }
  const alih = [...srv.matchAll(/rewrite\s+(\S+)\s+(\S+)\s+permanent\s*;/g)].map((m) => ({ dari: new RegExp(m[1]), ke: m[2] }));
  return { lokasi, alih };
}

/* location yang dipilih nginx untuk satu alamat: = dulu, lalu regex pertama yang cocok, lalu awalan terpanjang */
export function pilih(lokasi, url) {
  const persis = lokasi.find((l) => l.jenis === '=' && l.pola === url);
  if (persis) return persis;
  const regex = lokasi.find((l) => l.jenis.startsWith('~') && new RegExp(l.pola, l.jenis === '~*' ? 'i' : '').test(url));
  if (regex) return regex;
  return lokasi.filter((l) => !l.jenis && url.startsWith(l.pola)).sort((a, b) => b.pola.length - a.pola.length)[0];
}
