/* KISI NIHON · animasi menu bawah (HP) dengan GSAP: pill masuk dari bawah, ikon aktif memantul (pegas), ikon mengecil saat ditekan.
   Dimatikan bila GSAP tidak ada atau pengguna minta reduced motion (menu tetap berfungsi tanpa gerak). */
(function () {
  if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function ikonAktif(t) { return t.getAttribute('aria-current') === 'page' ? 1.12 : 1; }
  function pegas(svg, skala) {
    gsap.to(svg, { scale: skala, duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: true });
  }

  /* pill masuk dari bawah saat halaman aplikasi dibuka */
  gsap.from('.tabbar .in', { y: 60, opacity: 0, duration: 0.6, ease: 'back.out(1.4)', clearProps: 'transform,opacity' });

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
})();
