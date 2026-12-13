/* KISI NIHON · server uji lokal: menayangkan dist/ dengan header dari konfigurasi nginx VPS (deploy/vps/,
   lewat tools/lib/nginx-header.mjs) supaya uji lokal sama ketatnya dengan situs asli.
   Pakai: npm run build && npm run serve → http://localhost:8766 */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { situs, pilih } from './lib/nginx-header.mjs';
const ROOT=path.resolve('dist'), PORT=+process.env.PORT||8766, {lokasi,alih}=situs();
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json','.dat':'text/plain; charset=utf-8','.txt':'text/plain','.xml':'application/xml'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);
  for(const a of alih)if(a.dari.test(u)){r.writeHead(301,{Location:u.replace(a.dari,a.ke)+(q.url.includes('?')?q.url.slice(q.url.indexOf('?')):'')});return r.end()}
  const loc=pilih(lokasi,u);if(loc&&loc.status){r.writeHead(loc.status);return r.end(String(loc.status))}
  let f=path.join(ROOT,u);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';
  if(q.method==='POST'){r.writeHead(200);return r.end('ok')}
  if(!fs.existsSync(f)){const e=path.join(ROOT,'404.html');r.writeHead(404,{'Content-Type':T['.html'],...(pilih(lokasi,'/404.html')||{}).header});return r.end(fs.existsSync(e)?fs.readFileSync(e):'404')}
  const h={'Content-Type':T[path.extname(f)]||'application/octet-stream',...(loc?loc.header:{})};
  let b=fs.readFileSync(f);if(/gzip/.test(q.headers['accept-encoding']||'')&&/text|javascript|json|svg|manifest/.test(h['Content-Type'])){b=zlib.gzipSync(b);h['Content-Encoding']='gzip'}
  r.writeHead(200,h);r.end(b)}).listen(PORT);
console.log(`dist/ di http://localhost:${PORT} (header dari deploy/vps/)`);
