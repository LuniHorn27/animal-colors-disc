/* ===== 4. 畫面 ===== */
const $ = s => document.querySelector(s);
let LANG = 'zh';
/* 回到測驗根目錄的路徑：根目錄是空字串，/en/ 這類語言網址是 '../' */
const BASE = DiscLangs.base;
/* 把目前語言套用到 HTML 裡的固定文字（data-i18n＝文字、data-i18n-attr＝屬性、選項＝顯示文字；送出的值不變） */
function applyStatic(){
  document.documentElement.lang = L.htmlLang;
  document.title = t('site.title');
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = t('site.desc');
  document.querySelectorAll('[data-i18n]').forEach(e=>{ e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-animal]').forEach(e=>{ e.textContent = L.animal[e.dataset.i18nAnimal]; });
  document.querySelectorAll('[data-i18n-attr]').forEach(e=>e.dataset.i18nAttr.split(';').forEach(p=>{ const [a,k]=p.split(':'); e.setAttribute(a, t(k)); }));
  document.querySelectorAll('[data-type-link]').forEach(a=>{ a.href = BASE + DiscLangs.article(L.code, a.dataset.typeLink); });   // 首頁四隻動物連到各自的介紹文章
  const discLink = document.getElementById('menu-disc'); if (discLink) discLink.href = BASE + DiscLangs.article(L.code, '');   // 選單的「認識 DISC」依語言連到對應的文章
  document.querySelectorAll('a[href$="privacy.html"],a[href*="privacy.html?"]').forEach(a=>{ a.href = BASE + 'privacy.html' + (L.code==='zh' ? '' : '?lang=' + L.code); });
  const trainersLink = document.getElementById('menu-trainers'); if (trainersLink) trainersLink.hidden = L.code!=='zh';   // 產品頁只有中文
  document.querySelectorAll('select option').forEach(o=>{ o.textContent = o.value==='' ? t('info.choose') : ((L.opts||{})[o.value] ?? o.value); });
}
const STORE='disc-proto-v1';
let st = null;
const save = () => { if (st && st.viewOnly) return; try{ localStorage.setItem(STORE, JSON.stringify(st)); }catch(e){} };
const load = () => { try{ return JSON.parse(localStorage.getItem(STORE)); }catch(e){ return null; } };
const clear = () => { try{ localStorage.removeItem(STORE); }catch(e){} };
/* 其他作答：掃班級連結時，這台裝置上不屬於這個班級的作答先收到這裡（最多 5 份），首頁可以換回來看。
   STORE 一直是「目前這一份」，其他程式不用知道有這份清單 */
const OTHERS='disc-others-v1';
const others = () => { try{ const a = JSON.parse(localStorage.getItem(OTHERS)); return Array.isArray(a) ? a.filter(x=>x && x.seq) : []; }catch(e){ return []; } };
const setOthers = a => { try{ a.length ? localStorage.setItem(OTHERS, JSON.stringify(a.slice(-5))) : localStorage.removeItem(OTHERS); }catch(e){} };
/* 把清單裡的第 i 份換成目前這一份，原本那一份收到清單最後面 */
function swapIn(i){
  const a = others(), next = a.splice(i, 1)[0], cur = load(); if (!next) return null;
  if (cur && cur.seq) a.push(cur);
  if (next.sync && next.sync!=='sent' && next.sync!=='rejected' && BK.enabled && !BK.isQueued(next.sid)) next.sync = 'sent';
  st = next; save(); setOthers(a);
  return next;
}
/* 班級代碼：網址加上 ?c=A101，這份作答就會記錄班級（名字、年齡層、性別、就業狀態、學校、科系皆必填，個人與班級相同） */
const COHORT = (()=>{ const c=new URLSearchParams(location.search).get('c'); return c && /^[A-Za-z0-9_-]{1,32}$/.test(c) ? c : null; })();
const newSid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+Math.random().toString(36).slice(2));
const BK = window.DiscBackend || {enabled:false};
/* 「個人資料」頁開關（js/config.js 的 collectProfile）。關閉時直覺題做完直接送出作答、看結果，不收名字、Email 等個資 */
const COLLECT_PROFILE = !!(window.DISC_CONFIG && window.DISC_CONFIG.collectProfile);

/* 送一筆成效事件到 Google Analytics（頁面最上方已載入）。只送「做了什麼」，不送作答、結果、名字、Email；
   事件清單寫在 privacy.html 的「網站使用統計」。GA 被擋住時什麼都不做 */
function track(name, params){ try{ if (typeof gtag==='function') gtag('event', name, params || {}); }catch(e){} }
const quizMode = s => (s && s.cohort) ? 'class' : 'personal';

function show(id){
  if (id==='s-info'){ if (BK.enabled) BK.prepare(); }
  ['s-home','s-quiz','s-info','s-blind','s-analyzing','s-result','s-history','s-none'].forEach(s=>$('#'+s).hidden = s!==id);
  if (id!=='s-result') document.body.classList.remove('dock-on');
  $('#bar-qmode').hidden = id!=='s-quiz';
  $('#ptabs').hidden = !((id==='s-result' && $('#peer-card')) || id==='s-none');
  if (id==='s-none') $('#ptab-badge').hidden = true;
  document.body.classList.toggle('on-quiz', id==='s-quiz');
  $('#app').classList.toggle('wide', id==='s-result');
  if (FLOW.includes(id) || onTabEntry()) guardOn(id);
  window.scrollTo(0,0);
}
/* 手機的返回鍵／返回手勢：整個網站是同一個網頁，進入作答、結果等畫面時先多記一筆瀏覽紀錄（網址不變），
   按返回時就由網頁自己處理（見下方 popstate），不會直接離開網站 */
const FLOW = ['s-quiz','s-blind','s-info','s-result','s-history'];
function guardOn(id){ try{
  const s = history.state;
  /* 從另一個分頁過來的那一筆只代表結果頁（或「沒有結果」頁），到別的畫面要再記一筆，按返回才會先回到結果頁 */
  if (!(s && s.disc) || (s.tabBack && id!=='s-result' && id!=='s-none')) history.pushState({disc:1}, '');
}catch(e){} }
/* 「我的結果｜他人角度」切換：點過去時先在 sessionStorage 記一下，另一頁打開時把那一筆瀏覽紀錄標成 tabBack。
   在標過的那一頁點回原本的分頁，就用「上一頁」回去，瀏覽紀錄不會越疊越多；按返回也直接回到原本的頁面 */
const TAB_KEY = 'disc-tab-from';
function markTab(){ try{ sessionStorage.setItem(TAB_KEY, 'index:'+Date.now()); }catch(e){} }
function takeTab(from){
  try{ const [f, at] = String(sessionStorage.getItem(TAB_KEY)).split(':'); sessionStorage.removeItem(TAB_KEY); return f===from && Date.now()-at < 30000; }
  catch(e){ return false; }
}
const onTabEntry = () => !!(history.state && history.state.tabBack);
