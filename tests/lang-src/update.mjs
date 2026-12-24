// 記下翻譯時對應的中文版本：確認字典已經跟上現在的中文之後才執行
// 用法：node tests/lang-src/update.mjs es（可以一次寫多個代碼）
import fs from 'node:fs';
import { zhNow, hash } from './zh-now.mjs';
const now = zhNow(), codes = process.argv.slice(2);
if (!codes.length) { console.error('請寫語言代碼，例如 es'); process.exit(1); }
for (const code of codes) {
  const out = {};
  for (const part of ['main', 'peer']) out[part] = Object.fromEntries(Object.entries(now[part]).map(([k, v]) => [k, hash(v)]));
  fs.writeFileSync(new URL(`${code}.json`, import.meta.url), JSON.stringify(out, null, 1) + '\n');
  console.log(`${code}：記下 ${Object.keys(out.main).length + Object.keys(out.peer).length} 句`);
}
