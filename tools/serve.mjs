/* KISI NIHON · server uji lokal: menayangkan dist/ dengan header dari konfigurasi nginx VPS (deploy/vps/,
   lewat tools/lib/nginx-header.mjs) supaya uji lokal sama ketatnya dengan situs asli.
   Pakai: npm run build && npm run serve → http://localhost:8766 */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { situs, pilih } from './lib/nginx-header.mjs';
const ROOT=path.resolve('dist'), PORT=+process.env.PORT||8766, {lokasi,alih}=situs();
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json','.dat':'text/plain; charset=utf-8','.txt':'text/plain','.xml':'application/xml'};
/* mode --dev: pantau web/, build ulang saat ada perubahan, lalu muat ulang halaman di semua browser yang terbuka (SSE /__dev) */
const DEV=process.argv.includes('--dev'), kl=new Set();
const SUNTIK='<script src="/__dev.js"></script>';  /* file eksternal: CSP script-src 'self' memblokir skrip sebaris */
if(DEV){
  let t=null, sibuk=false;
  const bangun=()=>{ if(sibuk){t=setTimeout(bangun,300);return} sibuk=true; try{ execFileSync(process.execPath,['tools/build.mjs'],{stdio:'pipe'}); for(const c of kl)c.write('data: reload\n\n'); console.log(new Date().toLocaleTimeString(),'build ulang, browser dimuat ulang') }catch(e){ console.log('build gagal:', String(e.stderr||e.message).split('\n').slice(0,6).join('\n')) } sibuk=false };
  fs.watch(path.resolve('web'),{recursive:true},()=>{clearTimeout(t);t=setTimeout(bangun,300)});
}
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);
  if(DEV&&u==='/__frame.js'){r.writeHead(200,{'Content-Type':'text/javascript'});return r.end('window.KISI_PROTOTIPE=true;try{if(!localStorage.getItem("kisi-sesi"))localStorage.setItem("kisi-sesi",String(Date.now()))}catch(e){}')}
  if(DEV&&u==='/__frame'){r.writeHead(200,{'Content-Type':T['.html'],'Cache-Control':'no-cache'});return r.end(fs.readFileSync(path.resolve('tools/dev-frame.html')))}
  if(DEV&&u==='/__dev.js'){r.writeHead(200,{'Content-Type':'text/javascript'});return r.end('new EventSource("/__dev").onmessage=()=>location.reload();'+'if(window.top!==window){window.KISI_PROTOTIPE=true;dispatchEvent(new HashChangeEvent("hashchange"))}')}
  if(DEV&&u==='/__dev'){r.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});kl.add(r);q.on('close',()=>kl.delete(r));return}
  for(const a of alih)if(a.dari.test(u)){r.writeHead(301,{Location:u.replace(a.dari,a.ke)+(q.url.includes('?')?q.url.slice(q.url.indexOf('?')):'')});return r.end()}
  const loc=pilih(lokasi,u);if(loc&&loc.status){r.writeHead(loc.status);return r.end(String(loc.status))}
  let f=path.join(ROOT,u);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';
  if(q.method==='POST'){r.writeHead(200);return r.end('ok')}
  if(!fs.existsSync(f)){const e=path.join(ROOT,'404.html');r.writeHead(404,{'Content-Type':T['.html'],...(pilih(lokasi,'/404.html')||{}).header});return r.end(fs.existsSync(e)?fs.readFileSync(e):'404')}
  const h={'Content-Type':T[path.extname(f)]||'application/octet-stream',...(loc?loc.header:{})};
  let b=fs.readFileSync(f);if(DEV&&path.extname(f)==='.html')b=Buffer.from(b.toString('utf8').replace('<head>','<head><script src="/__frame.js"></script>').replace('</body>',SUNTIK+'</body>'));
  if(/gzip/.test(q.headers['accept-encoding']||'')&&/text|javascript|json|svg|manifest/.test(h['Content-Type'])){b=zlib.gzipSync(b);h['Content-Encoding']='gzip'}
  /* uji dari HP lewat IP LAN (http): CSP upgrade-insecure-requests dan HSTS membuat aset dinaikkan ke https dan gagal. Hanya untuk uji lokal, situs asli tetap pakai header penuh. */
  if(DEV){delete h['X-Frame-Options'];if(h['Content-Security-Policy'])h['Content-Security-Policy']=h['Content-Security-Policy'].replace(/frame-ancestors 'none'/,"frame-ancestors 'self'")}
  if(!/^(localhost|127\.)/.test(q.headers.host||'')){delete h['Strict-Transport-Security'];if(h['Content-Security-Policy'])h['Content-Security-Policy']=h['Content-Security-Policy'].replace(/;?\s*upgrade-insecure-requests/,'')}
  r.writeHead(200,h);r.end(b)}).listen(PORT);
console.log(`dist/ di http://localhost:${PORT} (header dari deploy/vps/)`);
