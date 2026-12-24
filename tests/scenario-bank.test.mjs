// 情境題題庫、出題順序、計分，以及收件程式算出來要和網頁一樣
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';
const B = createRequire(import.meta.url)('../js/scenario-bank.js');

const rnd = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
function attempt(r, lean) {
  const q = B.makeQuiz(r), answers = {}, times = {};
  for (const id of q.seq) {
    const o = B.TYPES.slice().sort((a, b) => ((lean?.[b] || 0) + r() * 3) - ((lean?.[a] || 0) + r() * 3));
    answers[id] = id in B.ATTN && r() < 0.9 ? B.ATTN[id].ans : o[0];
    times[id] = Math.floor(r() * 9000);
  }
  return { ...q, answers, times };
}

test('題庫：16 個主題都有生活和工作，每題四個不同的做法', () => {
  assert.equal(Object.keys(B.ITEMS).length, 32);
  const all = Object.values(B.ITEMS).flatMap((x) => B.TYPES.map((t) => x[t]));
  assert.equal(new Set(all).size, 128);
  assert.equal(new Set(Object.values(B.ITEMS).map((x) => x.stem)).size, 32);
});
test('題庫：從字面猜不出是哪一型（長度接近、開頭的字不集中在同一型）', () => {
  const items = Object.values(B.ITEMS), len = B.TYPES.map((t) => items.reduce((s, x) => s + x[t].length, 0) / 32);
  assert.ok(Math.max(...len) - Math.min(...len) < 3, `平均字數 ${len}`);
  for (const w of ['先', '直接', '馬上']) for (const t of B.TYPES) {
    const n = items.filter((x) => x[t].startsWith(w)).length; assert.ok(n <= 8, `${t} 有 ${n} 題用「${w}」開頭`);
  }
});
test('出題：23 題＋兩題確認題，16 個主題都有，同一主題兩題隔開', () => {
  const r = rnd(7), first = new Set(), used = {};
  for (let i = 0; i < 2000; i++) {
    const { seq, orders } = B.makeQuiz(r);
    const ids = seq.filter((id) => id in B.ITEMS);
    assert.equal(seq.length, 25); assert.equal(new Set(seq).size, 25);
    assert.equal(ids.length, 23); assert.equal(new Set(ids.map((id) => id.slice(1))).size, 16);
    const a = [seq.indexOf('Q03'), seq.indexOf('Q04')].sort((x, y) => x - y);
    assert.ok(a[0] >= 5 && a[0] <= 9 && a[1] - a[0] >= 6 && a[1] <= 20, String(a));
    ids.forEach((id) => { used[id] = (used[id] || 0) + 1; });
    for (const id of seq) {
      if (id[0] === 'L' && seq.includes('W' + id.slice(1))) assert.ok(Math.abs(seq.indexOf(id) - seq.indexOf('W' + id.slice(1))) >= 8);
      assert.equal([...orders[id]].sort().join(''), 'CDIS');
    }
    first.add(seq[0]);
  }
  assert.equal(first.size, 32);
  // 每題被抽到的機會相同：23/32
  for (const id in B.ITEMS) assert.ok(Math.abs(used[id] / 2000 - 23 / 32) < 0.05, `${id} ${used[id]}`);
});
test('計分：分數就是選了這一型做法的比例，平均固定 25', () => {
  const st = attempt(rnd(1)), pct = (m) => (m - 1) / 4 * 100;
  const s = B.score(st);
  assert.ok(Math.abs(B.TYPES.reduce((a, t) => a + pct(s.mean[t]), 0) - 100) < 1e-9);
  assert.equal(pct(s.avg), 25);
  st.seq.filter((id) => id in B.ITEMS).forEach((id, i) => { st.answers[id] = i < 17 ? 'D' : 'S'; });
  const d = B.score(st);
  assert.deepEqual(d.mean, { D: 1 + 68 / 23, I: 1, S: 1 + 24 / 23, C: 1 });
  assert.equal(d.key, 'D'); assert.equal(d.level, 'high');
});
test('判定：五種情況；同分時先選到的排前面', () => {
  const k = (D, I, S, C) => { const c = B.classify({ D, I, S, C }); return [c.kind, c.key, c.level]; };
  assert.deepEqual(k(7, 6, 6, 4), ['chameleon', 'CH', null]);
  assert.deepEqual(k(10, 5, 4, 4), ['single', 'D', 'mid']);
  assert.deepEqual(k(9, 7, 4, 3), ['combo', 'DI', null]);
  assert.deepEqual(k(9, 3, 8, 3), ['diag', 'DS', null]);
  assert.deepEqual(k(8, 6, 7, 2), ['single', 'D', 'low']);
  assert.equal(B.classify({ D: 12, I: 12, S: 4, C: 4 }, B.seenOrder(['a', 'b'], { a: 'I', b: 'D' })).primary, 'I');
});
test('同一個位置連選 8 題會標記；沒有順序資料就不判斷', () => {
  const st = attempt(rnd(3));
  st.seq.forEach((id) => { st.answers[id] = st.orders[id][0]; });
  assert.equal(B.score(st).flags.longRun, true);
  assert.equal(B.score({ ...st, orders: undefined }).flags.longRun, false);
});

// 收件程式不在公開的 repo；本機有才比對
const paths = ['../backend/未上線/v25_submit_index.ts', '../backend/functions/submit/index.ts'].map((p) => new URL(p, import.meta.url));
const file = paths.find((p) => fs.existsSync(p) && fs.readFileSync(p, 'utf8').includes('scoreScenario'));
test('收件程式：計分和網頁相同，格式不對的擋下來', { skip: !file }, () => {
  const src = fs.readFileSync(file, 'utf8'), a = src.indexOf('const BANK_VERSION'), b = src.indexOf('async function sha256Hex');
  const js = stripTypeScriptTypes(src.slice(a, b)).replace(/^export /gm, '');
  const S = new Function(js + ';return {validate, scoreScenario, score};')();
  const r = rnd(42), round = (x) => Math.round(x * 1000) / 1000, body = (st) => ({ bank_version: 's1.0', ...st, info: {} });
  const kinds = new Set();
  for (let i = 0; i < 2000; i++) {
    const st = attempt(r, Object.fromEntries(B.TYPES.map((t) => [t, r() * 4])));
    const v = S.validate(body(st)), srv = S.scoreScenario(v.seq, v.answers, v.times, v.orders), web = B.score(st);
    kinds.add(web.kind);
    for (const k of ['kind', 'key', 'primary', 'secondary', 'level', 'order']) assert.deepEqual(srv.result[k], web[k]);
    for (const t of B.TYPES) { assert.equal(srv.result.mean[t], round(web.mean[t])); }
    assert.equal(srv.result.gap, round(web.gap)); assert.equal(srv.result.spread, round(web.spread));
    assert.deepEqual(srv.flags, web.flags);
  }
  assert.deepEqual([...kinds].sort(), ['chameleon', 'combo', 'diag', 'single']);
  const bad = (f) => { const p = body(structuredClone(attempt(r))); f(p, p.seq); assert.throws(() => S.validate(p)); };
  bad((p, q) => { p.answers[q[0]] = 'X'; }); bad((p, q) => { p.answers[q[0]] = 3; }); bad((p, q) => { p.answers[q[0]] = 'DS'; });
  bad((p, q) => { delete p.answers[q[0]]; }); bad((p, q) => { p.orders[q[0]] = 'DDIS'; }); bad((p) => { delete p.orders; });
  bad((p, q) => { q[0] = 'L99'; }); bad((p, q) => { q[1] = q[0]; }); bad((p) => { p.bank_version = 'v0.4'; }); bad((p) => { p.bank_version = 's9'; });
  bad((p, q) => { p.times[q[0]] = -1; }); bad((p) => { p.answers.extra = 'D'; });
});
