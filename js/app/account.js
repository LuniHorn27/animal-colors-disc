/* ===== 會員：Google 登入、保存結果、我的歷次結果 ===== */
const CONTACT = 'hello@lumineerlab.com';
let USER = null;
const fmtDate = d => new Date(d).toLocaleDateString(L.locale, L.dateOpts);
/* 結果頁的額外區塊：看過去的結果時顯示提示列；看自己剛做完的結果時顯示「保存這次結果」 */
function resultExtras(r){
  const el = $('#s-result');
  if (st.viewOnly){
    el.insertAdjacentHTML('afterbegin', `<div class="card view-bar"><p>${t('view.past', {date:fmtDate(st.finishedAt)})}</p><button class="btn" id="back-history">${t('view.back')}</button></div>`);
    $('#back-history').addEventListener('click', ()=>openHistory());
    ['#again','#again-confirm','#rate'].forEach(q=>{ const x=$(q); if (!x) return; (q==='#rate' ? x.closest('.card') : x).hidden = true; });
    return;
  }
  if (!BK.enabled || r.kind==='none') return;
  const sc = el.querySelector('#share-card'), anchor = sc ? sc.closest('.pair') : el.querySelector('.rate-card');
  if (!anchor) return;
  anchor.insertAdjacentHTML('afterend', '<div class="card account" id="save-card"></div>');
  renderSaveCard();
  $('#save-card').insertAdjacentHTML('afterend', '<div class="card" id="peer-card"></div>');
  renderPeerCard();
  /* 「換個角度看自己」卡片捲進畫面時「？」轉一圈、彈兩下，按過裡面的按鈕就不再動 */
  const pc = $('#peer-card');
  if (window.IntersectionObserver){
    let tapped = false;
    pc.addEventListener('click', e=>{ if (e.target.closest('.btn')) tapped = true; });
    const io = new IntersectionObserver(es=>es.forEach(e=>{
      if (!e.isIntersecting) return;
      if (tapped){ io.disconnect(); return; }
      pc.classList.remove('nudge'); void pc.offsetWidth; pc.classList.add('nudge');
    }), {threshold:.6});
    io.observe(pc);
    /* 動畫在「？」上，等虛線圈轉完（最晚結束的那個）再拿掉 */
    pc.addEventListener('animationend', e=>{ if (e.animationName==='peer-spin') pc.classList.remove('nudge'); });
  }
  const hero = el.querySelector('.hero');
  if (hero){
    hero.insertAdjacentHTML('beforeend', `<a class="peer-teaser" href="#peer-card">${t('peer.teaser', {a:esc(peerShort(r))})}</a>`);
    hero.querySelector('.peer-teaser').addEventListener('click', (e)=>{
      e.preventDefault();
      $('#peer-card').scrollIntoView({behavior:reduceMotion()?'auto':'smooth', block:'start'});
    });
  }
}
/* 邀請頁（peer.html）要顯示自評花色，但它不會計分：先把這份作答的本色記在瀏覽器裡（作答編號 → 例如 "SC"，變色龍是空字串） */
function rememberPeerSelf(rid, r){
  try { const m = JSON.parse(localStorage.getItem('disc-peer-self-v1')) || {}; m[rid] = peerTypes(r).join(''); localStorage.setItem('disc-peer-self-v1', JSON.stringify(m)); } catch(e){}
}
/* 動物名稱（不含代號），例如「無尾熊＋貓頭鷹」 */
const peerShort = r => titleParts(r).map(p=>p.t?(L.cjk?L.animal[p.t]:LBL(p.t)):p.text).join('');
const peerTypes = r => r.kind==='single' ? [r.primary] : (r.kind==='combo'||r.kind==='diag') ? r.order.slice(0,2) : [];
function peerBadgeHTML(r){
  const ts = peerTypes(r);
  const circles = ts.length ? ts.map(t=>`<svg viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="url(#pat-${t})"/></svg>`).join('')
    : '<svg viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="url(#pat-X)"/></svg>';
  return `<div class="peer-pair" aria-hidden="true">
    <div class="f"><div class="peer-badge">${circles}</div><span class="lb">${t('peer.self')}</span><span class="ty">${esc(peerShort(r))}</span></div>
    <span class="arrow">⇄</span>
    <div class="f"><div class="peer-badge"><div class="ghost"><span>?</span></div></div><span class="lb">${t('peer.others')}</span><span class="ty" style="color:var(--muted)">${t('peer.wait')}</span></div>
  </div>`;
}
/* 他評「換個角度看自己」的入口：放在「想保留這次結果嗎？」下面，自己的結果處理好了再邀請別人評。
   要等作答送出、拿到這份作答的編號（disc-claims-v1）之後才能按 */
/* 他評頁的連結：其他語言帶 ?lang=，打開就是同一種語言 */
const peerHref = hash => BASE + 'peer.html' + (L.code==='zh' ? '' : '?lang=' + L.code) + hash;
/* 邀請進度：'new' 還沒邀請、'invited' 已邀請但還沒有人回覆、數字＝回覆人數。
   上方「他人角度」分頁的小標籤和卡片標題旁的「新」都跟著這個狀態 */
function setPeerState(state){
  const b = $('#ptab-badge');
  b.className = 'tab-badge' + (state==='invited' ? ' inv' : typeof state==='number' ? ' n' : '');
  b.innerHTML = state==='new' ? t('peer.new') : state==='invited' ? t('tab.invited')
    : `<span aria-hidden="true">${state}</span><span class="sr">${t('tab.replies', {n:state})}</span>`;
  b.hidden = false;
  if (state!=='new') $('#peer-card .peer-new')?.remove();
}
let peerCardN = 0;   // 重畫卡片時，舊的查詢結果就不套用
function renderPeerCard(){
  const box = $('#peer-card'); if (!box || !st) return;
  const my = ++peerCardN;
  let rid = null;
  try { const c = (JSON.parse(localStorage.getItem('disc-claims-v1')) || {})[st.sid]; rid = c && c.id; } catch(e){}
  if (rid) rememberPeerSelf(rid, score(st));
  /* 上方「他人角度」分頁：還沒有作答編號時先捲到下面的卡片（卡片上說明要等送出） */
  $('#ptab-peer').href = rid ? peerHref('#from='+esc(rid)) : '#peer-card';
  box.innerHTML = `<div class="peer-head"><h3 class="hl">${t('peer.title')}</h3><span class="peer-new">${t('peer.new')}</span></div>${peerBadgeHTML(score(st))}
    <p class="tip">${t('peer.q', {ak:akHTML(animalLine(score(st)))})}</p>
    <p>${t('peer.p')}</p>
    <div class="actions">${rid ? `<a class="btn primary" href="${peerHref('#from='+esc(rid))}">${t('peer.btn')}</a>` : `<button class="btn primary" disabled>${t('peer.btn')}</button>`}</div>
    ${rid ? '' : `<p class="small muted">${t('peer.hint')}</p>`}`;
  setPeerState('new');
  if (!rid) return;
  /* 已經替這份作答產生過邀請：多一個「查看結果對照」，直接到結果對照頁，標籤改成「已邀請」或回覆人數。
     先看這個瀏覽器存的邀請（有專屬連結的鑰匙），沒有的話，登入的人從帳號裡找 */
  const addCmp = (href, n) => {
    const a = box.querySelector('.actions'); if (a && !box.querySelector('.go-cmp')) a.insertAdjacentHTML('beforeend', `<a class="btn go-cmp" href="${esc(href)}">${t('peer.cmp')}</a>`);
    $('#ptab-peer').href = href;
    setPeerState(n > 0 ? +n : 'invited');
  };
  let own = null; try { own = JSON.parse(localStorage.getItem('disc-peer-v1')); } catch(e){}
  if (own && own.code && own.ownerToken && own.responseId === rid){
    const href = peerHref(`#k=${own.code}.${own.ownerToken}`);
    addCmp(href);
    if (BK.peerCount) BK.peerCount(own.code, own.ownerToken).then(n => { if (n > 0 && my===peerCardN) addCmp(href, n); }).catch(()=>{});
    return;
  }
  if (USER && BK.myPeerInvites) BK.myPeerInvites().then(list => { const hit = (list||[]).find(x=>x.response_id===rid); if (hit && my===peerCardN) addCmp(peerHref(`#k=${hit.code}`), hit.n); }).catch(()=>{});
}
$('#ptabs a[aria-current]').addEventListener('click', e=>{ e.preventDefault(); window.scrollTo(0,0); });
$('#ptab-peer').addEventListener('click', e=>{
  if ($('#ptab-peer').getAttribute('href')==='#peer-card'){ e.preventDefault(); $('#peer-card')?.scrollIntoView({block:'start'}); return; }
  if (onTabEntry()){ e.preventDefault(); history.back(); }   // 從換個角度頁面過來的：用上一頁回去
});
/* 從結果頁（或「沒有結果」頁）點到換個角度頁面：記下來，那邊點「我的結果」就用上一頁回來 */
document.addEventListener('click', e=>{
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (e.target.closest('#ptabs a[href*="peer.html"], #s-result a[href*="peer.html"], #s-none a[href*="peer.html"]')) markTab();
});
/* 從換個角度頁面點「我的結果」，這個瀏覽器卻沒有主測驗結果：說明結果存在做測驗的裝置，給三個出路 */
function renderNone(){
  const phone = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  $('#none-t').textContent = t(phone ? 'none.tPhone' : 'none.tPc');
  $('#none-b').textContent = t(USER ? 'none.bIn' : BK.enabled ? 'none.b' : 'none.bOff');
  $('#none-login').hidden = !BK.enabled;
  $('#none-login').textContent = t(USER ? 'hist.h' : 'menu.signin');
}
function showNone(){ renderNone(); show('s-none'); }
/* 從另一個分頁過來的那一筆要顯示的畫面 */
function tabView(){ const r = load(); if (r && r.done){ st = r; renderResult(); show('s-result'); } else showNone(); }
$('#none-login').addEventListener('click', async ()=>{
  if (USER) return openHistory(null);
  if (IN_APP) return toast(t('save.blocked', {app:IN_APP}), true);
  /* 登入回來後直接打開歷次結果 */
  try{ sessionStorage.setItem('disc-want-hist', '1'); }catch(e){}
  toast(t('save.going'));
  try { await BK.signInWithGoogle(); } catch(e){ toast(t('save.fail')); }
});
$('#none-quiz').addEventListener('click', ()=>{ goHome(); $('#agree').focus(); });
$('#none-peer').addEventListener('click', e=>{ if (onTabEntry()){ e.preventDefault(); history.back(); } });
function renderSaveCard(note){
  const box = $('#save-card'); if (!box) return;
  if (USER){
    box.innerHTML = `<h3 class="hl">${t('save.done')}</h3>
      <p class="small muted">${t('save.who', {email:esc(USER.email||'')})}</p>
      <div class="actions"><button class="btn" id="go-history">${t('save.goHistory')}</button><button class="btn link" id="sign-out">${t('signout')}</button></div>`;
    $('#go-history').addEventListener('click', ()=>openHistory(null));
    $('#sign-out').addEventListener('click', signOut);
    return;
  }
  const blocked = IN_APP ? `<div class="warn inapp"><span>${t('save.blocked', {app:IN_APP})}</span>${IN_APP==='LINE' ? `<a class="btn" href="${esc(externalURL())}">${t('inapp.open')}</a>` : ''}</div>` : '';
  box.innerHTML = `<h3 class="hl">${t('save.h')}</h3>
    <p class="small muted">${t('save.p')}</p>
    ${blocked}
    <div class="actions"><button class="btn primary" id="sign-in"${IN_APP?' disabled':''}>${t('save.signin')}</button></div>
    <p class="small muted" id="sign-in-msg" role="status">${note||''}</p>`;
  $('#sign-in').addEventListener('click', async ()=>{
    const b = $('#sign-in'); b.disabled = true; $('#sign-in-msg').textContent = t('save.going');
    try { await BK.signInWithGoogle(); }
    catch(e){ b.disabled = false; $('#sign-in-msg').textContent = t('save.fail'); }
  });
}
async function signOut(){
  try { await BK.signOut(); } catch(e){}
  USER = null; authUI(); goHome();
}
function authUI(){
  $('#my-results').hidden = !USER;
  /* 登入狀態確定後，換個角度卡片也重畫一次：帳號裡的邀請要登入後才查得到 */
  if (!$('#s-result').hidden && !(st && st.viewOnly)){ renderSaveCard(); renderPeerCard(); }
  if (!$('#s-none').hidden) renderNone();
}
/* 我的歷次結果 */
let HIST = [], PEER_INV = [];
/* 他評入口：這次結果已經有邀請就打開對照結果，還沒有就去產生邀請 */
function histPeerHTML(row){
  const hit = PEER_INV.find(x=>x.response_id===row.id);
  return hit ? `<a class="hist-peer" href="${peerHref('#k='+esc(hit.code))}">${t('peer.hist.see', {n:+hit.n||0})}</a>`
             : `<a class="hist-peer" href="${peerHref('#from='+esc(row.id))}">${t('peer.hist.go')}</a>`;
}
let histBack = null;   // 歷次結果按返回要回去的畫面（從結果頁的選單打開時是結果頁）
async function openHistory(back){
  if (back !== undefined) histBack = back;
  if (st && st.viewOnly) st = load();
  show('s-history');
  $('#hist-who').textContent = USER ? t('save.who', {email:USER.email||''}) : '';
  $('#hist-list').innerHTML = ''; $('#hist-msg').textContent = t('hist.loading');
  $('#del-confirm').hidden = true; $('#del-msg').textContent = '';
  try { [HIST, PEER_INV] = await Promise.all([BK.listMyResults(), BK.myPeerInvites ? BK.myPeerInvites() : []]); }
  catch(e){ $('#hist-msg').textContent = t('hist.fail'); return; }
  if (!HIST.length){ $('#hist-msg').textContent = t('hist.empty'); return; }
  $('#hist-msg').textContent = t('hist.count', {n:HIST.length});
  renderHistList();
}
function renderHistList(){
  $('#hist-list').innerHTML = HIST.map((row,i)=>{
    const r = score({seq:row.seq, answers:row.answers, times:row.times||{}});
    if (r.kind!=='none') rememberPeerSelf(row.id, r);
    return `<li><div class="hist-row"><button class="opt" data-i="${i}"><b>${esc(r.kind==='none' ? t('res.none') : animalLine(r))}</b><span class="small muted">${fmtDate(row.created_at)}</span></button><button class="btn link hist-del" data-del="${i}" aria-label="${t('hist.delAria', {date:fmtDate(row.created_at)})}">${t('hist.del')}</button></div>
      ${r.kind==='none' ? '' : histPeerHTML(row)}
      <div class="confirm" data-confirm="${i}" hidden role="alert"><p>${t('hist.delAsk', {date:fmtDate(row.created_at)})}</p><button class="btn" data-keep="${i}">${t('hist.keep')}</button><button class="btn primary" data-delok="${i}">${t('hist.delOk')}</button></div></li>`;
  }).join('');
}
/* 單筆刪除：按「刪除」先出現確認，按「確定刪除」才真的刪 */
$('#hist-list').addEventListener('click', async e=>{
  const d = e.target.closest('[data-del],[data-keep],[data-delok]'); if (!d) return;
  e.stopImmediatePropagation();
  const i = +(d.dataset.del ?? d.dataset.keep ?? d.dataset.delok), box = $(`[data-confirm="${i}"]`);
  if (d.dataset.del !== undefined){ box.hidden = false; box.querySelector('[data-keep]').focus(); return; }
  if (d.dataset.keep !== undefined){ box.hidden = true; $(`[data-del="${i}"]`).focus(); return; }
  box.querySelectorAll('button').forEach(x=>x.disabled = true);
  $('#hist-msg').textContent = t('hist.deleting');
  try {
    await BK.deleteMyResult(HIST[i].id);
    HIST.splice(i, 1);
    renderHistList();
    $('#hist-msg').textContent = HIST.length ? t('hist.deleted', {n:HIST.length}) : t('hist.deletedNone');
  } catch(err){
    box.querySelectorAll('button').forEach(x=>x.disabled = false);
    $('#hist-msg').textContent = t('hist.delFail');
  }
});
$('#hist-list').addEventListener('click', e=>{
  const b = e.target.closest('[data-i]'); if (!b) return;
  const row = HIST[+b.dataset.i];
  st = {seq:row.seq, answers:row.answers, times:row.times||{}, info:row.info||{}, blind:row.blind, blind2:row.blind2, rating:row.rating,
        done:true, finishedAt:Date.parse(row.created_at), viewOnly:true};
  lastImage = null; renderResult(); show('s-result');
});
$('#my-results').addEventListener('click', ()=>openHistory(null));
$('#hist-home').addEventListener('click', goHome);
$('#hist-out').addEventListener('click', signOut);
$('#del-open').addEventListener('click', ()=>{ $('#del-confirm').hidden = false; $('#del-cancel').focus(); });
$('#del-cancel').addEventListener('click', ()=>{ $('#del-confirm').hidden = true; $('#del-open').focus(); });
$('#del-ok').addEventListener('click', async ()=>{
  $('#del-confirm').hidden = true; $('#del-msg').textContent = t('hist.deleting');
  try {
    const n = await BK.deleteMyData();
    HIST = []; $('#hist-list').innerHTML = ''; $('#hist-msg').textContent = '';
    $('#del-msg').textContent = t('delall.done', {n, email:CONTACT});
  } catch(e){ $('#del-msg').textContent = t('delall.fail'); }
});
/* 「換個角度」頁的選單點「我的歷次結果」會連到 ./#history：登入後直接打開歷次結果 */
const WANT_HIST = location.hash === '#history';
if (WANT_HIST) history.replaceState(history.state, '', location.pathname + location.search);
/* 從「沒有結果」頁按登入：回來後也直接打開歷次結果 */
const WANT_HIST_NONE = (()=>{ try{ const v = sessionStorage.getItem('disc-want-hist'); sessionStorage.removeItem('disc-want-hist'); return v==='1'; }catch(e){ return false; } })();
/* 從換個角度頁面點「我的結果」或「看我的個人結果」過來：這一筆標成分頁，不再多記一筆（按返回直接回到那一頁） */
if (takeTab('peer')) try{ history.replaceState({disc:1, tabBack:1}, ''); }catch(e){}
/* 有登入紀錄（或剛從 Google 登入回來）才載入登入程式 */
if (BK.enabled && BK.hasSession()){
  const q = new URLSearchParams(location.search);
  const cancelled = q.has('error_description');
  BK.init().then(u=>{
    USER = u; BK.takeReturnState();
    if (q.has('code') || cancelled) history.replaceState(history.state, '', location.pathname + location.hash);
    authUI();
    if (cancelled) renderSaveCard(t('save.cancelled'));
    if (WANT_HIST && USER) openHistory('away');
    else if (WANT_HIST_NONE && USER) openHistory(null);
  }).catch(()=>{});
  BK.onAuthChange(u=>{ USER = u; authUI(); });
}
/* 只有從「換個角度」頁明確點選回饋入口，才消耗一次性的開窗交接旗標 */
const WANT_FB = (()=>{ try{ const v=sessionStorage.getItem('disc-open-feedback'); sessionStorage.removeItem('disc-open-feedback'); return v==='1'; }catch(e){ return false; } })();
$('#inapp-home').innerHTML = inAppNoteHTML('home');
if (saved && saved.done && !gateOn()){ st=saved; renderResult(); show('s-result'); }
else if (onTabEntry()) showNone();
if (WANT_FB && BK.enabled) openFeedback(null);
