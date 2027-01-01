'use strict';
/* =====================================================================
   一、邀請頁（邀請人）
   ===================================================================== */
// from：從主測驗結果頁或「我的歷次結果」進來時，指定替哪一份作答產生邀請
async function renderInvite(my, from = null) {
  await P.init(); still(my);
  const own = P.loadOwner();
  if (own && own.code && own.ownerToken && (!from || !own.responseId || own.responseId === from)) return renderLinks(own);
  if (P.user) {
    const mine = await P.getMyInvites(); still(my);
    const hit = from ? mine.find((x) => x.response_id === from) : null;
    if (hit) return goHash('#k=' + hit.code);
    if (!from && mine.length && !P.latestClaim()) return goHash('#k=' + mine[0].code);
  }
  // 這個瀏覽器沒有這份（或任何一份）主測驗結果，也沒登入：同一個提示頁，可以去做測驗或登入帳號
  if (!P.user && (from ? !P.resultClaim(from).token : !P.latestClaim())) {
    view(`<div class="stack">
      <h2>${T('need.t')}</h2>
      <p class="muted">${T('need.b')}</p>
      <a class="btn primary block" href="./#agree">${T('need.start')}</a>
      <div class="card stack" style="gap:10px">
        <p style="font-weight:500">${T('need.other')}</p>
        <button class="btn block" id="go-login">${T('need.login')}</button>
      </div>
      <a class="btn block" href="./">${T('need.home')}</a>
    </div>`);
    return bindLogin();
  }
  tabBadge('new');
  view(`<div class="stack">
    <h1>${T('title')}</h1>
    <div class="stack" style="gap:6px">
      <p class="lead">${T('inv.lead')}</p>
      <p class="muted small">${T('inv.sub')}</p>
    </div>
    <div class="card stack" style="gap:8px">
      ${pairHTML(selfTypesOf(from || (P.latestClaim() || {}).id))}
      <p class="small muted" style="text-align:center">${T('inv.pairNote')}</p>
    </div>
    <form class="card stack" id="inv-form" novalidate style="gap:10px">
      <label class="f">${T('inv.nickQ')}
        <input class="input" id="nick" maxlength="12" autocomplete="nickname" placeholder="${T('inv.nickPh')}" required>
      </label>
      <p class="note" id="nick-hint">${T('inv.nickHint')}</p>
    </form>
    <p class="err" id="inv-err" role="alert" hidden></p>
    <button class="btn primary block" id="inv-go" form="inv-form">${T('inv.go')}</button>
    <ul class="dots small muted">
      <li>${T('inv.tip1')}</li>
      <li>${T('inv.tip2')}</li>
      <li>${T('inv.tip3')}</li>
    </ul>
  </div>`);
  const nick = $('#nick'), go = $('#inv-go');
  nick.addEventListener('input', () => {
    const v = nick.value.trim();
    if (v){ nick.removeAttribute('aria-invalid'); $('#inv-err').hidden = true; }
    $('#nick-hint').textContent = v ? T('inv.nickHint2', { v }) : T('inv.nickHint');
  });
  $('#inv-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = nick.value.trim();
    if (!v) { $('#inv-err').textContent = T('inv.need'); $('#inv-err').hidden = false; nick.setAttribute('aria-invalid', 'true'); nick.focus(); return; }
    go.disabled = true; go.textContent = T('inv.going');
    try {
      const out = await P.createInvite(v, from);
      if (!out) {
        $('#inv-err').innerHTML = T('inv.errNoResult');
        $('#inv-err').hidden = false;
        go.disabled = false; go.textContent = T('inv.go');
        return;
      }
      track('peer_invite_create');
      renderLinks(P.loadOwner());
    } catch (err) {
      $('#inv-err').textContent = T('inv.errFail');
      $('#inv-err').hidden = false;
      go.disabled = false; go.textContent = T('inv.go');
    }
  });
}
function bindLogin() {
  const b = $('#go-login');
  if (b) b.addEventListener('click', () => P.signInWithGoogle().catch(() => toast(T('loginFail'))));
}

/* ---------- 傳出邀請連結：手機用系統分享選單，另外放「用 LINE 傳送」；不支援分享的瀏覽器，主按鈕改成複製 ---------- */
const ICON_SHARE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 送一筆成效事件到 Google Analytics：只送「做了什麼」，不送暱稱、邀請碼、作答或結果 */
const track = (name, params) => { try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {} };
const shareText = (nick) => T('lk.shareText', { nick });
const lineUrl = (nick, url) => 'https://line.me/R/share?text=' + encodeURIComponent(shareText(nick) + '\n' + url);
function shareBtnsHTML(nick, url, { copy = true, line = true, copyLabel = T('lk.copyInvite') } = {}) {
  return (navigator.share ? `<button class="btn primary block" data-act="share">${ICON_SHARE}${T('lk.share')}</button>` : `<button class="btn primary block" data-act="copy">${copyLabel}</button>`)
    + (line ? `<button class="btn block" data-act="line">${T('lk.line')}</button>` : '')
    + (copy && navigator.share ? `<button class="btn block" data-act="copy">${copyLabel}</button>` : '');
}
function bindShare(root, nick, url) {
  const on = (act, fn) => root.querySelectorAll(`[data-act="${act}"]`).forEach((b) => b.addEventListener('click', () => { track('share', { content_type: 'peer_invite', method: act }); fn(); }));
  on('share', () => navigator.share({ title: T('title'), text: shareText(nick), url }).catch(() => {}));
  on('copy', () => copy(url));
  // 不用 <a href>：Google Analytics 會自動記錄外連網址，而這個網址裡有暱稱和邀請碼
  on('line', () => window.open(lineUrl(nick, url), '_blank', 'noopener'));
}

function renderLinks(own) {
  const inviteUrl = pageUrl('#r=' + own.code), ownerUrl = pageUrl(`#k=${own.code}.${own.ownerToken}`), nick = own.nickname || '';
  const saveHTML = P.user
    ? `<div class="card"><div class="saved"><span class="ok">✓</span><div><p style="font-weight:500">${T('lk.saved')}</p><p class="small muted">${T('lk.savedB')}</p></div></div></div>`
    : `<div class="warn stack" style="gap:10px" id="save-box">
        <h3 style="font-size:18px;color:var(--ink)">${T('lk.saveT')}</h3>
        <p class="small">${T('lk.saveB')}</p>
        <button class="btn primary block" id="go-login">${T('lk.google')}</button>
        <button class="btn text" id="self-save">${T('lk.self')}</button>
        <div class="stack" id="self-box" style="gap:8px" hidden>
          <p class="small">${T('lk.selfB')}</p>
          <div class="link-box">${esc(ownerUrl)}</div>
          <button class="btn block" id="cp-own">${T('lk.copyOwn')}</button>
        </div>
      </div>`;
  view(`<div class="stack">
    <h1>${T('title')}</h1>
    <div class="card stack" style="gap:10px" id="send-box">
      <div class="ready"><span class="ok">✓</span><p style="font-weight:500">${T('lk.ready')}</p></div>
      <p class="small muted">${T('lk.send', { nick: esc(nick) })}</p>
      ${shareBtnsHTML(nick, inviteUrl, { line: false })}
      <p class="url">${esc(inviteUrl.replace(/^https?:\/\//, ''))}</p>
    </div>
    <div class="card stack" style="gap:10px">
      <div class="stat"><span id="n-line">${T('lk.n0')}</span><b id="n-num">0</b></div>
      <a class="btn block" id="go-owner" href="#k=${own.code}.${own.ownerToken}">${T('lk.seeCmp')}</a>
    </div>
    ${saveHTML}
  </div>`);
  bindShare($('#send-box'), nick, inviteUrl);
  tabBadge('invited');
  const ss = $('#self-save');
  if (ss) ss.addEventListener('click', () => { $('#self-box').hidden = false; ss.hidden = true; });
  const co = $('#cp-own'); if (co) co.addEventListener('click', () => copy(ownerUrl));
  bindLogin();
  // 目前幾個人回覆：有人回覆後，「看對照結果」才變成主要按鈕
  const my = renderId;
  P.getResults(own.code, own.ownerToken).then((res) => {
    if (my !== renderId || !res || !res.groups || !res.groups[0]) return;
    const n = +res.groups[0].n || 0;
    $('#n-line').textContent = n ? T('lk.n', { n }) : T('lk.n0');
    $('#n-num').textContent = n;
    if (n) { $('#go-owner').classList.add('primary'); tabBadge(n); }
  }).catch(() => {});
}
