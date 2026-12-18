/* KISI NIHON · simulasi JFT-Basic A2
   Soal tidak lagi ditulis di file ini: daftar paket ada di data/index.json,
   isi tiap paket ada di data/<nama-paket>.json. */
const Q=new URLSearchParams(location.search),DEMO=Q.has("d")||Q.has("demo"),BID=Q.get("b")||"";let BHS=(()=>{try{return localStorage.getItem("kisi-sim-bhs")==="ja"?"ja":"id"}catch(e){return"id"}})();const SEG={};
let BG=(()=>{try{const v=localStorage.getItem("kisi-sim-bagian");return(SEG[BID]||[]).some(x=>x[0]===v)?v:"teori"}catch(e){return"teori"}})();const BN={nogyo:["Pertanian","農業","Agriculture"],kaigo:["Kaigo","介護","Nursing care"],inshoku:["Pengolahan Makanan","飲食料品製造業","Food Manufacturing"],koukuu:["Ground Handling","航空","Ground Handling"],jidousha:["Perawatan Mobil","自動車整備","Automobile Maintenance"]}[Q.get("b")||""]||["","",""];  // x/?d = hanya paket demo (?demo = alamat lama)
const MENIT=p=>p.menit||60;
let P=[];                 // daftar paket dari data/index.json
const PK={};              // cache paket yang sudah dimuat
async function loadIndex(){P=await KD.json("data/index.json",{cache:"no-cache"})}
async function loadPack(e){if(PK[e.n])return PK[e.n];const nm=e.file.replace(/\.json$/,""),p=e.srv&&!window.KISI_PROTOTIPE?Object.assign(await kisiAkun.soal(nm),{srv:1,paket:nm}):await KD.json("data/"+e.file,{cache:"no-cache"});p.on=e.on;p.menit=e.menit;p.demo=e.demo;p.bidang=e.bidang;p.gratis=e.gratis;PK[e.n]=p;return p}
const SN=["Moji","Kaiwa","Chōkai","Dokkai"];
const L0=["Sesi 1 · 文字と語彙 / Moji to Goi","Sesi 2 · 会話と表現 / Kaiwa to Hyōgen","Sesi 3 · 聴解 / Chōkai","Sesi 4 · 読解 / Dokkai"];
const SNx=()=>cur&&cur.bidang?["Bagian"]:SN,Lx=x=>cur&&cur.bidang?"Bagian "+(x+1):L0[x];
const app=document.getElementById("app");
const rt=document.documentElement;
function setTheme(t){window.kisiTemaSimpan?kisiTemaSimpan(t):(rt.dataset.theme=t)}
function flipTheme(e){const b=e&&e.currentTarget;const go=()=>{const dk=rt.dataset.theme?rt.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;setTheme(dk?"light":"dark")};window.kisiFlip?kisiFlip(b,go):go()}
/* tema awal: lindung.js (kisiTema) */
document.getElementById("thg").onclick=flipTheme;
const cnt=p=>(p.s||[]).reduce((a,b)=>a+(b?b.length:0),0);
let cur,set,name,S={};
/* akses yang dibeli akun ini (salinan dari server, diperbarui saat halaman dibuka) */
const esc2=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
document.addEventListener("click",e=>{const b=e.target.closest(".rv-lap-b,.rv-lap-k");if(!b)return;const w=b.closest(".rv-lap");if(!w)return;
 if(b.classList.contains("rv-lap-b")){w.querySelector(".rv-lap-f").hidden=false;b.hidden=true;w.querySelector("textarea").focus();return}
 const ta=w.querySelector("textarea"),m=w.querySelector(".rv-lap-m"),t=ta.value.trim();if(!t){ta.focus();return}
 b.disabled=true;const T=x=>window.KN?KN.t(x):x;
 kisiAkun.kirimSaran("Soal atau jawaban salah",("["+w.dataset.lap+"] "+t).slice(0,1000),null)
  .then(h=>{if(h==="ok"){ta.value="";w.querySelector(".rv-lap-f").hidden=true;m.classList.remove("bad");m.textContent=T("Terima kasih! Laporanmu sudah terkirim.")}
   else{m.classList.add("bad");m.textContent=T(h==="terlalu_sering"?"Sudah banyak kiriman dari perangkat ini. Coba lagi nanti.":"Laporan belum terkirim. Coba lagi.")}
   m.hidden=false;m.setAttribute("role","status");m.setAttribute("aria-live","polite");b.disabled=false})});
const OWN=()=>window.kisiAkun&&!window.KISI_PROTOTIPE?kisiAkun.aksesLokal():[];
/* Streak belajar (sama format dengan web/index.html, kunci localStorage kisi-streak dipakai bersama) */
function vkHariKe(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5)}
function streakCatat(){
 let s;try{s=JSON.parse(localStorage.getItem("kisi-streak"))||{hari:0,terakhir:0}}catch(e){s={hari:0,terakhir:0}}
 const h=vkHariKe();if(s.terakhir===h)return;
 s.hari=s.terakhir===h-1?(+s.hari||0)+1:1;s.terakhir=h;
 try{localStorage.setItem("kisi-streak",JSON.stringify(s))}catch(e){}
 if(window.kisiAkun&&!window.KISI_PROTOTIPE)kisiAkun.simpanStreak()
}
let RIW_LAST=null;   /* paket -> hasil terakhir (dari riwayat_sim), dimuat sekali */
function riwLoad(f){
 if(RIW_LAST||!window.kisiAkun||window.KISI_PROTOTIPE||!kisiAkun.punyaToken()||typeof kisiAkun.riwayat!=="function")return;
 RIW_LAST={};
 kisiAkun.riwayat().then(rows=>{RIW_LAST={};(rows||[]).forEach(r=>{if(!RIW_LAST[r.paket])RIW_LAST[r.paket]=r});if(!cur)home(f)}).catch(()=>{});
}
function home(f=""){
 clearInterval(S.tid);app.className="";
 riwLoad(f);
 app.innerHTML=`<div class="page-title"><span class="kicker">${BID?`SSW · <span lang="ja">${BN[1]}</span>`:`JFT-Basic A2 · <span lang="ja">模擬試験</span>`}</span>${BID?`<h1>Latihan ujian SSW ${BN[0]}</h1><p>Soal latihan orisinal · pembahasan bahasa Indonesia</p>`:DEMO?`<h1>Demo Simulasi JFT</h1><p>Versi singkat dengan sistem yang sama: 4 sesi · 15 menit · pembahasan dan terjemahan Indonesia</p>`:`<h1>Simulasi JFT-Basic A2</h1><p>4 sesi · 60 menit · pembahasan dan terjemahan Indonesia</p>`}</div>${(()=>{const v=loadSave(),e=v&&P.find(x=>x.n===v.p);return e&&e.demo&&DEMO?`<div class="rsm"><b>Simulasi ${v.p} belum selesai</b><small>Sesi ${v.x+1} · soal ${v.c+1}</small><div class="cb"><button class="btn" id="rs">Lanjutkan</button><button class="btn ghost" id="rd">Hapus</button></div></div>`:""})()}${BID&&P.some(p=>p.bidang===BID&&p.bahasa)?`<div class="bhs" role="group" aria-label="Bahasa soal"><button type="button" data-b="id" aria-pressed="${BHS==="id"}">Indonesia</button><button type="button" data-b="ja" aria-pressed="${BHS==="ja"}"><span lang="ja">日本語</span></button></div>`:""}${SEG[BID]?`<div class="bhs bgn" role="group" aria-label="Bagian latihan">${SEG[BID].map(([k,t])=>`<button type="button" data-g="${k}" aria-pressed="${BG===k}">${t}</button>`).join("")}</div>`:""}<h2 class="section-title">Pilih paket soal</h2><input id="s" aria-label="Cari nama paket" placeholder="Cari nama paket..." value="${f}"><div class="grid"></div>`;
 const g=app.querySelector(".grid");
 if(SEG[BID])app.querySelectorAll(".bgn button").forEach(x=>x.onclick=()=>{BG=x.dataset.g;try{localStorage.setItem("kisi-sim-bagian",BG)}catch(e){}home(f)});
 app.querySelectorAll(".bhs:not(.bgn) button").forEach(x=>x.onclick=()=>{BHS=x.dataset.b;try{localStorage.setItem("kisi-sim-bhs",BHS)}catch(e){}home(f)});
 if(BID&&BHS==="ja"&&P.some(p=>p.bidang===BID&&p.bahasa)){g.insertAdjacentHTML("beforebegin",`<div class="rsm" role="status"><b>Soal bahasa Jepang segera hadir</b><small>Sementara, pakai soal bahasa Indonesia.</small></div>`);g.remove();const si=document.getElementById("s");if(si)si.remove();return}
 P.forEach(p=>{if(p.bahasa&&p.bahasa!==BHS)return;if(!!p.demo!==DEMO||(BID?p.bidang!==BID:!!p.bidang)||(SEG[BID]&&(p.kat||"teori")!==BG)||!p.n.toLowerCase().includes(f.toLowerCase()))return;
  /* Simulasi lengkap berbayar (seperti SSW): paket tampil terkunci tapi bisa diklik. Yang gratis hanya Demo,
     untuk pengguna yang belum membeli akses atau paket apa pun. Cek pembeli dilakukan di server (Tahap 2). */
  const n=p.on?p.jumlah:0,paid=!p.demo&&!p.gratis&&!OWN().includes(p.bidang?"ssw:"+p.bidang:"jft"),b=document.createElement("button");b.className="pk"+(paid&&n?" locked":"");b.disabled=!n;
  const lr=RIW_LAST&&RIW_LAST[p.n]&&RIW_LAST[p.n].total?RIW_LAST[p.n]:null,st=!n?"":lr?`Hasil terakhir: ${lr.benar} dari ${lr.total} benar · ${Math.round(lr.benar/lr.total*100)>=80?"sudah 80%":"masih latihan"}`:(RIW_LAST?"Belum dicoba":"");
  b.innerHTML=`<span class="tag">${p.demo?"DEMO":p.bidang?"SSW":"JFT"}</span><b>${p.n}</b><small>${n?(p.demo||p.gratis||(p.bidang&&!paid)?n+" soal · "+MENIT(p)+" menit"+(p.gratis?" · Uji coba":""):n+" soal · Berbayar"):"Segera hadir"}</small>${st?`<small class="pk-st">${st}</small>`:""}`;
  b.onclick=()=>paid?locked(p):go(p);g.append(b)});
 if(SEG[BID]&&!g.children.length){const si=document.getElementById("s"),ht=app.querySelector("h2.section-title");if(si)si.remove();if(ht)ht.remove();g.insertAdjacentHTML("beforebegin",BG==="listening"?`<div class="rsm" role="status"><b>Soal listening segera hadir</b><small>Menunggu audio.</small></div>`:`<div class="rsm" role="status"><b>Paket segera hadir</b><small>Soal ${BG} menyusul.</small></div>`);g.remove();return}
 const rs=document.getElementById("rs");if(rs){rs.onclick=resume;document.getElementById("rd").onclick=()=>{clearSave();home()}}
 const s=document.getElementById("s");s.oninput=()=>{home(s.value);document.getElementById("s").focus()}
}
const DICT={"病院":"びょういん","銀行":"ぎんこう","公園":"こうえん","学校":"がっこう","行":"い","町":"まち","父":"ちち","買":"か","日本語":"にほんご","日本":"にほん","前":"まえ","今日":"きょう","試験":"しけん","勉強":"べんきょう","英語":"えいご","残念":"ざんねん","残業":"ざんぎょう","暑":"あつ","便利":"べんり","辛":"から","料理":"りょうり","右":"みぎ","持":"も","帰":"かえ","忘":"わす","熱":"ねつ","出":"だ","明日":"あした","田中":"たなか","教":"おし","覚":"おぼ","仕事":"しごと","日曜日":"にちようび","名前":"なまえ","意味":"いみ","生":"う","月":"がつ","風":"かぜ","雨":"あめ","雪":"ゆき","雷":"かみなり","車":"くるま","毎日":"まいにち","運転":"うんてん","運送":"うんそう","運動":"うんどう","来":"き","昨日":"きのう","頭":"あたま","読":"よ","参加":"さんか","大会":"たいかい","人":"ひと","入":"い","祭":"まつ","一緒":"いっしょ","写真":"しゃしん","元気":"げんき","山":"やま","週末":"しゅうまつ","消":"け","使":"つか","食":"た","朝":"あさ","安":"やす","見":"み","飲":"の","茶":"ちゃ","金":"かね","子":"こ","卒業":"そつぎょう","合格":"ごうかく","半":"はん","15分":"じゅうごふん","10分":"じゅっぷん","17分":"じゅうななふん","20分":"にじゅっぷん","30分":"さんじゅっぷん","歌手":"かしゅ","何分":"なんぷん","天気":"てんき","気持":"きも","服":"ふく","着":"き","終":"お","今度":"こんど","道":"みち","玄関":"げんかん","会社":"かいしゃ","工場":"こうじょう","医者":"いしゃ","相談":"そうだん","毎週":"まいしゅう","木曜日":"もくようび","目":"め","年":"ねん","年間":"ねんかん","平日":"へいじつ","土日祝":"どにちしゅく","十五分":"じゅうごふん","十七分":"じゅうななふん","二十分":"にじゅっぷん","三十分":"さんじゅっぷん","十分":"じゅっぷん","百八十円":"ひゃくはちじゅうえん","靴下":"くつした","旅行":"りょこう","防災訓練":"ぼうさいくんれん","肉":"にく","曜日":"ようび","友":"とも","週":"しゅう","休":"やす","日":"ひ","言葉":"ことば","売":"う","佐藤":"さとう","以上":"いじょう","一日":"いちにち","物":"もの","男":"おとこ","女":"おんな","皿":"さら","階":"かい","神奈川":"かながわ","観光":"かんこう","返":"かえ","受付":"うけつけ","係":"かかり","図書館":"としょかん","枚":"まい","薬":"くすり","青":"あお","白":"しろ","回":"かい","牛乳":"ぎゅうにゅう","冷蔵庫":"れいぞうこ","辞書":"じしょ","国":"くに","映画":"えいが","兄弟":"きょうだい","円":"えん","夏":"なつ","大阪":"おおさか","大丈夫":"だいじょうぶ","呼":"よ","土曜日":"どようび","駅":"えき","会":"あ","好":"す","今":"いま","度":"ど","作":"つく","私":"わたし","何":"なに","夜":"よる","寝":"ね","分":"わ","時":"じ","値段":"ねだん","一週間":"いっしゅうかん","本":"ほん","中":"なか","上":"うえ"};
const RE=new RegExp(Object.keys(DICT).sort((a,b)=>b.length-a.length).join("|"),"g");
const fmt=s=>String(Math.max(0,s)/60|0).padStart(2,"0")+":"+String(Math.max(0,s)%60).padStart(2,"0");
const num=h=>h.split(/(<[^>]+>)/).map((t,i)=>i%2?t:t.replace(/\d+/g,'<span class="nm">$&</span>')).join("");
const sp=h=>h.replace(/<br><span class="qq">/g,'<span class="qq">').replace(/<br>/g,'<i class="gp"></i>').replace(/(^|<i class="gp"><\/i>)([ABC])：/g,'$1<b class="spk">$2</b>：');
const BR=/([一-鿿々]+)\{([^{}]+)\}/g;
const dRE=t=>t.replace(RE,m=>`<ruby>${m}<rt>${DICT[m]}</rt></ruby>`);
const fg=(s,z)=>{s=sp(s);if(!(S.f||z))return num(s.replace(BR,"$1"));
 if(!s.includes("{"))return num(dRE(s));
 const p=s.split(BR);let out=dRE(p[0]);
 for(let i=1;i<p.length;i+=3)out+=`<ruby>${p[i]}<rt>${p[i+1]}</rt></ruby>`+dRE(p[i+2]||"");
 return num(out)};
const ex=v=>String(v||"").replace(/[<>&"]/g,"");
const qg=q=>q.g?`<figure class="qf"><img src="data/img/${ex(q.g)}" alt="${ex(q.ga)}" decoding="async">${q.gc?`<figcaption>${ex(q.gc)}</figcaption>`:""}</figure>`:"";
const qh=(q,z)=>qg(q)+(q.r?num(sp(q.q).replace(/「(.+?)」/,"<u>$1</u>")):fg(q.q,z));
/* data lembar hasil: diisi pengguna sendiri lewat "Lengkapi lembar hasil", disimpan di perangkat ini saja (kisi-lembar) */
const LK="kisi-lembar",ACCOUNT=Object.assign({nama:"",email:"",foto:"",negara:"",lahir:"",jk:"",lokasi:""},(()=>{try{return JSON.parse(localStorage.getItem(LK))||{}}catch(e){return{}}})());const ft=v=>String(v||"-").replace(/[<>&]/g,"");/* nanti diisi dari akun yang login */
async function go(p){if(!p.s){try{p=await loadPack(p)}catch(e){if(e&&e.message==="tidak_punya_akses"){locked(p);return}alertLoad();return}}cur=p;rules()}
function locked(p){
 const o=document.getElementById("paid");if(o)o.remove();
 app.querySelector(".page-title").insertAdjacentHTML("afterend",`<div class="rsm" id="paid" role="status">${p.bidang?`<b>Latihan ujian ini ada di Akses ${BN[0]}</b><small>Akses ${BN[0]} membuka semua paket ujian, modul, dan kuis istilah kerja. Sekali bayar, akses selamanya.</small><div class="cb"><a class="btn" href="../#p">Lihat paket</a></div>`:`<b>Paket ${p.n} berbayar</b><small>Simulasi lengkap ada di Akses JFT-Basic A2: Rp35.000, sekali bayar, akses selamanya. Coba Demo gratis dulu.</small><div class="cb"><a class="btn" href="?d">Coba Demo</a><a class="btn ghost" href="../#p">Lihat paket</a></div>`}</div>`);
 document.getElementById("paid").scrollIntoView({behavior:"smooth",block:"center"})}
function alertLoad(){app.insertAdjacentHTML("afterbegin",`<div class="rsm"><b>Paket soal belum bisa dimuat</b><small>Cek internetmu, lalu muat ulang.</small></div>`)}
function rules(){
 clearInterval(S.tid);app.className="";
 app.innerHTML=`<div class="top"><button class="btn ghost" id="bk" aria-label="Kembali">←</button><h2 style="margin:0">${cur.bidang?"":"JFT - "}${cur.n}</h2></div><div class="card"><b>Aturan ujian</b><ul class="ru">${cur.bidang?`<li>Waktu ${MENIT(cur)} menit.</li><li>Jawaban boleh ditinjau selama waktu masih ada.</li><li>Struktur sesi dan waktu masih sementara. Belum mengikuti aturan resmi.</li>`:`<li>Tanpa ujian berbicara dan menulis.</li><li>Waktu ${MENIT(cur)} menit untuk semua sesi.</li><li>Jawaban boleh ditinjau selama masih di sesi yang sama.</li><li>Sesi yang sudah ditinggalkan tidak bisa dibuka lagi.</li><li>Di Chōkai, soal yang sudah lewat tidak bisa dibuka lagi. Audio bisa diputar 2× per soal.</li>`}</ul><p class="sm">${cur.s.length} sesi · ${cnt(cur)} soal · ${MENIT(cur)} menit</p><button class="btn" id="go">Mulai ujian</button></div>`;
 document.getElementById("bk").onclick=()=>home();
 document.getElementById("go").onclick=begin
}
function begin(){S={f:0,t:0,pl:{},R:[],perm:cur.s.map(d=>d.map(q=>q.k?[...Array(q.o.length).keys()]:shuf(q.o.length))),t0:Date.now(),no:"KSN-"+new Date().getFullYear()+"-"+(10000+Math.floor(Math.random()*90000))};S.end=S.t0+MENIT(cur)*60000;S.sets=build(S.perm);openSess(0)}
const KEY="kn-sim";
const loadSave=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({pl:S.pl,p:cur.n,perm:S.perm,x:S.x,c:S.c,a:S.a,g:S.g,R:S.R,end:S.end,t0:S.t0,no:S.no,f:S.f,t:S.t}))}catch(e){}};
const clearSave=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
const shuf=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const build=perm=>cur.s.map((d,x)=>d.map((q,i)=>{const o=perm[x][i];return Object.assign({},q,{o:o.map(k=>q.o[k]),a:o.indexOf(q.a)})}));
function runTimer(){
 clearInterval(S.tid);
 S.tid=setInterval(()=>{S.secs=Math.ceil((S.end-Date.now())/1000);const e=document.getElementById("tm");if(e)e.textContent=fmt(S.secs);if(S.secs<=0)timeUp()},1000)
}
function openSess(x){
 clearInterval(S.tid);auStop();S.x=x;S.c=0;S.a=[];S.g=[];set=S.sets[x];name=cur.n;S.secs=Math.ceil((S.end-Date.now())/1000);
 runTimer();exam()
}
async function resume(){
 const d=loadSave();if(!d)return;const e=P.find(p=>p.n===d.p);if(!e||!e.file){clearSave();return}
 try{cur=await loadPack(e)}catch(x){alertLoad();return}
 S={f:d.f,t:d.t,pl:d.pl||{},R:d.R||[],t0:d.t0,no:d.no,perm:d.perm,end:d.end,x:d.x,c:d.c,a:d.a||[],g:d.g||[]};
 S.sets=build(S.perm);set=S.sets[S.x];name=cur.n;S.secs=Math.ceil((S.end-Date.now())/1000);
 if(S.secs<=0){timeUp();return}
 runTimer();exam()
}
function timeUp(){
 clearInterval(S.tid);auStop();document.querySelectorAll(".ov").forEach(e=>e.remove());
 S.R[S.x]=S.a.slice();for(let x=S.x+1;x<cur.s.length;x++)S.R[x]=[];res()
}
function finishSess(){
 clearInterval(S.tid);auStop();document.querySelectorAll(".ov").forEach(e=>e.remove());
 S.R[S.x]=S.a.slice();
 if(S.x<cur.s.length-1)openSess(S.x+1);else res()
}
const PLMAX=2;let AU={on:0,ps:0,iv:null,a:null,p:0};
const auStop=()=>{clearInterval(AU.iv);if(AU.a){try{AU.a.pause()}catch(e){}}AU={on:0,ps:0,iv:null,a:null,p:0}};
const PLAY_SVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';
const PAUSE_SVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
function auUI(q){const g=i=>document.getElementById(i);if(!g("pb"))return;const u=S.pl[S.x+"_"+S.c]||0,on=AU.on,ps=AU.ps;
 g("pn").textContent=u+"/"+PLMAX;g("pb").disabled=!on&&!ps&&u>=PLMAX;g("pi").style.width=(on||ps?AU.p:0)+"%";g("pb").classList.toggle("pl",!!on);
 g("pb").innerHTML=on?PAUSE_SVG:PLAY_SVG;g("pb").setAttribute("aria-label",on?"Jeda audio":"Putar audio");
 g("pm").textContent=on?"Sedang memutar…":ps?"Dijeda":u>=PLMAX?"Kesempatan putar habis":"Tekan ▶ (maks. "+PLMAX+"× per soal)"+(q.au?"":" · audio contoh, rekaman menyusul")}
function auToggle(q){
 if(AU.on){clearInterval(AU.iv);if(AU.a){try{AU.a.pause()}catch(e){}}AU.on=0;AU.ps=1;auUI(q);return}
 const end=()=>{auStop();auUI(q)};
 if(AU.ps){AU.on=1;AU.ps=0;
  if(AU.a)AU.a.play().catch(end);
  else{const t0=Date.now()-AU.p*60;AU.iv=setInterval(()=>{AU.p=Math.min(100,(Date.now()-t0)/60);if(AU.p>=100)end();else auUI(q)},100)}
  auUI(q);return}
 const k=S.x+"_"+S.c;if((S.pl[k]||0)>=PLMAX)return;S.pl[k]=(S.pl[k]||0)+1;save();
 AU.on=1;AU.ps=0;AU.p=0;
 if(q.au){const a=new Audio(q.au);AU.a=a;a.ontimeupdate=()=>{if(a.duration){AU.p=a.currentTime/a.duration*100;auUI(q)}};a.onended=end;a.onerror=end;a.play().catch(end)}
 else{const t0=Date.now();AU.iv=setInterval(()=>{AU.p=Math.min(100,(Date.now()-t0)/60);if(AU.p>=100)end();else auUI(q)},100)}
 auUI(q)}
function exam(){
 const q=set[S.c],T=set.length,lst=!cur.bidang&&S.x===2,last=S.c===T-1,fin=S.x===cur.s.length-1;
 app.className="ex";save();
 app.innerHTML=`<div class="hd"><div>Soal: ${S.c+1}/${T}<br>Sesi ${S.x+1}/${cur.s.length} · ${SNx()[S.x]||SNx()[0]}</div><div class="tm">Sisa waktu<b id="tm">${fmt(S.secs)}</b></div><div class="hdr"><button type="button" class="kc" id="kcb" aria-label="Kalkulator" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg></button><button class="fin" id="fin">${fin?"Selesai":"Sesi ›"}</button></div></div><div class="tt">Tes: ${name}</div><div class="card"><div class="qb">${qh(q)}</div>${lst?`<div class="au"><button class="pb" id="pb" aria-label="Putar audio"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg></button><div class="pt"><i id="pi"></i></div><span class="pn" id="pn">0/2</span></div><small class="pm" id="pm"></small>`:""}${S.t?`<div class="trb">${q.t}</div>`:""}${lst?`<div class="trb">Sesi listening: tidak bisa kembali ke soal sebelumnya.</div>`:""}<div id="os"></div><div class="wm">© KISI NIHON${ACCOUNT.email?" · "+String(ACCOUNT.email).replace(/[<>&]/g,""):""}</div></div><div class="ft"><div class="fi"><button class="ib" id="gr" aria-label="Daftar soal" ${lst?"disabled":""}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg></button><button class="ib" id="bf" aria-pressed="${!!S.f}" ${q.r?"disabled":""} title="Furigana">ふ</button><button class="ib" id="bt" aria-pressed="${!!S.t}" title="Terjemahan">ID</button><button class="ib" id="th" aria-label="Mode gelap atau terang" title="Gelap / terang"><svg class="th-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="th-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><span class="sp"></span><button class="ib ${S.g[S.c]?"fl":""}" id="fl" aria-label="Tandai soal" ${lst?"disabled":""}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v18"/><path d="M5 4h13l-3 4 3 4H5"/></svg></button><button class="nb g" id="bk" aria-label="Sebelumnya" ${S.c&&!lst?"":"disabled"}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button class="nb${last?" w":""}" id="nx" aria-label="Berikutnya">${last?(fin?"Selesai":"Sesi ›"):'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'}</button></div></div>`;
 const os=document.getElementById("os"),$=i=>document.getElementById(i);
 q.o.forEach((o,n)=>{const b=document.createElement("button");b.className="op"+(S.a[S.c]===n?" on":"");b.innerHTML=`<span class="ci">${"ABCD"[n]}</span><span>${q.r?num(o):fg(o)}</span>`;b.onclick=()=>{S.a[S.c]=n;if(lst){save();os.querySelectorAll(".op").forEach((e,i)=>e.classList.toggle("on",i===n))}else exam()};os.append(b)});
 if(lst){$("pb").onclick=()=>auToggle(q);auUI(q)}
 $("fin").onclick=confirmSess;$("gr").onclick=drawer;
 $("bf").onclick=()=>{S.f=!S.f;exam()};$("bt").onclick=()=>{S.t=!S.t;exam()};
 $("th").onclick=flipTheme;
 $("fl").onclick=()=>{S.g[S.c]=!S.g[S.c];exam()};
 $("bk").onclick=()=>{auStop();S.c--;exam()};
 $("nx").onclick=()=>{if(last)confirmSess();else{auStop();S.c++;exam()}};
 scrollTo(0,0)
}
function drawer(){
 const o=document.createElement("div");o.className="ov";
 const rail=S.sets.map((d,x)=>{
  const n=d.length,dn=x<S.x?(S.R[x]||[]).filter(v=>v!=null).length:x===S.x?S.a.filter(v=>v!=null).length:0,h=34;
  return `<div class="rl lk${x===S.x?" on":""}"><span>${SNx()[x]||SNx()[0]}</span><i style="height:${h}px"><b style="height:${dn/n*100}%"></b></i></div>`}).join("");
 o.innerHTML=`<div class="dw"><div class="rail">${rail}</div><div class="dr">${set.map((_,x)=>`<button class="nn${S.a[x]!=null?" d":""}${x===S.c?" c":""}${S.g[x]?" f":""}" data-x="${x}">${x+1}</button>`).join("")}</div></div>`;
 o.onclick=e=>{const b=e.target.closest("[data-x]");if(b)S.c=+b.dataset.x;o.remove();if(b)exam()};
 document.body.append(o)
}
function confirmSess(){
 const fin=S.x===cur.s.length-1,left=set.filter((_,x)=>S.a[x]==null).length,o=document.createElement("div");o.className="ov";
 const info=`Terjawab ${set.length-left}/${set.length}${left?` · ${left} kosong`:""}`;
 const warn=fin?"Jawaban tidak bisa diubah lagi.":`Sesi ${S.x+1} tidak bisa dibuka lagi.`;
 o.innerHTML=`<div class="md" role="dialog" aria-modal="true"><p><b>${fin?"Selesaikan ujian?":`Pindah ke Sesi ${S.x+2}?`}</b></p><p class="cf">${info}<br>${warn}</p><div class="cb"><button class="btn ghost" id="n1">Tinjau lagi</button><button class="btn" id="y1">${fin?"Selesaikan":"Pindah"}</button></div></div>`;
 document.body.append(o);o.querySelector("#n1").onclick=()=>o.remove();o.querySelector("#y1").onclick=finishSess;
 o.onclick=e=>{if(e.target===o)o.remove()};o.onkeydown=e=>{if(e.key==="Escape")o.remove();else if(e.key==="Tab"){e.preventDefault();const a=o.querySelector("#n1"),b=o.querySelector("#y1");(document.activeElement===a?b:a).focus()}};
 o.querySelector("#n1").focus({preventScroll:true})
}
const SJ=[["文字と語彙","Script and Vocabulary"],["会話と表現","Conversation and Expression"],["聴解","Listening Comprehension"],["読解","Reading Comprehension"]];
/* paket berbayar dari server: soal datang tanpa kunci; kunci dan pembahasan diminta sekali setelah ujian selesai, lalu hasil dihitung seperti biasa */
function res(){if(cur&&cur.srv&&!cur.kunci){resKunci();return}res0()}
async function resKunci(){
 clearInterval(S.tid);app.className="";document.querySelectorAll(".ov").forEach(e=>e.remove());
 app.innerHTML=`<div class="rsm" role="status"><b>Memeriksa jawabanmu...</b></div>`;
 try{
  const jw=S.R.map(r=>(r||[]).map(v=>v==null?-1:v)),k=await kisiAkun.kunci(cur.paket,jw.length?jw:[[]]);
  cur.s.forEach((d,x)=>d.forEach((q,i)=>{q.a=k.a[x][i];q.e=k.e[x][i]}));cur.kunci=1;S.sets=build(S.perm);res0()
 }catch(e){
  const t=e&&e.message==="terlalu_sering"?"Kunci paket ini sudah kamu buka 3 kali dalam 12 jam. Coba lagi nanti.":"Cek internetmu, lalu coba lagi.";
  app.innerHTML=`<div class="rsm"><b>Jawabanmu belum bisa diperiksa</b><small>${t}</small><div class="cb"><button class="btn" id="kc">Coba lagi</button><button class="btn ghost" id="kh">Kembali ke daftar</button></div></div>`;
  document.getElementById("kc").onclick=resKunci;document.getElementById("kh").onclick=()=>home()
 }
}
function res0(){
 clearInterval(S.tid);clearSave();app.className="";document.querySelectorAll(".ov").forEach(e=>e.remove());
 let ok=0,tot=0,kor="";const bars=[];let wTot=0,wGot=0,wOk=true;
 let katOk=true,tOk=0,tTot=0,pOk=0,pTot=0;
 S.sets.forEach((d,x)=>{
  const A=S.R[x]||[];let so=0;
  d.forEach((q,i)=>{if(typeof q.w!=="number"){wOk=false;return}wTot+=q.w;if(A[i]===q.a)wGot+=q.w});
  d.forEach((q,i)=>{if(q.kat!=="teori"&&q.kat!=="praktik"){katOk=false;return}const benar=A[i]===q.a;if(q.kat==="teori"){tTot++;if(benar)tOk++}else{pTot++;if(benar)pOk++}});
  const items=d.map((q,i)=>{const v=A[i],s=v==null?2:v===q.a?1:0;if(s==1)so++;
   const st=s==1?["ok","✓","Benar"]:s==0?["bad","✗","Salah"]:["none","–","Tidak dijawab"];
   const raw=q.q.includes('<span class="qq">')?q.q.split('<span class="qq">')[1]:q.q;
   const peek=raw.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
   const opt=k=>`<span class="ci">${"ABCD"[k]}</span><span class="rv-t" lang="ja">${q.r?num(q.o[k]):fg(q.o[k],1)}</span>`;
   const ans=s==1
    ?`<div class="rv-a good"><dt>Jawaban kamu · benar</dt><dd>${opt(v)}</dd></div>`
    :`<div class="rv-a ${s==0?"bad":"none"}"><dt>Jawaban kamu</dt><dd>${s==2?'<span class="rv-t">Tidak dijawab</span>':opt(v)}</dd></div><div class="rv-a good"><dt>Jawaban benar</dt><dd>${opt(q.a)}</dd></div>`;
   return `<details class="rv s-${st[0]}"><summary><span class="rv-no">${i+1}</span><span class="rv-st ${st[0]}"><b aria-hidden="true">${st[1]}</b>${st[2]}</span><span class="rv-peek" lang="ja">${peek}</span></summary>`
    +`<div class="rv-body"><div class="rv-q" lang="ja">${qh(q,1)}</div>`
    +(q.t?`<section class="rv-sec rv-gloss"><h4>${q.r?"Petunjuk dan arti":"Terjemahan"}</h4><p>${q.t}</p></section>`:"")
    +`<dl class="rv-ans">${ans}</dl>`
    +`<section class="rv-sec"><h4>Pembahasan</h4><p>${q.e}</p></section>`
    +(q.b?`<section class="rv-sec rv-bp"><h4>Tata bahasa · <span lang="ja">文法</span></h4><p>${q.b}</p></section>`:"")
    +`<div class="rv-lap" data-lap="${esc2(cur.n)} · ${Lx(x)} · no.${i+1} — ${esc2(peek.slice(0,60))}"><button type="button" class="rv-lap-b">Laporkan soal ini</button><div class="rv-lap-f" hidden><textarea maxlength="800" rows="3" aria-label="Apa yang salah?" placeholder="Apa yang salah?"></textarea><button type="button" class="btn rv-lap-k">Kirim</button></div><p class="rv-lap-m" role="status" hidden></p></div>`
    +`</div></details>`}).join("");
  ok+=so;tot+=d.length;bars.push(Math.round(so/d.length*100));
  kor+=`<details class="rg"><summary><span class="rg-n">${Lx(x)}</span><span class="rg-s">${so}/${d.length} benar</span></summary><div class="rg-list">${items}</div></details>`});
 S.kor=kor;
 let un=0;S.sets.forEach((d,x)=>d.forEach((q,i)=>{if((S.R[x]||[])[i]==null)un++}));
 const pct=Math.round(ok/tot*100),ng=tot-ok-un,
 
  el=Math.max(0,Math.round((Date.now()-S.t0)/1000)),tm=String(el/60|0).padStart(2,"0")+":"+String(el%60).padStart(2,"0"),
  dt=new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"});
 /* simpan skor ke akun sekali per percobaan (nomor pendaftaran unik; server mengabaikan kiriman ganda) */
 if(!S.sv&&window.kisiAkun&&!window.KISI_PROTOTIPE){S.sv=1;kisiAkun.simpanSim({nomor:S.no,paket:String(cur.n).slice(0,60),demo:!!cur.demo,benar:ok,total:tot,bagian:bars,detik:el})}
 streakCatat();
 const ph=ACCOUNT.foto?`<img src="${String(ACCOUNT.foto).replace(/"/g,"")}" alt="Profile photo">`:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-label="Profile photo"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>`;
 const lahir=v=>v?new Date(v+"T00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"}):"-";
 const pfH=()=>`<div class="ph">${ph}</div><dl class="ci2">${[["受験番号","Registration number",S.no],["氏名","Name",ft(ACCOUNT.nama).toUpperCase()],["国籍","Nationality",ft(ACCOUNT.negara)],["生年月日","Date of birth",lahir(ACCOUNT.lahir)],["性別","Sex",{L:"Male",P:"Female"}[ACCOUNT.jk]||"-"],["受験地","Test location",ft(ACCOUNT.lokasi)],["受験日","Test date",dt],["所要時間","Time taken",tm]].map(r=>`<div><dt><b>${r[0]}</b><small>${r[1]}</small></dt><dd>${r[2]}</dd></div>`).join("")}</dl>`;
 /* Kelulusan (dipakai baris LULUS dan stempel 合格; 12 Des 2026, permintaan pemilik). Ambang dari sumber resmi:
    koukuu/jidousha: teori dan praktik masing-masing (ambang pemilik, lihat CLAUDE.md);
    kaigo 60% total (MHLW, 介護技能評価試験); inshoku 65% total 学科+実技 (MAFF/OTAFF);
    JFT 200/250 = 80% (Japan Foundation; skor resmi berskala, di sini didekati dengan persen benar).
    nogyo: ambang ditetapkan 全国農業会議所 dan tidak diumumkan, jadi tanpa stempel. */
 const PISAH={koukuu:[65,65],jidousha:[65,60]},TOTAL=cur.bidang?({kaigo:60,inshoku:65})[cur.bidang]:80,
  totPct=(wOk&&wTot>0?wGot/wTot:ok/tot)*100;   /* tanpa pembulatan: 64,6% tidak lulus */
 const lls=katOk&&tTot>0&&pTot>0?(()=>{const tp=Math.round(tOk/tTot*100),pp=Math.round(pOk/pTot*100),ps=PISAH[BID];
  if(ps)return{tp,pp,syarat:`${ps[0]}%/${ps[1]}%`,lulus:tp>=ps[0]&&pp>=ps[1]};
  if(TOTAL)return{tp,pp,syarat:`total ${TOTAL}%`,lulus:totPct>=TOTAL};
  return{tp,pp,syarat:"65%/65%",lulus:tp>=65&&pp>=65}})():null;
 const lulus=lls?lls.lulus:!!TOTAL&&totPct>=TOTAL;
 app.innerHTML=`<article class="cert"><div class="ch"><div><b class="lg">KISI NIHON</b><small>日本語学習・試験対策</small></div><span class="bd">LEARN • PRACTICE • ACHIEVE</span></div>
 <div class="ct">${lulus?`<div class="hk-res" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><filter id="hk-ink-r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3.2"/></filter></defs><g filter="url(#hk-ink-r)"><rect x="9" y="9" width="102" height="102" rx="14" fill="none" stroke="currentColor" stroke-width="6"/><rect x="19" y="19" width="82" height="82" rx="7" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="56" text-anchor="middle" font-size="35" font-weight="800">合</text><text x="60" y="93" text-anchor="middle" font-size="35" font-weight="800">格</text></g></svg></div>`:""}<b>練習結果通知書</b><small>Practice Test Result · ${cur.bidang?"SSW "+BN[2]:"JFT-Basic A2"}</small></div>
 <div class="pf">${pfH()}</div>
 <section class="sc"><dl class="r3"><div><dt><b>正答数:</b><small>Correct answers</small></dt><dd class="big2">${ok}<span class="of"> / ${tot}</span></dd></div><div><dt><b>正答率:</b><small>Practice score</small></dt><dd class="big2 lv">${pct}%</dd></div><div><dt><b>誤答:</b><small>Incorrect</small></dt><dd>${ng}</dd></div><div><dt><b>無回答:</b><small>Unanswered</small></dt><dd>${un}</dd></div></dl>
 <div class="pbar" role="img" aria-label="Practice score ${pct}%"><i style="width:${pct}%"></i></div>
 ${wOk&&wTot>0?`<p class="wscore"><b>${Math.round(wGot*10)/10} / ${Math.round(wTot)} poin</b> <small>— bukan skor resmi</small></p>`:""}
 ${lls?`<p class="wscore ${lulus?"pass":"fail"}"><b>Teori ${lls.tp}% · Praktik ${lls.pp}% · ${lulus?"LULUS":"TIDAK LULUS"}</b> <small>(syarat ${lls.syarat}) — bukan kelulusan resmi SSW</small></p>`:""}
 <b class="sh">セクション毎の正答率 · Percentage of correct answers per section</b>
 ${bars.map((v,x)=>`<div class="sb"><div class="sl"><b>${cur.bidang?"Bagian "+(x+1):SJ[x][0]}</b><small>${cur.bidang?"Section "+(x+1):SJ[x][1]}</small></div><div class="tr"><i style="width:${v}%"></i></div><span class="pc">${v}%</span></div>`).join("")}</section></article>
 <div id="lkw"></div>
 <div class="acts"><button class="btn" id="rv">Tinjau jawaban</button><button class="btn ghost" id="png">Simpan hasil</button></div>`;
 window.onresize=fitCertDebounce;fitCert();
 document.getElementById("rv").onclick=review;
 /* lembar hasil bisa diisi dan diubah di sini juga, bukan cuma dari Ubah profil (2 Des 2026, permintaan pemilik) */
 const kosong=()=>["nama","negara","lahir","jk","lokasi"].some(k=>!ACCOUNT[k]);
 const paintLk=()=>{const w=document.getElementById("lkw");if(!w)return;
  w.innerHTML=`<div class="lk"><p>${kosong()?"Beberapa kolom lembar hasilmu masih kosong.":"Lembar hasilmu sudah lengkap."}</p><button type="button" class="btn ghost" id="lkb">${kosong()?"Lengkapi lembar hasil":"Ubah lembar hasil"}</button></div>`;
  const b=document.getElementById("lkb");if(b)b.onclick=openLk};
 const openLk=()=>{const o=document.createElement("div");o.className="ov";
  o.innerHTML=`<form class="md lkf" role="dialog" aria-modal="true" aria-labelledby="lkt"><p><b id="lkt">Lengkapi lembar hasil</b></p><p class="cf">Opsional. Disimpan di perangkat ini dan, saat kamu masuk, di akunmu dalam bentuk terenkripsi.</p>
  <label for="lk-nama">Nama sesuai paspor</label><input id="lk-nama" maxlength="60" autocomplete="name">
  <label for="lk-negara">Kewarganegaraan</label><input id="lk-negara" maxlength="40" autocomplete="country-name" placeholder="Contoh: Indonesia">
  <label for="lk-lahir">Tanggal lahir</label><input id="lk-lahir" type="date" min="1940-01-01" max="${new Date().toISOString().slice(0,10)}">
  <label for="lk-jk">Jenis kelamin</label><select id="lk-jk"><option value="">Pilih</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></select>
  <label for="lk-lokasi">Lokasi ujian</label><input id="lk-lokasi" maxlength="40" placeholder="Contoh: Jakarta">
  <div class="cb"><button type="button" class="btn ghost" id="lk-no">Batal</button><button type="submit" class="btn" id="lk-ok">Simpan</button></div></form>`;
  document.body.append(o);const f=o.querySelector("form"),F=["nama","negara","lahir","jk","lokasi"];
  F.forEach(k=>{f.querySelector("#lk-"+k).value=ACCOUNT[k]||""});
  const close=()=>{o.remove();const b=document.getElementById("lkb");if(b)b.focus()};
  o.querySelector("#lk-no").onclick=close;o.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  f.onsubmit=e=>{e.preventDefault();const d={};F.forEach(k=>{const v=f.querySelector("#lk-"+k).value.trim();ACCOUNT[k]=v;if(v)d[k]=v});
   try{Object.keys(d).length?localStorage.setItem(LK,JSON.stringify(d)):localStorage.removeItem(LK)}catch(x){}
   if(window.kisiAkun)kisiAkun.simpanLembar();
   const pf=document.querySelector(".cert .pf");if(pf)pf.innerHTML=pfH();o.remove();paintLk();fitCert();
   const nb=document.getElementById("lkb");if(nb){const t=nb.textContent;nb.textContent="Tersimpan!";nb.setAttribute("role","status");setTimeout(()=>{nb.textContent=t},1800)}};
  f.querySelector("#lk-nama").focus()};
 paintLk();
 (()=>{const pb=document.getElementById("png");
  pb.onclick=async()=>{const t=pb.textContent,msg=m=>{pb.textContent=m;setTimeout(()=>pb.textContent=t,2500)};
   pb.disabled=true;pb.textContent="Menyimpan…";
   /* html2canvas (±46 KB) baru dimuat saat tombol ini ditekan, dari server sendiri (bukan CDN) */
   try{await new Promise((ok,no)=>{if(window.html2canvas)return ok();const s=document.createElement("script");s.src="../assets/vendor/html2canvas.min.js";s.onload=ok;s.onerror=no;document.head.append(s)})}
   catch(e){pb.disabled=false;msg("Belum tersimpan. Cek internetmu.");return}
   try{const c=await html2canvas(document.querySelector(".cert"),{scale:2,useCORS:true,backgroundColor:getComputedStyle(document.querySelector(".cert")).backgroundColor,onclone:d=>{const e=d.querySelector(".cert"),hk=d.querySelector(".hk-res");if(hk)hk.style.animation="none";e.style.zoom=1;e.style.borderRadius="0";e.style.border="0";e.style.boxShadow="none"}});
    const bl=await new Promise(r=>c.toBlob(r,"image/png"));
    if(!bl)throw new Error("toBlob");
    const u=URL.createObjectURL(bl),a=document.createElement("a");
    a.href=u;a.download="hasil-"+S.no+".png";document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(u),4000);pb.textContent=t}
   catch(x){msg(x&&x.message==="toBlob"?"Gambar belum jadi. Coba lagi.":"Belum tersimpan. Coba lagi.")}
   pb.disabled=false}})();
 scrollTo(0,0)
}
let fitCertH=0;
function fitCert(){const c=document.querySelector(".cert");if(!c)return;fitCertH=innerHeight;c.style.zoom=1;if(innerWidth>639)return;c.style.zoom=Math.min(1,Math.max(.8,(innerHeight-96)/c.offsetHeight))}
/* HP: alamat bar nongol/sembunyi saat scroll juga memicu "resize", bikin kartu hasil kelihatan berubah
   ukuran terus. Abaikan perubahan kecil (<80px, khas alamat bar), hanya hitung ulang saat beneran diputar. */
function fitCertDebounce(){if(Math.abs(innerHeight-fitCertH)>80)fitCert()}
function review(){
 app.innerHTML=`<div class="top"><button class="btn ghost" id="bk" aria-label="Kembali ke hasil">←</button><h2 style="margin:0">Tinjau jawaban</h2><button class="btn ghost" id="hm" aria-label="Pilih paket soal" title="Pilih paket soal" style="margin-left:auto;width:var(--tap);height:var(--tap);padding:0;display:inline-flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg></button></div>${(()=>{const n=misses().length;return n?`<button type="button" class="btn fx-start" id="fx">Pelajari ${n} soal yang salah, satu per satu</button>`:""})()}<div class="rv-filter" role="group" aria-label="Tampilkan"><button type="button" class="on" data-f="all" aria-pressed="true">Semua soal</button><button type="button" data-f="miss" aria-pressed="false">Salah & kosong saja</button></div><div id="rvl">${S.kor}</div><div class="acts"><button class="btn" id="r">Ulangi</button><button class="btn ghost" id="h">Pilih paket soal</button></div>`;
 document.getElementById("bk").onclick=res2;document.getElementById("r").onclick=()=>go(cur);document.getElementById("h").onclick=()=>home();document.getElementById("hm").onclick=()=>home();
 const fx=document.getElementById("fx");if(fx)fx.onclick=()=>focus(misses());
 document.querySelectorAll(".rv-filter button").forEach(b=>b.onclick=()=>{const m=b.dataset.f==="miss";document.getElementById("rvl").classList.toggle("miss",m);document.querySelectorAll(".rv-filter button").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})});
 scrollTo(0,0)
}
/* ---------- Mode fokus: pelajari soal yang salah satu per satu ----------
   1. Coba jawab lagi (latihan mengingat) sebelum melihat pembahasan.
   2. Lihat alasan: jawaban benar, jawaban sebelumnya, pembahasan, tata bahasa.
   3. "Masih bingung" = soal diulang di akhir antrean; "Paham" = selesai. */
function misses(){const M=[];S.sets.forEach((d,x)=>{const A=S.R[x]||[];d.forEach((q,i)=>{const v=A[i];if(v!==q.a)M.push({q,x,i,v:v==null?null:v})})});return M}
function focus(queue,st){
 st=st||{ok:0,again:0,total:queue.length};
 if(!queue.length){
  app.innerHTML=`<div class="fx"><article class="fx-card fx-end"><p class="fx-step">Selesai</p><h2>Semua soal yang salah sudah kamu pelajari</h2><p class="sm">${st.ok} soal dipahami${st.again?` · ${st.again} kali diulang karena masih bingung`:""}.</p><div class="acts"><button class="btn" id="fxr">Ulangi dari awal</button><button class="btn ghost" id="fxb">Kembali ke tinjau jawaban</button></div></article></div>`;
  document.getElementById("fxr").onclick=()=>focus(misses());document.getElementById("fxb").onclick=review;scrollTo(0,0);return}
 const it=queue[0],q=it.q,pct=Math.round(st.ok/st.total*100);
 app.innerHTML=`<div class="fx"><div class="fx-top"><button class="btn ghost fx-x" id="fxx" aria-label="Tutup, kembali ke tinjau jawaban"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="fx-prog"><span>${st.ok} dari ${st.total} dipahami · ${Lx(it.x).split(" · ")[0]}, soal ${it.i+1}</span><div class="fx-bar"><i style="width:${pct}%"></i></div></div></div>
 <article class="fx-card"><p class="fx-step" id="fxs">Langkah 1 dari 2 · Coba jawab lagi tanpa melihat pembahasan</p>
 <div class="rv-q" lang="ja">${qh(q,1)}</div>
 ${q.t?`<details class="fx-tr"><summary>Lihat ${q.r?"petunjuk dan arti":"terjemahan"}</summary><p>${q.t}</p></details>`:""}
 <div class="fx-opts" role="group" aria-label="Pilihan jawaban">${q.o.map((o,k)=>`<button type="button" class="op" data-k="${k}"><span class="ci">${"ABCD"[k]}</span><span lang="ja">${q.r?num(o):fg(o,1)}</span></button>`).join("")}</div>
 <div id="fxfb" aria-live="polite"></div></article></div>`;
 document.getElementById("fxx").onclick=review;
 const btns=[...document.querySelectorAll(".fx-opts .op")];
 btns.forEach(b=>b.onclick=()=>{
  const k=+b.dataset.k,ok=k===q.a;
  btns.forEach(x=>{x.disabled=true;const kk=+x.dataset.k;if(kk===q.a)x.classList.add("ok");else if(kk===k)x.classList.add("bad")});
  document.getElementById("fxs").textContent="Langkah 2 dari 2 · Pahami alasannya";
  const prev=it.v==null?"Saat ujian soal ini tidak kamu jawab.":`Saat ujian kamu memilih <b>${"ABCD"[it.v]}. <span lang="ja">${q.r?num(q.o[it.v]):fg(q.o[it.v],1)}</span></b>.`;
  document.getElementById("fxfb").innerHTML=`<div class="fx-res ${ok?"good":"bad"}"><b>${ok?"✓ Benar, kali ini kamu ingat.":`✗ Belum tepat. Jawaban benar: ${"ABCD"[q.a]}.`}</b><p>${prev}</p></div>
  <section class="rv-sec"><h4>Pembahasan</h4><p>${q.e}</p></section>
  ${q.b?`<section class="rv-sec rv-bp"><h4>Tata bahasa · <span lang="ja">文法</span></h4><p>${q.b}</p></section>`:""}
  <div class="fx-next"><button class="btn ghost" id="fxa">Masih bingung, ulangi nanti</button><button class="btn" id="fxo">Paham, lanjut →</button></div>`;
  const tr=document.querySelector(".fx-tr");if(tr)tr.open=true;
  document.getElementById("fxo").onclick=()=>{st.ok++;focus(queue.slice(1),st)};
  document.getElementById("fxa").onclick=()=>{st.again++;focus(queue.slice(1).concat([it]),st)};
  document.getElementById("fxfb").scrollIntoView({behavior:"smooth",block:"start"});
 });
 scrollTo(0,0)
}
const res2=()=>{const R=S.R,k=S.kor;res0();S.R=R;S.kor=k};
/* gerbang akun (prototipe, sama dengan halaman utama): tanpa tanda sesi, arahkan ke Daftar */
const AKUN=window.kisiSesi?(window.KISI_PROTOTIPE||kisiAkun.punyaToken())&&kisiSesi.ok():true;   /* tanda masuk 7 hari, lihat lindung.js */
if(!AKUN){try{sessionStorage.setItem("kisi-tujuan","x/"+location.search)}catch(e){}location.replace("../#l")}   /* setelah masuk, langsung kembali ke Simulasi yang tadi dibuka (tujuanBuka di index.html) */   /* #l (Latihan) terkunci → halaman utama mengarahkan ke Daftar dengan pesan */
else loadIndex().then(()=>{
 /* ?d=1: langsung ke aturan Demo ke-1 (urutan di index.json), tanpa daftar pilihan paket.
    ?paket=Nama: alamat lama, tetap didukung */
 const dn=+Q.get("d"),want=Q.get("paket"),p=dn>0?P.filter(x=>x.demo&&x.on)[dn-1]:want&&P.find(x=>x.n===want&&!!x.demo===DEMO&&x.on);
  if(p)go(p);else home();
 /* muat ulang daftar bila akses akun berubah (mis. baru dibuka pemilik) dan layar masih daftar paket */
 if(window.kisiAkun&&!window.KISI_PROTOTIPE&&kisiAkun.punyaToken()){const a0=JSON.stringify(OWN());kisiAkun.akses().then(a=>{if(a&&JSON.stringify(a)!==a0&&!cur&&!p&&!S.pl)home()})}}).catch(()=>{app.innerHTML=`<div class="page-title"><span class="kicker">JFT-Basic A2 · <span lang="ja">模擬試験</span></span><h1>Simulasi JFT-Basic A2</h1><p>4 sesi · 60 menit · pembahasan dan terjemahan Indonesia</p></div><div class="rsm"><b>Daftar paket soal gagal dimuat</b><small>Buka lewat alamat web (http/https), bukan langsung dari file. Lalu muat ulang halaman.</small></div>`});

/* tombol kembali di kepala halaman: selalu ke menu Latihan (../#l) */
(()=>{const b=document.getElementById("knback");if(!b)return;b.onclick=()=>{location.href="../#l"}})();


/* kalkulator di layar ujian (pojok kanan atas kepala ujian); panel di luar #app supaya isinya tidak hilang saat soal berganti */
(()=>{const app=document.getElementById("app");if(!app)return;let P=null,ex="",ok=false;
const T=[["C","kc-fn"],["⌫","kc-fn"],["÷","kc-op"],["×","kc-op"],["7"],["8"],["9"],["−","kc-op"],["4"],["5"],["6"],["+","kc-op"],["1"],["2"],["3"],["=","kc-eq"],["0","kc-z"],[".","kc-d"]];
const num=s=>{const m=/^(\d*\.?\d*)/.exec(s);return m[1]};
function calc(t){const r=t.replace(/−/g,"-").replace(/×/g,"*").replace(/÷/g,"/");let i=0;
 const pe=()=>{let v=pt();while(i<r.length&&(r[i]==="+"||r[i]==="-")){const o=r[i++],w=pt();v=o==="+"?v+w:v-w}return v};
 const pt=()=>{let v=pu();while(i<r.length&&(r[i]==="*"||r[i]==="/")){const o=r[i++],w=pu();v=o==="*"?v*w:v/w}return v};
 const pu=()=>{if(r[i]==="-"){i++;return-pu()}const n=num(r.slice(i));if(n===""||n===".")throw 0;i+=n.length;return parseFloat(n)};
 const v=pe();if(i!==r.length||!isFinite(v))throw 0;return v}
function fmtn(v){return String(Math.round(v*1e8)/1e8)}
function show(){if(P)P.querySelector(".kc-ds").textContent=ex||"0"}
function key(k){if(k==="C"){ex=""}else if(k==="⌫"){ex=ex.slice(0,-1)}else if(k==="="){if(!ex)return;try{ex=fmtn(calc(ex))}catch(e){ex="";if(P)P.querySelector(".kc-ds").textContent="Galat";return}}
 else if("+−×÷".includes(k)){if(!ex&&k!=="−")return;if(/[+−×÷]$/.test(ex))ex=ex.slice(0,-1);ex+=k}
 else if(k==="."){const last=ex.split(/[+−×÷]/).pop();if(last.includes("."))return;ex+=last===""?"0.":"."}
 else{ex+=k}
 if(ex.length>40)ex=ex.slice(0,40);show()}
function build(){P=document.createElement("div");P.id="kcp";P.className="kc-p";P.hidden=true;P.setAttribute("role","dialog");P.setAttribute("aria-label","Kalkulator");
 P.innerHTML='<div class="kc-ds" aria-live="polite">0</div><div class="kc-g">'+T.map(([k,c])=>'<button type="button" class="kc-k '+(c||"")+'" data-k="'+k+'">'+k+'</button>').join("")+'</div>';
 P.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b)key(b.dataset.k)});document.body.append(P)}
function set(on){ok=on;if(on&&!P)build();if(P){P.hidden=!on;if(on){const h=app.querySelector(".hd");P.style.top=(h?h.getBoundingClientRect().bottom+6:60)+"px";show()}}const b=document.getElementById("kcb");if(b)b.setAttribute("aria-expanded",on?"true":"false")}
document.addEventListener("click",e=>{const b=e.target.closest("#kcb");if(b){set(!ok);return}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ok){set(false);const b=document.getElementById("kcb");if(b)b.focus()}});
new MutationObserver(()=>{const b=document.getElementById("kcb");if(ok&&!b)set(false);else if(b)b.setAttribute("aria-expanded",ok?"true":"false")}).observe(app,{childList:true})})();
