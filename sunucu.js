'use strict';
// Rahmiye yerel sunucusu. Çalıştırma: node sunucu.js [port]   (yalnız bu bilgisayardan açılır)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const KOK = __dirname, PORT = parseInt(process.argv[2] || process.env.PORT || '4790', 10);
const TUR = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.gltf': 'model/gltf+json', '.glb': 'model/gltf-binary',
  '.bin': 'application/octet-stream', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.hdr': 'application/octet-stream', '.css': 'text/css; charset=utf-8' };
const imza = () => { const h = crypto.createHash('sha1'); for (const k of ['oyun', 'oyun/sokak']) for (const f of fs.readdirSync(path.join(KOK, k)).sort()) if (/\.js$/.test(f) && !/^(oyun|yaris|kart)\.js$/.test(f)) h.update(f).update(fs.readFileSync(path.join(KOK, k, f))); return h.digest('hex').slice(0, 16); };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  // Geliştirme: sahneden ekran görüntüsü kaydet (yalnız ekran/ klasörüne)
  if (req.method === 'POST' && u.pathname === '/ekran') {
    const ad = (u.searchParams.get('ad') || 'ekran').replace(/[^a-z0-9_-]/gi, '');
    const b = []; req.on('data', (c) => b.push(c));
    req.on('end', () => { fs.mkdirSync(path.join(KOK, 'ekran'), { recursive: true }); fs.writeFileSync(path.join(KOK, 'ekran', ad + '.jpg'), Buffer.concat(b)); res.end('ok'); });
    return;
  }
  // Köyü kuran dosyaların imzası: dosyalar değişmedikçe hesaplanmış çimen ve ışık önbellekten okunur
  if (u.pathname === '/surum') { res.writeHead(200, { 'content-type': 'text/plain', 'cache-control': 'no-store' }); res.end(imza()); return; }
  if (req.method === 'POST' && u.pathname === '/onbellek') {
    const [, ad, im] = /^([a-z0-9]+)-([a-f0-9]+)$/.exec(u.searchParams.get('ad') || '') || []; if (!ad || im !== imza()) { req.resume(); res.writeHead(400); res.end('eski'); return; }
    const b = []; req.on('data', (c) => b.push(c)); req.on('end', () => { const K = path.join(KOK, 'onbellek'); fs.mkdirSync(K, { recursive: true }); for (const f of fs.readdirSync(K)) if (f.startsWith(ad + '-')) fs.unlinkSync(path.join(K, f)); fs.writeFileSync(path.join(K, ad + '-' + im + '.bin'), Buffer.concat(b)); res.end('ok'); });
    return;
  }
  let p = decodeURIComponent(u.pathname); if (p === '/') p = '/oyun/index.html';
  const f = path.normalize(path.join(KOK, p));
  if (!f.startsWith(KOK) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('yok'); return; }
  res.writeHead(200, { 'content-type': TUR[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': /kutuphane|\.hdr$/.test(p) ? 'max-age=3600' : 'no-store' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log('Rahmiye: http://127.0.0.1:' + PORT));
