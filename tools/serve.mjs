/* KISI NIHON · server uji lokal: menayangkan dist/ dengan header dari netlify.toml (CSP, cache, dll.)
   supaya uji lokal sama ketatnya dengan situs asli. Pakai: npm run build && npm run serve → http://localhost:8766 */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const ROOT=path.resolve('dist'), TOML=fs.readFileSync('netlify.toml','utf8'), PORT=+process.env.PORT||8766;
const rules=[];let cur=null;
for(const line of TOML.split('\n')){const l=line.trim();
  if(l==='[[headers]]'){cur={for:'',h:{}};rules.push(cur);continue}
  let m;if(cur&&(m=l.match(/^for\s*=\s*"(.*)"$/)))cur.for=m[1];
  else if(cur&&(m=l.match(/^([A-Za-z-]+)\s*=\s*"(.*)"$/)))cur.h[m[1]]=m[2];}
const re=g=>new RegExp('^'+g.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')+'$');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json','.dat':'text/plain; charset=utf-8','.txt':'text/plain','.xml':'application/xml'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,u);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(q.method==='POST'){r.writeHead(200);return r.end('ok')}
  if(!fs.existsSync(f)){r.writeHead(404);return r.end('404')}
  const h={'Content-Type':T[path.extname(f)]||'application/octet-stream'};
  for(const x of rules)if(re(x.for).test(u))Object.assign(h,x.h);
  let b=fs.readFileSync(f);if(/gzip/.test(q.headers['accept-encoding']||'')&&/text|javascript|json|svg|manifest/.test(h['Content-Type'])){b=zlib.gzipSync(b);h['Content-Encoding']='gzip'}
  r.writeHead(200,h);r.end(b)}).listen(PORT);
