/* App 內建瀏覽器（LINE、Facebook、Instagram）常常不能下載檔案、不能叫出分享選單 */
const UA = navigator.userAgent || '';
const IN_APP = /\bLine\//i.test(UA) ? 'LINE' : /FBAN|FBAV|FB_IAB|FBIOS/i.test(UA) ? 'Facebook' : /Instagram/i.test(UA) ? 'Instagram' : '';
function externalURL(){ const u=new URL(location.href); if (IN_APP==='LINE') u.searchParams.set('openExternalBrowser','1'); return u.toString(); }
function inAppNoteHTML(where){
  if (!IN_APP) return '';
  const how = IN_APP==='LINE' ? `<a class="btn" href="${esc(externalURL())}">${t('inapp.open')}</a>` : `<span>${t('inapp.how')}</span>`;
  const why = t(where==='home' ? 'inapp.home' : 'inapp.result', {app:IN_APP});
  return `<div class="warn inapp"><p>${why}</p>${how}</div>`;
}
/* 分享測驗連結（不含個人結果）。頁首的「分享測驗」和結果頁的「邀請朋友測DISC」共用 */
const testURL = () => SITE_URL ? `https://${SITE_URL}/${DiscLangs.get(LANG).dir}` : location.origin + location.pathname;
let toastTimer = 0;
function toast(t, long){ const el=$('#toast'); el.textContent=t; clearTimeout(toastTimer); if (t) toastTimer=setTimeout(()=>el.textContent='', long ? 12000 : 4000); }
/* 深色模式開關：沒選過時跟著系統顯示；切換後記住 */
const darkMQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
const isDark = () => { const t=document.documentElement.dataset.theme; return t ? t==='dark' : !!(darkMQ && darkMQ.matches); };
/* 選單裡的「深色模式」開關：右邊寫目前是開還是關 */
const syncTheme = () => { const on = isDark(); $('#m-theme').setAttribute('aria-checked', String(on)); $('#m-theme-v').textContent = t(on ? 'menu.on' : 'menu.off'); };
$('#m-theme').addEventListener('click', ()=>{
  const t = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; try{ localStorage.setItem('disc-theme', t); }catch(e){}
  syncTheme();
});
if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', syncTheme);
syncTheme();
$('#m-share').addEventListener('click', ()=>{ menu.close(); shareTest(t('test.shareText'), toast); });
async function inviteFriends(){
  return shareTest(t('test.inviteText'), m=>{ $('#invite-msg').textContent = m; });
}
async function shareTest(text, out){
  track('share', {content_type:'test'});
  const data = {title:t('test.shareTitle'), text, url:testURL()};
  if (navigator.share){
    try { await navigator.share(data); out(''); return; }
    catch(e){ if (e && e.name==='AbortError'){ out(''); return; } }
  }
  if (await copyText(`${data.text}\n${data.url}`)) out(t('test.copied'));
  else out(t('test.copyThis', {url:data.url}), true);
}
/* 複製文字：先用新的剪貼簿功能，不行再用舊方法（App 內建瀏覽器常常只支援舊方法） */
async function copyText(t){
  try { await navigator.clipboard.writeText(t); return true; } catch(e){}
  try { const ta=document.createElement('textarea'); ta.value=t; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length); const ok=document.execCommand('copy'); ta.remove(); return ok; } catch(e){ return false; }
}
const aiTextFor = r => aiPrompt(r, {rep:REP(), sub:SUBT(), title:titleLines(r).flat().map(p=>p.text).join('')});
/* 點 AI 按鈕：必須先開新分頁（任何 await 之前，才不會被瀏覽器擋），再複製文字；複製失敗就自動展開全文讓使用者手動複製 */
async function aiOpen(site, text, btn){
  if (btn){ btn.classList.remove('pressed'); void btn.offsetWidth; btn.classList.add('pressed'); }
  track('ai_open', {method:site || 'copy'});
  if (site) window.open(aiUrl(AI_SITES[site], text), '_blank', 'noopener');
  const ok = await copyText(text);
  const m = document.querySelector('.share-msg[data-msg="ai"]'), d = $('#ai-preview');
  if (m){
    m.textContent = ok ? t('ai.copied') : t('ai.copyFail');
    m.classList.remove('ai-ok'); void m.offsetWidth; /* 每次成功都重新播一次動畫與底色，等於再提醒一次 */
    if (ok) m.classList.add('ai-ok');
  }
  if (!ok && d) d.open = true;
}
async function shareResult(r, where){
  track('share', {content_type:'result_image'});
  const msg = s => { const m=document.querySelector(`.share-msg[data-msg="${where}"]`); if (m) m.textContent=s; };
  msg(t('share.making'));
  const img = lastImage || await buildShareImage(r, false);
  const label = animalLine(r);
  const file = img.blob ? new File([img.blob], img.name, {type:'image/png'}) : null;
  if (file && navigator.canShare && navigator.canShare({files:[file]})){
    const host = siteHost(), link = host ? t('share.link', {url:`${location.protocol}//${host}${LANG==='zh' ? '' : '/' + DiscLangs.get(LANG).dir}`}) : '';
    try { await navigator.share({files:[file], title:t('share.title'), text:t('share.text', {label})+link}); msg(''); return; }
    catch(e){ if (e && e.name==='AbortError'){ msg(''); return; } }
  }
  if (img.blob && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
    try { await navigator.clipboard.write([new ClipboardItem({'image/png': img.blob})]); msg(t('share.copied')); return; }
    catch(e){}
  }
  buildShareImage(r, true);
  msg(t('share.unsupported'));
}
