/* 建置時產生各語言的首頁，並替所有頁面補上語言標示（由 build.sh 呼叫：node build-langs.mjs dist）
   1. index.html ＋ js/lang-<代碼>.js → dist/animal-colors-disc/<代碼>/index.html
      文字直接寫進 HTML，搜尋引擎和 LINE、Facebook 的預覽不執行程式也看得到。
   2. 首頁和五篇文章：每一頁列出所有語言版本（hreflang，包含自己），x-default 指向英文版。
   3. 網站地圖補上各語言的網址。
   語言清單在 js/langs.js。 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = path.dirname(new URL(import.meta.url).pathname);
const L = createRequire(import.meta.url)(path.join(root, 'js/langs.js'));
export const SITE = 'https://lumineerlab.com/animal-colors-disc/';
const ARTICLES = ['', 'tiger', 'peacock', 'koala', 'owl'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function dict(code) {
  const w = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'js/lang-' + code + '.js'), 'utf8'), { window: w });
  return w[L.varName(code)];
}
const homeURL = (code) => SITE + L.get(code).dir;
const articleURL = (code, x) => SITE + L.article(code, x).replace(/\.html$/, '');
const alternates = (url) => L.LIST.map((l) => `<link rel="alternate" hreflang="${l.html}" href="${url(l.code)}">`)
  .concat(`<link rel="alternate" hreflang="x-default" href="${url('en')}">`).join('\n') + '\n';

function once(s, re, to, what) {
  if (!re.test(s)) throw new Error('index.html 找不到要替換的地方：' + what);
  return s.replace(re, typeof to === 'function' ? to : () => to);
}
function withAlternates(html, url) {
  return once(html.replace(/<!-- 各語言版本的標示（hreflang）[^\n]*\n/, ''), /<link rel="canonical"[^\n]*\n/, (m) => m + alternates(url), 'canonical');
}

// 其他語言的首頁
export function homePage(src, code) {
  const lang = L.get(code), D = dict(code), T = (k) => { if (D.ui[k] == null) throw new Error(`${code} 沒有這個文字：${k}`); return D.ui[k]; };
  const url = homeURL(code), title = esc(T('site.title')), desc = esc(T('site.desc'));
  let s = src;
  s = once(s, /<html lang="[^"]*">/, `<html lang="${D.htmlLang}">`, 'html lang');
  s = once(s, /window\.DISC_PAGE=\{[^}]*\}/, `window.DISC_PAGE={lang:"${code}",base:"../"}`, 'DISC_PAGE');
  if (!lang.ga) {
    s = once(s, /<script async src="https:\/\/www\.googletagmanager[^\n]*\n<script>window\.dataLayer[^\n]*\n/, '', 'GA');
    s = s.replace(/<!-- Google Analytics[^\n]*\n/, '');
  }
  s = once(s, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title');
  s = once(s, /(<meta name="description" content=")[^"]*/, (m, a) => a + desc, 'description');
  s = once(s, /(<link rel="canonical" href=")[^"]*/, (m, a) => a + url, 'canonical');
  s = once(s, /(<meta property="og:url" content=")[^"]*/, (m, a) => a + url, 'og:url');
  s = once(s, /(<meta property="og:title" content=")[^"]*/, (m, a) => a + title, 'og:title');
  s = once(s, /(<meta property="og:description" content=")[^"]*/, (m, a) => a + desc, 'og:description');
  s = once(s, /(<meta property="og:image" content=")[^"]*/, (m, a) => `${a}${SITE}brand/og-image-${code}.png`, 'og:image');
  s = once(s, /(<meta property="og:image:alt" content=")[^"]*/, (m, a) => a + title, 'og:image:alt');
  s = once(s, /<script type="application\/ld\+json">(.*?)<\/script>/, (m, j) => {
    const o = JSON.parse(j); Object.assign(o, { name: T('site.title'), url, description: T('site.desc'), inLanguage: lang.html });
    return `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
  }, 'ld+json');
  // 只有中文的介紹（.zh-intro）不放進其他語言的頁面
  s = s.replace(/\s*(?:<!--(?:(?!-->)[\s\S])*-->\s*)?<section class="zh-intro"[\s\S]*?<\/section>/, '');
  s = s.replace(/\s*<a class="menu-row" id="menu-trainers"[\s\S]*?<\/a>/, '');   // 講師產品頁只有中文
  // 固定文字
  s = s.replace(/(data-i18n="([\w.]+)"[^>]*>)([^<]*)(?=<)/g, (m, a, k) => a + esc(T(k)));
  s = s.replace(/(data-i18n-animal="([DISC])"[^>]*>)([^<]*)(?=<)/g, (m, a, k) => a + esc(D.animal[k]));
  s = s.replace(/<(\w+)([^>]*?) data-i18n-attr="([^"]+)"([^>]*)>/g, (m, tag, a, spec, b) => {
    let attrs = `${a} data-i18n-attr="${spec}"${b}`;
    for (const p of spec.split(';')) {
      const [name, k] = p.split(':'), v = `${name}="${esc(T(k))}"`, re = new RegExp(`(?<=\\s)${name}="[^"]*"`);
      attrs = re.test(attrs) ? attrs.replace(re, () => v) : `${attrs} ${v}`;
    }
    return `<${tag}${attrs}>`;
  });
  s = s.replace(/<option value="([^"]*)">[^<]*/g, (m, v) => `<option value="${v}">${esc(v === '' ? T('info.choose') : D.opts[v] ?? v)}`);
  s = s.replace(/(<button class="btn primary" id="start" disabled>)[^<]*/, (m, a) => a + esc(T('home.start')));
  // 程式開始執行後才會換掉的預設文字
  const V = (k, v) => esc(T(k).replace(/\{(\w+)\}/g, (m, n) => v[n]));
  const fill = { qcount: V('quiz.count', { n: 1, total: 46 }), qpct: V('quiz.pct', { p: 0 }), qtime: V('quiz.time', { t: '00:00' }), 'blind-step': V('quiz.count', { n: 45, total: 46 }), 'blind-pct': V('quiz.pct', { p: 96 }), 'hd-desc': V('hd.progress', {}), 'hd-stay': V('hd.progressStay', {}), 'm-theme-v': V('menu.off', {}) };
  for (const [id, v] of Object.entries(fill)) s = once(s, new RegExp(`(id="${id}"[^>]*>)[^<]*`), (m, a) => a + v, id);
  s = s.replace(/([>"])尋光引路實驗室 LumineerLab(?=[<"])/g, (m, a) => a + esc(T('footer.lab')));
  // 路徑：這一頁在下一層資料夾
  s = s.replace(/(href|src)="disc(-tiger|-peacock|-koala|-owl)?\.html"/g, (m, a, x) => `${a}="../${L.article(code, (x || '').slice(1))}"`);
  s = s.replace(/href="privacy\.html"/g, `href="../privacy.html?lang=${code}"`).replace(/href="peer\.html"/g, `href="../peer.html?lang=${code}"`);
  s = s.replace(/(href|src)="(brand|css|js)\//g, '$1="../$2/');
  const font = { 'zh-hans': 'SC', ja: 'JP', th: 'Thai' }[code];
  if (font) s = s.replace('family=Huninn&family=Noto+Sans+TC:', `family=Noto+Sans+${font}:`);
  return withAlternates(s, homeURL);
}

function main(out) {
  const app = path.join(out, 'animal-colors-disc'), file = (f) => path.join(app, f);
  const src = fs.readFileSync(file('index.html'), 'utf8');
  for (const l of L.LIST) if (l.code !== 'zh') {
    fs.mkdirSync(file(l.dir), { recursive: true });
    fs.writeFileSync(file(l.dir + 'index.html'), homePage(src, l.code));
  }
  fs.writeFileSync(file('index.html'), withAlternates(src, homeURL));
  for (const l of L.LIST) for (const x of ARTICLES) {
    const f = file(L.article(l.code, x));
    fs.writeFileSync(f, withAlternates(fs.readFileSync(f, 'utf8'), (c) => articleURL(c, x)));
  }
  const map = path.join(out, 'sitemap.xml'), xml = fs.readFileSync(map, 'utf8');
  const urls = L.LIST.flatMap((l) => [homeURL(l.code), ...ARTICLES.map((x) => articleURL(l.code, x))]).filter((u) => !xml.includes(`<loc>${u}</loc>`));
  fs.writeFileSync(map, xml.replace('</urlset>', () => urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join('') + '</urlset>'));
  console.log(`各語言首頁：${L.LIST.filter((l) => l.dir).map((l) => l.dir).join(' ')}；網站地圖新增 ${urls.length} 個網址`);
}
if (process.argv[2]) main(process.argv[2]);
