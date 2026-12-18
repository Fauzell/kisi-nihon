/* Akun KISI NIHON (Tahap 2): masuk dengan Google lewat Supabase.
   Kunci "publishable" memang dibuat untuk dipasang di browser; data dijaga aturan RLS di database.
   Pustaka Supabase (±56 KB) hanya diunduh saat orang menekan Masuk atau sudah punya sesi. */
window.kisiAkun = (function(){
  var URL = 'https://lqhyfmqodilzpbnlbzro.supabase.co';
  var KEY = 'sb_publishable__kv_c25Y0Xh3pizKH_SCZg_MatjaLiK';
  var TOKEN = 'sb-lqhyfmqodilzpbnlbzro-auth-token';
  var klien = null, muatan = null;

  function punyaToken(){ try { return !!localStorage.getItem(TOKEN); } catch(e){ return false; } }

  /* Nama dan email dari sesi Google yang tersimpan di perangkat (tanpa memuat pustaka Supabase) */
  function profil(){
    try {
      var u = (JSON.parse(localStorage.getItem(TOKEN)) || {}).user; if (!u) return null;
      var m = u.user_metadata || {};
      return { nama: m.full_name || m.name || '', email: u.email || m.email || '' };
    } catch(e){ return null; }
  }

  function muat(){
    if (klien) return Promise.resolve(klien);
    if (muatan) return muatan;
    muatan = new Promise(function(ok, gagal){
      var s = document.createElement('script');
      s.src = '/assets/vendor/supabase.min.js';
      s.onload = function(){
        klien = window.supabase.createClient(URL, KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true } });
        ok(klien);
      };
      s.onerror = function(){ muatan = null; gagal(new Error('muat')); };
      document.head.appendChild(s);
    });
    return muatan;
  }

  function idPerangkat(){
    var k = 'kisi-dev', v = '';
    try { v = localStorage.getItem(k) || ''; } catch(e){}
    if (v.length >= 32) return v;
    var a = new Uint8Array(16); crypto.getRandomValues(a);
    v = Array.prototype.map.call(a, function(b){ return ('0' + b.toString(16)).slice(-2); }).join('');
    try { localStorage.setItem(k, v); } catch(e){}
    return v;
  }

  function labelPerangkat(){
    var u = navigator.userAgent || '';
    var os = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iOS' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : 'Perangkat';
    return os;
  }

  /* ---- sinkron data profil: lembar hasil (terenkripsi di server) dan kemajuan modul ---- */
  var LOKAL = ['kisi-lembar', 'kisi-modul', 'kisi-akses', 'kisi-sim-tunda', 'kisi-kosakata', 'kisi-streak'], KL = ['nama', 'negara', 'lahir', 'jk', 'lokasi'];
  var tunda = null;
  function baca(k){ try { return JSON.parse(localStorage.getItem(k)) || {}; } catch(e){ return {}; } }
  function tulis(k, o){ try { if (Object.keys(o).length) localStorage.setItem(k, JSON.stringify(o)); else localStorage.removeItem(k); } catch(e){} }
  function hapusLokal(){ LOKAL.concat(['kisi-uid']).forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} }); }
  function siap(){ return !window.KISI_PROTOTIPE && punyaToken(); }
  function bersihLembar(o){
    var r = {}; KL.forEach(function(k){ if (typeof o[k] === 'string' && o[k]) r[k] = o[k].slice(0, 100); }); return r;
  }
  /* gabungan terbaik per bab: angka diambil yang terbesar, ya/tidak dianggap ya bila salah satunya ya */
  function gabungModul(a, b){
    var o = {};
    [a, b].forEach(function(m){ Object.keys(m).forEach(function(k){
      var x = m[k] || {}, y = o[k] = o[k] || {};
      Object.keys(x).forEach(function(f){
        var v = x[f], w = y[f];
        y[f] = w === undefined ? v : (typeof v === 'number' && typeof w === 'number') ? Math.max(v, w) : (typeof v === 'boolean' && typeof w === 'boolean') ? (v || w) : w;
      });
    }); });
    return o;
  }
  function berhasil(r){ return !(r && r.error); }
  /* penguasaan kosakata: peta kata -> [deret benar, total benar, total salah, hari terakhir]; yang lebih baru menentukan deret */
  function gabungKosakata(a, b){
    var o = {};
    [a, b].forEach(function(m){ Object.keys(m).forEach(function(k){
      var x = m[k], y = o[k];
      if (!Array.isArray(x) || x.length < 4) return;
      if (!y){ o[k] = x.slice(0, 4); return; }
      var baru = (x[3] > y[3] || (x[3] === y[3] && x[0] > y[0])) ? x : y;
      o[k] = [baru[0], Math.max(x[1], y[1]), Math.max(x[2], y[2]), Math.max(x[3], y[3])];
    }); });
    return o;
  }
  function kirimKosakata(){
    return muat().then(function(c){ return c.rpc('data_simpan', { p_kunci: 'kosakata', p_nilai: baca('kisi-kosakata') }); }).then(berhasil).catch(function(){ return false; });
  }
  var tundaKata = null;
  function simpanKosakata(){
    if (!siap()) return;
    clearTimeout(tundaKata); tundaKata = setTimeout(function(){ tundaKata = null; kirimKosakata(); }, 2500);
  }

  function kirimLembar(){
    return muat().then(function(c){ return c.rpc('lembar_simpan', { p: bersihLembar(baca('kisi-lembar')) }); }).then(berhasil).catch(function(){ return false; });
  }
  function kirimModul(){
    return muat().then(function(c){ return c.rpc('data_simpan', { p_kunci: 'modul', p_nilai: baca('kisi-modul') }); }).then(berhasil).catch(function(){ return false; });
  }
  function simpanLembar(){ if (siap()) kirimLembar(); }

  /* Pembayaran (2 Des 2026): minta kode QRIS Casaku dari Edge Function casaku-create.
     Server (bukan browser) yang tahu License Key dan menentukan harga; browser hanya kirim kode paket. */
  function bayarMulai(kode){
    return muat().then(function(c){ return c.auth.getSession(); }).then(function(r){
      var tok = r.data && r.data.session && r.data.session.access_token; if (!tok) return { error: 'Belum masuk' };
      return fetch(URL + '/functions/v1/casaku-create', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ kode: kode }),
      }).then(function(r){ return r.json().then(function(d){ return r.ok ? d : { error: d.error || ('HTTP ' + r.status) }; }); });
    }).catch(function(e){ return { error: String(e) }; });
  }
  /* Batalkan pesanan sendiri yang masih pending (2 Des 2026, permintaan pemilik) */
  function pesananBatal(id){
    return muat().then(function(c){ return c.rpc('pesanan_batalkan', { p_id: id }); }).then(function(r){ return !r.error; }).catch(function(){ return false; });
  }
  /* Cek status pesanan (dipakai menanti pembayaran QRIS; webhook Casaku yang mengubah status di server) */
  function pesananStatus(id){
    return muat().then(function(c){ return c.from('pesanan').select('status').eq('id', id).maybeSingle(); })
      .then(function(r){ return r && !r.error && r.data ? r.data.status : null; }).catch(function(){ return null; });
  }
  function simpanModul(){
    if (!siap()) return;
    clearTimeout(tunda); tunda = setTimeout(function(){ tunda = null; kirimModul(); }, 1500);
  }
  /* Streak belajar (2 Des 2026): {hari, terakhir} di kunci 'streak' lewat data_simpan/data_ambil yang sudah ada. */
  function gabungStreak(l, s){
    l = l || { hari: 0, terakhir: '' }; s = s || { hari: 0, terakhir: '' };
    if (s.terakhir === l.terakhir) return { hari: Math.max(+s.hari || 0, +l.hari || 0), terakhir: l.terakhir };
    return (s.terakhir > l.terakhir) ? s : l;
  }
  function kirimStreak(){
    return muat().then(function(c){ return c.rpc('data_simpan', { p_kunci: 'streak', p_nilai: baca('kisi-streak') }); }).then(berhasil).catch(function(){ return false; });
  }
  var tundaStreak = null;
  function simpanStreak(){
    if (!siap()) return;
    clearTimeout(tundaStreak); tundaStreak = setTimeout(function(){ tundaStreak = null; kirimStreak(); }, 1500);
  }
  function sinkron(uid){
    if (window.KISI_PROTOTIPE) return Promise.resolve();
    var lama = ''; try { lama = localStorage.getItem('kisi-uid') || ''; } catch(e){}
    if (lama && lama !== uid) LOKAL.forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} });
    try { localStorage.setItem('kisi-uid', uid); } catch(e){}
    return muat().then(function(c){
      return Promise.all([c.rpc('lembar_ambil'), c.rpc('data_ambil', { p_kunci: 'modul' }), c.rpc('kuota_ambil', { p_hari: hariIso(hariIni()) }), c.rpc('data_ambil', { p_kunci: 'kosakata' }), c.rpc('data_ambil', { p_kunci: 'streak' })]).then(function(r){
        var kerja = [], sl = r[0].data, ll = bersihLembar(baca('kisi-lembar'));
        if (sl && Object.keys(sl).length) tulis('kisi-lembar', bersihLembar(sl));
        else if (Object.keys(ll).length) kerja.push(c.rpc('lembar_simpan', { p: ll }));
        var sm = r[1].data || {}, g = gabungModul(baca('kisi-modul'), sm);
        tulis('kisi-modul', g);
        if (JSON.stringify(g) !== JSON.stringify(sm)) kerja.push(c.rpc('data_simpan', { p_kunci: 'modul', p_nilai: g }));
        var sk = r[3].data || {}, gk = gabungKosakata(baca('kisi-kosakata'), sk);
        tulis('kisi-kosakata', gk);
        if (JSON.stringify(gk) !== JSON.stringify(sk)) kerja.push(c.rpc('data_simpan', { p_kunci: 'kosakata', p_nilai: gk }));
        var kq = baca('kisi-vk-kuota'), sq = +r[2].data || 0, n0 = kq.d === hariIni() ? (+kq.n || 0) : 0;
        if (sq > n0) tulis('kisi-vk-kuota', { d: hariIni(), n: sq });
        else if (n0 > sq) kerja.push(c.rpc('kuota_catat', { p_hari: hariIso(hariIni()), p_n: n0 }));
        var ss = r[4].data, gs = gabungStreak(baca('kisi-streak'), ss);
        tulis('kisi-streak', gs);
        if (JSON.stringify(gs) !== JSON.stringify(ss || {})) kerja.push(c.rpc('data_simpan', { p_kunci: 'streak', p_nilai: gs }));
        return Promise.all(kerja);
      });
    }).then(kirimTundaSim).then(akses).catch(function(){});
  }

  /* Isi modul berbayar: server hanya memberi baris bila akun punya akses paketnya (RLS). Gagal = null. */
  function modul(bidang){
    return muat().then(function(c){ return c.from('modul_bab').select('kode,isi').eq('bidang', bidang); })
      .then(function(r){ return r && !r.error ? (r.data || []) : null; }).catch(function(){ return null; });
  }

  /* ---- soal Simulasi JFT berbayar dari server (supabase/soal.sql): soal tanpa kunci, kunci dikirim setelah ujian selesai ----
     Galat: 'tidak_punya_akses' | 'terlalu_sering' | 'galat' */
  function rpcSoal(nama, args){
    return muat().then(function(c){ return c.rpc(nama, args); }).then(function(r){
      if (r && !r.error && r.data) return r.data;
      var m = (r && r.error && r.error.message) || '';
      throw new Error(/tidak_punya_akses/.test(m) ? 'tidak_punya_akses' : /terlalu_sering/.test(m) ? 'terlalu_sering' : 'galat');
    });
  }
  function soal(paket){ return rpcSoal('soal_ambil', { p_paket: paket }); }
  function kunci(paket, jawaban){ return rpcSoal('soal_kunci', { p_paket: paket, p_jawaban: jawaban }); }

  /* ---- akses yang dibeli: baris milik akun ini di tabel entitlements; salinan di perangkat hanya untuk tampilan cepat ---- */
  function aksesLokal(){ try { return JSON.parse(localStorage.getItem('kisi-akses')) || []; } catch(e){ return []; } }
  function simpanAkses(a){ try { localStorage.setItem('kisi-akses', JSON.stringify(a)); } catch(e){} return a; }
  function akses(){
    if (!siap()) return Promise.resolve(null);
    return muat().then(function(c){
      /* akses_saya() = akses yang dibeli (admin: mengikuti mode tinjau); bila fungsinya belum terpasang, baca tabel langsung */
      return c.rpc('akses_saya').then(function(r){
        if (r && !r.error && Array.isArray(r.data)) return simpanAkses(r.data);
        return c.from('entitlements').select('product,expires_at,revoked_at').then(function(t){
          if (!t || t.error) return null;
          var now = Date.now();
          return simpanAkses((t.data || []).filter(function(x){ return !x.revoked_at && (!x.expires_at || Date.parse(x.expires_at) > now); }).map(function(x){ return x.product; }));
        });
      });
    }).catch(function(){ return null; });
  }

  /* ---- riwayat skor Simulasi JFT (jumlah benar dan persentase saja, bukan skor resmi) ---- */
  var TUNDA_SIM = 'kisi-sim-tunda';
  function bacaTunda(){ try { var a = JSON.parse(localStorage.getItem(TUNDA_SIM)); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
  function kirimSim(o){ return muat().then(function(c){ return c.rpc('riwayat_simpan', { p: o }); }).then(berhasil).catch(function(){ return false; }); }
  function simpanSim(o){
    if (!siap()) return;
    kirimSim(o).then(function(ok){
      if (ok) return;
      try { localStorage.setItem(TUNDA_SIM, JSON.stringify(bacaTunda().concat([o]).slice(-20))); } catch(e){}
    });
  }
  function kirimTundaSim(){
    var t = bacaTunda(); if (!t.length) return Promise.resolve();
    return Promise.all(t.map(kirimSim)).then(function(r){
      var sisa = t.filter(function(_, i){ return !r[i]; });
      try { if (sisa.length) localStorage.setItem(TUNDA_SIM, JSON.stringify(sisa)); else localStorage.removeItem(TUNDA_SIM); } catch(e){}
    });
  }
  function riwayat(){
    return muat().then(function(c){ return c.from('riwayat_sim').select('paket,demo,benar,total,detik,selesai').order('selesai', { ascending: false }).limit(20); })
      .then(function(r){ return r && !r.error ? (r.data || []) : null; }).catch(function(){ return null; });
  }
  /* Riwayat pembayaran (2 Des 2026, permintaan pemilik "tiap user berhak lihat apa yg dibayar"):
     langsung dari tabel pesanan, RLS pesanan_baca sudah batasi ke milik sendiri. */
  function riwayatBayar(){
    muat().then(function(c){ return Promise.resolve(c.rpc('pesanan_bersihkan')); }).catch(function(){});
    return muat().then(function(c){ return c.from('pesanan').select('id,kode,harga,total_bayar,status,created_at,dibayar_at').order('created_at', { ascending: false }).limit(20); })
      .then(function(r){ return r && !r.error ? (r.data || []) : null; }).catch(function(){ return null; });
  }

  /* ---- garansi uang kembali: status klaim sendiri dan pengajuan baru (gambar bukti ke bucket privat) ---- */
  function refundSaya(){
    return muat().then(function(c){ return c.rpc('refund_saya'); }).then(function(r){ return r && !r.error ? (r.data || []) : null; }).catch(function(){ return null; });
  }
  /* hasil: { ok: true } atau { ok: false, kode } dengan kode galat dari database (mis. lewat_7_hari, sudah_ada_klaim) */
  function refundPaket(){
    return muat().then(function(c){ return c.rpc('refund_paket_saya'); }).then(function(r){ return r && !r.error ? (r.data || []) : null; }).catch(function(){ return null; });
  }
  function refundAjukan(produk, tanggal, wa, file){
    return muat().then(function(c){
      return c.rpc('refund_ajukan', { p_produk: produk, p_tanggal: tanggal, p_wa: wa }).then(function(r){
        if (r.error) return { ok: false, kode: String(r.error.message || '') };
        var id = r.data, ext = /png$/.test(file.type) ? 'png' : /webp$/.test(file.type) ? 'webp' : 'jpg';
        return c.auth.getUser().then(function(u){
          var path = u.data.user.id + '/' + id + '.' + ext;
          return c.storage.from('bukti-refund').upload(path, file, { contentType: file.type, upsert: false }).then(function(up){
            if (up.error) return c.rpc('refund_batal', { p_id: id }).then(function(){ return { ok: false, kode: 'unggah_gagal' }; });
            return c.rpc('refund_bukti', { p_id: id, p_path: path }).then(function(b){ return b.error ? { ok: false, kode: String(b.error.message || '') } : { ok: true }; });
          });
        });
      });
    }).catch(function(){ return { ok: false, kode: 'jaringan' }; });
  }

  /* ---- jatah latihan kosakata harian per akun: angka terbesar yang pernah tercatat hari itu ---- */
  function hariIso(d){ var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d); return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : null; }
  function hariIni(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var tundaK = null;
  function simpanKuota(hari, n){
    var h = hariIso(hari); if (!siap() || !h) return;
    clearTimeout(tundaK);
    tundaK = setTimeout(function(){ muat().then(function(c){ return c.rpc('kuota_catat', { p_hari: h, p_n: n }); }).catch(function(){}); }, 1500);
  }

  /* status akun: peringatan admin yang belum dibaca */
  function statusAkun(){
    return muat().then(function(c){ return c.rpc('akun_status'); }).then(function(r){ return r && !r.error ? r.data : null; }).catch(function(){ return null; });
  }
  function bacaPeringatan(){ return muat().then(function(c){ return c.rpc('akun_peringatan_baca'); }).catch(function(){}); }

  /* peran akun ini (baris profil milik sendiri); hanya untuk menampilkan tautan Panel admin, bukan pengaman */
  var peranP = null;
  function peran(){
    if (!siap()) return Promise.resolve(null);
    return peranP || (peranP = muat().then(function(c){ return c.from('profiles').select('role').maybeSingle(); })
      .then(function(r){ return r && r.data ? r.data.role : null; }).catch(function(){ peranP = null; return null; }));
  }

  /* admin: tinjau situs sebagai pengguna 'berbayar' (semua paket) atau 'gratis' (tanpa paket); null untuk bukan admin */
  function modeTinjau(){ return muat().then(function(c){ return c.rpc('admin_mode_ambil'); }).then(function(r){ return r && !r.error ? r.data : null; }).catch(function(){ return null; }); }
  function setModeTinjau(m){ return muat().then(function(c){ return c.rpc('admin_mode_set', { p_mode: m }); }); }

  function google(){
    return muat().then(function(c){
      return c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname + '#b' } });
    }).then(function(r){ if (r && r.error) throw r.error; });
  }

  /* Satu sesi aktif (14 Des 2026): login baru (ada ?code= dari Google) mengambil alih perangkat aktif; halaman yang
     dibuka dengan sesi lama hanya memeriksa. Hasil register_device: 'ok' | 'moved' | 'keluar' (akun sudah dipakai
     login di perangkat lain) | 'blocked' (batas pindah per hari habis) | 'diblokir' (akun diblokir admin). */
  function bolehPindah(c){
    return Promise.resolve(c.rpc('perangkat_boleh_pindah')).then(function(t){ return t && !t.error && t.data ? t.data : null; }, function(){ return null; });
  }
  /* Dipanggil saat halaman dibuka. Hasil: { masuk: bool, perangkat, bolehPindah (bila blocked), nama, email } */
  function mulai(){
    var baru = /[?&]code=/.test(location.search);
    if (!punyaToken() && !baru) return Promise.resolve({ masuk: false });
    return muat().then(function(c){
      return c.auth.getSession().then(function(r){
        var s = r.data && r.data.session;
        if (baru) history.replaceState(null, '', location.pathname + location.hash);
        if (!s) return { masuk: false };
        return c.rpc('register_device', { p_hash: idPerangkat(), p_label: labelPerangkat(), p_masuk: baru }).then(function(d){
          var m = s.user.user_metadata || {};
          var hasil = d.error ? 'error' : d.data;
          if (hasil === 'keluar') return keluarSaja(c).then(function(){ return { masuk: false, perangkat: hasil }; });
          if (hasil === 'blocked') return bolehPindah(c).then(function(boleh){
            return c.auth.signOut().then(function(){ return { masuk: false, perangkat: hasil, bolehPindah: boleh }; });
          });
          if (hasil === 'diblokir') return c.auth.signOut().then(function(){ return { masuk: false, perangkat: hasil }; });
          return { masuk: true, uid: s.user.id, perangkat: hasil, nama: m.full_name || m.name || '', email: s.user.email || '' };
        });
      });
    }).catch(function(){ return { masuk: false, galat: true }; });
  }
  /* Dipanggil saat tab dibuka lagi: bila akun sudah login di perangkat lain, keluar di sini. Hasil: true bila dikeluarkan */
  function cekSesi(){
    if (!punyaToken()) return Promise.resolve(false);
    return muat().then(function(c){
      return c.rpc('register_device', { p_hash: idPerangkat(), p_label: labelPerangkat(), p_masuk: false }).then(function(d){
        if (d && !d.error && d.data === 'keluar') return keluarSaja(c).then(function(){ return true; });
        return false;
      });
    }).catch(function(){ return false; });
  }
  /* dikeluarkan karena login di perangkat lain: data di sini TIDAK dikirim (bisa lebih lama dari data perangkat baru) */
  function keluarSaja(c){
    clearTimeout(tunda); tunda = null; clearTimeout(tundaKata); tundaKata = null;
    return Promise.resolve(c.auth.signOut()).catch(function(){}).then(function(){ hapusLokal(); });
  }

  /* Keluar: kirim dulu data yang ada di perangkat, lalu hapus salinannya hanya bila pengirimannya berhasil
     (data kosong tidak dikirim, supaya tidak menimpa data di server) */
  function keluar(){
    if (!punyaToken()) { hapusLokal(); return Promise.resolve(); }
    clearTimeout(tunda); tunda = null;
    var kerja = [];
    if (Object.keys(baca('kisi-modul')).length) kerja.push(kirimModul());
    if (Object.keys(bersihLembar(baca('kisi-lembar'))).length) kerja.push(kirimLembar());
    clearTimeout(tundaKata); tundaKata = null;
    if (Object.keys(baca('kisi-kosakata')).length) kerja.push(kirimKosakata());
    var aman = true;
    return Promise.all(kerja).then(function(r){ aman = r.every(Boolean); return muat(); })
      .then(function(c){ return c.auth.signOut(); }).catch(function(){}).then(function(){ if (aman) hapusLokal(); });
  }

  /* id perangkat acak (bukan data pribadi) untuk pembatas laju formulir saran dan laporan soal */
  function idPerangkat(){
    try {
      var v = localStorage.getItem('kisi-perangkat');
      if (!v || v.length < 8){
        var b = new Uint8Array(12); crypto.getRandomValues(b);
        v = Array.prototype.map.call(b, function(x){ return ('0' + x.toString(16)).slice(-2); }).join('');
        localStorage.setItem('kisi-perangkat', v);
      }
      return v;
    } catch(e){ return 'tanpa-penyimpanan'; }
  }
  /* kirim ke tabel saran; hasil: 'ok' | 'terlalu_sering' | 'galat' */
  function kirimSaran(jenis, isi, email){
    return fetch(URL + '/rest/v1/saran', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY, Prefer: 'return=minimal' },
      body: JSON.stringify({ jenis: jenis, isi: isi, email: email || null, perangkat: idPerangkat() }) })
      .then(function(r){
        if (r.ok) return 'ok';
        return r.json().then(function(j){ return /terlalu_sering/.test((j && j.message) || '') ? 'terlalu_sering' : 'galat'; }, function(){ return 'galat'; });
      }).catch(function(){ return 'galat'; });
  }

  /* urutan bidang SSW terlaris (kode saja, dari supabase/terlaris.sql), disimpan 6 jam di perangkat.
     Tanpa memuat pustaka Supabase; bila fungsi belum dibuat atau jaringan gagal, hasilnya urutan tersimpan atau []. */
  function terlaris(){
    var k = 'kisi-laris', lama = null;
    try { lama = JSON.parse(localStorage.getItem(k)); } catch(e){}
    if (lama && Array.isArray(lama.d) && Date.now() - lama.t < 6 * 3600e3) return Promise.resolve(lama.d);
    return fetch(URL + '/rest/v1/rpc/bidang_terlaris', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: '{}' })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if (!Array.isArray(d)) return lama && Array.isArray(lama.d) ? lama.d : [];
        d = d.filter(function(x){ return typeof x === 'string' && /^ssw:[a-z]+$/.test(x); });
        try { localStorage.setItem(k, JSON.stringify({ t: Date.now(), d: d })); } catch(e){}
        return d;
      }).catch(function(){ return lama && Array.isArray(lama.d) ? lama.d : []; });
  }
  function terlarisLokal(){ try { var o = JSON.parse(localStorage.getItem('kisi-laris')); return o && Array.isArray(o.d) ? o.d : []; } catch(e){ return []; } }

  return { profil: profil, punyaToken: punyaToken, google: google, mulai: mulai, cekSesi: cekSesi, keluar: keluar, sinkron: sinkron, akses: akses, aksesLokal: aksesLokal, simpanSim: simpanSim, simpanKuota: simpanKuota, simpanKosakata: simpanKosakata, statusAkun: statusAkun, bacaPeringatan: bacaPeringatan, klien: muat, peran: peran, modeTinjau: modeTinjau, setModeTinjau: setModeTinjau, riwayat: riwayat, riwayatBayar: riwayatBayar, refundSaya: refundSaya, refundPaket: refundPaket, refundAjukan: refundAjukan, modul: modul, simpanLembar: simpanLembar, simpanModul: simpanModul, bayarMulai: bayarMulai, pesananStatus: pesananStatus, pesananBatal: pesananBatal, simpanStreak: simpanStreak, kirimSaran: kirimSaran, terlaris: terlaris, terlarisLokal: terlarisLokal, soal: soal, kunci: kunci, rest: URL + '/rest/v1/', key: KEY };
})();
