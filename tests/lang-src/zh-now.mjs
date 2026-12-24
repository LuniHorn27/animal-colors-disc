// 目前網站上的中文原文，攤平成「位置 → 句子」。新語言的測試和 update.mjs 共用
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { load } from '../load.mjs';
const req = createRequire(import.meta.url);
export function* flat(o, p = '') { if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) yield* flat(v, p ? `${p}.${k}` : k); else yield [p, String(o)]; }
export const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
export function zhNow() {
  const x = load(), I = req('../../js/peer-i18n.js'), B = req('../../js/peer-bank.js'), R = req('../../js/peer-report.js');
  const byId = (a) => Object.fromEntries(a.map((i) => [i.id, i.text]));
  const main = { ui: x.ZH.ui, animal: x.ZH.animal, items: byId(x.ITEMS), pairs: byId(x.PAIRS), attn: byId(x.ATTN), scale: x.SCALE,
    blind: Object.fromEntries(Object.entries(x.BLIND).map(([k, v]) => [k, v.split('。').filter(Boolean).map((s) => s + '。')])), R: x.R_V3, SUB: x.SUB_V3 };
  const peer = { ui: I.ZH.ui, animal: I.ZH.animal, tname: I.ZH.tname, rel: I.ZH.rel, words: B.WORDS,
    report: { TEXT: R.ZH_PACK.TEXT, GAP: R.ZH_PACK.GAP, SECT: R.ZH_PACK.SECT, FEATURE: B.FEATURE } };
  return { main: Object.fromEntries(flat(main)), peer: Object.fromEntries(flat(peer)) };
}
