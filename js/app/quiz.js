/* quiz：兩種作答方式，使用者可以切換（記在這台裝置上，預設一題一頁）
   一題一頁（page）：st.idx 是目前這一題；全部列出（list）：44 題放在同一頁。
   每題的作答時間＝從這一題出現（一題一頁）或上一次作答（全部列出）到這一次作答的時間，
   改答前面的題目時，時間加在被改的那一題。st.modes 記錄這份作答用過哪幾種方式 */
let lastAt = 0, busy = false;
let QMODE = (()=>{ try{ return localStorage.getItem('disc-qmode')==='list' ? 'list' : 'page'; }catch(e){ return 'page'; } })();
const SCALE_L = [['非常','不符合'],['有點','不符合'],['普通'],['有點','符合'],['非常','符合']];
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const answeredN = () => st.seq.filter(id=>st.answers[id]).length;
const firstOpen = () => st.seq.find(id=>!st.answers[id]);
function renderQuiz(){
  st.modes = Array.from(new Set([...(st.modes||[]), QMODE])); save();
  $('#s-quiz').classList.toggle('mode-page', QMODE==='page');
  $('#bar-qmode').setAttribute('aria-checked', String(QMODE==='list'));
  $('#qpage').hidden = QMODE!=='page'; $('#qall').hidden = QMODE!=='list';
  $('#qpct').hidden = QMODE!=='page';
  const sc = isSc(st), txt = (el, key) => { el.dataset.i18n = key; el.textContent = t(key); };
  txt($('#qhint'), sc ? 'sc.hint' : 'quiz.hint'); txt($('#qkbd'), sc ? 'sc.kbd' : 'quiz.kbd');
  if (QMODE==='page') renderQ(); else renderList();
}
function setQMode(m){
  if (m===QMODE) return;
  QMODE = m; try{ localStorage.setItem('disc-qmode', m); }catch(e){}
  /* 換成一題一頁：從第一個還沒回答的題目開始；換成全部列出：捲到剛才那一題 */
  const at = st.seq[st.idx];
  if (m==='page'){ const f = firstOpen(); st.idx = f ? st.seq.indexOf(f) : st.seq.length-1; }
  renderQuiz();
  if (m==='list' && at && st.idx>0) requestAnimationFrame(()=>$('#q-'+at).scrollIntoView({block:'start'}));
}
/* 上方工具列的「全部列出」開關（和深色模式同一種按鈕），只在作答頁出現 */
$('#bar-qmode').addEventListener('click', ()=>{ if (st && !$('#s-quiz').hidden) setQMode(QMODE==='list' ? 'page' : 'list'); });
/* 對使用者顯示的題數＝計分題目＋2 題直覺題（直覺題不計分）；進度條從第 1 題一路走到直覺題最後一題 */
const BLIND_N = 2;
const totalQ = () => st.seq.length + BLIND_N;
function quizProgress(){
  const n = answeredN(), total = totalQ();
  $('#qbar').style.width = Math.round((QMODE==='page' ? st.idx : n)/total*100)+'%';
  if (QMODE==='page'){
    $('#qcount').textContent = t('quiz.count', {n:st.idx+1, total});
    $('#qpct').textContent = t('quiz.pct', {p:Math.round(st.idx/total*100)});
  } else $('#qcount').textContent = t('quiz.countList', {n, total});
}
function tick(){ if (st && !$('#s-quiz').hidden) $('#qtime').textContent = t('quiz.time', {t:fmtClock(sumTimes(st)+(performance.now()-lastAt))}); }
setInterval(tick, 1000);
function record(id, v){
  const now = performance.now();
  addLang(st, LANG);
  st.answers[id]=v; st.times[id]=(st.times[id]||0)+Math.round(now-lastAt); lastAt = now;
}
/* 流程：題目 → 直覺題（兩頁）→ 最後幾個問題 → 結果。直覺題放在基本資料前面，
   免得填完基本資料就以為測驗已經結束。
   直覺題分兩頁：每型的描述拆成前後兩句，各頁四個選項、順序各自隨機。
   st.blind＝第 1 頁的選擇（沿用原本欄位，後端相容），st.blind2＝第 2 頁的選擇 */
function quizDone(){ const had = optsFocused($('#s-quiz'));
  /* 從直覺題按「上一題」回去改題目再回來時，保留原本的選項順序和選擇 */
  if (!st.blindOrders){ st.blind=null; st.blind2=null; st.blindOrders=[shuffle(TYPES), shuffle(TYPES)]; }
  save(); show('s-blind'); renderBlind(0, had); }

/* 情境題：四個做法由上到下排，選一個就前進。順序每個人不同（st.orders） */
const scOptsHTML = id => st.orders[id].split('').map((c,i)=>`<button type="button" class="opt sc-opt" data-v="${c}" aria-pressed="${st.answers[id]===c}"><span class="k" aria-hidden="true">${i+1}</span><span class="tx">${esc(scText(id)[c])}</span></button>`).join('');

/* 一題一頁 */
/* 重畫選項時，鍵盤焦點原本在選項上（或剛從上一題的選項過來），就把焦點放回新選項：
   有選過的放在選過的那一個，沒有就放在第一個。用手指或滑鼠作答的人不受影響 */
const optsFocused = box => !!(document.activeElement && box.contains(document.activeElement));
function refocusOpts(box, had){
  if (!had) return;
  const b = box.querySelector('[aria-pressed="true"]') || box.querySelector('button');
  if (b) b.focus({preventScroll:true});
}
function renderQ(){
  const id = st.seq[st.idx], sc = isSc(st);
  const had = optsFocused($('#opts'));
  quizProgress();
  $('#qtext').textContent = sc ? scText(id).stem : qText(id);
  $('#opts').classList.toggle('sc-opts', sc);
  $('#opts').dataset.i18nAttr = sc ? 'aria-label:sc.aria' : 'aria-label:quiz.optsAria';
  $('#opts').setAttribute('aria-label', t(sc ? 'sc.aria' : 'quiz.optsAria'));
  if (sc) $('#opts').innerHTML = scOptsHTML(id);
  else $('#opts').innerHTML = scaleT().map((sv,i)=>`<button class="opt" data-v="${i+1}" aria-pressed="${st.answers[id]===i+1}" aria-label="${i+1} ${sv}"><span class="k" aria-hidden="true">${i+1}</span><span class="t" aria-hidden="true">${L.scaleT?L.scaleT[i].map(x=>`<span>${x}</span>`).join(''):sv}</span><span class="l" aria-hidden="true">${(L.scaleL||SCALE_L)[i].map(x=>`<span>${x}</span>`).join('')}</span></button>`).join('');
  refocusOpts($('#opts'), had);
  $('#prev').disabled = st.idx===0;
  lastAt = performance.now(); busy=false; tick();
}
function answerPage(v){
  if (busy) return; busy=true;
  const id = st.seq[st.idx];
  record(id, v);
  document.querySelectorAll('#opts .opt').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.v===String(v))));
  save();
  setTimeout(goNext, 220);
}
/* 前進到後面第一個還沒回答的題目；後面都答完了但前面有漏答，跳回漏答的那一題。
   等待的這一小段時間裡如果已經離開作答頁，就不動 */
function goNext(){
  if ($('#s-quiz').hidden || QMODE!=='page'){ busy = false; return; }
  const next = st.seq.slice(st.idx+1).find(x=>!st.answers[x]);
  if (next){ st.idx = st.seq.indexOf(next); save(); renderQ(); return; }
  const f = firstOpen();
  if (f){ st.idx = st.seq.indexOf(f); save(); renderQ(); toast(t('quiz.missToast', {n:st.idx+1})); return; }
  quizDone();
}
const optVal = b => isSc(st) ? b.dataset.v : +b.dataset.v;
$('#opts').addEventListener('click', e=>{ const b=e.target.closest('.opt'); if(b) answerPage(optVal(b)); });
$('#prev').addEventListener('click', ()=>{ if(st.idx>0){ st.idx--; save(); renderQ(); } });

/* 全部列出 */
function renderList(){
  const sc = isSc(st);
  $('#qlist').classList.toggle('sc-list', sc);
  if (sc) $('#qlist').innerHTML = st.seq.map((id,i)=>`<li class="qi" id="q-${id}" data-id="${id}">
    <p class="qn">${t('quiz.qn', {n:i+1})}<span class="miss">${t('quiz.miss')}</span></p>
    <p class="qt" id="qt-${id}">${esc(scText(id).stem)}</p>
    <div class="sc-opts" role="group" aria-labelledby="qt-${id}">${scOptsHTML(id)}</div>
  </li>`).join('');
  else $('#qlist').innerHTML = st.seq.map((id,i)=>`<li class="qi" id="q-${id}" data-id="${id}">
    <p class="qn">${t('quiz.qn', {n:i+1})}<span class="miss">${t('quiz.miss')}</span></p>
    <p class="qt" id="qt-${id}">${esc(qText(id))}</p>
    <div class="scale" role="group" aria-labelledby="qt-${id}">${scaleT().map((sv,k)=>`<button type="button" class="sc" data-v="${k+1}" aria-pressed="${st.answers[id]===k+1}" aria-label="${k+1} ${sv}"><span class="n" aria-hidden="true">${k+1}</span><span class="l" aria-hidden="true">${(L.scaleL||SCALE_L)[k].map(x=>`<span>${x}</span>`).join('')}</span></button>`).join('')}</div>
  </li>`).join('');
  $('#quiz-err').textContent = '';
  lastAt = performance.now(); quizProgress(); tick();
  const f = firstOpen();
  if (f && f!==st.seq[0]) requestAnimationFrame(()=>$('#q-'+f).scrollIntoView({block:'start'}));
}
function answerList(id, v){
  record(id, v);
  $('#q-'+id).querySelectorAll('.sc,.sc-opt').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.v===String(v))));
  afterList(id);
}
function afterList(id){
  st.idx = Math.min(answeredN(), st.seq.length-1); save();
  if (st.answers[id]) $('#q-'+id).classList.remove('missing');
  quizProgress();
  if (!document.querySelector('.qi.missing')) $('#quiz-err').textContent = '';
  /* 回答後不自動捲動（使用者覺得一直被帶著跑很累），由使用者自己往下滑 */
}
$('#qlist').addEventListener('click', e=>{ const b=e.target.closest('.sc,.sc-opt'); if(b) answerList(b.closest('.qi').dataset.id, optVal(b)); });
$('#quiz-done').addEventListener('click', ()=>{
  const left = st.seq.filter(id=>!st.answers[id]);
  if (!left.length){ quizDone(); return; }
  left.forEach(id=>$('#q-'+id).classList.add('missing'));
  $('#quiz-err').textContent = t('quiz.err', {n:left.length, q:st.seq.indexOf(left[0])+1});
  const li = $('#q-'+left[0]);
  li.scrollIntoView({behavior:reduceMotion()?'auto':'smooth', block:'start'});
  li.querySelector('.sc,.sc-opt').focus({preventScroll:true});
});
document.addEventListener('keydown', e=>{
  if ($('#s-quiz').hidden || $('#home-dialog').open || e.ctrlKey || e.metaKey || e.altKey) return;
  const sc = isSc(st), num = e.key>='1' && e.key<=(sc ? '4' : '5') ? +e.key : 0;
  if (QMODE==='page'){
    if (num) answerPage(sc ? st.orders[st.seq[st.idx]][num-1] : num);
    else if (e.key==='ArrowLeft') $('#prev').click();
    else if (e.key==='ArrowRight' && st.answers[st.seq[st.idx]] && st.idx<st.seq.length-1){ st.idx++; save(); renderQ(); }
    return;
  }
  if (!num) return;
  /* 鍵盤焦點在某一題裡就回答那一題，否則回答第一個還沒回答的題目 */
  const cur = document.activeElement && document.activeElement.closest && document.activeElement.closest('.qi');
  const id = cur ? cur.dataset.id : firstOpen();
  if (!id) return;
  answerList(id, sc ? st.orders[id][num-1] : num);
  const nx = st.seq.slice(st.seq.indexOf(id)+1).find(x=>!st.answers[x]);
  if (nx) setTimeout(()=>$('#q-'+nx+' :is(.sc,.sc-opt)').focus({preventScroll:true}), 240);
});
/* 自動填完只給開發測試用：網址加上 ?dev 才會出現，避免受試者產生假資料 */
$('#demo-row').hidden = !new URLSearchParams(location.search).has('dev');
$('#demo').addEventListener('click', ()=>{
  const lean = {}; TYPES.forEach(t=>lean[t]=1.8+Math.random()*3);
  if (isSc(st)) st.seq.forEach(id=>{
    const o = TYPES.slice().sort((a,b)=>(lean[b]-lean[a])+(Math.random()-.5)*4);
    st.answers[id] = id in SB.ATTN ? SB.ATTN[id].ans : o[0];
    st.times[id] = 6000+Math.round(Math.random()*9000);
  });
  else st.seq.forEach(id=>{
    const it=BYID[id]; let v;
    if (it.kind==='attn') v=it.ans;
    else if (it.kind==='pair') v=Math.max(1,Math.min(5,Math.round(6-lean[BYID[it.orig].t]+(Math.random()-.5))));
    else v=Math.max(1,Math.min(5,Math.round(lean[it.t]+(Math.random()-.5)*1.6)));
    st.answers[id]=v; st.times[id]=3000+Math.round(Math.random()*6000);
  });
  st.idx=st.seq.length-1; save(); quizDone();
});
