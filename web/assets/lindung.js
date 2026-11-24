/* ==========================================================================
   KISI NIHON · perlindungan isi (menyalin dan screenshot), atas permintaan pemilik.
   - Teks tidak bisa dipilih, disalin, dipotong, diseret, atau dicetak.
     Kolom isian (input, textarea, select) tetap bisa dipakai seperti biasa.
   - Screenshot TIDAK bisa diblokir oleh web mana pun. Yang dilakukan di sini hanya
     penghambat: isi diburamkan saat halaman ditinggal (daftar aplikasi terbaru di HP),
     dan clipboard dikosongkan setelah tombol PrintScreen di komputer.
   - Perlindungan utama materi berbayar ada di server (Tahap 2): isi dikirim per bab
     hanya ke pembeli, 1 akun 1 perangkat, watermark, dan batas laju.
   ========================================================================== */
(function(){
  var root = document.documentElement;
  root.classList.add('lindung');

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
  function blur(on){ root.classList.toggle('lindung-blur', on); }
  document.addEventListener('visibilitychange', function(){ blur(document.hidden); });
  window.addEventListener('pagehide', function(){ blur(true); });
  window.addEventListener('pageshow', function(){ blur(false); });
  window.addEventListener('focus', function(){ blur(false); });
  /* komputer: alat potong layar (Snipping Tool dll.) membuat jendela kehilangan fokus */
  if (window.matchMedia && matchMedia('(pointer: fine)').matches) window.addEventListener('blur', function(){ blur(true); });
})();
