// 比對 snap.mjs 的兩份結果：node tests/e2e/compare.mjs /tmp/a /tmp/b
import fs from 'node:fs';
const [a, b] = process.argv.slice(2), names = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort();
// HTML 註解看不到也不影響程式，比對前拿掉；測試伺服器的連接埠和 blob 網址每次都不同，也統一
const load = (f) => { const o = JSON.parse(fs.readFileSync(f, 'utf8').replace(/127\.0\.0\.1:\d+/g, 'HOST').replace(/blob:http:\/\/HOST\/[0-9a-f-]{36}/g, 'blob:X')); for (const r of o.rec) if (r.html) r.html = r.html.replace(/<!--[\s\S]*?-->\n?/g, ''); return o; };
const A = names(a), B = names(b); let bad = 0, steps = 0, els = 0;
if (A.join() !== B.join()) { bad++; console.log('流程數不同', A.length, B.length); }
for (const f of A.filter((x) => B.includes(x))) {
  const x = load(`${a}/${f}`), y = load(`${b}/${f}`), diff = [];
  if (JSON.stringify(x.errors) !== JSON.stringify(y.errors)) diff.push(`錯誤訊息：${x.errors} → ${y.errors}`);
  if (x.rec.length !== y.rec.length) diff.push(`步驟數 ${x.rec.length} → ${y.rec.length}`);
  x.rec.forEach((r, i) => { const s = y.rec[i]; if (!s) return; steps++; els += r.styles.length;
    for (const k of Object.keys(r)) if (JSON.stringify(r[k]) !== JSON.stringify(s[k])) {
      let d = ''; if (k === 'styles') { const j = r[k].findIndex((e, n) => JSON.stringify(e) !== JSON.stringify(s[k][n])); d = `第 ${j} 個 ${r[k][j][0]}／共 ${r[k].filter((e, n) => JSON.stringify(e) !== JSON.stringify(s[k][n])).length} 個`; }
      else { const p = JSON.stringify(r[k]), q = JSON.stringify(s[k]); let j = 0; while (p[j] === q[j]) j++; d = `…${p.slice(Math.max(0, j - 60), j + 60)} → …${q.slice(Math.max(0, j - 60), j + 60)}`; }
      diff.push(`${r.label}.${k}：${d}`); } });
  if (diff.length) { bad++; console.log(`✗ ${f}\n   ` + diff.slice(0, 6).join('\n   ')); }
}
console.log(`${A.length} 個流程、${steps} 個畫面、${els} 個元素；不一致的流程：${bad}`);
process.exit(bad ? 1 : 0);
