// 中文、英文以外的每種語言（之後新增的也會自動納入）：缺句子、變數不一致、中文改了沒跟上、建置出來的網頁有缺，都會失敗
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { LANGS, dictOf, html } from './load.mjs';
import { zhNow, flat, hash } from './lang-src/zh-now.mjs';

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const now = zhNow(), CJK = /[一-鿿]/;
const PH = (s) => [...new Set([...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort().join(',');
const TAG = (s) => (String(s).match(/<\/?(b|a|br)\b/g) || []).sort().join(',');
// 這些句子刻意和中文不同：英文系的標題只寫動物；提醒「語言載入失敗」固定用中英文；報告裡少數句子不需要重複名字
const FREE = new Set(['ui.res.tfull', 'ui.rs.h1', 'ui.q.title', 'ui.home.h1']);
const NEW = LANGS.LIST.map((l) => l.code).filter((c) => c !== 'zh' && c !== 'en');

for (const code of NEW) for (const part of ['main', 'peer']) {
  const what = `${code} ${part === 'peer' ? '換個角度看自己' : '主測驗'}`;
  const D = dictOf(code, part === 'peer'), en = Object.fromEntries(flat(dictOf('en', part === 'peer'))), d = Object.fromEntries(flat(D));
  test(`${what}：每一句都有翻譯，而且跟得上現在的中文`, () => {
    const src = JSON.parse(fs.readFileSync(path.join(root, `tests/lang-src/${code}.json`), 'utf8'))[part], bad = [];
    for (const [k, z] of Object.entries(now[part])) {
      if (!(k in d) || !d[k].trim() && z.trim()) bad.push(`${k}：沒有翻譯（中文：${z}）`);
      if (!(k in src)) bad.push(`${k}：新句子，翻好後執行 update.mjs`);
      else if (src[k] !== hash(z)) bad.push(`${k}：中文改過了，翻譯要更新（現在的中文：${z}）`);
    }
    for (const k of Object.keys(src)) if (!(k in now[part])) bad.push(`${k}：中文已經刪掉了`);
    assert.deepEqual(bad, []);
  });
  test(`${what}：變數和標籤和中文或英文版一致`, () => {
    const bad = [];
    for (const [k, z] of Object.entries(now[part])) {
      if (FREE.has(k)) continue;
      const e = en[k] ?? z;
      if (PH(d[k]) !== PH(z) && PH(d[k]) !== PH(e)) bad.push(`${k}：變數 ${PH(z)} / ${PH(d[k])}`);
      if (TAG(d[k]) !== TAG(z) && TAG(d[k]) !== TAG(e)) bad.push(`${k}：標籤 ${TAG(z)} / ${TAG(d[k])}`);
    }
    assert.deepEqual(bad, []);
  });
  if (!LANGS.get(code).cjk) test(`${what}：沒有殘留中文，結構和英文版相同`, () => {
    assert.deepEqual(Object.entries(d).filter(([k, s]) => CJK.test(s) && k !== 'ui.lang.fail').map(([k]) => k), []);
    assert.deepEqual(Object.keys(d).sort(), Object.keys(en).sort());
  });
}

test('建置：每種語言的首頁和文章都有自己的網址、標題，並互相標示', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'disc-'));
  try {
    for (const f of ['build.sh', 'build-assets.mjs', 'build-langs.mjs', '_headers', 'home', 'brand', 'css', 'js', ...LANGS.LIST.filter((l) => l.dir && l.code !== 'en').map((l) => l.code)]) fs.cpSync(path.join(root, f), path.join(tmp, f), { recursive: true });
    for (const f of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) fs.copyFileSync(path.join(root, f), path.join(tmp, f));
    execFileSync('sh', ['build.sh'], { cwd: tmp });
    const app = path.join(tmp, 'dist/animal-colors-disc'), site = 'https://lumineerlab.com/animal-colors-disc/';
    const map = fs.readFileSync(path.join(tmp, 'dist/sitemap.xml'), 'utf8'), titles = new Set();
    for (const l of LANGS.LIST) for (const x of [null, '', 'tiger', 'peacock', 'koala', 'owl']) {
      const file = x === null ? l.dir + 'index.html' : LANGS.article(l.code, x);
      const url = site + (x === null ? l.dir : file.replace(/\.html$/, ''));
      const s = fs.readFileSync(path.join(app, file), 'utf8');
      assert.equal(s.match(/<link rel="canonical" href="([^"]+)"/)[1], url, file);
      const alt = Object.fromEntries([...s.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
      assert.deepEqual(Object.keys(alt).sort(), [...LANGS.LIST.map((i) => i.html), 'x-default'].sort(), file);
      assert.equal(alt[l.html], url, file); assert.equal(alt['x-default'], alt.en, file);
      assert.ok(map.includes(`<loc>${url}</loc>`), `網站地圖缺 ${url}`);
      const title = s.match(/<title>([^<]+)/)[1]; assert.ok(!titles.has(title), `標題重複：${title}`); titles.add(title);
      assert.equal(/googletagmanager/.test(s), l.ga, `${file} 的 Google Analytics`);
      assert.ok(s.indexOf('js/langs.js') > 0 && (!l.ga || s.indexOf('js/langs.js') < s.indexOf('googletagmanager')), `${file} 要先載入 langs.js`);
      // 頁面裡的相對連結和檔案都要存在
      for (const m of s.replace(/<script(?! src).*?<\/script>/gs, '').matchAll(/(?:href|src)="(?!https?:|mailto:|#|\/|data:)([^"#?]*)/g)) {
        const t = path.join(path.dirname(path.join(app, file)), m[1] || '.');
        assert.ok(fs.existsSync(t) && (!fs.statSync(t).isDirectory() || fs.existsSync(path.join(t, 'index.html'))), `${file} 的連結不存在：${m[1]}`);
      }
      const img = s.match(/og:image" content="https:\/\/lumineerlab\.com\/animal-colors-disc\/([^"]+)/)[1];
      assert.ok(fs.existsSync(path.join(app, img)), `${file} 的預覽圖不存在：${img}`);
      if (!l.cjk) assert.ok(!CJK.test(s.replace(/<(script|style)\b.*?<\/\1>|<!--.*?-->/gs, '').replace(/data-[\w-]+="[^"]*"|value="[^"]*"|aria-label="語言 Language"/g, '')), `${file} 有殘留中文`);
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('每種語言都有邀請連結的預覽頁、QR Code 圖檔', () => {
  for (const { code } of LANGS.LIST.filter((l) => l.code !== 'zh')) {
    const s = fs.readFileSync(path.join(root, `peer-${code}.html`), 'utf8');
    assert.ok(s.includes(`peer.html?lang=${code}'`), code);
    assert.ok(fs.existsSync(path.join(root, s.match(/og:image" content="[^"]*\/(brand\/[^"]+)"/)[1])), code);
    assert.ok(fs.readFileSync(path.join(root, `brand/qr-site-${code}.svg`), 'utf8').includes(`/animal-colors-disc/${code}/ `), code);
  }
  assert.ok(html.includes('js/langs.js'));
});

test('量表的分行文字每個語言都有，簡體中文文章的目錄標題是簡體', () => {
  for (const l of LANGS.LIST) if (l.code !== 'zh') assert.equal(dictOf(l.code).scaleL?.length, 5, `${l.code} 缺 scaleL`);
  for (const f of fs.readdirSync(path.join(root, 'zh-hans'))) assert.ok(!fs.readFileSync(path.join(root, 'zh-hans', f), 'utf8').includes('目錄'), f);
});
