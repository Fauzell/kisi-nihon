/* KISI NIHON · animasi menu bawah (HP) dengan GSAP: pill masuk dari bawah, ikon aktif memantul (pegas), ikon mengecil saat ditekan.
   Dimatikan bila GSAP tidak ada atau pengguna minta reduced motion (menu tetap berfungsi tanpa gerak). */
(function () {
  if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function ikonAktif(t) { return t.getAttribute('aria-current') === 'page' ? 1.12 : 1; }
  function pegas(svg, skala) {
    gsap.to(svg, { scale: skala, duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: true });
  }

  /* pill masuk dari bawah saat halaman aplikasi dibuka */
  /* animasi pada .tabbar (kapsul berlatar), xPercent -50 menjaga pemusatan dari CSS */
  /* hanya HP: di layar lebar .tabbar adalah menu samping, tanpa translate */
  if (window.matchMedia('(max-width:1023px)').matches) {
    gsap.fromTo('.tabbar', { y: 90, opacity: 0, xPercent: -50 }, { y: 0, opacity: 1, xPercent: -50, duration: 0.6, ease: 'back.out(1.4)', clearProps: 'opacity' });
  }

  /* ikon tab aktif memantul setiap kali pilihan berganti */
  new MutationObserver(function (recs) {
    recs.forEach(function (r) {
      var t = r.target;
      if (t.classList && t.classList.contains('tab') && t.closest('.tabbar') && ikonAktif(t) > 1) {
        var s = t.querySelector('svg');
        if (s) { gsap.fromTo(s, { scale: 0.72 }, { scale: 1.12, duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: true }); }
      }
    });
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });

  /* ikon mengecil saat ditekan, lalu kembali (pegas) */
  function tekan(e) {
    var t = e.target.closest ? e.target.closest('.tabbar .tab') : null;
    if (!t) return;
    var s = t.querySelector('svg');
    if (s) gsap.to(s, { scale: 0.86, duration: 0.12, ease: 'power2.out', overwrite: true });
  }
  function lepas() {
    document.querySelectorAll('.tabbar .tab').forEach(function (t) {
      var s = t.querySelector('svg');
      if (s) pegas(s, ikonAktif(t));
    });
  }
  document.addEventListener('pointerdown', tekan);
  document.addEventListener('pointerup', lepas);
  document.addEventListener('pointercancel', lepas);

  /* jendela dialog (ovl) muncul dengan GSAP; CSS animasi ovl dimatikan lewat kelas gsap-ok */
  document.documentElement.classList.add('gsap-ok');
  new MutationObserver(function (recs) {
    recs.forEach(function (r) {
      var o = r.target;
      if (!o.classList || !o.classList.contains('ovl') || o.hidden) return;
      var kotak = o.querySelector('.ovl-box');
      gsap.fromTo(o, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power1.out', overwrite: true, clearProps: 'opacity' });
      if (kotak) gsap.fromTo(kotak, { opacity: 0, y: 8, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power2.out', overwrite: true, clearProps: 'transform,opacity' });
    });
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
