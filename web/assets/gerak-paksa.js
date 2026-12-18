/* KISI NIHON · mode pratinjau gerak penuh: ?gerak=penuh di URL memaksa animasi JS tetap jalan
   walau sistem minta "kurangi gerak" (prefers-reduced-motion). Hanya untuk meninjau animasi;
   pengguna biasa tidak terpengaruh. Aturan CSS @media reduce tetap berlaku (keterbatasan). */
(function () {
  if (!/[?&]gerak=penuh\b/.test(location.search) || !window.matchMedia) return;
  var asli = window.matchMedia.bind(window);
  window.matchMedia = function (q) {
    if (/prefers-reduced-motion/.test(String(q))) {
      return { matches: false, media: q, onchange: null, addListener: function () {}, removeListener: function () {},
        addEventListener: function () {}, removeEventListener: function () {}, dispatchEvent: function () { return false; } };
    }
    return asli(q);
  };
})();
