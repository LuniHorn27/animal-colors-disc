'use strict';
const B = PeerBank, R = PeerReport, P = PeerBackend, esc = R.esc, $ = (s) => document.querySelector(s);
const TYPES = B.TYPES;
const COLOR = { D: 'var(--d)', I: 'var(--i)', S: 'var(--s)', C: 'var(--c)' };

/* ---------- 語言：網址 ?lang= → 上次選的（disc-lang，和主測驗共用）→ 中文 ---------- */
let X = PeerI18n.makeT(DiscLangs.current(), window[DiscLangs.varName(DiscLangs.current(), true)]);
const T = (key, vars) => X.t(key, vars);
let ANIMAL, TNAME;
function useLang() {
  R.use(X.dict ? X.dict.report : null);
  ANIMAL = Object.fromEntries(TYPES.map((c) => [c, X.animal(c)]));
  TNAME = Object.fromEntries(TYPES.map((c) => [c, X.tname(c)]));
}
useLang();
const wordOf = (w) => X.word(w, B.WORDS);
const featureOf = (c) => X.dict ? X.dict.report.FEATURE[c] : B.FEATURE[c];
// 靜態文字（標題列）：換語言時一起換
function applyStatic() {
  document.documentElement.lang = X.htmlLang; DiscLangs.fonts(X.lang);
  document.title = T('doc.title');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T(el.dataset.i18n); });
  $('#ptabs').setAttribute('aria-label', T('tab.nav'));
  $('#m-disc').href = DiscLangs.article(X.lang, '');
  menu.setAttribute('aria-label', T('menu.btn'));
  syncTheme();
}
const ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
const ICON_DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const swatch = (t) => `<svg class="pat" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" fill="url(#pat-${t})"/></svg>`;
// 四種動物小卡（同主測驗首頁）：開頭頁和頁尾「測出自己的動物本色」卡片都用
const typesHTML = () => `<div class="types" aria-hidden="true">${TYPES.map((t) => `<div class="type">${swatch(t)}<span class="tx"><b>${ANIMAL[t]}</b><small>${t} ${TNAME[t]}</small></span></div>`).join('')}</div>`;

/* ---------- 結果標題：和 index.html 一樣寫成「I 孔雀（影響型）」，組合型依分數高低排 ---------- */
function typesOf(res) {
  const key = keyOf(res);
  if (key === 'CH') return [];
  const ts = key.split('');
  const order = (res && res.order) || TYPES;
  return ts.sort((a, b) => order.indexOf(a) - order.indexOf(b));
}
const mainColor = (res) => { const ts = typesOf(res); return ts.length ? COLOR[ts[0]] : null; };
// code 為 true 時（對照結果頁）寫成「I-孔雀（影響型）」，被邀請人看到的結果維持「I 孔雀（影響型）」
function heroTitle(res, code = false) {
  const ts = typesOf(res);
  if (!ts.length) return `<span class="tl">${T('cham.full')}</span>`;
  return `<span class="tl">${ts.map((c) => `<span style="color:${COLOR[c]}">${T(code ? 'title.code' : 'title.one', { t: c, animal: ANIMAL[c], type: TNAME[c] })}</span>`).join(T('join.title'))}</span>`;
}
const heroH1 = (res, code = false) => `<h1${typesOf(res).length > 1 ? ' class="two-t"' : ''}>${heroTitle(res, code)}</h1>`;
// 組合型、對角型的類型代號接在上面那行後面，例如「：DI 組合型」。寫法固定，不隨分數高低對調，D 和 C 一律寫 DC
const heroCode = (res) => { const ts = typesOf(res); return ts.length > 1 ? T(res && res.kind === 'diag' ? 'code.diag' : 'code.blend', { ab: keyOf(res) === 'CD' ? 'DC' : keyOf(res) }) : ''; };
// 對照結果頁提到動物時一律寫成「代號-動物」，例如 S-無尾熊（code 為 true 時）
// 寫法跟著該語言的 title.code，只去掉後面括號裡的類型
const codeName = (t) => T('title.code', { t, animal: ANIMAL[t], type: '' }).replace(/\s*[（(].*$/, '');
const ak = (t, code = false) => `<span class="ak ak-${t}">${code ? codeName(t) : ANIMAL[t]}</span>`;
const akList = (res) => { const ts = typesOf(res); return ts.length ? ts.map((t) => ak(t, true)).join(T('join.names')) : T('cham'); };
// 本色花色圓：ts 是類型陣列（例如 ['S','C']）；空陣列＝變色龍（四色鱗片）
const badge = (ts) => `<div class="badge">${(ts.length ? ts : [null]).map((t) => `<svg viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="url(#pat-${t || 'X'})"/></svg>`).join('')}</div>`;
const ghostBadge = () => '<div class="badge"><div class="ghost">?</div></div>';
// code 為 true 時每個「代號-動物」不從中間斷行，要換行只在「＋」的地方換
const animalsOf = (ts, code = false) => ts.length ? ts.map((t) => code ? `<span class="nw">${codeName(t)}</span>` : ANIMAL[t]).join(T('join.names')) : T('cham');
// 主測驗（index.html）記下的「作答編號 → 本色」，例如 "SC"；找不到時回傳 null
function selfTypesOf(rid) {
  try { const m = JSON.parse(localStorage.getItem('disc-peer-self-v1')) || {}; return rid && typeof m[rid] === 'string' ? m[rid].split('') : null; } catch (e) { return null; }
}
// 對照結果頁：兩邊都知道了，各放自己的花色和類型（小字一律用墨色，動物色只用在圖形和大字）
function duoHTML(selfTs, peerTs) {
  return `<div class="peer-pair">
    <div class="f">${badge(selfTs)}<span class="lb">${T('pair.self')}</span><span class="ty">${animalsOf(selfTs, true)}</span></div>
    <span class="arrow" aria-hidden="true">⇄</span>
    <div class="f">${badge(peerTs)}<span class="lb">${T('pair.peer')}</span><span class="ty">${animalsOf(peerTs, true)}</span></div>
  </div>`;
}
function pairHTML(ts, code = false) {
  return `<div class="peer-pair" aria-hidden="true">
    <div class="f">${ts ? badge(ts) : '<div class="badge"><div class="ghost"></div></div>'}<span class="lb">${T('pair.self')}</span>${ts ? `<span class="ty">${animalsOf(ts, code)}</span>` : ''}</div>
    <span class="arrow">⇄</span>
    <div class="f">${ghostBadge()}<span class="lb">${T('pair.peer')}</span><span class="ty muted">${T('pair.wait')}</span></div>
  </div>`;
}

/* ---------- 深色模式開關（同 index.html：沒選過時跟著系統，切換後記住） ---------- */
const darkMQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : !!(darkMQ && darkMQ.matches); };
/* 選單裡的「深色模式」開關：右邊寫開／關 */
const syncTheme = () => { const d = isDark(); $('#m-theme').setAttribute('aria-checked', String(d)); $('#m-theme-v').textContent = T(d ? 'menu.on' : 'menu.off'); };
$('#m-theme').addEventListener('click', () => {
  const t = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; try { localStorage.setItem('disc-theme', t); } catch (e) {}
  syncTheme();
});
if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', syncTheme);
syncTheme();

/* ---------- 頁首「選單」：朋友作答完的結果頁多一個「回到首頁」；帳號（登入／我的歷次結果／登出）、設定（深色模式、分享）、其他（隱私說明） ---------- */
const menu = $('#menu');
function fillAcct() {
  const u = P.user;
  $('#m-signin').hidden = !!u; $('#m-history').hidden = $('#m-signout').hidden = !u;
  $('#m-who').hidden = !u; $('#m-who').textContent = u ? T('menu.who', { email: u.email || '' }) : '';
}
const rateMode = () => P.parseHash(location.hash).mode === 'rate';
function openMenu() {
  $('#m-home-sec').hidden = !rateMode();
  $('#m-acct').hidden = !P.enabled;
  fillAcct();
  if (P.enabled && !P.user) P.init().then(fillAcct).catch(() => {});
  const wide = matchMedia('(min-width:768px)').matches, r = $('#bar-menu').getBoundingClientRect();
  menu.style.top = wide ? Math.round(r.bottom + 8) + 'px' : '';
  menu.style.right = wide ? Math.round(document.documentElement.clientWidth - r.right) + 'px' : '';
  menu.showModal(); $('.menu-in').focus();   // 焦點放在整個清單上，第一項不會一打開就有外框
  $('#bar-menu').setAttribute('aria-expanded', 'true');
}
$('#bar-menu').addEventListener('click', openMenu);
menu.addEventListener('close', () => $('#bar-menu').setAttribute('aria-expanded', 'false'));
menu.addEventListener('click', (e) => { if (e.target === menu) menu.close(); });   // 點選單外面就關
// 朋友的結果頁登入後回到首頁（這頁登入回來會變成邀請頁，對朋友來說看不懂）
$('#m-signin').addEventListener('click', () => { menu.close(); P.signInWithGoogle({ home: rateMode() }).catch(() => toast(T('loginFail'))); });
$('#m-signout').addEventListener('click', async () => { menu.close(); try { await P.signOut(); } catch (e) {} render(); });
$('#m-history').addEventListener('click', () => menu.close());
$('#m-home').addEventListener('click', () => menu.close());
$('#m-feedback').addEventListener('click', e => { e.preventDefault(); menu.close(); try{ sessionStorage.setItem('disc-open-feedback','1'); }catch(err){} location.href='./'; });
$('#m-share').addEventListener('click', async () => {
  menu.close();
  const url = new URL('./', location.href).href, data = { title: T('menu.shareTitle'), text: T('menu.shareText'), url };
  if (navigator.share) {
    try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(data.text + '\n' + url); toast(T('menu.copied')); } catch (e) { toast(T('copyFail')); }
});

/* ---------- 語言切換（同主測驗：disc-lang 共用，?lang= 優先） ---------- */
async function setLang(code, { save = true } = {}) {
  let ok = true, pack = null;
  if (code !== 'zh') { try { pack = await DiscLangs.load(code, true); } catch (e) { ok = false; code = 'zh'; } }
  X = PeerI18n.makeT(code, pack);
  useLang();
  if (save && ok) DiscLangs.save(code);
  // 網址上的 ?lang= 跟著改（重新整理、複製網址都維持同一語言）
  try { const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', code); history.replaceState(history.state, '', u); } } catch (e) {}
  applyStatic();
  document.documentElement.classList.remove('lang-loading');
  $('#toast').textContent = '';
  if (quizActive && relang) relang(); else render();
  if (!ok) toast(PeerI18n.ZH.ui['lang.fail']);
}
DiscLangs.menu($('#bar-lang'), {
  current: () => X.lang,
  href: (code) => '?lang=' + code + location.hash,
  pick: (code) => { setLang(code); },
});
if (X.lang !== 'zh') applyStatic();
if (new URLSearchParams(location.search).has('lang') && X.lang === DiscLangs.current()) DiscLangs.save(X.lang);
document.documentElement.classList.remove('lang-loading');

/* ---------- 作答中要離開時先確認（C2） ---------- */
let quizActive = false;
let relang = null;  // 作答中換語言時，重畫目前這一題用
// 作答中按上一頁：先停在作答畫面問一次（進度已經存在瀏覽器）；選離開才真的回上一頁
const QUIZ_GUARD = 'peerQuiz';
function quizGuard() { try { if (!(history.state && history.state[QUIZ_GUARD])) history.pushState(Object.assign({}, history.state, { [QUIZ_GUARD]: 1 }), ''); } catch (e) {} }
let guardLeft = false;  // 送出後還停在作答時多加的那一筆：上一頁要多退一步，不然要按兩次
window.addEventListener('popstate', () => {
  if (!quizActive) { if (guardLeft) { guardLeft = false; history.back(); } return; }
  askLeave(() => {
    history.back();
    // 前面沒有別的頁面可回：留在這頁，回到開頭（會問要不要接著作答）
    setTimeout(() => { if (!quizActive) render(); }, 400);
  }, quizGuard);
});
// 重新整理、關掉分頁：瀏覽器自己的「要離開嗎？」（有選過答案才問）
window.addEventListener('beforeunload', (e) => { if (quizActive && quizDirty) { e.preventDefault(); e.returnValue = ''; } });
let quizDirty = false;
document.querySelector('.bar-brand').addEventListener('click', (e) => {
  if (!quizActive) return;
  e.preventDefault();
  askLeave(() => { location.href = './'; });
});
function askLeave(go, stay = null) {
  const old = document.querySelector('.leave'); if (old) old.remove();
  const box = document.createElement('div');
  box.className = 'leave'; box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-label', T('lv.t'));
  box.innerHTML = `<p><b>${T('lv.t')}</b>${T('lv.b')}</p><div class="btns"><button class="btn primary" data-stay>${T('lv.stay')}</button><button class="btn" data-go>${T('lv.go')}</button></div>`;
  document.body.appendChild(box);
  box.querySelector('[data-stay]').focus();
  box.querySelector('[data-stay]').addEventListener('click', () => { box.remove(); if (stay) stay(); });
  box.querySelector('[data-go]').addEventListener('click', () => { box.remove(); quizActive = false; go(); });
}
const app = $('#app');
const view = (html, keepScroll = false) => { app.innerHTML = html; if (!keepScroll) window.scrollTo(0, 0); };
// 網址很快換來換去時，較早、還在等伺服器的畫面不能蓋掉新的：每次 render 拿一個編號，等完伺服器先確認自己還是最新的
let renderId = 0;
class Stale extends Error {}
const still = (my) => { if (my !== renderId) throw new Stale(); };
// 其他語言產生的連結走 peer-<代碼>.html（那個語言的連結預覽），它會把人轉到 peer.html?lang=<代碼>，朋友打開就是同一種語言
const pageUrl = (hash) => X.lang !== 'zh' ? new URL(`peer-${X.lang}.html`, location.href).href.split(/[?#]/)[0] + hash : location.origin + location.pathname + hash;
const keyOf = (r) => (!r || !r.key || r.kind === 'none' || r.kind === 'chameleon') ? 'CH' : r.key;

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, 2200);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast(T('copied')); }
  catch (e) { toast(T('copyFail')); }
}
// 「他人角度」分頁的小標籤：'new' 還沒邀請、'invited' 已邀請但還沒有人回覆、數字＝回覆人數、null 不顯示
function tabBadge(state) {
  const b = $('#ptab-badge');
  b.hidden = state == null;
  if (b.hidden) return;
  b.className = 'tab-badge' + (state === 'invited' ? ' inv' : typeof state === 'number' ? ' n' : '');
  b.innerHTML = state === 'new' ? T('tab.new') : state === 'invited' ? T('tab.invited')
    : `<span aria-hidden="true">${state}</span><span class="sr">${T('tab.replies', { n: state })}</span>`;
}
function message(title, body, actions = '') {
  view(`<div class="stack"><h2>${title}</h2><p class="muted">${body}</p>${actions}</div>`);
}
const failView = () => message(T('fail.t'), T('fail.b'), `<button class="btn primary" onclick="render()">${T('retry')}</button>`);

// 回到主測驗看自己的完整結果（首頁有「查看我的結果」；登入的人也可以從「我的歷次結果」打開）
const backLink = () => `<a class="back-link" href="./">${T('back.full')}</a>`;
