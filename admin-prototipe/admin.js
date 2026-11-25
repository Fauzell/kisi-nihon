/* Dashboard admin KISI NIHON · prototipe Tahap 1 (baca saja).
   Sumber data: ../jft/data/index.json dan ../jft/data/<paket>.json.
   Tambah/ubah/hapus soal, login admin, pengguna, dan hasil peserta aktif di Tahap 2 (butuh database). */
(function(){
  'use strict';
  var root = document.documentElement;
  try { var th = localStorage.getItem('kisi-theme'); if (th) root.setAttribute('data-theme', th); } catch(e){}
  document.getElementById('ad-theme').addEventListener('click', function(){
    var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var nd = dark ? 'light' : 'dark'; root.setAttribute('data-theme', nd);
    try { localStorage.setItem('kisi-theme', nd); } catch(e){}
  });

  var SEC = [['文字と語彙','Huruf & kosakata'],['会話と表現','Percakapan'],['聴解','Mendengarkan'],['読解','Membaca']];
  var view = document.getElementById('ad-view');
  var DATA = { index: [], packs: [], questions: [] };

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function plain(h){ return String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function needsCheck(q){ return /perlu dicek|perlu dicek ulang|PERLU DICEK|saya buat/i.test(q.e || ''); }

  async function load(){
    var r = await fetch('../jft/data/index.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('index ' + r.status);
    /* paket demo (Demo 1, Demo 2) berisi salinan soal paket lain: tidak dihitung dua kali di bank soal */
    DATA.index = (await r.json()).filter(function(p){ return !p.demo; });
    var files = DATA.index.filter(function(p){ return p.file; });
    DATA.packs = await Promise.all(files.map(function(p){
      return fetch('../jft/data/' + p.file, { cache: 'no-cache' }).then(function(x){ if (!x.ok) throw new Error(p.file); return x.json(); })
        .then(function(d){ d.on = p.on; return d; });
    }));
    DATA.packs.forEach(function(p){
      (p.s || []).forEach(function(sesi, x){
        (sesi || []).forEach(function(q, i){
          DATA.questions.push({ pack: p.n, on: p.on, x: x, i: i, id: p.n.toUpperCase().slice(0, 3) + '-' + (x + 1) + '-' + String(i + 1).padStart(2, '0'), q: q });
        });
      });
    });
  }

  /* ---------- tampilan ---------- */
  function ringkasan(){
    var Q = DATA.questions, active = Q.filter(function(o){ return o.on; });
    var perSec = [0,0,0,0]; active.forEach(function(o){ perSec[o.x]++; });
    var audio = active.filter(function(o){ return o.q.k && !o.q.au; }).length;
    var check = Q.filter(function(o){ return needsCheck(o.q); }).length;
    var noEx = Q.filter(function(o){ return !o.q.b && !/ ≠ |karena|bukan/i.test(o.q.e || ''); }).length;
    view.innerHTML =
      '<section class="page-title"><span class="kicker">Admin · ringkasan</span><h1>Bank soal JFT-Basic A2</h1><p>Angka di bawah dihitung langsung dari file data soal.</p></section>' +
      '<div class="ad-stats">' +
        stat(DATA.index.filter(function(p){ return p.on; }).length + ' / ' + DATA.index.length, 'Paket aktif / total') +
        stat(Q.length, 'Soal di bank') +
        stat(active.length, 'Soal di paket aktif') +
        stat(check, 'Ditandai perlu dicek', check > 0) +
      '</div>' +
      '<section class="ad-sec"><h2 class="section-title">Soal di paket aktif per bagian</h2><div class="ad-scroll"><table class="ad-table"><thead><tr><th>Bagian</th><th class="num">Soal</th></tr></thead><tbody>' +
        SEC.map(function(s, x){ return '<tr><td><span lang="ja">' + s[0] + '</span> · ' + s[1] + '</td><td class="num">' + perSec[x] + '</td></tr>'; }).join('') +
      '</tbody></table></div></section>' +
      '<section class="ad-sec"><h2 class="section-title">Perlu perhatian</h2><div class="ad-scroll"><table class="ad-table"><tbody>' +
        '<tr><td>Soal 聴解 tanpa rekaman audio (masih bar contoh)</td><td class="num">' + audio + '</td></tr>' +
        '<tr><td>Soal dengan catatan "perlu dicek" atau dibuat ulang</td><td class="num">' + check + '</td></tr>' +
        '<tr><td>Pembahasan yang belum menjelaskan pilihan pengecoh (perkiraan)</td><td class="num">' + noEx + '</td></tr>' +
      '</tbody></table></div><p class="ad-count">Buka <a href="#soal">Bank soal</a> dan pilih status untuk melihat daftarnya.</p></section>';
  }
  function stat(v, l, warn){ return '<div class="ad-stat' + (warn ? ' warn' : '') + '"><b>' + esc(v) + '</b><span>' + esc(l) + '</span></div>'; }

  var F = { text: '', pack: 'aktif', sec: '', st: '' };
  function soal(){
    view.innerHTML =
      '<section class="page-title"><span class="kicker">Admin · bank soal</span><h1>Bank soal</h1><p>Cari dan periksa soal, kunci jawaban, dan pembahasan.</p></section>' +
      '<div class="ad-filters">' +
        '<label class="full">Cari teks soal atau pembahasan<input id="f-text" type="search" placeholder="mis. 病院, ありません" value="' + esc(F.text) + '"></label>' +
        '<label>Paket<select id="f-pack"><option value="aktif">Paket aktif</option><option value="">Semua paket</option>' +
          DATA.packs.map(function(p){ return '<option value="' + esc(p.n) + '">' + esc(p.n) + (p.on ? '' : ' (segera hadir)') + '</option>'; }).join('') + '</select></label>' +
        '<label>Bagian<select id="f-sec"><option value="">Semua bagian</option>' + SEC.map(function(s, x){ return '<option value="' + x + '">' + s[0] + ' · ' + s[1] + '</option>'; }).join('') + '</select></label>' +
        '<label>Status<select id="f-st"><option value="">Semua status</option><option value="cek">Perlu dicek</option><option value="audio">Audio belum ada</option></select></label>' +
      '</div><p class="ad-count" id="f-count" aria-live="polite"></p><div class="ad-list" id="f-list"></div>';
    var sel = function(id, v){ var e = document.getElementById(id); e.value = v; return e; };
    sel('f-pack', F.pack); sel('f-sec', F.sec); sel('f-st', F.st);
    ['f-text','f-pack','f-sec','f-st'].forEach(function(id){
      document.getElementById(id).addEventListener('input', function(){
        F.text = document.getElementById('f-text').value; F.pack = document.getElementById('f-pack').value;
        F.sec = document.getElementById('f-sec').value; F.st = document.getElementById('f-st').value; list();
      });
    });
    list();
  }
  function list(){
    var t = F.text.trim().toLowerCase();
    var L = DATA.questions.filter(function(o){
      if (F.pack === 'aktif' && !o.on) return false;
      if (F.pack && F.pack !== 'aktif' && o.pack !== F.pack) return false;
      if (F.sec !== '' && o.x !== +F.sec) return false;
      if (F.st === 'cek' && !needsCheck(o.q)) return false;
      if (F.st === 'audio' && !(o.q.k && !o.q.au)) return false;
      if (t && (plain(o.q.q) + ' ' + (o.q.e || '') + ' ' + o.q.o.join(' ')).toLowerCase().indexOf(t) < 0) return false;
      return true;
    });
    document.getElementById('f-count').textContent = L.length + ' soal';
    var box = document.getElementById('f-list');
    box.innerHTML = L.slice(0, 200).map(function(o, n){
      var tags = '<span class="pill">' + SEC[o.x][0] + '</span>' + (o.on ? '' : '<span class="pill">Paket segera hadir</span>') +
        (needsCheck(o.q) ? '<span class="pill warn">Perlu dicek</span>' : '') + (o.q.k && !o.q.au ? '<span class="pill warn">Audio belum ada</span>' : '');
      return '<button type="button" class="ad-q" aria-expanded="false" data-n="' + n + '"><span class="ad-id">' + esc(o.id) + '</span><span class="ad-snip" lang="ja">' + esc(plain(o.q.q)) + '</span><span class="ad-tags">' + tags + '</span></button>';
    }).join('') + (L.length > 200 ? '<p class="ad-count">Menampilkan 200 pertama. Persempit pencarian.</p>' : '') +
      (L.length ? '' : '<div class="ad-empty"><b>Tidak ada soal yang cocok</b><p>Ubah kata kunci atau filter.</p></div>');
    box.onclick = function(e){
      var b = e.target.closest('.ad-q'); if (!b) return;
      var open = b.getAttribute('aria-expanded') === 'true';
      box.querySelectorAll('.ad-q[aria-expanded="true"]').forEach(function(x){ x.setAttribute('aria-expanded', 'false'); var d = x.nextElementSibling; if (d && d.classList.contains('ad-detail')) d.remove(); });
      if (open) return;
      b.setAttribute('aria-expanded', 'true');
      b.insertAdjacentHTML('afterend', detail(L[+b.dataset.n]));
    };
  }
  function detail(o){
    var q = o.q;
    return '<div class="ad-detail"><div class="ad-qbox" lang="ja">' + q.q.replace(/「(.+?)」/, '<u>$1</u>') + '</div>' +
      '<ol class="ad-opts">' + q.o.map(function(t, k){ return '<li class="' + (k === q.a ? 'key' : '') + '"><b>' + 'ABCD'[k] + '</b><span lang="ja">' + esc(t) + '</span>' + (k === q.a ? '<small>Kunci</small>' : '') + '</li>'; }).join('') + '</ol>' +
      meta('Pembahasan', q.e) + meta(q.r ? 'Petunjuk dan arti' : 'Terjemahan', q.t) + meta('Tata bahasa', q.b) +
      '<p class="ad-count">ID ' + esc(o.id) + ' · paket ' + esc(o.pack) + ' · sesi ' + (o.x + 1) + ' no. ' + (o.i + 1) + (q.k ? ' · soal audio' : '') + '</p></div>';
  }
  function meta(h, v){ return v ? '<div class="ad-meta"><h4>' + h + '</h4><p>' + v + '</p></div>' : ''; }

  function paket(){
    view.innerHTML =
      '<section class="page-title"><span class="kicker">Admin · paket ujian</span><h1>Paket ujian</h1><p>Konfigurasi prototipe. Belum diverifikasi dengan format resmi JFT-Basic terbaru.</p></section>' +
      '<section class="ad-sec"><h2 class="section-title">Pengaturan simulasi (prototipe)</h2><div class="ad-scroll"><table class="ad-table"><tbody>' +
        '<tr><td>Durasi</td><td>60 menit untuk semua sesi</td></tr>' +
        '<tr><td>Urutan bagian</td><td>' + SEC.map(function(s){ return '<span lang="ja">' + s[0] + '</span>'; }).join(' → ') + '</td></tr>' +
        '<tr><td>Navigasi</td><td>Bebas dalam satu sesi; sesi yang ditinggalkan terkunci; 聴解 tidak bisa kembali ke soal sebelumnya</td></tr>' +
        '<tr><td>Audio</td><td>Maksimal 2× per soal</td></tr>' +
        '<tr><td>Pengacakan pilihan</td><td>Ya, setiap mulai ujian</td></tr>' +
        '<tr><td>Skor</td><td>Jumlah benar dan persentase (bukan skor resmi)</td></tr>' +
      '</tbody></table></div></section>' +
      '<section class="ad-sec"><h2 class="section-title">Daftar paket</h2><div class="ad-scroll"><table class="ad-table"><thead><tr><th>Paket</th><th>Status</th>' + SEC.map(function(s){ return '<th class="num" lang="ja">' + s[0] + '</th>'; }).join('') + '<th class="num">Total</th></tr></thead><tbody>' +
        DATA.index.map(function(p){
          var pk = DATA.packs.filter(function(x){ return x.n === p.n; })[0], c = [0,0,0,0];
          if (pk) (pk.s || []).forEach(function(s, x){ c[x] = s ? s.length : 0; });
          return '<tr><td>' + esc(p.n) + '</td><td><span class="pill' + (p.on ? ' on' : '') + '">' + (p.on ? 'Aktif' : 'Segera hadir') + '</span></td>' + c.map(function(v){ return '<td class="num">' + v + '</td>'; }).join('') + '<td class="num">' + p.jumlah + '</td></tr>';
        }).join('') +
      '</tbody></table></div></section>';
  }
  function empty(k, h, p){ view.innerHTML = '<section class="page-title"><span class="kicker">Admin · ' + k + '</span><h1>' + h + '</h1></section><div class="ad-empty"><b>Butuh server (Tahap 2)</b><p>' + p + '</p></div>'; }

  var VIEWS = {
    ringkasan: ringkasan, soal: soal, paket: paket,
    pengguna: function(){ empty('pengguna', 'Pengguna', 'Daftar peserta dan admin, peran, dan status akun tampil di sini setelah login dan database tersambung.'); },
    hasil: function(){ empty('hasil peserta', 'Hasil peserta', 'Riwayat ujian dan statistik semua peserta tampil di sini setelah hasil ujian disimpan di database.'); },
    aktivitas: function(){ empty('aktivitas', 'Aktivitas pengguna', 'Pengguna aktif harian, soal paling sering salah, jatah gratis yang habis, simulasi yang selesai, pembelian, dan tanda mencurigakan tampil di sini setelah login dan database tersambung.'); }
  };
  function route(){
    var v = (location.hash || '#ringkasan').slice(1); if (!VIEWS[v]) v = 'ringkasan';
    document.querySelectorAll('.ad-nav a').forEach(function(a){ if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    VIEWS[v](); window.scrollTo(0, 0);
  }
  load().then(function(){ window.addEventListener('hashchange', route); route(); })
    .catch(function(){ view.innerHTML = '<div class="ad-empty"><b>Data soal gagal dimuat</b><p>Buka halaman ini lewat alamat web (http/https), bukan langsung dari file.</p></div>'; });
})();
