/* 回到首頁：作答中（題目、最後幾個問題、盲選）和結果頁都要先確認。
   作答進度可從首頁「繼續上次的作答」接著做；結果可從首頁「查看我的結果」再打開 */
const inProgress = () => ['s-quiz','s-info','s-blind'].some(id=>!$('#'+id).hidden);
const onResult = () => !$('#s-result').hidden;
const homeDialog = $('#home-dialog');
const HOME_ASK = {progress:{desc:'hd.progress', stay:'hd.progressStay'}, result:{desc:'hd.result', stay:'hd.resultStay'}};
let afterLeave = null;   // 從選單點了會離開作答的項目：按「離開作答」後要做的事
function askGoHome(){
  const m = onResult() ? HOME_ASK.result : HOME_ASK.progress;
  afterLeave = null;
  $('#hd-title').textContent = t('hd.title'); $('#hd-go').textContent = t('nav.home');
  $('#hd-desc').textContent = t(m.desc); $('#hd-stay').textContent = t(m.stay);
  if (homeDialog.showModal) homeDialog.showModal(); else if (window.confirm(t('hd.title')+t(m.desc))) goHome();
}
/* 作答中從選單點了會離開作答的項目：用同一個確認框先問，標題和按鈕改成「離開作答」 */
function leaveThen(fn){
  if (!inProgress()) return fn();
  $('#hd-title').textContent = t('hd.leaveTitle'); $('#hd-go').textContent = t('hd.leave');
  $('#hd-desc').textContent = t('hd.progress'); $('#hd-stay').textContent = t('hd.progressStay');
  if (!homeDialog.showModal){ if (window.confirm(t('hd.leaveTitle')+t('hd.progress'))) fn(); return; }
  afterLeave = fn; homeDialog.showModal();
}
function goHome(){
  if (homeDialog.open) homeDialog.close();
  if (st && st.viewOnly) st = load();
  $('#resume').hidden = !(st && st.seq && !st.done);
  $('#view-result').hidden = !(st && st.done);
  syncHomeButtons();
  show('s-home');
}
$('#hd-stay').addEventListener('click', ()=>homeDialog.close());
$('#hd-go').addEventListener('click', ()=>{ const fn = afterLeave; afterLeave = null; if (!fn) return goHome(); homeDialog.close(); fn(); });
$('#view-result').addEventListener('click', ()=>{ if (st && st.done){ renderResult(); show('s-result'); } });
document.querySelector('.bar-brand').addEventListener('click', e=>{
  if (inProgress() || onResult()){ e.preventDefault(); askGoHome(); }
  else if (!$('#s-home').hidden){ e.preventDefault(); window.scrollTo(0,0); }
});

/* 按返回時：作答中 → 跳出「要回到首頁嗎？」；結果頁 → 回到首頁（結果有保存）；
   看過去的結果 → 回到我的歷次結果；首頁 → 照常離開網站 */
window.addEventListener('popstate', ()=>{
  if (restartDialog.open) restartDialog.close();
  if (menu.open){ menu.close(); guardOn(); return; }
  if (homeDialog.open){ homeDialog.close(); guardOn(); return; }
  if (inProgress()){ guardOn(); askGoHome(); return; }
  /* 退回從另一個分頁過來的那一筆：顯示那一筆的畫面（結果頁或「沒有結果」頁）；正在看過去的結果時照舊回到歷次結果 */
  if (onTabEntry() && !(onResult() && st && st.viewOnly)){ histBack = null; tabView(); return; }
  if (fbDialog.open){ fbLeave(); return; }
  if (!$('#s-history').hidden && histBack==='away'){ histBack = null; history.back(); return; }   // 從「換個角度」頁的選單來的：再退一步回那一頁
  if (!$('#s-history').hidden){ if (histBack==='s-result' && st && st.done){ histBack = null; renderResult(); show('s-result'); } else goHome(); return; }
  if (onResult()){ if (st && st.viewOnly){ guardOn(); openHistory(); } else goHome(); return; }
  if (!(history.state && history.state.disc)) history.back();
});

/* 頁首「選單」：換個角度看自己、帳號（登入／我的歷次結果／登出）、設定（深色模式、分享）。
   沒有後端時不顯示帳號區；作答中點了會離開作答的項目，先跳出確認框 */
const menu = $('#menu');
function openMenu(){
  $('#m-acct').hidden = $('#m-feedback').hidden = !BK.enabled;
  $('#m-signin').hidden = !!USER; $('#m-history').hidden = $('#m-signout').hidden = !USER;
  $('#m-who').hidden = !USER; $('#m-who').textContent = USER ? t('save.who', {email:USER.email||''}) : '';
  const wide = matchMedia('(min-width:768px)').matches, r = $('#bar-menu').getBoundingClientRect();
  menu.style.top = wide ? Math.round(r.bottom + 8)+'px' : '';
  menu.style.right = wide ? Math.round(document.documentElement.clientWidth - r.right)+'px' : '';
  menu.showModal(); $('.menu-in').focus();   // 焦點放在整個清單上，第一項不會一打開就有外框
  $('#bar-menu').setAttribute('aria-expanded', 'true');
}
$('#bar-menu').addEventListener('click', openMenu);
menu.addEventListener('close', ()=>$('#bar-menu').setAttribute('aria-expanded', 'false'));
menu.addEventListener('click', e=>{ if (e.target===menu) menu.close(); });   // 點選單外面就關
$('#m-signin').addEventListener('click', ()=>{
  menu.close();
  if (IN_APP) return toast(t('save.blocked', {app:IN_APP}), true);
  leaveThen(async ()=>{
    toast(t('save.going'));
    try { await BK.signInWithGoogle(); } catch(e){ toast(t('save.fail')); }
  });
});
/* 從結果頁打開歷次結果，按返回會回到結果頁 */
$('#m-history').addEventListener('click', ()=>{ menu.close(); const back = onResult() && !(st && st.viewOnly) ? 's-result' : null; leaveThen(()=>openHistory(back)); });
$('#m-signout').addEventListener('click', ()=>{ menu.close(); leaveThen(signOut); });
/* 換個角度看自己：在結果頁就跟按上方「他人角度」分頁一樣；其他畫面直接打開換個角度頁面（那邊會依這台裝置的結果和邀請決定顯示什麼） */
$('#m-peer').addEventListener('click', ()=>{
  menu.close();
  if (!$('#ptabs').hidden) return $('#ptab-peer').click();
  leaveThen(()=>{ location.href = peerHref(''); });
});
