/* ==========================================================================
   KISI NIHON · perlindungan isi (menyalin dan screenshot), atas permintaan pemilik.
   - Teks tidak bisa dipilih, disalin, dipotong, diseret, atau dicetak.
     Kolom isian (input, textarea, select) tetap bisa dipakai seperti biasa.
   - Screenshot TIDAK bisa diblokir oleh web mana pun. Yang dilakukan di sini hanya
     penghambat: isi diburamkan saat halaman ditinggal (daftar aplikasi terbaru di HP),
     saat tombol awal pintasan screenshot ditekan (Cmd+Shift di Mac, Win+Shift dan
     PrintScreen di Windows), dan clipboard dikosongkan setelah PrintScreen.
   - Perlindungan utama materi berbayar ada di server (Tahap 2): isi dikirim per bab
     hanya ke pembeli, 1 akun 1 perangkat, watermark, dan batas laju.
   ========================================================================== */
/* ---------- data tersandi ----------
   Saat deploy (tools/build.mjs), data soal (x/data/*.json → *.dat) dan data kosakata
   (assets/kosakata-*.js) disandikan supaya tidak terbaca sebagai teks biasa.
   KD(teks) membuka sandi; KD.json(alamat) memuat file data (.dat bila tersandi, .json bila belum).
   ENC dan KEY diisi oleh skrip build; di folder web/ (pengembangan) ENC = false. */
(function(){
  var ENC = false, KEY = 7;
  /* sandi ringan per huruf: ukuran file tetap kecil setelah dikompres server */
  function KD(s){
    var out = [], step = 8192;
    for (var i = 0; i < s.length; i += step){
      var part = s.slice(i, i + step), a = new Array(part.length);
      for (var j = 0; j < part.length; j++) a[j] = part.charCodeAt(j) ^ KEY;
      out.push(String.fromCharCode.apply(null, a));
    }
    return JSON.parse(out.join(''));
  }
  KD.json = function(url, opt){
    if (!ENC) return fetch(url, opt).then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); });
    return fetch(url.replace(/\.json$/, '.dat'), opt).then(function(r){ if (!r.ok) throw new Error(r.status); return r.text(); }).then(KD);
  };
  window.KD = KD;
})();

(function(){
  var root = document.documentElement;
  root.classList.add('lindung');
  /* Tema (permintaan pemilik 25 Nov 2026): otomatis ikut waktu perangkat, malam 18.00–05.59 gelap, siang terang
     (kecuali perangkat disetel gelap). Pilihan manual (kisi-theme) hanya berlaku sampai pergantian siang/malam
     berikutnya (kisi-theme-s = batas waktu), supaya pilihan "terang" siang hari tidak menyilaukan saat malam.
     Dicek saat halaman dibuka dan saat tab kembali dilihat, tidak berganti tiba-tiba di tengah belajar. */
  function malam(d){ var h = d.getHours(); return h >= 18 || h < 6; }
  function batasBerikut(d){ var b = new Date(d); if (malam(d)){ if (d.getHours() >= 18) b.setDate(b.getDate() + 1); b.setHours(6, 0, 0, 0); } else b.setHours(18, 0, 0, 0); return b.getTime(); }
  function temaOtomatis(){
    var d = new Date();
    if (malam(d)) return 'dark';
    try { if (matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'; } catch(e){}
    return 'light';
  }
  function kisiTema(){
    var t = null;
    try {
      var m = localStorage.getItem('kisi-theme'), s = +localStorage.getItem('kisi-theme-s') || 0;
      if ((m === 'dark' || m === 'light') && Date.now() < s) t = m;
      else { localStorage.removeItem('kisi-theme'); localStorage.removeItem('kisi-theme-s'); }
    } catch(e){}
    t = t || temaOtomatis();
    if (root.getAttribute('data-theme') !== t) root.setAttribute('data-theme', t);
    return t;
  }
  window.kisiTema = kisiTema;
  window.kisiTemaSimpan = function(t){
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('kisi-theme', t); localStorage.setItem('kisi-theme-s', String(batasBerikut(new Date()))); } catch(e){}
  };
  kisiTema();
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) kisiTema(); });

  function isField(t){
    return t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]');
  }
  function stop(e){ if (!isField(e.target)) e.preventDefault(); }

  ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach(function(ev){
    document.addEventListener(ev, stop, true);
  });

  /* pintasan keyboard: salin, potong, pilih semua, simpan, cetak, lihat sumber */
  document.addEventListener('keydown', function(e){
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 's', 'p', 'u'].indexOf(k) >= 0 && !isField(e.target)) e.preventDefault();
  }, true);

  /* PrintScreen di komputer: kosongkan clipboard (tidak berlaku di HP) */
  document.addEventListener('keyup', function(e){
    if (e.key === 'PrintScreen'){
      try { navigator.clipboard && navigator.clipboard.writeText(''); } catch(err){}
    }
  });

  /* halaman ditinggal (pindah aplikasi, daftar aplikasi terbaru): isi diburamkan */
  var holdUntil = 0, holdTimer = 0;
  /* tes di komputer sendiri (localhost): tanpa blur, supaya tampilan bisa dicek. Situs tayang tetap dilindungi. */
  var LOKAL = /^(localhost|127\.0\.0\.1|staging\.kisinihon\.my\.id)$/.test(location.hostname);
  function blur(on){
    if (LOKAL) return;
    if (!on && Date.now() < holdUntil) return;   /* sedang ditahan setelah pintasan screenshot */
    root.classList.toggle('lindung-blur', on);
  }
  document.addEventListener('visibilitychange', function(){ blur(document.hidden); });
  window.addEventListener('pagehide', function(){ blur(true); });
  window.addEventListener('pageshow', function(){ blur(false); });
  window.addEventListener('focus', function(){ blur(false); });
  /* komputer: alat potong layar (Snipping Tool dll.) membuat jendela kehilangan fokus */
  if (window.matchMedia && matchMedia('(pointer: fine)').matches) window.addEventListener('blur', function(){ blur(true); });

  /* pintasan screenshot di komputer. Semua diawali tombol yang sampai ke browser:
     Mac Cmd+Shift (+3/4/5), Windows Win+Shift (+S), PrintScreen.
     Begitu tombol awal ditekan, isi langsung diburamkan dan ditahan minimal 3 detik,
     lalu kembali jelas saat mouse/keyboard dipakai lagi (paling lama 10 detik). */
  function hold(){
    if (LOKAL) return;
    holdUntil = Date.now() + 3000;
    root.classList.add('lindung-blur');
    clearTimeout(holdTimer);
    holdTimer = setTimeout(function(){ holdUntil = 0; root.classList.remove('lindung-blur'); }, 10000);
  }
  function release(){
    if (!root.classList.contains('lindung-blur') || Date.now() < holdUntil || document.hidden) return;
    if (!document.hasFocus()) return;
    clearTimeout(holdTimer); holdUntil = 0; root.classList.remove('lindung-blur');
  }
  document.addEventListener('keydown', function(e){
    var k = e.key || '';
    if (k === 'PrintScreen' || k === 'Snapshot' ||
        (e.metaKey && e.shiftKey) || (k === 'Meta' && e.shiftKey) || (k === 'Shift' && e.metaKey) ||
        (k === 'OS' && e.shiftKey)) hold();
  }, true);
  document.addEventListener('keyup', function(e){ if (e.key === 'PrintScreen') hold(); }, true);
  ['pointermove', 'pointerdown', 'wheel', 'touchstart'].forEach(function(ev){
    document.addEventListener(ev, release, { passive: true, capture: true });
  });
})();

/* ---------- ganti tema (dipakai semua halaman) ----------
   kisiFlip(tombol, ganti): ganti() mengubah data-theme, lalu ikon matahari/bulan
   berputar masuk (hanya ikon kecil, ringan di HP). Sengaja tanpa efek halaman penuh
   (View Transitions) demi kinerja, keputusan pemilik. Reduced motion: tanpa putaran. */
window.kisiFlip = function(btn, ganti){
  var root = document.documentElement;
  ganti();
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* dengan GSAP (pil.js ikut dimuat): ikon yang tampil berputar masuk lewat GSAP */
  if (window.gsap && btn && btn.querySelectorAll) {
    var tampil = Array.prototype.filter.call(btn.querySelectorAll('svg'), function(s){ return getComputedStyle(s).display !== 'none'; });
    if (tampil.length) {
      gsap.fromTo(tampil, { rotation: -120, scale: 0.3, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.4)', overwrite: true, clearProps: 'transform,opacity' });
      return;
    }
  }
  root.classList.add('th-go');
  clearTimeout(window.kisiFlip._t);
  window.kisiFlip._t = setTimeout(function(){ root.classList.remove('th-go'); }, 500);
};

/* ---------- tanda masuk (prototipe) ----------
   kisiSesi.ok(): true bila sudah masuk dan terakhir dibuka kurang dari 7 hari lalu (hitungan diulang
   setiap kali dibuka). Tetap masuk walau browser ditutup. Hanya berisi waktu, tanpa data pribadi.
   Tahap 2: diganti sesi login Google dari server (cookie HttpOnly) dengan aturan yang sama. */
window.kisiSesi = (function(){
  var KEY = 'kisi-sesi', MAX = 7 * 24 * 60 * 60 * 1000;
  function get(){ try { return +localStorage.getItem(KEY) || 0; } catch(e){ return 0; } }
  function on(){ try { localStorage.setItem(KEY, String(Date.now())); sessionStorage.removeItem(KEY); } catch(e){} }
  function off(){ try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch(e){} }
  function ok(){
    var t = get();
    if (!t) return false;
    if (Date.now() - t > MAX){ off(); return false; }
    on(); return true;
  }
  return { ok: ok, on: on, off: off };
})();

/* tab aktif floating pill (HP): satu bulatan yang bergeser ke tab yang aktif; reduced motion dilayani CSS */
(function(){
  function geserSatu(bar){
    var ind = bar.querySelector(".tab-ind"), a = bar.querySelector(".tab[aria-current=\"page\"]");
    if (!ind){ ind = document.createElement("span"); ind.className = "tab-ind"; ind.setAttribute("aria-hidden", "true"); bar.insertBefore(ind, bar.firstChild); }
    if (!a){ ind.style.opacity = "0"; return; }
    var awal = !ind.dataset.siap; ind.dataset.siap = "1";
    if (awal) ind.style.transition = "none";
    ind.style.opacity = "1";
    ind.style.transform = "translateX(" + (a.offsetLeft + (a.offsetWidth - ind.offsetWidth) / 2) + "px)";
    if (awal){ void ind.offsetWidth; ind.style.transition = ""; }
  }
  function geser(){ document.querySelectorAll(".tabbar .in").forEach(geserSatu); }
  document.addEventListener('DOMContentLoaded', geser);
  window.addEventListener('load', geser);
  window.addEventListener('resize', geser);
  new MutationObserver(geser).observe(document.body || document.documentElement, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
})();
