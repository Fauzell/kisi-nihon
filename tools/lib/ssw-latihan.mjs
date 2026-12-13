/* Alat bersama untuk tools/<bidang>-latihan.mjs: memasang satu blok bidang di web/assets/kosakata-ssw.js.
   Blok bidang lain TIDAK disentuh dan urutan bidang selalu sama (URUT), jadi hasilnya sama berapa kali pun diulang.
   Sesudah blok dipasang, asal kata + contoh kalimat yang kosong langsung diisi lagi oleh tools/ssw-contoh.mjs,
   jadi menjalankan satu alat <bidang>-latihan tidak lagi mengosongkan contoh kalimat. */
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

export const BERKAS = 'web/assets/kosakata-ssw.js';
/* urutan blok di file (sama dengan urutan sebelum alat ini dibuat, 13 Des 2026) */
export const URUT = ['介護', '宿泊', '畜産', '農業', '飲食料品製造業', '自動車運送業', '自動車整備', '工業製品製造業', '航空'];

const muat = (kode) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(kode + ';window.D=VK_SSWDATA', c); return c.window.D; };
const baris = (f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('|'));
const kunci = (t, b) => t || b;

/* bidang: nama blok (mis. '農業'); istilah: konten/<x>/istilah.js; kata: konten/<x>/kata (boleh null);
   gabungLama: true = baris lama blok ini yang tidak ada di sumber tetap disimpan (perilaku asli kaigo-latihan) */
export function pasang({ bidang, istilah, kata = null, gabungLama = false }) {
  if (!URUT.includes(bidang)) throw new Error(`bidang "${bidang}" belum ada di URUT (tools/lib/ssw-latihan.mjs)`);
  const rows = new Map();
  const src = muat(fs.readFileSync(istilah, 'utf8'))[bidang];
  if (!Array.isArray(src) || !src.length) throw new Error(`${istilah}: blok "${bidang}" kosong atau tidak ada`);
  for (const x of src) rows.set(kunci(x[0], x[1]), x.slice(0, 5));
  const s = fs.readFileSync(BERKAS, 'utf8');
  const D = muat(s);
  if (gabungLama) for (const x of (D[bidang] || [])) if (!rows.has(kunci(x[0], x[1]))) rows.set(kunci(x[0], x[1]), x.slice(0, 5));
  if (kata) {
    for (const [k, r, , a] of baris(`${kata}/kerja.txt`)) if (!rows.has(k)) rows.set(k, [k, r, a, '', '']);
    for (const [r, k, a] of baris(`${kata}/benda.txt`)) { const t = k || ''; if (!rows.has(kunci(t, r)) && !rows.has(t)) rows.set(kunci(t, r), [t, r, a, '', '']); }
  }
  const sebelum = Object.keys(D);
  D[bidang] = [...rows.values()];
  const urut = [...URUT.filter((b) => b in D), ...Object.keys(D).filter((b) => !URUT.includes(b))];
  /* pengaman: tidak boleh ada blok bidang lain yang hilang */
  const hilang = sebelum.filter((b) => !urut.includes(b));
  if (hilang.length) throw new Error('blok hilang: ' + hilang.join(' '));
  const i = s.indexOf('var VK_SSWDATA = {');
  if (i < 0) throw new Error(`${BERKAS}: penanda "var VK_SSWDATA = {" tidak ditemukan`);
  const body = urut.map((b) => `"${b}": [\n${D[b].map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n');
  fs.writeFileSync(BERKAS, s.slice(0, i) + 'var VK_SSWDATA = {\n' + body + '\n};\n');
  console.log(`${bidang}:`, rows.size, 'kata; bidang:', urut.join(' '));
  execFileSync(process.execPath, ['tools/ssw-contoh.mjs'], { stdio: ['ignore', 'ignore', 'inherit'] });
}
