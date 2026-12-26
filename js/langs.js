/* ============================================================
   語言清單與語言選單（index、peer、privacy、disc 文章頁共用；build-langs.mjs 和 Node 測試也讀這一份）
   新增語言：在 LIST 加一列，再補 js/lang-<代碼>.js、js/peer-lang-<代碼>.js、五篇文章、peer-<代碼>.html。
   - 每種語言有自己的首頁網址（中文 ./，其他 ./<代碼>/），建置時由 build-langs.mjs 從 index.html 產生。
   - 不依地點或瀏覽器語言自動跳轉，由使用者在右上角自己選。
   ============================================================ */
(function (root) {
  'use strict';
  const LIST = [
    // code：網址和儲存用的代碼；html：<html lang> 與 hreflang；art：文章檔名規則；cjk：中文標點、不用空格斷字；ga：false＝這個語言不載入 Google Analytics
    { code: 'zh', name: '繁體中文', html: 'zh-Hant', dir: '', art: 'disc{x}.html', cjk: true, ga: true },
    { code: 'zh-hans', name: '简体中文', html: 'zh-Hans', dir: 'zh-hans/', art: 'zh-hans/disc{x}.html', cjk: true, ga: true },
    { code: 'en', name: 'English', html: 'en', dir: 'en/', art: 'disc{x}-en.html', cjk: false, ga: true },
    { code: 'es', name: 'Español', html: 'es', dir: 'es/', art: 'es/disc{x}.html', cjk: false, ga: false },
    { code: 'ja', name: '日本語', html: 'ja', dir: 'ja/', art: 'ja/disc{x}.html', cjk: true, ga: true },
    { code: 'id', name: 'Bahasa Indonesia', html: 'id', dir: 'id/', art: 'id/disc{x}.html', cjk: false, ga: true },
    { code: 'ms', name: 'Bahasa Melayu', html: 'ms', dir: 'ms/', art: 'ms/disc{x}.html', cjk: false, ga: true },
    { code: 'fil', name: 'Filipino', html: 'fil', dir: 'fil/', art: 'fil/disc{x}.html', cjk: false, ga: true },
    { code: 'th', name: 'ไทย', html: 'th', dir: 'th/', art: 'th/disc{x}.html', cjk: false, ga: true },
  ];
  // 收件程式和資料庫已在 2026-12-25 升級到 v23，會收 zh-Hans、es、ja、id、ms、fil、th。再加新語言時，要先升級後台再上線，否則作答會被退回 400 而遺失
  const BACKEND_V23 = true;
  const SERVER = { zh: 'zh-TW', en: 'en', 'zh-hans': 'zh-Hans', es: 'es', ja: 'ja', id: 'id', ms: 'ms', fil: 'fil', th: 'th' };

  const get = (code) => LIST.find((l) => l.code === code) || LIST[0];
  const has = (code) => LIST.some((l) => l.code === code);
  const varName = (code, peer) => (peer ? 'PEER' : 'DISC') + '_LANG_' + code.toUpperCase().replace(/-/g, '_');
  // 決定語言：網址的 ?lang=（不分大小寫）→ 這一頁本身的語言（/en/ 這類網址）→ 上次選的 → 中文
  function pick(search, stored, page) {
    const q = (new URLSearchParams(search).get('lang') || '').toLowerCase();
    if (has(q)) return q;
    if (page && page !== 'zh' && has(page)) return page;
    return has(stored) ? stored : 'zh';
  }
  // 送到伺服器的作答語言。v23 之前：新語言先記成 mixed，才不會混進只用中文作答的題目分析和台灣常模
  function server(codes, v23 = BACKEND_V23) {
    const c = [...new Set((codes || []).filter(has))];
    if (!c.length) return null;
    if (c.length > 1) return 'mixed';
    return v23 || c[0] === 'zh' || c[0] === 'en' ? SERVER[c[0]] : 'mixed';
  }
  // 心得回饋的語言只分中文、英文
  const feedback = (code) => (String(code).startsWith('zh') ? 'zh-TW' : 'en');
  // 文章檔名：x 是 ''（總覽）、'tiger'、'peacock'、'koala'、'owl'
  const article = (code, x) => get(code).art.replace('{x}', x ? '-' + x : '');

  const api = { LIST, get, has, pick, server, feedback, article, varName };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  /* ---------- 以下只在瀏覽器裡用 ---------- */
  // window.DISC_PAGE 由各語言的首頁設定：{lang, base}；base 是回到測驗根目錄的路徑（/en/ 是 '../'）
  const PAGE = root.DISC_PAGE || {};
  api.page = PAGE.lang || 'zh';
  api.base = PAGE.base || '';
  const stored = () => { try { return localStorage.getItem('disc-lang'); } catch (e) { return null; } };
  api.stored = stored;
  api.save = (code) => { try { localStorage.setItem('disc-lang', code); } catch (e) {} };
  api.current = () => pick(location.search, stored(), api.page);
  api.home = (code) => api.base + get(code).dir || './';

  // ga:false 的語言：關掉 Google Analytics（要在 GA 設定之前執行，所以這支檔案放在 GA 前面）。
  // 文章頁的語言是固定的，要不要放 GA 在檔案裡決定，用 data-static 標示，不看上次選的語言
  if (!(document.currentScript && document.currentScript.hasAttribute('data-static')) && !get(api.current()).ga) ['G-ZZ2BHFW61R', 'G-75LKMDLJWP'].forEach((id) => { root['ga-disable-' + id] = true; });

  // 載入字典；8 秒載不到就當作失敗
  api.load = (code, peer) => {
    const v = varName(code, peer);
    if (root[v]) return Promise.resolve(root[v]);
    return new Promise((res, rej) => {
      const sc = document.createElement('script'), tm = setTimeout(() => rej(new Error('timeout')), 8000);
      sc.src = api.base + 'js/' + (peer ? 'peer-' : '') + 'lang-' + code + '.js';
      sc.onload = () => { clearTimeout(tm); root[v] ? res(root[v]) : rej(new Error('empty')); };
      sc.onerror = () => { clearTimeout(tm); rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  };
  // 簡體、日文、泰文的字型：只有看那個語言時才載入（中文字型沒有泰文字，日文漢字的寫法也不同）
  const FONTS = { 'zh-hans': 'Noto+Sans+SC', ja: 'Noto+Sans+JP', th: 'Noto+Sans+Thai' };
  api.fonts = (code) => {
    const f = FONTS[code];
    if (!f || document.querySelector(`link[href*="${f}:"]`)) return;
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?family=${f}:wght@400;500;700&display=swap`;
    document.head.appendChild(l);
  };

  /* 語言選單：按鈕按下後打開，每一列用該語言自己的寫法。
     opt.current()：目前語言；opt.href(code)：那一列的網址；opt.pick(code)：有給就在原頁切換（回傳 false 表示照網址走） */
  api.menu = (btn, opt) => {
    const d = document.createElement('dialog');
    d.id = 'lang-menu'; d.className = 'menu'; d.setAttribute('aria-label', '語言 Language');
    d.innerHTML = '<div class="menu-in" tabindex="-1"><div class="menu-grab" aria-hidden="true"></div></div>';
    document.body.appendChild(d);
    const box = d.firstChild;
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'lang-menu');
    btn.addEventListener('click', () => {
      const cur = opt.current();
      box.querySelectorAll('a').forEach((a) => a.remove());
      LIST.forEach((l) => {
        const a = document.createElement('a');
        a.className = 'menu-row'; a.href = opt.href(l.code); a.hreflang = l.html; a.lang = l.html;
        a.textContent = l.name;
        if (l.code === cur) {
          a.setAttribute('aria-current', 'true');
          a.insertAdjacentHTML('beforeend', '<span class="r" aria-hidden="true">✓</span>');
        }
        a.addEventListener('click', (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          api.save(l.code);
          if (l.code === cur) { e.preventDefault(); d.close(); return; }
          if (opt.pick && opt.pick(l.code) !== false) { e.preventDefault(); d.close(); }
        });
        box.appendChild(a);
      });
      const wide = matchMedia('(min-width:768px)').matches, r = btn.getBoundingClientRect();
      d.style.top = wide ? Math.round(r.bottom + 8) + 'px' : '';
      d.style.right = wide ? Math.round(document.documentElement.clientWidth - r.right) + 'px' : '';
      d.showModal(); box.focus(); btn.setAttribute('aria-expanded', 'true');
    });
    d.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false'));
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    return d;
  };
  root.DiscLangs = api;
})(typeof window !== 'undefined' ? window : globalThis);
