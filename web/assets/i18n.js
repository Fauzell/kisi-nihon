/* ==========================================================================
   KISI NIHON · bahasa antarmuka (Indonesia / 日本語 / English)
   Cara kerja: teks antarmuka berbahasa Indonesia di halaman dicocokkan dengan
   kamus di bawah, lalu diganti sesuai bahasa pilihan. Kunci localStorage: kisi-lang.
   ATURAN (spesifikasi bagian 6):
   - Hanya ANTARMUKA yang diterjemahkan. Teks Jepang yang diujikan, isi soal,
     pembahasan, dan arti kosakata TIDAK diterjemahkan (pembahasan baru ada
     dalam bahasa Indonesia).
   - Elemen dengan lang="ja" atau data-no-i18n dilewati.
   - Teks baru di halaman? Tambahkan pasangan [Indonesia, 日本語, English] ke KAMUS
     di assets/i18n-kamus.js (dimuat hanya bila bahasa ja/en dipilih).
   ========================================================================== */
(function(){
  'use strict';
  /* KAMUS dan POLA ada di assets/i18n-kamus.js, dimuat hanya saat bahasa ja/en dipakai */
  var KAMUS = [], POLA = [], IDX = { ja: 1, en: 2 }, MAP = {};
  var KSRC = ((document.currentScript && document.currentScript.src) || 'assets/i18n.js').replace(/i18n\.js(\?.*)?$/, 'i18n-kamus.js');
  var waiting = null, tried = false;
  function needKamus(cb){
    if (KAMUS.length) return cb();
    if (waiting){ waiting.push(cb); return; }
    waiting = [cb];
    function done(){
      tried = true;
      if (window.KN_DATA && !KAMUS.length){ var d = window.KN_DATA(tr); KAMUS = d.KAMUS; POLA = d.POLA; KAMUS.forEach(function(r){ MAP[r[0]] = r; }); }
      var w = waiting; waiting = null; w.forEach(function(f){ f(); });
    }
    var sc = document.createElement('script'); sc.src = KSRC; sc.onload = done; sc.onerror = done;
    (document.head || document.documentElement).appendChild(sc);
  }
  var lang = 'id';
  try { var s = localStorage.getItem('kisi-lang'); if (s === 'ja' || s === 'en') lang = s; } catch(e){}

  function tr(s){
    if (lang === 'id') return s;
    var r = MAP[s]; if (r) return r[IDX[lang]];
    for (var i = 0; i < POLA.length; i++){
      var p = POLA[i], m = s.match(p[0]);
      if (!m) continue;
      if (typeof p[1] === 'function') return p[1].apply(null, m);
      return (lang === 'ja' ? p[1] : p[2]).replace(/\$(\d)/g, function(_, n){ return m[+n]; });
    }
    return null;
  }
  var ORIG = new WeakMap(), ATTRS = ['aria-label', 'placeholder', 'title'];
  function skip(el){ return !el || el.closest('script,style,svg,[data-no-i18n],[lang="ja"]:not(html)'); }
  /* Simpan teks asli + teks yang ditampilkan. Kalau halaman sendiri mengganti teksnya
     (nilai sekarang ≠ yang terakhir kita tampilkan), nilai baru itu jadi teks asli. */
  function doText(n){
    if (skip(n.parentElement)) return;
    var rec = ORIG.get(n), cur = n.nodeValue;
    if (!rec && lang === 'id') return;
    var base = rec && cur === rec.shown ? rec.o : cur;
    var core = base.trim(); if (!core) return;
    var out = lang === 'id' ? null : tr(core);
    var shown = out == null ? base : base.replace(core, out);
    ORIG.set(n, { o: base, shown: shown });
    if (cur !== shown) n.nodeValue = shown;
  }
  function doAttrs(el){
    if (skip(el)) return;
    ATTRS.forEach(function(a){
      if (!el.hasAttribute(a)) return;
      var ko = 'data-i18n-' + a, ks = ko + '-s', cur = el.getAttribute(a);
      var o = el.getAttribute(ko), sh = el.getAttribute(ks);
      if (o == null && lang === 'id') return;
      var base = o != null && cur === sh ? o : cur;
      var out = lang === 'id' ? null : tr(base.trim());
      var shown = out == null ? base : out;
      el.setAttribute(ko, base); el.setAttribute(ks, shown);
      if (cur !== shown) el.setAttribute(a, shown);
    });
  }
  function walk(root){
    if (root.nodeType === 3){ doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    root.querySelectorAll('[aria-label],[placeholder],[title]').forEach(doAttrs);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) doText(n);
  }
  var busy = false;
  var mo = new MutationObserver(function(list){
    if (busy) return; busy = true;
    try {
      list.forEach(function(m){
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    } finally { busy = false; }
  });
  function paintSelects(){ document.querySelectorAll('select[data-lang-select]').forEach(function(s){ s.value = lang; }); }
  function set(l){
    l = (l === 'ja' || l === 'en') ? l : 'id';
    if (l !== 'id' && !KAMUS.length && !tried){ needKamus(function(){ set(l); }); return; }
    lang = l;
    try { localStorage.setItem('kisi-lang', lang); } catch(e){}
    document.documentElement.setAttribute('lang', lang);
    busy = true; try { walk(document.body); } finally { busy = false; }
    paintSelects();
    document.dispatchEvent(new CustomEvent('kisi:lang', { detail: lang }));
  }
  function start(){
    document.documentElement.setAttribute('lang', lang);
    if (lang !== 'id') needKamus(function(){ busy = true; try { walk(document.body); } finally { busy = false; } document.dispatchEvent(new CustomEvent('kisi:lang', { detail: lang })); });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    document.addEventListener('change', function(e){ var s = e.target.closest && e.target.closest('select[data-lang-select]'); if (s) set(s.value); });
    paintSelects();
  }
  if (lang !== 'id') needKamus(function(){});
  window.KN = { get lang(){ return lang; }, t: function(s){ var o = tr(s); return o == null ? s : o; }, set: set };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
