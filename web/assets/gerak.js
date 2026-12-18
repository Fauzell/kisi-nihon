/* ==========================================================================
   KISI NIHON · gerak (animasi) landing page: GSAP + ScrollTrigger + Lenis
   Prinsip:
   - Isi halaman tetap terlihat walau skrip gagal dimuat (semua animasi berupa
     "from", keadaan akhirnya = tampilan normal).
   - Satu momen utama: pembukaan hero (kolom genkō tertulis, judul terbuka, pena
     merah melingkari "dua kali" dan mencentang pembeda, kartu kosakata mendarat,
     lalu furigana muncul di atas kanji). Selebihnya bagian landing masuk saat
     digulir (keputusan 13 Des 2026 dibatalkan oleh pemilik).
   - Lenis (scroll halus) hanya untuk mouse/trackpad, hanya di landing page,
     dan dimatikan di halaman aplikasi (Beranda, Latihan, Profil, dll.).
   - prefers-reduced-motion: tanpa Lenis dan tanpa gerak posisi; hanya fade singkat.
   Halaman aplikasi (Beranda, Latihan, Masuk, Profil, Ubah profil) memakai gerak
   cepat 0,1–0,35 detik yang memberi arti: pindah halaman, jawaban benar/salah,
   soal baru, panel penjelasan, notifikasi kecil (toast), dan Kata hari ini.
   Latihan Soal (mode latihan) memakai gerak umpan balik yang sama dengan kartu kosakata.
   Layar ujian Simulasi JFT sengaja tidak dianimasikan: akurasi CBT lebih penting.
   ========================================================================== */
(function(){
  if (!window.gsap) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var landing = document.getElementById('landing');
  var heroVisible = landing && !landing.hidden && !document.body.classList.contains('app');
  var EASE = 'expo.out';

  /* ================= halaman aplikasi: gerak cepat yang memberi arti ================= */
  var FAST = reduce ? 0.15 : 0.32;
  function move(o){ return reduce ? {} : o; }            /* gerak posisi dihilangkan saat reduced motion */
  function isApp(){ return document.body.classList.contains('app'); }

  /* 1. pindah halaman: isi halaman yang baru tampil masuk berurutan (maks. ±0,25 detik jeda total) */
  var lastShell = null;
  function enterView(){
    if (!isApp()){ lastShell = null; return; }
    var shell = document.querySelector('.app-shell:not([hidden])');
    if (!shell || shell === lastShell) return;
    lastShell = shell;
    var items = shell.querySelectorAll('.app-main > *');
    var main = shell.querySelector('.app-main');
    /* transisi pindah halaman: isi utama memudar lembut (hanya opacity, aman untuk reduced motion) */
    if (main) gsap.fromTo(main, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduce ? 0.12 : 0.22, ease: EASE, overwrite: true, clearProps: 'opacity,visibility' });
    gsap.killTweensOf(items);
    gsap.from(items, Object.assign({ autoAlpha: 0, duration: FAST + 0.05, ease: EASE, stagger: { each: 0.035, amount: 0.25 }, clearProps: 'all' }, move({ y: 12 })));
    gulirApp(shell);
  }

  /* 1b. gulir halaman aplikasi: isi bagian yang masih di bawah layar masuk saat digulir (sekali).
     Target anak bagian, bukan bagian itu sendiri, agar tidak bertabrakan dengan gerak pindah halaman. */
  function gulirApp(shell){
    if (reduce || !window.ScrollTrigger) return;
    [].forEach.call(shell.querySelectorAll('.app-main section > *'), function(el){
      if (el.dataset.gulir || !el.offsetParent) return;      /* tersembunyi: dicoba lagi saat tampil */
      el.dataset.gulir = '1';
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;   /* sudah di layar: tanpa gerak */
      gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.5, ease: EASE, clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  }
  window.addEventListener('hashchange', function(){ requestAnimationFrame(enterView); });
  if (isApp()) requestAnimationFrame(enterView);

  /* 2. kartu kosakata: jawaban benar "mengangguk", salah "menggeleng", penjelasan membuka */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.vk-opt');
    if (!b || !b.disabled) return;                       /* sudah dinilai oleh makeVK (tombol dikunci) */
    var card = b.closest('.vk-card'); if (!card || card.dataset.gerak === '1') return;
    card.dataset.gerak = '1';
    var right = card.querySelector('.vk-opt.right'), wrong = card.querySelector('.vk-opt.wrong');
    if (!reduce){
      if (right) gsap.fromTo(right, { scale: 1 }, { keyframes: [{ scale: 1.025, duration: 0.12 }, { scale: 1, duration: 0.2 }], ease: 'power2.out', clearProps: 'transform' });
      if (wrong) gsap.fromTo(wrong, { x: 0 }, { keyframes: [{ x: -6 }, { x: 5 }, { x: -3 }, { x: 0 }], duration: 0.32, ease: 'power1.inOut', clearProps: 'transform' });
    }
    var exp = card.querySelector('.vk-exp:not([hidden])');
    if (exp) gsap.from(exp, Object.assign({ autoAlpha: 0, duration: FAST, ease: EASE, delay: 0.08, clearProps: 'all' }, move({ y: 10 })));
  });
  /* soal baru: pilihan jawaban masuk berurutan dari kanan (soal berganti, bukan halaman berganti) */
  ['vk-opts', 'hv-opts'].forEach(function(id){
    var box = document.getElementById(id); if (!box) return;
    new MutationObserver(function(){
      var card = box.closest('.vk-card'); if (card) card.dataset.gerak = '';
      if (box.closest('[hidden]')) return;
      var stem = card && card.querySelector('.vk-stem');
      gsap.from(stem ? [stem].concat([].slice.call(box.children)) : box.children,
        Object.assign({ autoAlpha: 0, duration: 0.26, ease: EASE, stagger: 0.03, clearProps: 'all' }, move({ x: 14 })));
    }).observe(box, { childList: true });
  });
  /* penjelasan yang terisi setelah data dimuat (asal kata + contoh) ikut membuka */
  document.querySelectorAll('.vk-exp').forEach(function(exp){
    new MutationObserver(function(list){
      list.forEach(function(m){ [].forEach.call(m.addedNodes, function(n){
        if (n.nodeType === 1 && n.parentNode && n.parentNode.classList.contains('vk-tips')) gsap.from(n, { autoAlpha: 0, duration: FAST, ease: EASE, clearProps: 'all' });
      }); });
    }).observe(exp, { childList: true, subtree: true });
  });

  /* 3. toast "segera hadir": muncul lembut (hanya opacity, posisinya diatur CSS) */
  var toast = document.getElementById('toast');
  if (toast) new MutationObserver(function(){
    if (!toast.hidden) gsap.fromTo(toast, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'power1.out', clearProps: 'opacity,visibility' });
  }).observe(toast, { attributes: true, attributeFilter: ['hidden'] });

  /* 4. Kata hari ini: contoh kalimat membuka saat datanya siap */
  var kh = document.getElementById('kh-ex');
  if (kh) new MutationObserver(function(){
    if (!kh.hidden) gsap.from(kh, Object.assign({ autoAlpha: 0, duration: FAST, ease: EASE, clearProps: 'all' }, move({ y: 6 })));
  }).observe(kh, { attributes: true, attributeFilter: ['hidden'] });

  /* 5. buka-tutup: isi yang baru muncul masuk lembut (bidang SSW lainnya, formulir saran) */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('#ssw-more, #sr-tg');
    if (!b || b.getAttribute('aria-expanded') !== 'true') return;
    if (b.id === 'ssw-more'){
      var items = document.querySelectorAll('.fields li.extra:not([hidden])');
      gsap.from(items, Object.assign({ autoAlpha: 0, duration: 0.3, ease: EASE, stagger: 0.03, clearProps: 'all' }, move({ y: 10 })));
    } else {
      var f = document.getElementById('sr-form');
      if (f) gsap.from(f.children, Object.assign({ autoAlpha: 0, duration: FAST, ease: EASE, stagger: 0.04, clearProps: 'all' }, move({ y: 8 })));
    }
  });
  /* 6. kartu kosakata terkunci (jatah habis / SSW berbayar): pesan muncul lembut */
  new MutationObserver(function(list){
    list.forEach(function(m){ [].forEach.call(m.addedNodes, function(n){
      if (n.nodeType === 1 && n.classList && n.classList.contains('vk-lock')) gsap.from(n, Object.assign({ autoAlpha: 0, duration: FAST, ease: EASE, clearProps: 'all' }, move({ y: 8 })));
    }); });
  }).observe(document.body, { childList: true, subtree: true });

  /* 7. Latihan Soal (#s, mode latihan dengan umpan balik):
        pilih = pilihan "ditekan", periksa = benar mengangguk / salah menggeleng + penjelasan membuka,
        pindah soal = isi kartu masuk dari arah yang dituju. Layar ujian Simulasi JFT tetap tanpa gerak. */
  document.addEventListener('kisi:lx', function(e){
    var d = e.detail || {}, card = document.getElementById('lx-card'); if (!card) return;
    if (d.type === 'select'){
      var s = document.getElementById('lx-opt-' + d.k);
      if (s && !reduce) gsap.fromTo(s, { scale: 0.98 }, { scale: 1, duration: 0.18, ease: 'power2.out', clearProps: 'transform' });
    } else if (d.type === 'check'){
      var right = card.querySelector('.opt.right'), wrong = card.querySelector('.opt.wrong'), fb = card.querySelector('.fb');
      if (!reduce){
        if (right) gsap.fromTo(right, { scale: 1 }, { keyframes: [{ scale: 1.025, duration: 0.12 }, { scale: 1, duration: 0.2 }], ease: 'power2.out', clearProps: 'transform' });
        if (wrong) gsap.fromTo(wrong, { x: 0 }, { keyframes: [{ x: -6 }, { x: 5 }, { x: -3 }, { x: 0 }], duration: 0.32, ease: 'power1.inOut', clearProps: 'transform' });
      }
      var after = [fb, card.querySelector('.tr')].filter(Boolean);
      if (after.length) gsap.from(after, Object.assign({ autoAlpha: 0, duration: FAST, ease: EASE, delay: 0.08, stagger: 0.05, clearProps: 'all' }, move({ y: 10 })));
    } else if (d.type === 'move'){
      gsap.from(card.children, Object.assign({ autoAlpha: 0, duration: 0.26, ease: EASE, stagger: 0.025, clearProps: 'all' }, move({ x: 14 * (d.dir || 1) })));
    }
  });

  /* ---------- gerak dikurangi: fade singkat saja ---------- */
  if (reduce){
    if (heroVisible) gsap.from('.hero-copy > *, .hero-card', { autoAlpha: 0, duration: 0.25, stagger: 0.04, clearProps: 'all' });
    return;
  }
  if (window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }

  /* ---------- momen utama: pembukaan hero ---------- */
  if (heroVisible){
    var tl = gsap.timeline({ defaults: { ease: EASE } });
    /* kolom genkō 日本語学習・試験対策 "ditulis" dari atas ke bawah, lalu judul terbuka */
    /* dipadatkan 13 Des 2026 (prinsip respons Apple/Doherty): semua selesai < 1 detik; tanda pena merah
       mulai 0,35 dtk (sebelumnya 1,0–1,9 dtk, terasa telat) */
    tl.from('.hero .genko-col', { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power2.inOut', clearProps: 'clipPath' }, 0)
      .from('.hero h1', { clipPath: 'inset(0 0 100% 0)', y: 20, duration: 0.55, clearProps: 'clipPath,transform' }, 0.05)
      .from('.hero-copy > p, .hero .ctas', { autoAlpha: 0, y: 10, duration: 0.4, stagger: 0.05, clearProps: 'all' }, 0.2)
      .from('#hv-card', { autoAlpha: 0, y: 24, rotate: -1.5, duration: 0.55, clearProps: 'all' }, 0.25)
      /* pena merah guru: melingkari "dua kali", lalu mencentang tiga pembeda satu per satu */
      .from('.hero .pen-loop path', { strokeDashoffset: 1, duration: 0.45, ease: 'power2.inOut' }, 0.35)
      .from('.hero-pts .pen-chk path', { strokeDashoffset: 1, duration: 0.2, ease: 'power2.out', stagger: 0.07 }, 0.45)
      /* furigana muncul belakangan, seperti mata yang membaca kanji lalu bacaannya */
      .from('#hv-card rt', { autoAlpha: 0, y: 5, duration: 0.3, stagger: 0.02, clearProps: 'all' }, 0.55)
      /* garis merah di bawah kata utama "ditarik" seperti satu goresan kuas, bukan muncul langsung */
      .from('#hv-card .target', { scaleX: 0, transformOrigin: 'left', duration: 0.3, clearProps: 'transform' }, 0.7);
  }

  /* ---------- interaksi kursor (hanya mouse/trackpad): kartu hero miring mengikuti kursor,
     tombol utama sedikit tertarik ke kursor. Tidak ada gerak scroll. ---------- */
  if (heroVisible && window.matchMedia('(pointer: fine)').matches){
    /* Browser mengirim pointermove "palsu" saat halaman digulir (kursor diam, konten lewat di bawahnya).
       Efek hanya jalan jika koordinat kursor benar-benar berubah, dan semua efek dikembalikan saat scroll. */
    var lastX = -1, lastY = -1, resets = [];
    function realMove(e){
      var changed = e.clientX !== lastX || e.clientY !== lastY;
      lastX = e.clientX; lastY = e.clientY;
      return changed;
    }
    var hc = document.getElementById('hv-card');
    if (hc){
      gsap.set(hc, { transformPerspective: 900 });
      var tiltY = gsap.quickTo(hc, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      var tiltX = gsap.quickTo(hc, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      hc.addEventListener('pointermove', function(e){
        if (!realMove(e)) return;
        var r = hc.getBoundingClientRect();
        tiltY(((e.clientX - r.left) / r.width - 0.5) * 8);
        tiltX(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      hc.addEventListener('pointerleave', function(){ tiltY(0); tiltX(0); });
      resets.push(function(){ tiltY(0); tiltX(0); });
    }
    document.querySelectorAll('.hero .ctas a, .hero .ctas button').forEach(function(b){
      var mx = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3.out' });
      var my = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3.out' });
      b.addEventListener('pointermove', function(e){
        if (!realMove(e)) return;
        var r = b.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.18);
        my((e.clientY - r.top - r.height / 2) * 0.18);
      });
      b.addEventListener('pointerleave', function(){ mx(0); my(0); });
      resets.push(function(){ mx(0); my(0); });
    });
    window.addEventListener('scroll', function(){ resets.forEach(function(f){ f(); }); }, { passive: true });
  }

  if (!window.ScrollTrigger) return;

  /* ---------- gulir: setiap bagian landing (selain hero) masuk saat pertama terlihat, sekali saja.
     Keadaan akhir = tampilan normal; tanpa skrip isi tetap terlihat. Halaman aplikasi tidak ikut
     (diatur gerak pindah halaman di atas agar tidak bertabrakan). ---------- */
  if (landing) {
    [].forEach.call(landing.querySelectorAll('main > section:not(#top)'), function(sec){
      gsap.from(sec, { autoAlpha: 0, y: 28, duration: 0.7, ease: EASE, clearProps: 'all',
        scrollTrigger: { trigger: sec, start: 'top 85%', once: true } });
    });
  }

  /* ---------- parallax hero: teks hero bergeser lebih lambat dari scroll (hanya saat tidak reduced motion) ---------- */
  /* parallax sungguhan: kolom genkō bergerak lebih cepat dari isi hero (yang diam), sehingga terlihat beda kecepatan */
  if (heroVisible && document.querySelector('.hero .genko-col')){
    gsap.to('.hero .genko-col', { y: -140, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* reveal daftar fitur landing (#fitur .toc): baris masuk berurutan saat terlihat, sekali saja */
  if (landing && landing.querySelector('.toc > li')){
    ScrollTrigger.batch(landing.querySelectorAll('.toc > li'), {
      start: 'top 88%', once: true,
      onEnter: function(b){ gsap.from(b, { autoAlpha: 0, y: 18, duration: 0.5, ease: EASE, stagger: 0.08, clearProps: 'all' }); }
    });
  }

  /* ---------- Lenis: scroll halus untuk mouse/trackpad ---------- */
  if (!window.Lenis) return;
  var lenis = null;
  function raf(t){ if (lenis) lenis.raf(t * 1000); }
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  /* tautan di dalam landing (#ujian, #ssw, #mulai, #top) digulir lewat Lenis;
     tautan halaman aplikasi (#b, #daftar, ...) tetap lewat router biasa */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    var id = a.getAttribute('href').slice(1);
    var target = id === 'top' ? landing : document.getElementById(id);
    if (!target || !landing.contains(target) || (target === landing && id !== 'top')) return;
    e.preventDefault();
    var head = landing.querySelector('header');
    lenis.scrollTo(id === 'top' ? 0 : target, { offset: head ? -head.offsetHeight : 0, duration: 1.1 });
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  });

  /* halaman aplikasi memakai scroll biasa: Lenis dihapus (bukan stop, karena stop
     mengunci scroll); kembali ke landing: Lenis dibuat lagi */
  function sync(){
    var app = document.body.classList.contains('app');
    if (app && lenis){ lenis.destroy(); lenis = null; }
    else if (!app && !lenis){
      lenis = new Lenis({ lerp: 0.12, anchors: false });
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
  }
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  sync();
  /* teks berganti bahasa mengubah tinggi bagian: hitung ulang posisi pemicu */
  document.addEventListener('kisi:lang', function(){ ScrollTrigger.refresh(); });
})();
