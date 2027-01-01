/* ===== 語言切換：字典在 js/lang-<代碼>.js，第一次用到時才載入（8 秒載不到就留在中文並提示） ===== */
/* 換語言後重畫目前的畫面：作答中不重新抽題、不重設作答時間；打開中的確認視窗先關掉 */
function rerender(){
  syncHomeButtons(); renderClassNote();
  $('#inapp-home').innerHTML = inAppNoteHTML('home');
  [homeDialog, restartDialog, menu].forEach(d=>{ if (d.open) d.close(); });
  syncTheme();
  $('#toast').textContent = '';
  if (fbDialog.open) renderFeedback();
  else if (!$('#s-quiz').hidden && st){ const keep = lastAt; renderQuiz(); lastAt = keep; }
  else if (!$('#s-blind').hidden && st && st.blindOrders) renderBlind(blindPage);
  else if (!$('#s-info').hidden){ ['#email-err','#uname-err','#age-err','#gender-err','#edu-err','#job-err','#school-err','#major-err','#fu-phone-err','#fu-line-err'].forEach(q=>{ $(q).textContent = ''; }); }
  else if (!$('#s-result').hidden && st && st.done){ const y = window.scrollY; renderResult(); window.scrollTo(0, y); }
  else if (!$('#s-history').hidden) openHistory();
  else if (!$('#s-none').hidden) renderNone();
}
async function setLang(code, {save=true}={}){
  let ok = true;
  if (code==='zh') useDict();
  else { try { useDict(await DiscLangs.load(code)); } catch(e){ ok = false; code = 'zh'; useDict(); } }
  LANG = code;
  DiscLangs.fonts(code);
  if (save && ok) DiscLangs.save(code);
  applyStatic(); lastImage = null; rerender();
  document.documentElement.classList.remove('lang-loading');
  if (!ok) toast(ZH.ui['lang.fail'], true);
}
/* 語言選單：首頁和自己的結果頁直接換到該語言的網址（作答和結果存在瀏覽器裡，換網址不會不見）；
   作答中、填資料、看歷次結果時留在原頁換文字，進度不受影響 */
const canLeaveForLang = () => !$('#s-home').hidden || !$('#s-none').hidden || (onResult() && !(st && st.viewOnly));
const langURL = code => { const u = new URL(DiscLangs.home(code), location.href), q = new URLSearchParams(location.search); q.delete('lang'); u.search = q.toString(); return u.href; };
DiscLangs.menu($('#bar-lang'), {
  current: ()=>LANG, href: langURL,
  pick: code=>{
    if (canLeaveForLang() && langURL(code).split(/[?#]/)[0] !== location.href.split(/[?#]/)[0]) return false;
    // 留在原頁：網址補上 ?lang=，重新整理後還是同一種語言
    try { const u = new URL(location.href); u.searchParams.set('lang', code); history.replaceState(history.state, '', u); } catch(e){}
    setLang(code);
  }
});
{ const code = DiscLangs.current(), q = new URLSearchParams(location.search).has('lang');
  if (code !== 'zh') setLang(code, {save: q || DiscLangs.page !== 'zh'});
  else { if (q) DiscLangs.save('zh'); document.documentElement.classList.remove('lang-loading'); }
}
/* 補送上次沒送出的作答（待送出區是空的就不會連線） */
if (BK.enabled){
  if (st && st.sid && st.sync && st.sync!=='sent' && st.sync!=='rejected' && !BK.isQueued(st.sid)) { st.sync='sent'; save(); }
  BK.flush().catch(()=>{});
}
