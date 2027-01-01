/* ===== AI 引導文字（不碰畫面，測試會切出這段） ===== */
const pct = m => Math.round((m-1)/4*100);
/* 副型：只有單一型才有；情境題全部選同一型時，第二名是 0 分，不寫副型 */
const hasSub = r => r.kind==='single' && r.mean[r.secondary] > 1;
/* 產生「用 AI 深入探索你的結果」的全文。r 是 score() 的結果；opt = {rep:解說字典, sub:副型字典, title:結果標題純文字}。沒有結果回傳空字串 */
function aiPrompt(r, opt){
  if (!r || r.kind==='none') return '';
  const rep = opt.rep[r.key]; if (!rep) return '';
  const zh = L.cjk, co = L.colon + L.colonGap;
  const para = a => [].concat(a).join(zh ? '' : ' ');
  const bullets = a => a.map(x => '- ' + x).join('\n');
  const result = [t('ai.r.type', {title:opt.title}), t('ai.r.line', {one:rep.one})];
  if (hasSub(r)) result.push(t('ai.r.sub', {lbl:LBL(r.secondary), sub:opt.sub[r.primary+r.secondary]}));
  result.push(t('ai.r.scores', {list:TYPES.map(c => t('ai.r.score', {lbl:LBL(c), n:pct(r.mean[c])})).join(L.listSep)}));
  const report = [
    t('sec.core') + co + para(rep.core),
    t('sec.good') + co + '\n' + bullets(rep.good),
    (rep.blindTitle || t('sec.blind')) + co + '\n' + bullets(rep.blind),
    t('sec.comm') + co + para(rep.comm),
    t('sec.stress') + co + para(rep.stress) + '\n' + t('sec.stressTip') + co + rep.stressTip,
    t('sec.env') + co + [].concat(rep.env).join(zh ? '；' : '; ') + '\n' + t('sec.jobs') + co + rep.jobs,
  ].join('\n\n');
  return t('ai.prompt', {result:result.join('\n'), report});
}
const AI_SITES = {
  chatgpt:{name:'ChatGPT', url:'https://chatgpt.com/?q=', home:'https://chatgpt.com/'},
  claude:{name:'Claude', url:'https://claude.ai/new?q=', home:'https://claude.ai/new'},
  gemini:{name:'Gemini', home:'https://gemini.google.com/app'}
};
const AI_URL_MAX = 30000; /* 編碼後網址長度上限（Cloudflare 的網址上限約 32KB）；超過就只開首頁，靠貼上 */
const aiUrl = (site, text) => { const u = site.url ? site.url + encodeURIComponent(text) : ''; return u && u.length <= AI_URL_MAX ? u : site.home; };
