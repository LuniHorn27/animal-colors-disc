/* 最後幾個問題、直覺題、送出作答 */
/* info */
const emailOK = () => { const el=$('#email'); return !el.value.trim() || el.checkValidity(); };
function showEmailErr(on){
  $('#email').setAttribute('aria-invalid', String(on));
  $('#email-err').textContent = on ? t('err.email') : '';
}
$('#email').addEventListener('blur', ()=>showEmailErr(!emailOK()));
$('#email').addEventListener('input', ()=>{ if ($('#email').getAttribute('aria-invalid')==='true' && emailOK()) showEmailErr(false); });
$('#job').addEventListener('change', ()=>{ $('#job-other').hidden = $('#job').value!=='其他'; });
const classMode = () => !!(st && st.cohort);
/* 必填：名字、年齡層、性別、學歷、就業狀態（選「其他」要說明）、學校、科系。用紅色 * 標示，不寫「必填」字樣 */
const REQ_FIELDS = [
  {el:'#uname', err:'#uname-err', msg:'err.name', ok:()=>!!$('#uname').value.trim()},
  {el:'#age', err:'#age-err', msg:'err.pick', ok:()=>!!$('#age').value},
  {el:'#gender', err:'#gender-err', msg:'err.pick', ok:()=>!!$('#gender').value},
  {el:'#edu', err:'#edu-err', msg:'err.pick', ok:()=>!!$('#edu').value},
  {el:'#job', err:'#job-err', msg:'err.pick', ok:()=>!!$('#job').value},
  {el:'#job-other', err:'#job-err', msg:'err.fill', ok:()=>$('#job').value!=='其他' || !!$('#job-other').value.trim()},
  {el:'#school', err:'#school-err', msg:'err.fill', ok:()=>!!$('#school').value.trim()},
  {el:'#major', err:'#major-err', msg:'err.fill', ok:()=>!!$('#major').value.trim()}];
function showReqErr(f, on){
  $(f.el).setAttribute('aria-invalid', String(on));
  $(f.err).textContent = on ? t(f.msg) : '';
}
REQ_FIELDS.forEach(f=>{
  $(f.el).setAttribute('aria-required', 'true');
  $(f.el).addEventListener(f.el==='#uname'||f.el==='#school'||f.el==='#major'||f.el==='#job-other' ? 'input' : 'change', ()=>{ if (f.ok()) showReqErr(f, false); });
});
$('#job').addEventListener('change', ()=>{ if ($('#job').value!=='其他') showReqErr(REQ_FIELDS.find(f=>f.el==='#job-other'), false); });
/* 10/29 班級：「想進一步了解」不問電話、LINE ID，勾選後改顯示官方 LINE 的加入連結 */
const LINE_JOIN = !!(COHORT && /^1029/.test(COHORT));
if (LINE_JOIN){
  /* 標題本身就是勾選框：把勾選框搬進 legend，原本那一列拿掉 */
  const fuWant = $('#fu-want'), oldRow = fuWant.parentElement, lg = $('#followup legend');
  const lbl = document.createElement('label'), txt = document.createElement('span');
  lbl.className = 'check fu-legend-check'; lbl.htmlFor = 'fu-want';
  txt.dataset.i18n = 'fu.legend'; txt.textContent = t('fu.legend');
  lbl.append(fuWant, txt);
  lg.removeAttribute('data-i18n'); lg.replaceChildren(lbl);
  oldRow.remove();
}
/* 想進一步了解：電話、LINE ID 都是選填，有填才檢查格式（離開欄位時檢查，改對了馬上清掉提示） */
const FU = {
  phone:{el:'#fu-phone', err:'#fu-phone-err', ok:v=>/^[0-9+() -]{8,20}$/.test(v) && v.replace(/\D/g,'').length>=8,
    msg:'err.phone'},
  line:{el:'#fu-line', err:'#fu-line-err', ok:v=>/^@?[A-Za-z0-9._-]{4,20}$/.test(v),
    msg:'err.line'}};
const fuOK = k => { const v=$(FU[k].el).value.trim(); return !v || FU[k].ok(v); };
function showFuErr(k, on){ $(FU[k].el).setAttribute('aria-invalid', String(on)); $(FU[k].err).textContent = on ? t(FU[k].msg) : ''; }
Object.keys(FU).forEach(k=>{
  $(FU[k].el).addEventListener('blur', ()=>showFuErr(k, !fuOK(k)));
  $(FU[k].el).addEventListener('input', ()=>{ if ($(FU[k].el).getAttribute('aria-invalid')==='true' && fuOK(k)) showFuErr(k, false); });
});
$('#fu-want').addEventListener('change', ()=>{
  const on = $('#fu-want').checked;
  $('#fu-more').hidden = !on || LINE_JOIN; $('#line-join').hidden = !(on && LINE_JOIN);
  $('#fu-want').setAttribute('aria-expanded', String(on));
});
$('#info-next').addEventListener('click', ()=>{
  const bad = REQ_FIELDS.filter(f=>!f.ok());
  if (bad.length){ REQ_FIELDS.forEach(f=>showReqErr(f, false)); bad.forEach(f=>showReqErr(f, true)); $(bad[0].el).focus(); return; }
  if (!emailOK()){ showEmailErr(true); $('#email').focus(); return; }
  const want = $('#fu-want').checked;
  if (want){ for (const k of Object.keys(FU)) if (!fuOK(k)){ showFuErr(k, true); $(FU[k].el).focus(); return; } }
  st.info={name:$('#uname').value.trim(), email:$('#email').value.trim(), age:$('#age').value, gender:$('#gender').value,
    edu:$('#edu').value, job:$('#job').value, jobOther:$('#job').value==='其他' ? $('#job-other').value.trim() : '',
    school:$('#school').value.trim(), major:$('#major').value.trim(),
    followup: want ? {phone:$('#fu-phone').value.trim(), line:$('#fu-line').value.trim()} : null};
  finishQuiz('s-info', $('#info-next'), $('#info-wait'));
});
/* 作答完成：存檔、送出、顯示結果。from＝目前所在的畫面（等待時使用者若已離開就不再切換），
   btn／wait＝送出期間要鎖住的按鈕和顯示提示的位置 */
function finishQuiz(from, btn, wait){
  st.done=true; st.finishedAt=Date.now();
  track('quiz_complete', {quiz_mode:quizMode(st)});
  if (BK.enabled && st.sid){
    /* 結果在瀏覽器就能算出，不必等伺服器：作答資料在背景送出。
       結果頁最上方會顯示送出狀態；送不出去時有「再送一次」，背景也會自動再試 */
    st.sync='sending'; save();
    Promise.resolve(BK.queue(st)).catch(()=>{});
  } else save();
  showAnalyzing();
}
/* 過場畫面「正在分析你的作答…」停約 1 秒再顯示結果，讓人知道有在處理。
   期間若使用者按返回離開了過場畫面，就不再切換到結果頁 */
const ANALYZE_MS = 1000;
function showAnalyzing(){
  show('s-analyzing');
  setTimeout(()=>{ if ($('#s-analyzing').hidden) return; renderResult(); show('s-result'); }, ANALYZE_MS);
}
/* 直覺題做完（或從首頁繼續作答）之後的下一步：開放個資頁就去填個人資料，否則直接送出、看結果 */
function afterBlind(){
  if (COLLECT_PROFILE){ show('s-info'); return; }
  st.info = {};
  if (BK.enabled) BK.prepare();   // 在背景準備機器人驗證
  /* 從首頁「繼續上次的作答」進來時還不在直覺題畫面：先切過去，送出等待的提示才有地方顯示 */
  if ($('#s-blind').hidden){ renderBlind(1); show('s-blind'); }
  blindBusy = true;
  finishQuiz('s-blind', $('#blind-prev'), $('#blind-wait'));
}
const BLIND_PARTS = Object.fromEntries(TYPES.map(t=>[t, BLIND[t].split('。').filter(Boolean).map(x=>x+'。')]));
let blindPage = 0;
function renderBlind(page, hadFocus){
  blindPage = page;
  const pick = page===0 ? st.blind : st.blind2;
  const had = hadFocus ?? optsFocused($('#blind-opts'));
  const no = st.seq.length + page, total = totalQ();
  $('#blind-step').textContent = t('quiz.count', {n:no+1, total});
  $('#blind-pct').textContent = t('quiz.pct', {p:Math.round(no/total*100)});
  $('#bbar').style.width = Math.round(no/total*100)+'%';
  $('#blind-opts').innerHTML = st.blindOrders[page].map(t=>`<button class="opt" data-t="${t}" aria-pressed="${pick===t}">${(L.blind||BLIND_PARTS)[t][page]}</button>`).join('');
  blindBusy = false;
  refocusOpts($('#blind-opts'), had);
}
/* 點一下就前進：第 1 頁 → 第 2 頁 → 結果（選項先亮一下，和作答題目一樣的節奏） */
let blindBusy = false;
$('#blind-opts').addEventListener('click', e=>{
  const b=e.target.closest('.opt'); if(!b || blindBusy) return;
  blindBusy = true;
  addLang(st, LANG);
  if (blindPage===0) st.blind=b.dataset.t; else st.blind2=b.dataset.t;
  save();
  document.querySelectorAll('#blind-opts .opt').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
  setTimeout(()=>{
    if (blindPage===0){ renderBlind(1); window.scrollTo(0,0); return; }
    afterBlind();
  }, 220);
});
/* 第 2 頁的上一題回到第 1 頁；第 1 頁的上一題回到最後一題題目 */
$('#blind-prev').addEventListener('click', ()=>{
  if (blindPage===1){ renderBlind(0, optsFocused($('#s-blind'))); window.scrollTo(0,0); return; }
  st.idx = st.seq.length-1; save(); show('s-quiz'); renderQuiz();
  if (QMODE==='list') requestAnimationFrame(()=>$('#q-'+st.seq[st.idx]).scrollIntoView({block:'start'}));
});
