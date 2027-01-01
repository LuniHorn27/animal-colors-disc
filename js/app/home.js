/* home */
document.getElementById('home-flower').outerHTML = flowerSVG({D:82,I:64,S:44,C:56},{id:'home-flower'});
/* 班級連結：這個班級的作答如果收在清單裡，先換回來；目前這一份不是這個班級的，就請對方為這堂課作答（gateOn） */
if (COHORT){ const c = load(); if (!(c && c.cohort===COHORT)){ const i = others().findIndex(x=>x.cohort===COHORT); if (i>=0) swapIn(i); } }
const saved = load();
let classBlocked = false, classInfo = null;   // 班級還沒開放、已結束或連結有誤時 classBlocked＝true，不請對方重新作答
const gateOn = () => { if (!COHORT || classBlocked) return false; const s = load(); return !!(s && s.seq && s.cohort!==COHORT); };
if (saved && saved.seq && !saved.done) $('#resume').hidden=false;
/* 首頁按鈕：有作答進度或結果時，「開始作答」改成「重新作答」，按了先確認（避免不小心清掉），
   「繼續上次的作答」或「查看我的結果」改成主要按鈕 */
const homeState = () => { const s = (st && st.seq && !st.viewOnly) ? st : load(); return !(s && s.seq) ? null : s.done ? 'result' : 'progress'; };
function syncHomeButtons(){
  const has = homeState(), gate = gateOn(), more = others()[0];
  $('#start').textContent = gate ? t('gate.start') : has ? t('again') : t('home.start');
  $('#start').classList.toggle('primary', gate || !has);
  $('.home-col').classList.toggle('gated', gate); $('#gate').hidden = !gate;
  $('#gate-old').hidden = !gate; $('#other').hidden = gate || !more;
  if (more) $('#other').textContent = t(more.done ? 'home.other' : 'home.otherGo');
  if (!gate) return;
  $('#resume').hidden = $('#view-result').hidden = true;
  $('#gate-why').innerHTML = t(has==='progress' ? 'gate.progress' : 'gate.result');
  $('#gate-old').textContent = t(has==='progress' ? 'gate.resume' : 'gate.old');
}
syncHomeButtons();
/* 班級連結：開始作答前確認班級代碼是管理者建好的班級，而且在開放時間內。
   連不上伺服器時不擋，送出時伺服器還會再檢查一次班級是否存在 */
/* 還沒勾選同意時按鈕不變灰（使用者會以為壞了）：按了就提示要先勾選，並標出勾選框。只有班級連結不能用時才停用 */
const markAgree = on => { $('#agree-err').hidden = !on; $('.consent').classList.toggle('need', on); on ? $('#agree').setAttribute('aria-invalid','true') : $('#agree').removeAttribute('aria-invalid'); };
const syncStart = () => { $('#start').disabled = classBlocked; if ($('#agree').checked || classBlocked) markAgree(false); };
syncStart();
/* 班級提示：切換語言時也會重新顯示 */
function renderClassNote(){
  const note = $('#class-note'), r = classInfo;
  $('#gate-name').hidden = !(r && r.ok); $('#gate-name').textContent = r && r.ok ? r.name : '';
  if (r && r.ok){ note.className='small muted'; note.textContent=t('class.ok', {name:r.name}); note.hidden=false; }
  else if (r && r.reason){
    note.className = 'warn';
    note.textContent = r.reason==='not_open' ? t('class.notOpen') : r.reason==='closed' ? t('class.closed') : t('class.bad');
    note.hidden = false;
  }
}
if (COHORT && BK.enabled && BK.checkClass){
  BK.checkClass(COHORT).then(r=>{
    classInfo = r; renderClassNote();
    if (r && !r.ok && r.reason){ const g = gateOn(); classBlocked = true; $('#agree').disabled = true; syncStart(); if (g && !$('#s-home').hidden){ st = load(); goHome(); } }
  }).catch(()=>{});
}
$('#agree').addEventListener('change', syncStart);
function beginQuiz(){
  st = {sid:newSid(), cohort:COHORT, seq:drawSequence(), answers:{}, times:{}, idx:0, info:{}, blind:null, rating:null, done:false, startedAt:Date.now()};
  save(); show('s-quiz'); renderQuiz();
  track('quiz_start', {quiz_mode:quizMode(st)});
  if (BK.enabled) BK.prepare();   // 一開始作答就在背景準備機器人驗證，最後送出時不用再等
}
const restartDialog = $('#restart-dialog');
$('#start').addEventListener('click', ()=>{
  if (!$('#agree').checked){ markAgree(false); markAgree(true); $('#agree').focus({preventScroll:true}); $('.start-card').scrollIntoView({block:'nearest'}); return; }
  const has = homeState();
  if (gateOn()){ setOthers([...others(), load()]); clear(); st = null; lastImage = null; beginQuiz(); return; }   // 之前的作答收起來，不清掉
  if (!has){ beginQuiz(); return; }
  if (has==='progress'){
    const s = (st && st.seq && !st.done) ? st : load(), n = s.seq.filter(id=>s.answers[id]).length;
    $('#rd-desc').textContent = t('rd.progress', {n});
    $('#rd-keep').textContent = t('home.resume');
  } else {
    $('#rd-desc').textContent = t('rd.result');
    $('#rd-keep').textContent = t('again.keep');
  }
  if (restartDialog.showModal) restartDialog.showModal();
  else if (window.confirm($('#rd-desc').textContent)){ clear(); beginQuiz(); }
});
$('#rd-keep').addEventListener('click', ()=>{
  restartDialog.close();
  if (homeState()==='progress') $('#resume').click();
});
$('#rd-ok').addEventListener('click', ()=>{ restartDialog.close(); clear(); beginQuiz(); });
const openCurrent = () => { if (st.done){ renderResult(); show('s-result'); } else $('#resume').click(); };
$('#gate-old').addEventListener('click', ()=>{ st = load(); if (st) openCurrent(); });
$('#other').addEventListener('click', ()=>{ lastImage = null; if (swapIn(0)) openCurrent(); });
/* 繼續上次的作答：題目沒答完回到題目；答完了就接著直覺題或最後幾個問題 */
$('#resume').addEventListener('click', ()=>{
  const s0 = st && !st.done ? st : load(); if (!s0) return; st=s0;
  const allDone = st.seq.every(id=>st.answers[id]);
  if (allDone && st.blindOrders && st.blind && st.blind2){ afterBlind(); return; }
  if (allDone && st.blindOrders){ renderBlind(st.blind ? 1 : 0); show('s-blind'); return; }
  show('s-quiz'); renderQuiz();
});
