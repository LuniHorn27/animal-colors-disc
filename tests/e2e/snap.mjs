/* 改版前後比對：在 Chrome 裡把主要流程走一遍，記下每一步的畫面內容、每個元素算出來的樣式和位置、瀏覽器存的資料、送給後端的內容。
   用法（要先有 playwright）：
     node tests/e2e/snap.mjs <改版前的 dist> /tmp/a && node tests/e2e/snap.mjs <改版後的 dist> /tmp/b
     node tests/e2e/compare.mjs /tmp/a /tmp/b
   後端是假的（mock.js），不會寫進正式資料庫。第三個參數可以只跑名稱符合的流程。 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { serve } from './server.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const [dist, out, only] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const MOCK = fs.readFileSync(new URL('mock.js', import.meta.url), 'utf8');
const site = await serve(dist), browser = await chromium.launch();
const PHONE = { width: 390, height: 844 }, PC = { width: 1280, height: 900 };
const sha = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);

const DUMP = () => {
  const strip = document.body.cloneNode(true);
  strip.querySelectorAll('script,style,link').forEach((e) => e.remove());
  const styles = [];
  for (const el of document.querySelectorAll('html,body,body *')) {
    if (/^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) continue;
    const one = (pseudo) => { const c = getComputedStyle(el, pseudo); if (pseudo && (c.content === 'none' || c.content === 'normal')) return ''; let s = ''; for (let i = 0; i < c.length; i++) if (!c[i].startsWith('--')) s += c[i] + ':' + c.getPropertyValue(c[i]) + ';'; return s; };
    const r = el.getBoundingClientRect();
    styles.push([el.tagName + (el.id ? '#' + el.id : '') + '.' + (el.getAttribute('class') || ''), one(null) + '|' + one('::before') + '|' + one('::after') + '|' + [r.x, r.y, r.width, r.height].map((n) => n.toFixed(2))]);
  }
  const box = (s) => Object.fromEntries(Object.keys(s).sort().map((k) => [k, s.getItem(k)]));
  return { title: document.title, lang: document.documentElement.outerHTML.match(/^<html[^>]*>/)[0], url: location.pathname + location.search + location.hash,
    html: strip.innerHTML.replace(/\n\s*\n+/g, '\n').trimEnd(), local: box(localStorage), session: box(sessionStorage), log: window.__log || [], scroll: scrollY, focus: document.activeElement && document.activeElement.id,
    ga: (window.dataLayer || []).map((a) => JSON.stringify(Array.from(a), (k, v) => (v instanceof Date ? 0 : v))), styles };
};
const jobs = [], run = (name, o) => { jobs.push([name, o]); };
async function play(name, { url = '', vp = PHONE, dark = false, mock = {}, local = {}, session = {}, steps = async () => {} }) {
  if (only && !new RegExp(only).test(name)) return;
  const ctx = await browser.newContext({ viewport: vp, colorScheme: dark ? 'dark' : 'light', locale: 'zh-TW', timezoneId: 'Asia/Taipei', reducedMotion: 'reduce', hasTouch: vp === PHONE });
  await ctx.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
  await ctx.addInitScript(`window.__MOCK=${JSON.stringify(mock)};if(!sessionStorage.__init){sessionStorage.__init=1;Object.entries(${JSON.stringify(local)}).forEach(([k,v])=>localStorage.setItem(k,v));Object.entries(${JSON.stringify(session)}).forEach(([k,v])=>sessionStorage.setItem(k,v));}`);
  await ctx.addInitScript(MOCK);
  const page = await ctx.newPage(), errors = [], rec = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith('http://127')) errors.push(r.status() + ' ' + new URL(r.url()).pathname); });
  await page.clock.install({ time: new Date('2027-01-01T10:00:00+08:00') });
  await page.clock.pauseAt(new Date('2027-01-01T10:00:05+08:00'));
  await page.goto(site.url + url, { waitUntil: 'load' });
  const tick = async (ms = 300) => { await page.clock.runFor(ms); await page.evaluate(() => Promise.resolve()); };
  const snap = async (label) => {
    await tick(50); await page.waitForTimeout(60); await tick(50);
    // 等捲動停下來、把樣式轉場直接跑到最後，不然每次拍到的時間點不同
    for (let same = 0, y = -1; same < 3; await page.waitForTimeout(40)) { const now = await page.evaluate(() => scrollY); same = now === y ? same + 1 : 0; y = now; }
    await page.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch { /* 不會結束的動畫就不管 */ } }));
    const d = await page.evaluate(DUMP);
    d.styles = d.styles.map(([n, s]) => [n, sha(s), process.env.FULL ? s : undefined]);
    rec.push({ label, ...d, shot: sha(await page.screenshot({ animations: 'disabled', caret: 'hide', fullPage: true, path: process.env.SHOTS ? path.join(out, `${name}.${label}.png`) : undefined })) });
  };
  try { await tick(600); await steps({ page, tick, snap, click: async (s, ms) => { await page.evaluate((q) => { const e = document.querySelector(q); if (!e) throw new Error('沒有 ' + q); e.click(); }, s); await tick(ms); } }); }
  catch (e) { errors.push('STEP ' + e.message); }
  fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify({ errors, rec }, null, 1));
  console.log(errors.length ? '!!' : 'ok', name, rec.length, errors.join(' | ').slice(0, 200));
  await ctx.close();
}
const just = (label = 'view') => async ({ snap }) => snap(label);

/* ---------- 造一份做完的作答 ---------- */
const ids = (t) => Array.from({ length: 10 }, (_, i) => t + String(i * 1 + 1).padStart(2, '0'));
const SEQ = [...ids('D'), ...ids('I'), 'Q01', ...ids('S'), 'Q02', ...ids('C'), 'R02', 'R03'];
const done = (m, extra = {}) => {
  const answers = {}; 'DISC'.split('').forEach((t) => ids(t).forEach((id, i) => { const lo = Math.floor(m[t]), up = Math.round((m[t] - lo) * 10); answers[id] = lo + (i < up ? 1 : 0); }));
  Object.assign(answers, { Q01: 4, Q02: 1, R02: 3, R03: 3 });
  return { sid: '22222222-2222-4222-8222-222222222222', cohort: null, seq: SEQ, answers, times: Object.fromEntries(SEQ.map((id) => [id, 5000])), idx: 43, info: {}, blind: 'D', blind2: 'I', blindOrders: [['D', 'I', 'S', 'C'], ['C', 'S', 'I', 'D']], rating: null, done: true, startedAt: 1798000000000, finishedAt: 1798000300000, sync: 'sent', modes: ['page'], langs: ['zh'], ...extra };
};
const KIND = { D: [5, 3, 2, 3], I: [3, 5, 3, 2], S: [2, 3, 5, 3], C: [3, 2, 3, 5], DI: [4.6, 4.5, 2, 2.2], IS: [2, 4.6, 4.5, 2], SC: [2, 2.2, 4.6, 4.5], CD: [4.5, 2, 2.2, 4.6], DS: [4.6, 2, 4.5, 2.2], IC: [2, 4.6, 2.2, 4.5], CH: [3.5, 3.4, 3.6, 3.5], none: [3, 3, 3, 3] };
const kind = (k, x) => { const [D, I, S, C] = KIND[k]; return done({ D, I, S, C }, x); };
const P = 'disc-proto-v1', put = (st) => ({ [P]: JSON.stringify(st) });
const RID = '33333333-3333-4333-8333-333333333333', TOK = 'b'.repeat(64), CODE = 'ABCDEFGHJK';
const claims = { 'disc-claim-v1': JSON.stringify({ id: RID, token: TOK }), 'disc-claims-v1': JSON.stringify({ '22222222-2222-4222-8222-222222222222': { id: RID, token: TOK, at: 1 } }) };

/* ---------- 主測驗 ---------- */
const quiz = (list) => async ({ page, tick, snap, click }) => {
  await snap('home'); await click('#bar-menu'); await snap('menu'); await click('#m-theme'); await page.keyboard.press('Escape');
  await click('#start'); await snap('need-agree'); await click('#agree'); await click('#start'); await snap('q1');
  if (list) { await click('#bar-qmode'); await snap('list'); await click('#quiz-done'); await snap('list-missing'); }
  const pick = (i) => [5, 4, 2, 3, 1, 4, 5][i % 7];
  if (list) { const n = await page.locator('.qi').count(); for (let i = 0; i < n; i++) { await page.clock.runFor(900); await page.evaluate(([i, v]) => document.querySelectorAll('.qi')[i].querySelector(`.sc[data-v="${v}"]`).click(), [i, pick(i)]); } await snap('list-full'); await click('#quiz-done'); }
  else for (let i = 0; i < 44; i++) {
    await page.clock.runFor(2500);
    if (i % 3) await click(`#opts .opt[data-v="${pick(i)}"]`, 250); else { await page.keyboard.press(String(pick(i))); await tick(250); }
    if (i === 5) { await click('#prev'); await snap('prev'); await page.keyboard.press('ArrowRight'); await tick(50); }
    if (i === 20) { await page.goBack(); await tick(50); await snap('ask-leave'); await click('#hd-go'); await snap('home-progress'); await page.reload(); await tick(600); await snap('reloaded'); await click('#agree'); await click('#start'); await snap('restart-ask'); await click('#rd-keep'); await snap('resumed'); }
  }
  await snap('blind1'); await click('#blind-opts .opt:nth-child(2)'); await snap('blind2'); await click('#blind-prev'); await click('#blind-opts .opt:nth-child(3)'); await click('#blind-opts .opt:nth-child(1)');
  await snap('analyzing'); await tick(1200); await page.waitForTimeout(150); await tick(1000); await page.waitForTimeout(400); await snap('result');
  for (const s of ['.fold-btn', '#rate .opt:nth-child(4)', '[data-share]']) if (await page.locator(s).count()) { await click(s); await page.waitForTimeout(300); if (s === '[data-share]') await page.locator('#share-out').waitFor({ state: 'visible', timeout: 20000 }); await snap('tap-' + s.replace(/\W/g, '')); }
  for (const b of await page.evaluate(() => [...document.querySelectorAll('[data-ai]')].map((e) => `[data-ai="${e.dataset.ai}"]`))) await click(b);
  await snap('ai'); await click('#footer-feedback'); await snap('feedback'); 
  await page.evaluate(() => { const e = document.querySelector('#fb-ta'); e.value = '很好 <b>'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await click('#fb-go', 400); await page.waitForTimeout(100); await snap('feedback-sent'); await click('#fb-close'); await page.goBack(); await tick(200); await snap('home-done');
};
run('quiz-zh-phone', { steps: quiz(false) });
run('quiz-zh-pc-dark-list', { vp: PC, dark: true, steps: quiz(true) });
run('quiz-en-phone', { url: 'en/', steps: quiz(false) });
for (const k of Object.keys(KIND)) { run('result-' + k, { local: { ...put(kind(k)), ...claims }, vp: k.length > 1 ? PC : PHONE, steps: just() }); run('result-en-' + k, { url: 'en/', local: put(kind(k)), steps: just() }); }
for (const k of ['D', 'SC', 'CH']) run('result-v1-' + k, { url: '?text=v1', local: put(kind(k)), steps: just() });
for (const l of ['zh-hans', 'es', 'ja', 'id', 'ms', 'fil', 'th']) { run('home-' + l, { url: l + '/', steps: just() }); run('result-' + l, { url: l + '/', vp: PC, local: put(kind('DI')), steps: just() }); run('root-' + l, { url: '?lang=' + l, steps: just() }); }
run('result-320', { vp: { width: 320, height: 640 }, local: put(kind('CD')), steps: just() });
run('result-768-dark', { vp: { width: 768, height: 1024 }, dark: true, local: put(kind('IS')), steps: just() });
run('lang-switch', { local: put(kind('D')), steps: async ({ page, snap, click }) => { await click('#bar-lang'); await snap('menu'); await page.evaluate(() => document.querySelector('#lang-menu a[hreflang="en"]').click()); await page.waitForLoadState('load'); await page.waitForTimeout(200); await snap('en'); } });
run('dev-demo', { url: '?dev', steps: async ({ snap, click }) => { await click('#agree'); await click('#start'); await click('#demo'); await snap('blind'); await click('#blind-opts .opt'); await click('#blind-opts .opt', 1600); await snap('result'); } });
const SB = require(path.join(path.resolve(dist), 'animal-colors-disc/js/scenario-bank.js'));
{ const seq = [...Object.keys(SB.ITEMS).slice(0, 23), ...Object.keys(SB.ATTN)], orders = Object.fromEntries(seq.map((i) => [i, 'DISC']));
  const answers = Object.fromEntries(seq.map((i, n) => [i, i in SB.ATTN ? SB.ATTN[i].ans : 'DDISDC'[n % 6]]));
  run('scenario-result', { local: put({ ...done({ D: 3, I: 3, S: 3, C: 3 }), seq, orders, answers, times: Object.fromEntries(seq.map((i) => [i, 9000])) }), steps: just() });
  const part = { ...answers }; seq.slice(10).forEach((i) => delete part[i]);
  run('scenario-resume', { local: put({ ...done({ D: 3, I: 3, S: 3, C: 3 }), seq, orders, answers: part, done: false, idx: 10, blindOrders: undefined, sync: undefined }), steps: async ({ snap, click }) => { await click('#resume'); await snap('q'); await click('#opts .opt'); await snap('next'); await click('#bar-qmode'); await snap('list'); } }); }
for (const [n, r] of Object.entries({ ok: { ok: true, name: '示範班' }, not_open: { ok: false, reason: 'not_open' }, closed: { ok: false, reason: 'closed' }, bad: { ok: false, reason: 'not_found' } }))
  run('class-' + n, { url: '?c=demo-1', mock: { rpc: { check_class: r } }, local: n === 'bad' ? {} : put(kind('S')), steps: async ({ snap, click }) => { await snap('home'); if (n !== 'ok') return; await click('#agree'); await click('#start'); await snap('quiz'); } });
const row = (k, i) => { const s = kind(k); return { id: RID.replace(/3$/, i), created_at: `2026-12-2${i}T03:00:00Z`, seq: s.seq, answers: s.answers, times: s.times, info: {}, blind: 'D', blind2: 'I', rating: 4 }; };
const member = { user: 1, table: { responses: [row('D', 1), row('SC', 2), row('none', 3)] }, rpc: { get_my_peer_invites: [{ code: CODE, response_id: RID.replace(/3$/, 1), n: 2, nickname: '小安' }], delete_my_result: 1, delete_my_data: 2, get_peer_results: { groups: [{ n: 3 }] } } };
run('member', { local: { ...put(kind('D')), ...claims, 'sb-x-auth-token': '1' }, mock: member, steps: async ({ page, snap, click }) => {
  await snap('result'); await click('#m-history'); await snap('history'); await click('[data-i="1"]'); await snap('old'); await page.goBack(); await page.waitForTimeout(100); await snap('back'); await click('[data-del="0"]'); await snap('ask'); await click('[data-delok="0"]'); await snap('deleted'); await click('#del-open'); await click('#del-ok'); await snap('all'); await click('#hist-out'); await snap('out'); } });
run('none-page', { session: { 'disc-tab-from': 'peer:1798768805000' }, steps: just() });
run('line-browser', { local: put(kind('D')), steps: just() });
run('outbox', { local: { ...put(kind('D', { sync: 'pending' })), 'disc-outbox-v1': JSON.stringify([{ sid: '22222222-2222-4222-8222-222222222222', payload: { sid: 'x' }, rating: 3, at: 1 }]) }, steps: async ({ tick, page, snap }) => { await tick(1000); await page.waitForTimeout(200); await tick(1000); await snap('sent'); } });

/* ---------- 換個角度看自己 ---------- */
const inv = { get_peer_invite: { nickname: '小安', is_open: true }, create_peer_invite: { code: CODE, owner_token: TOK } };
run('peer-need', { url: 'peer', steps: just() });
for (const l of ['', 'en', 'ja', 'th']) run('peer-invite-' + l, { url: 'peer' + (l && '?lang=' + l), vp: l ? PC : PHONE, mock: { rpc: inv }, local: { ...claims, 'disc-peer-self-v1': JSON.stringify({ [RID]: 'SC' }) }, steps: async ({ page, snap, click, tick }) => {
  await snap('form'); await click('#inv-go'); await snap('need'); await page.evaluate(() => { const e = document.querySelector('#nick'); e.value = '小安'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await click('#inv-go'); await page.waitForTimeout(100); await tick(); await snap('links'); await click('#self-save'); await click('[data-act]'); await snap('self'); await click('#bar-menu'); await snap('menu'); } });
const rated = { id: 'r1', ref: 'x', scores: { D: 6, I: 2, S: -5, C: -3 }, result: { key: 'D', kind: 'single', primary: 'D', secondary: 'I', order: ['D', 'I', 'C', 'S'] } };
for (const l of ['', 'en']) run('peer-rate-' + l, { url: 'peer' + (l && '?lang=' + l) + '#r=' + CODE, mock: { rpc: inv, fn: { 'peer-submit': rated } }, steps: async ({ page, snap, click, tick }) => {
  await snap('intro'); await click('#r-start'); await snap('need'); await click('[data-rel]'); await page.evaluate(() => document.querySelectorAll('input').forEach((e) => { if (e.type === 'text' || !e.type) { e.value = '朋友A'; e.dispatchEvent(new Event('input', { bubbles: true })); } })); await click('#r-start'); await snap('q1');
  for (let i = 0; i < 12; i++) { await tick(1500); const ks = await page.evaluate(() => [...new Set([...document.querySelectorAll('.pick')].map((b) => b.dataset.k))]); for (const [j, k] of ks.entries()) await click(`.pick[data-k="${k}"][data-w]:nth-of-type(1)`).catch(() => {}).then(() => page.evaluate(([k, n]) => { const b = [...document.querySelectorAll(`.pick[data-k="${k}"]`)]; b[n % b.length].click(); }, [k, i + j + 1])); if (i === 1) await snap('q2'); if (await page.locator('#q-next').count()) await click('#q-next'); }
  await snap('last'); if (await page.locator('#q-send').count()) await click('#q-send', 500); await page.waitForTimeout(150); await tick(500); await page.waitForTimeout(100); await snap('result'); await page.evaluate(() => { document.querySelector('.fold-btn')?.click(); document.querySelector('#rate .opt')?.click(); }); await snap('open'); } });
const R = (o, k, key = o.slice(0, k)) => ({ key: { ID: 'DI', CD: 'CD' }[key] || key, kind: k > 1 ? 'combo' : 'single', primary: o[0], secondary: o[1], order: o.split('') });
const res = (n) => ({ nickname: '小安', is_open: true, self_result: R('SCID', 2), self_mean: { D: 2.2, I: 2.6, S: 4.5, C: 4.4 }, n_anon: n ? 1 : 0, anon: n ? [{ result: R('DICS', 1) }] : [], named: n ? [{ name: '阿明', relation: '朋友', result: R('DISC', 2) }, { name: '媽 <i>', relation: '家人', result: R('SCID', 2) }].slice(0, n) : [], groups: [{ relation: '全部', n, scores: { D: 4, I: 3, S: -2, C: -5 } }, ...(n ? [{ relation: '朋友', n: 1, scores: { D: 6, I: 3, S: -4, C: -5 } }] : [])] });
for (const n of [0, 1, 3]) for (const l of ['', 'en']) run(`peer-owner-${n}${l}`, { url: 'peer' + (l && '?lang=' + l) + `#k=${CODE}.${TOK}`, vp: n === 1 ? PC : PHONE, dark: n === 1, mock: { rpc: { get_peer_results: res(n), set_peer_invite_open: true } }, steps: async ({ page, snap, click }) => { await snap('all'); if (!n) return; await click('[data-g="朋友"]'); await snap('friend'); await page.evaluate(() => document.querySelectorAll('[data-ng]')[1]?.click()); await click('#sw'); await snap('closed'); } });
run('peer-owner-bad', { url: `peer#k=${CODE}.${TOK}`, mock: { rpc: { get_peer_results: null } }, steps: just() });

/* ---------- 其他頁面 ---------- */
const files = fs.readdirSync(path.join(dist, 'animal-colors-disc'), { recursive: true }).filter((f) => /(^|\/)disc[^/]*\.html$/.test(f)).map((f) => f.replace(/\.html$/, '')).sort();
for (const f of files) for (const [v, vp, dark] of [['phone', PHONE, true], ['pc', PC, false]])
  run(`page-${f.replace('/', '_')}-${v}`, { url: f, vp, dark, steps: async ({ page, snap }) => { await snap('top'); await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); scrollTo(0, document.documentElement.scrollHeight / 2); dispatchEvent(new Event('scroll')); }); await page.waitForTimeout(80); await snap('mid'); } });
for (const f of ['privacy', 'privacy?lang=ja', 'for-trainers', 'teacher', 'admin', 'peer-en', 't']) for (const [v, vp] of [['phone', PHONE], ['pc', PC]]) run(`page-${f.replace(/\W/g, '_')}-${v}`, { url: f, vp, steps: just() });
await Promise.all(Array.from({ length: +process.env.JOBS || 4 }, async () => { while (jobs.length) await play(...jobs.shift()); }));
await browser.close(); site.close();
