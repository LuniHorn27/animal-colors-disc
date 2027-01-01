// 本機網站伺服器：照正式站（Cloudflare Pages）的規則給檔案——網址可省略 .html、HTML 每次確認、其他檔案快取 4 小時、brotli 壓縮
import http from 'node:http';
import http2 from 'node:http2';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
export function serve(dir, tls) {   // tls＝{ key, cert } 時用 HTTP/2（和正式站一樣，可同時下載很多檔案）
  const memo = new Map();
  const csp = (/Content-Security-Policy: (.*)/.exec(fs.readFileSync(path.join(dir, '_headers'), 'utf8')) || [])[1];
  const handle = (q, r) => {
    let f = path.join(dir, path.normalize(decodeURIComponent(q.url.split('?')[0])));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    const ext = path.extname(f), h = { 'content-type': TYPE[ext] || 'application/octet-stream', 'cache-control': ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=14400, must-revalidate' };
    if (csp && ext === '.html') h['content-security-policy'] = csp;
    let b = memo.get(f);
    if (!b) { b = fs.readFileSync(f); if (/\.(html|js|css|svg|json)$/.test(ext)) b = Object.assign(zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }), { br: true }); memo.set(f, b); }
    if (b.br) h['content-encoding'] = 'br';
    h['content-length'] = b.length;
    r.writeHead(200, h); r.end(b);
  };
  const srv = tls ? http2.createSecureServer(tls, handle) : http.createServer(handle);
  return new Promise((ok) => srv.listen(+process.env.PORT || 0, '127.0.0.1', () => ok({ url: `http${tls ? 's' : ''}://127.0.0.1:${srv.address().port}/animal-colors-disc/`, close: () => srv.close() })));
}
