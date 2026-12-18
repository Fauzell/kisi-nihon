/* KISI NIHON · pencegah kilas landing: dimuat sinkron di <head>, sebelum isi halaman tampil.
   Bila alamat (hash) menunjuk halaman aplikasi, landing disembunyikan sejak awal (lewat kelas
   pra-app di <html>, aturannya di kisi.css). route() di index.html melepas kelas ini begitu jalan. */
(function () {
  var APP = /^#(b|l|s|p|u|e|m|mg|mb|rp|no|masuk|daftar|syarat|kredit|beranda|latihan|latihan-jft|paket|profil|ubah-profil)$/;
  if (APP.test(location.hash)) document.documentElement.classList.add('pra-app');
})();
