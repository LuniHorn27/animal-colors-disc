/* 講師產品頁的「申請免費試用」表單。
   資料送到 Supabase Edge Function trial-submit，存進 trial_requests；只有管理者在後台看得到。
   check() 和 backend 的 validate() 規則要一致（字數、信箱和電話格式、人數選項）。 */
(function () {
  'use strict';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const MAX = { name: 60, email: 254, phone: 30, org: 80, when: 60, message: 500 };
  // 電話選填：數字加上 + - ( ) # 空白、「轉」或 ext，至少 6 個數字
  const PHONE_RE = /^(?=(?:\D*\d){6})[\d\s()+#\-.轉ext]+$/i;
  const SIZES = ['1-30', '31-60', '61-200', '200+'];
  const len = (s) => [...s].length;

  // 回傳有問題的欄位和提示；沒問題回傳空物件
  function check(v) {
    const e = {};
    if (!v.name) e.name = '請填您的姓名或稱呼。';
    if (!v.email) e.email = '請填 Email，我們會用它與您聯繫。';
    else if (!EMAIL_RE.test(v.email) || len(v.email) > MAX.email) e.email = 'Email 格式好像不對，例如 name@example.com。';
    if (v.phone && (!PHONE_RE.test(v.phone) || len(v.phone) > MAX.phone)) e.phone = '電話號碼格式好像不對，例如 0912-345-678。';
    for (const k of ['name', 'org', 'when', 'message']) if (len(v[k] || '') > MAX[k]) e[k] = `最多 ${MAX[k]} 字，請縮短一點。`;
    return e;
  }
  const newSid = () => (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID()
    : 't-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12));

  if (typeof window === 'undefined') { module.exports = { check, newSid, SIZES, MAX }; return; }

  const form = document.getElementById('trial-form');
  if (!form) return;
  const CFG = window.DISC_CONFIG || {};
  const enabled = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && CFG.turnstileSiteKey);
  const send = document.getElementById('t-send'), msg = document.getElementById('t-msg');
  const FIELDS = ['name', 'email', 'phone', 'org', 'when', 'size', 'message'];
  const input = (k) => form.elements[k];
  let sid = newSid(), token = null, widget = null, loading = null, needTick = false, waiting = false;
  const TICK = '請勾選「驗證您是人類」，勾選後會自動送出。';

  function values() {
    const v = {};
    FIELDS.forEach((k) => { v[k] = input(k).value.trim(); });
    return v;
  }
  function mark(k, text) {
    const el = input(k), p = document.getElementById('t-' + k + '-err');
    if (!p) return;
    p.textContent = text || '';
    if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  FIELDS.forEach((k) => {
    input(k).addEventListener('input', () => { mark(k, ''); });
    input(k).addEventListener('blur', () => { const v = values(); if (v[k]) mark(k, check(v)[k]); });
  });

  // ---------- 機器人驗證（Cloudflare Turnstile）：開始填表單時才載入 ----------
  function prepareBot() {
    if (!enabled) return Promise.reject(new Error('off'));
    if (!loading) {
      loading = (window.turnstile ? Promise.resolve() : new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true; s.onload = ok; s.onerror = () => no(new Error('turnstile'));
        document.head.appendChild(s);
      })).then(() => {
        widget = window.turnstile.render(document.getElementById('t-bot'), {
          sitekey: CFG.turnstileSiteKey, appearance: 'interaction-only', language: 'zh-tw', theme: 'light',   // 表單底色固定是白色
          callback: (t) => { token = t; needTick = false; },
          'before-interactive-callback': () => { needTick = true; if (waiting) msg.textContent = TICK; },
          'expired-callback': () => { token = null; },
          'error-callback': () => { token = null; },
        });
      });
      loading.catch(() => { loading = null; });
    }
    return loading;
  }
  form.addEventListener('focusin', () => { prepareBot().catch(() => {}); }, { once: true });
  async function takeToken() {
    await prepareBot();
    waiting = true;
    if (needTick && !token) msg.textContent = TICK;
    // 需要申請人自己勾選時多等一下（2 分鐘），其他情況等 20 秒
    const start = Date.now();
    while (!token && Date.now() - start < (needTick ? 120000 : 20000)) await new Promise((r) => setTimeout(r, 200));
    waiting = false;
    msg.textContent = '';
    const t = token;
    token = null;
    try { window.turnstile.reset(widget); } catch (e) {}   // 驗證碼只能用一次
    return t;
  }

  function done(v) {
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'form' });   // 只記錄有人送出，不傳填寫內容
    const box = document.getElementById('trial-done');
    document.getElementById('t-sent-to').textContent = v.email;
    form.hidden = true;
    box.hidden = false;
    box.focus();
  }

  let busy = false;
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (busy) return;
    const v = values(), errs = check(v);
    FIELDS.forEach((k) => mark(k, errs[k]));
    const first = FIELDS.find((k) => errs[k]);
    if (first) { msg.textContent = ''; input(first).focus(); return; }
    busy = true;
    const label = send.textContent;
    send.textContent = '正在送出…';
    send.setAttribute('aria-disabled', 'true');
    msg.textContent = '';
    let status = 0;
    try {
      const t = await takeToken();
      if (t) {
        const res = await fetch(CFG.supabaseUrl + '/functions/v1/trial-submit', {
          method: 'POST',
          headers: { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({ sid, name: v.name, email: v.email, phone: v.phone || null, org: v.org || null, when: v.when || null, size: v.size || null, message: v.message || null, turnstile_token: t }),
        });
        status = res.status;
      }
    } catch (e) { status = 0; }
    busy = false;
    send.textContent = label;
    send.removeAttribute('aria-disabled');
    if (status === 200) { done(v); return; }
    // 填的內容都留著；再按一次會用同一個號碼牌，不會存成兩筆
    msg.textContent = '沒有送出成功，您填的內容還在，請再按一次。一直不行的話，請寄信到 hello@lumineerlab.com。';
  });
})();
