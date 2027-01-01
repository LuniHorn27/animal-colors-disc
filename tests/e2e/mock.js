// 在頁面載入前執行：固定亂數、假的後端（不會連到正式資料庫）、記下送出去的資料
(() => {
  let s = 12345; const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  Math.random = rnd;
  let uid = +(sessionStorage.__uid || 0);
  crypto.randomUUID = () => { sessionStorage.__uid = ++uid; return `00000000-0000-4000-8000-${String(uid).padStart(12, '0')}`; };
  const LOG = window.__log = [], log = (...a) => LOG.push(JSON.stringify(a));
  window.addEventListener('error', (e) => log('ERROR', e.message));
  window.addEventListener('unhandledrejection', (e) => log('REJECT', String(e.reason)));
  const M = window.__MOCK || {};
  const user = M.user ? { id: 'u1', email: 'test@example.com' } : null;
  const reply = (name, args) => { log('rpc', name, args); const v = (M.rpc || {})[name]; return Promise.resolve({ data: v === undefined ? true : JSON.parse(JSON.stringify(v)), error: null }); };
  const table = (t) => { const q = new Proxy({}, { get: (_, k) => k === 'then' ? (ok) => ok({ data: (M.table || {})[t] || [], error: null }) : (...a) => { log('table', t, k, a); return q; } }); return q; };
  const fn = (name, body) => { log('invoke', name, body); return (M.fn || {})[name] || { id: '11111111-1111-4111-8111-111111111111', token: 'a'.repeat(64) }; };
  window.supabase = { createClient: () => ({
    auth: { getSession: async () => ({ data: { session: user ? { user } : null } }), onAuthStateChange() {}, signInWithOAuth: async (o) => { log('oauth', o.options.redirectTo.replace(location.origin, '')); return {}; }, signOut: async () => { log('signOut'); } },
    rpc: reply, from: table, functions: { invoke: async (n, o) => ({ data: fn(n, o.body), error: null }) } }) };
  let cb; window.turnstile = { render: (el, o) => { log('turnstile', o.language); cb = o.callback; setTimeout(() => cb('tok'), 10); return 1; }, reset: () => setTimeout(() => cb('tok'), 10), remove() {} };
  const real = window.fetch.bind(window);
  window.fetch = async (u, o) => {
    const url = String(u); if (!url.includes('supabase.co')) return real(u, o);
    const name = url.split('/').pop(), body = JSON.parse(o.body); log('fetch', name, body);
    const v = (M.rpc || {})[name] ?? (M.fn || {})[name] ?? null;
    return new Response(JSON.stringify(v), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  window.open = (u) => { log('open', String(u)); return null; };
  Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { log('clip', t.replaceAll(location.origin, '')); } } });
  Object.defineProperty(navigator, 'share', { value: undefined });
  const toBlob = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function (...a) { const d = this.toDataURL(); let h = 0; for (let i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) | 0; log('canvas', this.width, this.height, h); return toBlob.apply(this, a); };
})();
