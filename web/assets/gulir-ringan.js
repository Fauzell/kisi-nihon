/* KISI NIHON · gulir ringan untuk halaman non-landing (404, Progres): isi masuk saat terlihat, sekali saja.
   Hanya memakai GSAP + ScrollTrigger; dilewati bila keduanya tidak ada atau pengguna minta reduced motion. */
(function(){
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var els = document.querySelectorAll('.nf > *, .app-main > section > *');
  [].forEach.call(els, function(el){
    gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.5, ease: 'expo.out', clearProps: 'all',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
})();
