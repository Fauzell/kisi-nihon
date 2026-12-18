/* KISI NIHON · gelembung merah pada menu bawah (HP) bergeser ke tab yang dipilih.
   Posisi tab terakhir disimpan di localStorage, supaya saat pindah halaman gelembung meluncur dari tab sebelumnya. */
(function () {
  var KEY = 'kn-tab-prev';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menu bawah position:fixed, jadi offsetParent selalu null: pakai ukuran kotak untuk cek tampak */
  function tampak(nav) { return nav.getClientRects().length > 0; }

  function tempatkan() {
    var nav = Array.prototype.filter.call(document.querySelectorAll('.tabbar'), tampak)[0];
    if (!nav) return;
    var tabs = nav.querySelectorAll('.tab');
    var act = nav.querySelector('.tab[aria-current="page"]');
    if (!act || !tabs.length) return;
    var inn = nav.querySelector('.in');
    var b = inn.querySelector('.tab-bubble');
    if (!b) {
      b = document.createElement('span');
      b.className = 'tab-bubble';
      b.setAttribute('aria-hidden', 'true');
      inn.insertBefore(b, inn.firstChild);
    }
    var idx = Array.prototype.indexOf.call(tabs, act);
    var prev = parseInt(localStorage.getItem(KEY), 10);
    var dari = isNaN(prev) || prev < 0 || prev >= tabs.length ? idx : prev;
    /* gelembung pill tipis (56 x 32 px) berukuran tetap dan berada di tengah tab, supaya tidak ikut melebar saat menu memanjang */
    var LB = 56, TG = 32;
    var posisi = function (t) { return t.offsetLeft + (t.offsetWidth - LB) / 2; };
    var kiri = posisi(act);
    b.style.width = LB + 'px';
    b.style.height = TG + 'px';
    b.style.top = (act.offsetTop + (act.offsetHeight - TG) / 2) + 'px';
    b.style.transform = 'translateX(' + kiri + 'px)';
    b.style.transformOrigin = 'center';
    if (dari !== idx && !reduce && b.animate) {
      /* gelembung membesar, mengecil, lalu membesar lagi saat berpindah (squash & stretch) */
      var dx = kiri - posisi(tabs[dari]), dari0 = posisi(tabs[dari]);
      var at = function (f) { return 'translateX(' + (dari0 + dx * f) + 'px)'; };
      b.animate(
        [
          { transform: at(0) + ' scale(1)' },
          { transform: at(0.3) + ' scale(1.2)', offset: 0.3 },
          { transform: at(0.7) + ' scale(0.85)', offset: 0.7 },
          { transform: at(1) + ' scale(1)' }
        ],
        { duration: 400, easing: 'cubic-bezier(.4,0,.2,1)' }
      );
    }
    try { localStorage.setItem(KEY, String(idx)); } catch (e) {}
  }

  /* tampilan halaman diganti lewat hash; tunggu sebentar sampai halaman baru tampil */
  window.addEventListener('hashchange', function () { requestAnimationFrame(function () { requestAnimationFrame(tempatkan); }); });
  window.addEventListener('resize', tempatkan);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tempatkan);
  else tempatkan();
})();
