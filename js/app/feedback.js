/* ===== 心得回饋彈窗 ===== */
const fbDialog = $('#s-feedback');
let FB = null, fbSending = false;
/* 最近一次作答完的結果：評分跟結果頁共用，只收集一次 */
const fbResult = () => { const s = (st && st.seq && !st.viewOnly) ? st : load(); return s && s.done ? s : null; };
const fbFresh = () => ({sid:newSid(), msg:'', email:'', rated:false});
function openFeedback(){
  if (!FB || FB.done) FB = fbFresh();
  renderFeedback();
  fbDialog.showModal();
  if (BK.enabled) BK.prepare();   // 在背景準備機器人驗證
}
/* 只在使用者明確按關閉或 Escape 時暫時收起；FB 保留在本頁，重開可接續填寫。 */
function fbLeave(){ if (fbDialog.open && !fbSending) fbDialog.close(); }
function renderFeedback(){
  const el = $('#s-feedback');
  if (FB.done){
    el.innerHTML = `<div class="fb-thanks"><div class="fb-tick"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2 id="fb-title">${t('fb.thanks.h')}</h2><p class="muted">${t('fb.thanks.p')}</p><button type="button" class="btn" id="fb-close">${t('fb.close')}</button></div>`;
    return;
  }
  el.innerHTML = `<div class="fb-top"><h2 id="fb-title">${t('fb.h')}</h2><button type="button" class="fb-back" id="fb-back" aria-label="${t('fb.close')}">×</button></div>
  <form id="fb-form">
    <p class="fb-sub">${t('fb.sub')}</p>
    ${fbRating()}
    <div class="fb-msg"><label for="fb-ta">${t('fb.msg.q')} <span>${t('fb.opt')}</span></label><textarea id="fb-ta" maxlength="500" placeholder="${t('fb.msg.hint')}">${esc(FB.msg)}</textarea></div>
    <div class="fb-email"><label for="fb-email">${t('fb.email.q')} <span>${t('fb.opt')}</span></label><p class="fb-hint">${t('fb.email.hint')}</p><input id="fb-email" type="email" autocomplete="email" maxlength="254" placeholder="${t('fb.email.placeholder')}" value="${esc(FB.email)}"></div>
    <p class="field-err" id="fb-need" role="alert" style="margin:14px 0 0" hidden>${t('fb.need')}</p>
    <button type="submit" class="btn primary fb-go" id="fb-go">${t('fb.send')}</button>
  </form>`;
  fbSync();
}
function fbRating(){
  const r = fbResult(); if (!r) return '';
  const L = [1,2,3,4,5].map(v=>t('rate.'+v));
  return `<div class="fb-rating"><h3 class="fb-qh">${t('rate.h')}</h3><div class="card fb-rate"><div class="rate" id="fb-ratebox" role="group" aria-label="${t('rate.h')}">${[1,2,3,4,5].map(v=>`<button type="button" class="opt" data-v="${v}" aria-pressed="${r.rating===v}" aria-label="${v} ${L[v-1]}">${v}</button>`).join('')}</div><div class="rate-ends"><span aria-hidden="true">${L[0]}</span><span></span><span aria-hidden="true">${L[4]}</span></div></div></div>`;
}
/* 有評分、文字或信箱資料時才可送出。還沒填時按鈕不變灰，按了提示要先填什麼 */
const fbFilled = () => { const r = fbResult(); return !!(FB.rated || (r && r.rating) || FB.msg.trim() || FB.email.trim()); };
function fbSync(){
  $('#fb-go').disabled = fbSending;
  if (fbFilled()){ $('#fb-need').hidden = true; $('#fb-ta').removeAttribute('aria-invalid'); }
}
$('#s-feedback').addEventListener('click', e=>{
  if (e.target.closest('#fb-back, #fb-close')) return fbLeave();
  const rb = e.target.closest('#fb-ratebox .opt');
  if (rb){   // 改評分：寫回結果頁的評分並送到後台（跟結果頁同一個動作）
    const r = fbResult(), v = +rb.dataset.v; if (!r) return;
    r.rating = v; if (r===st) save(); else try{ localStorage.setItem(STORE, JSON.stringify(r)); }catch(err){}
    if (BK.enabled && r.sid) BK.rate(r.sid, v).catch(()=>{});
    FB.rated = true;
    $('#fb-ratebox').querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed', String(+o.dataset.v===v)));
    return fbSync();
  }
});
$('#s-feedback').addEventListener('input', e=>{
  if (e.target.id==='fb-ta'){ FB.msg = e.target.value; fbSync(); }
  else if (e.target.id==='fb-email'){ FB.email = e.target.value; fbSync(); }
});
$('#s-feedback').addEventListener('submit', async e=>{
  e.preventDefault();
  if (fbSending) return;
  if (!fbFilled()){ $('#fb-need').hidden = false; $('#fb-ta').setAttribute('aria-invalid', 'true'); $('#fb-ta').focus(); return; }
  if (!e.target.reportValidity()) return;
  const body = {sid:FB.sid, favs:[], helps:[], recommend:null, message:FB.msg.trim()||null, email:FB.email.trim()||null, lang:DiscLangs.feedback(LANG)};
  fbSending = true; $('#fb-go').textContent = t('fb.sending'); fbSync();
  let ok = false;
  if (!(body.message || body.email)) ok = true;   // 只更新評分：已由 rate() 送出
  else try { ok = await BK.sendFeedback(body); } catch(err){}
  fbSending = false;
  if (!ok){ $('#fb-go').textContent = t('fb.send'); fbSync(); return toast(t('fb.fail'), true); }
  track('feedback_submit');
  FB.done = true; renderFeedback();
});
$('#m-feedback').addEventListener('click', ()=>{ menu.close(); leaveThen(openFeedback); });
$('#footer-feedback').addEventListener('click', e=>{ e.preventDefault(); leaveThen(openFeedback); });
/* Escape 可以暫時關閉；FB 草稿保留在本頁，重新打開可繼續填寫。 */
fbDialog.addEventListener('cancel', e=>{ if (fbSending) e.preventDefault(); });
