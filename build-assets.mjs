/* 建置時整理程式和樣式檔（由 build.sh 呼叫：node build-assets.mjs dist）
   1. 把 js/app/*.js 併成 js/app.js、js/peer/*.js 併成 js/peer.js，順序照 HTML 裡 <script> 的順序。
      併成一個檔案是為了讓主程式一次執行完：分開載入時，網路慢的人可能在一半的程式還沒到之前就按到按鈕。
   2. 替頁面裡的本站 .js、.css 加上 ?v=<內容雜湊>。檔案一改網址就跟著變，
      瀏覽器快取的舊檔（最多 4 小時）不會和新的網頁混用，也不用手動改版本號。 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const PART = /<script src="js\/(app|peer)\/[\w-]+\.js"><\/script>\n/;

// 把連續的 <script src="js/app/…"> 換成一個，回傳 {html, name, files}；頁面沒有分檔時 name 是 null
export function bundle(html) {
  const run = html.match(new RegExp(`(?:${PART.source})+`));
  if (!run) return { html, name: null, files: [] };
  const files = [...run[0].matchAll(/src="([^"]+)"/g)].map((m) => m[1]), name = run[1];
  if (files.some((f) => !f.startsWith(`js/${name}/`))) throw new Error('js/app/ 和 js/peer/ 不能混在一起');
  const rest = html.replace(run[0], () => `<script src="js/${name}.js"></script>\n`);
  if (PART.test(rest)) throw new Error(`js/${name}/ 的 <script> 要連在一起`);
  return { html: rest, name, files };
}

// 替本站的 .js、.css 加上內容雜湊；hash(相對於測驗根目錄的路徑) 由呼叫的人提供
export function stamp(html, dir, hash) {
  return html.replace(/\b(src|href)="((?:\.\.\/)*(?:js|css|brand)\/[\w./-]+\.(?:js|css))(?:\?v=[\w-]*)?"/g,
    (m, attr, url) => `${attr}="${url}?v=${hash(path.posix.normalize(path.posix.join(dir, url)))}"`);
}

function main(out) {
  const app = path.join(out, 'animal-colors-disc'), read = (f) => fs.readFileSync(path.join(app, f), 'utf8');
  for (const page of ['index.html', 'peer.html']) {
    const b = bundle(read(page));
    if (!b.name) throw new Error(`${page} 找不到要合併的程式`);
    const unused = fs.readdirSync(path.join(app, 'js', b.name)).filter((f) => !b.files.includes(`js/${b.name}/${f}`));
    if (unused.length) throw new Error(`${page} 沒有載入：${unused.join('、')}`);
    fs.writeFileSync(path.join(app, `js/${b.name}.js`), b.files.map(read).join('\n'));
    fs.rmSync(path.join(app, 'js', b.name), { recursive: true });
    fs.writeFileSync(path.join(app, page), b.html);
  }
  const memo = {}, hash = (f) => memo[f] ||= crypto.createHash('sha256').update(fs.readFileSync(path.join(app, f))).digest('hex').slice(0, 10);
  const pages = fs.readdirSync(app, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.split(path.sep).join('/'));
  for (const f of pages) fs.writeFileSync(path.join(app, f), stamp(read(f), path.posix.dirname(f), hash));
  console.log(`程式和樣式：${pages.length} 頁、${Object.keys(memo).length} 個檔案加上版本`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv[2]);
