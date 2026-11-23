/* ==========================================================================
   KISI NIHON · gerak (animasi) landing page: GSAP + ScrollTrigger + Lenis
   Prinsip:
   - Isi halaman tetap terlihat walau skrip gagal dimuat (semua animasi berupa
     "from", keadaan akhirnya = tampilan normal).
   - Satu momen utama: pembukaan hero (judul, kartu kosakata, lalu furigana
     muncul di atas kanji). Selebihnya hanya gerak yang membawa arti:
     urutan 4 bagian ujian mengikuti scroll, dan daftar bidang SSW muncul
     sebagai daftar.
   - Lenis (scroll halus) hanya untuk mouse/trackpad, hanya di landing page,
     dan dimatikan di halaman aplikasi (Beranda, Latihan, Profil, dll.).
   - prefers-reduced-motion: tanpa Lenis dan tanpa gerak posisi; hanya fade singkat.
   ========================================================================== */
(function(){
  if (!window.gsap) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var landing = document.getElementById('landing');
  var heroVisible = landing && !landing.hidden && !document.body.classList.contains('app');
  var EASE = 'expo.out';

  /* ---------- gerak dikurangi: fade singkat saja ---------- */
  if (reduce){
    if (heroVisible) gsap.from('.hero-copy > *, .hero-card', { autoAlpha: 0, duration: 0.25, stagger: 0.04, clearProps: 'all' });
    return;
  }
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- momen utama: pembukaan hero ---------- */
  if (heroVisible){
    var tl = gsap.timeline({ defaults: { ease: EASE } });
    tl.from('.hero .tagline', { autoAlpha: 0, x: -16, duration: 0.6 })
      .from('.hero h1', { clipPath: 'inset(0 0 100% 0)', y: 28, duration: 0.9, clearProps: 'clipPath,transform' }, '<0.05')
      .from('.hero-copy > p, .hero .ctas', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.07, clearProps: 'all' }, '-=0.6')
      .from('#hv-card', { autoAlpha: 0, y: 36, rotate: -1.5, duration: 0.9, clearProps: 'all' }, '-=0.65')
      /* furigana muncul belakangan, seperti mata yang membaca kanji lalu bacaannya */
      .from('#hv-card rt', { autoAlpha: 0, y: 5, duration: 0.45, stagger: 0.03, clearProps: 'all' }, '-=0.3');
  }

  if (!window.ScrollTrigger) return;

  /* ---------- 4 bagian ujian: garis merah terisi berurutan 01 → 04 mengikuti scroll ---------- */
  var parts = document.querySelectorAll('.parts li');
  if (parts.length){
    var pt = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.parts', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 }
    });
    parts.forEach(function(li, i){
      pt.fromTo(li, { '--p': 0 }, { '--p': 1, duration: 1 }, i)
        .from(li.querySelector('.l'), { opacity: 0.45, duration: 0.6 }, i);
    });
  }

  /* ---------- bidang SSW: muncul sekali sebagai daftar ---------- */
  if (document.querySelector('.fields li')){
    gsap.from('.fields li', {
      autoAlpha: 0, y: 18, duration: 0.6, stagger: 0.05, ease: EASE, clearProps: 'all',
      scrollTrigger: { trigger: '.fields', start: 'top 85%', once: true }
    });
  }

  /* ---------- Lenis: scroll halus untuk mouse/trackpad ---------- */
  if (!window.Lenis) return;
  var lenis = null;
  function raf(t){ if (lenis) lenis.raf(t * 1000); }
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  /* tautan di dalam landing (#ujian, #ssw, #mulai, #top) digulir lewat Lenis;
     tautan halaman aplikasi (#beranda, #daftar, ...) tetap lewat router biasa */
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
