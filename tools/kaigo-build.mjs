/* Menyusun modul 介護 (perawatan lansia) dari konten/kaigo/bab-*.mjs ke konten/kaigo/modul.json + istilah.js.
   Pakai: node tools/kaigo-build.mjs [sumber1.md sumber2.md ...]
   Sumber: KOSAKATA_KAIGO.md (daftar kata), kaigo-indonesia.md (kosakata kelas), Buku_pink.md dan Buku_biru.md (buku perawatan lansia bahasa Indonesia/Jepang).
   Buku-buku itu tidak disimpan di repo. Dengan argumen md, tiap istilah dicek: kata kunci (elemen ke-6) harus muncul di salah satu buku;
   hasilnya ditulis ke sumber-istilah.txt. Tanpa argumen, dipakai sumber-istilah.txt yang sudah ada. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const KUIS = (await import(pathToFileURL(path.resolve('konten/kaigo/kuis.mjs')).href)).default;
const dir = 'konten/kaigo';
const BUKU = { A: ['基本', 'Dasar perawatan lansia'], B: ['心身', 'Mekanisme mental dan tubuh'], C: ['コミュ', 'Keterampilan komunikasi'], D: ['生活', 'Dukungan kehidupan dan bahasa Jepang perawatan'] };
const les = [];
for (const f of fs.readdirSync(dir).filter((x) => /^bab-.*\.mjs$/.test(x)).sort()) les.push(...(await import(pathToFileURL(path.resolve(dir, f)).href)).default);
const num = (k) => +k.slice(1);
les.sort((a, b) => a.k[0].localeCompare(b.k[0]) || num(a.k) - num(b.k));
/* hanya istilah yang konsepnya ada di buku sumber: kata kunci (elemen ke-6) dicari di teks buku */
const nf = (t) => t.normalize('NFKC').toLowerCase().replace(/<br>|\s+|`/g, '');
const md = process.argv[2] ? process.argv.slice(2).map((f) => nf(fs.readFileSync(f, 'utf8'))).join('\n') : null;
const SEMUA = les.flatMap((l) => l.kata.map((x) => [x[0], x[1]]));
const buang = [];
if (md) {
  const ok = [];
  for (const l of les) l.kata = l.kata.filter((x) => (md.includes(nf(String(x[5] || x[0]))) ? (ok.push(x[0]), true) : (buang.push(x[0]), false)));
  fs.writeFileSync(`${dir}/sumber-istilah.txt`, ok.join('\n') + '\n');
} else {
  const SUMBER = new Set(fs.readFileSync(`${dir}/sumber-istilah.txt`, 'utf8').split('\n').filter(Boolean));
  for (const l of les) l.kata = l.kata.filter((x) => SUMBER.has(x[0]) || (buang.push(x[0]), false));
}
console.log('Dibuang (konsep tidak ada di sumber):', buang.join(' '));
/* furigana otomatis: kata dari daftar istilah (tulisan -> bacaan) diberi 漢字{かな} di poin, ringkasan, dan keterangan bila belum ditandai */
const KJ = /[一-鿿々]/;
const hira = (t) => t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const EXTRA = {};
const EXTRA2 = {"食べ物": "たべもの", "食べ": "たべ", "食事中": "しょくじちゅう", "食事": "しょくじ", "食堂": "しょくどう", "食後": "しょくご", "食": "た", "物": "もの", "体": "からだ", "調子": "ちょうし", "少し": "すこし", "手伝い": "てつだい", "手": "て", "内側": "うちがわ", "足": "あし", "裏": "うら", "後ろ": "うしろ", "後": "あと", "部分": "ぶぶん", "病気": "びょうき", "麻痺": "まひ", "悪い方": "わるいほう", "ある方": "あるかた", "片方": "かたほう", "方": "ほう", "人": "ひと", "強く": "つよく", "注意": "ちゅうい", "行け": "いけ", "行き": "いき", "行": "い", "楽": "らく", "状態": "じょうたい", "吐きそう": "はきそう", "吐き": "はき", "吐": "は", "気持ち": "きもち", "動か": "うごか", "動い": "うごい", "動き": "うごき", "動": "うご", "起き上がり": "おきあがり", "起き": "おき", "起": "お", "上": "うえ", "降り": "おり", "言い": "いい", "言": "い", "悪い": "わるい", "悪": "わる", "持ち": "もち", "持つ": "もつ", "受け持つ": "うけもつ", "受け": "うけ", "受": "う", "服": "ふく", "守り": "まもり", "守": "まも", "止め": "とめ", "止": "と", "様子": "ようす", "見回る": "みまわる", "見": "み", "気道": "きどう", "入る": "はいる", "入れ": "いれ", "入": "はい", "野菜": "やさい", "漬け": "つけ", "漬": "つ", "大きな": "おおきな", "大": "おお", "声": "こえ", "何回": "なんかい", "使い": "つかい", "使": "つか", "部屋": "へや", "置け": "おけ", "置き": "おき", "置": "お", "届く": "とどく", "届": "とど", "場所": "ばしょ", "左": "ひだり", "水分": "すいぶん", "水": "みず", "夜": "よる", "床": "ゆか", "お湯": "おゆ", "湯": "ゆ", "寒く": "さむく", "寒": "さむ", "乾い": "かわい", "乾か": "かわか", "乾": "かわ", "空気": "くうき", "替え": "かえ", "替": "か", "干し": "ほし", "干": "ほ", "顔": "かお", "お風呂": "おふろ", "風呂": "ふろ", "担当": "たんとう", "集まる": "あつまる", "集": "あつ", "住む": "すむ", "住": "す", "昼": "ひる", "仕事": "しごと", "始め": "はじめ", "始": "はじ", "朝": "あさ", "呼び": "よび", "呼": "よ", "意味": "いみ", "前": "まえ", "聞く": "きく", "聞": "き", "飲み込ん": "のみこん", "飲ま": "のま", "飲み": "のみ", "飲": "の", "熱さ": "あつさ", "毎日": "まいにち", "同じ": "おなじ", "時間": "じかん", "測り": "はかり", "測": "はか", "冷た": "つめた", "冷": "ひ", "感染": "かんせん", "出": "で", "相談": "そうだん", "込ん": "こん", "込": "こ", "選び": "えらび", "選": "えら", "大根": "だいこん", "添え": "そえ", "添": "そ", "押し": "おし", "押": "お", "鳴り": "なり", "鳴": "な", "着": "き", "下げ": "さげ", "下": "した", "洗い": "あらい", "洗": "あら", "髪": "かみ", "流し": "ながし", "流": "なが", "道具": "どうぐ", "片付け": "かたづけ", "片付": "かたづ", "閉め": "しめ", "閉": "し", "渡し": "わたし", "渡": "わた", "濡れ": "ぬれ", "濡": "ぬ", "来": "き", "今日": "きょう", "夏": "なつ", "話し": "はなし", "話": "はな", "外し": "はずし", "外": "はず", "曲げ": "まげ", "向い": "むい", "向け": "むけ", "寝": "ね", "端": "はし", "座": "すわ", "高く": "たかく", "高": "たか", "変え": "かえ", "長く": "ながく", "長": "なが", "関節": "かんせつ", "移る": "うつる", "乗る": "のる", "乗": "の", "次": "つぎ", "表": "ひょう", "先": "さき", "袖": "そで", "脱": "ぬ", "中": "なか", "送り": "おくり", "迎え": "むかえ", "車": "くるま", "家族": "かぞく", "会い": "あい", "会": "あ", "決め": "きめ", "急": "いそ", "他": "ほか", "当て": "あて", "右": "みぎ", "開け": "あけ", "回し": "まわし", "触り": "さわり", "苦し": "くるし", "気": "き", "傷": "きず", "休み": "やすみ", "整え": "ととのえ", "教え": "おしえ", "続い": "つづい", "続け": "つづけ", "転ん": "ころん", "予防": "よぼう", "進み": "すすみ", "多い": "おおい", "支え": "ささえ", "歩き": "あるき", "歩く": "あるく", "歩": "ある", "確か": "たしか", "忘れ": "わすれ", "力": "ちから", "弱い": "よわい", "取り分け": "とりわけ", "熱い": "あつい", "柔らか": "やわらか", "塩辛い": "しおからい", "介助": "かいじょ", "色": "いろ", "配慮": "はいりょ", "医師": "いし", "指示": "しじ", "用意": "ようい", "六時": "ろくじ", "大切": "たいせつ", "週": "しゅう", "滑り": "すべり", "温か": "あたたか", "敷き": "しき", "空": "から", "台所": "だいどころ", "作り": "つくり", "作": "つく", "働": "はたら", "古い": "ふるい", "待ち": "まち", "明日": "あした", "十時": "じゅうじ", "八時": "はちじ", "五時": "ごじ", "九時": "くじ", "説明": "せつめい", "読み": "よみ", "走る": "はしる", "覚え": "おぼえ", "伝え": "つたえ", "伝": "つた", "一口": "ひとくち", "詰": "つ", "渇": "かわ", "拭": "ふ", "皮膚": "ひふ", "張": "は", "正": "ただ", "薬": "くすり", "術": "じゅつ", "卵": "たまご", "息": "いき", "記録": "きろく", "腫": "は", "握": "にぎ", "持": "も", "私": "わたし", "痛": "いた", "一緒": "いっしょ", "温": "あたた", "難": "むずか", "茶": "ちゃ", "器": "うつわ", "切": "き", "報告": "ほうこく", "書": "しょ", "少": "すこ", "好": "す", "貼": "は", "飯": "はん", "味噌汁": "みそしる", "魚": "さかな", "汁": "しる", "汗": "あせ", "清潔": "せいけつ", "保": "ほ", "介護": "かいご", "畳": "たたみ", "掃": "は", "直": "なお", "助": "たす", "尻": "しり", "連絡": "れんらく", "滑": "すべ", "熱": "あつ", "鈴木": "すずき", "知": "し", "室": "しつ", "身": "み", "医者": "いしゃ", "診": "み", "黒": "くろ", "娘": "むすめ", "予約": "よやく", "自分": "じぶん", "取": "と", "参加": "さんか", "喫煙": "きつえん", "利用": "りよう", "帰": "かえ", "防": "ふせ", "119番": "ひゃくじゅうきゅうばん", "番": "ばん", "予定": "よてい", "必要": "ひつよう", "症": "しょう", "安全": "あんぜん", "子": "こ", "近": "ちか", "歌": "うた", "練習": "れんしゅう", "案内": "あんない", "病院": "びょういん"};
const KAMUS = new Map([...SEMUA, ...Object.entries(EXTRA), ...Object.entries(EXTRA2)]);
function align(w, r) {
  const seg = w.match(/[一-鿿々]+|[^一-鿿々]+/g) || [];
  const re = new RegExp('^' + seg.map((g) => (KJ.test(g) ? '(.+?)' : hira(g).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + '$');
  const m = re.exec(hira(r)); if (!m) return null;
  let i = 1; return seg.map((g) => (KJ.test(g) ? g + '{' + m[i++] + '}' : g)).join('');
}
const terms = [...KAMUS.keys()].filter((w) => KJ.test(w)).sort((a, b) => b.length - a.length);
const gagal = new Set();
function annot(t) {
  if (!t) return t;
  const ph = [];
  let out = t.replace(/[一-鿿々]+(?:[ぁ-んァ-ヶー]*[一-鿿々]+)*(?:[ぁ-んァ-ヶー]*)\{[^}]*\}(?:[ぁ-んァ-ヶー一-鿿々]*)/g, (m) => '\u0001' + (ph.push(m) - 1) + '\u0001');
  for (const w of terms) {
    if (!out.includes(w)) continue;
    const a = align(w, KAMUS.get(w)); if (!a) { gagal.add(w); continue; }
    out = out.split(w).join('\u0002' + (ph.push(a) - 1) + '\u0002');
  }
  out = out.replace(/[\u0001\u0002](\d+)[\u0001\u0002]/g, (_, i) => ph[+i]);
  const sisa = out.replace(/[一-鿿々]+\{[^}]*\}/g, '').match(/[一-鿿々]+/g);
  if (sisa) sisa.forEach((x) => gagal.add('?' + x));
  return out;
}
for (const l of les) {
  l.kata = l.kata.map((x) => { const [j, t] = x[4].split('|'); return [x[0], x[1], x[2], x[3], annot(j) + '|' + t, x[5]]; });
  l.poin = l.poin.map(annot); l.ringkas = l.ringkas.map(annot);
  l.sit = { ...l.sit, tanya: annot(l.sit.tanya), jawab: annot(l.sit.jawab), alasan: annot(l.sit.alasan) };
  l.cek = l.cek.map(([q, a, why]) => [annot(q), a, annot(why)]);
}
if (gagal.size) console.log('Furigana belum ada untuk:', [...gagal].join(' '));
function kuisBab(l){ const q = KUIS[l.k]; if (!q) return null; const n = l.sub ? l.sub.length : 1; if (q.length !== n) throw new Error('kuis ' + l.k + ': ' + q.length + ' soal, ' + n + ' subab'); return q; }
const seen = new Map();
const bab = les.map((l) => {
  for (const x of l.kata) if (!seen.has(x[0])) seen.set(x[0], [...x.slice(0, 5), l.k]);
  return {
    kode: l.k, judul: l.j, tujuan: l.t, kuis: kuisBab(l),
    pelajaran: l.sub ? l.sub.map((s) => ({ judul: s.j, tujuan: s.t, istilah: [], poin: s.poin, pen: s.pen, gambar: s.gambar, situasi: s.sit, cek: s.cek.map(([q, a, why]) => ({ q, a, why })), ringkas: s.ringkas })) : [{ judul: l.j, tujuan: l.t, istilah: l.kata.map((x) => x[0]), poin: l.poin, pen: l.pen, gambar: l.gambar, situasi: l.sit,
      cek: l.cek.map(([q, a, why]) => ({ q, a, why })), ringkas: l.ringkas }],
  };
});
const M = { _catatan: 'Modul 介護 · Perawatan lansia, 4 buku (1 bagian = 1 buku), dibuat 4 Des 2026 dengan skill EBLA. Acuan topik dan kosakata: daftar KOSAKATA KAIGO, kosakata kelas kaigo-indonesia, Buku pink dan Buku biru; kalimat dan soal ditulis sendiri. Furigana: 漢字{かな}. PERLU DICEK (fakta, bahasa Jepang) oleh praktisi perawatan lansia dan penutur Jepang.', bidang: '介護', nama: 'Perawatan Lansia', buku: BUKU, pilot: les.map((l) => l.k), bab };
fs.writeFileSync(`${dir}/modul.json`, JSON.stringify(M, null, 1) + '\n');
const head = `/* KISI NIHON · istilah kerja 介護 (perawatan lansia). Dibuat oleh tools/kaigo-build.mjs dari konten/kaigo/bab-*.mjs; jangan edit manual.
   Format: [tulisan, bacaan, arti, asal kata, contoh|terjemahan, kode bab]. Semua kalimat ditulis sendiri. PERLU DICEK. */
var VK_SSWDATA = window.VK_SSWDATA || {};
VK_SSWDATA["介護"] = [
`;
fs.writeFileSync(`${dir}/istilah.js`, head + [...seen.values()].map((r) => JSON.stringify(r)).join(',\n') + '\n];\n');
console.log(`${bab.length} bab, ${seen.size} istilah`);
