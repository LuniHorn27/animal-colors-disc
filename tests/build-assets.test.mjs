// 建置時合併程式、加版本號：合併後內容和順序不變、每頁用到的檔案都存在、版本跟著內容走
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bundle, inlineCss, stamp } from '../build-assets.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const tag = (f) => `<script src="${f}"></script>\n`;

test('合併：連續的 js/app 換成一個 <script>，順序不變', () => {
  const b = bundle('<p></p>\n' + tag('js/app/b.js') + tag('js/app/a.js') + tag('js/config.js'));
  assert.deepEqual(b.files, ['js/app/b.js', 'js/app/a.js']);
  assert.equal(b.html, '<p></p>\n' + tag('js/app.js') + tag('js/config.js'));
  assert.equal(bundle('<p></p>').name, null);
});
test('合併：中間插了別的東西就停下來，不會默默漏掉', () => {
  assert.throws(() => bundle(tag('js/app/a.js') + '<p></p>\n' + tag('js/app/b.js')), /連在一起/);
});
test('樣式：放進網頁的內容和原始檔一樣，找不到就停下來', () => {
  const css = 'a{content:"$&"}\n';
  assert.equal(inlineCss('<link rel="stylesheet" href="css/x.css">\n', 'css/x.css', () => css), '<style>\na{content:"$&"}\n</style>\n');
  assert.throws(() => inlineCss('<p></p>', 'css/x.css', () => css), /找不到/);
});
test('版本：本站檔案換成內容雜湊，外部網址不動', () => {
  const h = (f) => f.replace(/\W/g, '');
  assert.equal(stamp('<script src="../js/a.js?v=20261226"></script>', 'en', h), '<script src="../js/a.js?v=jsajs"></script>');
  const ext = '<script src="https://x.test/js/a.js"></script><img src="brand/x.svg">';
  assert.equal(stamp(ext, '.', h), ext);
});
test('實際建置：合併檔等於原始檔照順序接起來，每個版本號都對得上檔案', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'disc-'));
  try {
    const skip = /^(\.git|dist|backend|tests|node_modules)$/;
    for (const f of fs.readdirSync(root)) if (!skip.test(f)) fs.cpSync(path.join(root, f), path.join(tmp, f), { recursive: true });
    execFileSync('sh', ['build.sh'], { cwd: tmp, stdio: 'pipe' });
    const app = path.join(tmp, 'dist/animal-colors-disc');
    for (const [page, name] of [['index.html', 'app'], ['peer.html', 'peer']]) {
      const { files } = bundle(fs.readFileSync(path.join(root, page), 'utf8'));
      assert.ok(fs.readFileSync(path.join(app, page), 'utf8').includes(fs.readFileSync(path.join(root, 'css', page.replace('.html', '.css')), 'utf8').trimEnd()));
      assert.equal(fs.readFileSync(path.join(app, `js/${name}.js`), 'utf8'), files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n'));
    }
    let n = 0;
    for (const f of fs.readdirSync(app, { recursive: true }).filter((x) => x.endsWith('.html')))
      for (const m of fs.readFileSync(path.join(app, f), 'utf8').matchAll(/\b(?:src|href)="((?:\.\.\/)*(?:js|css|brand)\/[\w./-]+\.(?:js|css))(?:\?v=([^"]*))?"/g)) {
        const file = path.join(app, path.dirname(f), m[1]); n++;
        assert.equal(m[2], crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 10), `${f} 的 ${m[1]}`);
      }
    assert.ok(n > 200);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});
