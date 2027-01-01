/* 作答資料送出狀態（顯示在結果頁最下方） */
const SYNC_STATES = ['sending', 'sent', 'pending', 'rejected'];
const syncText = () => (BK.enabled && st && st.sid && SYNC_STATES.includes(st.sync) && t('sync.'+st.sync)) || '';
/* 結果頁最上方的提示：作答資料還沒送出時才出現，送出後改成「已送出」 */
const syncBannerHTML = () => (BK.enabled && st && st.sid && !st.viewOnly && st.sync && st.sync!=='sent' && st.sync!=='rejected')
  ? `<div class="warn sync-banner" id="sync-banner" role="status"><p id="sync-banner-t">${t(st.sync==='sending' ? 'sync.sending' : 'sync.banner')}</p><button type="button" class="btn" id="sync-retry">${t('sync.retry')}</button></div>` : '';
function syncBanner(){
  const b = $('#sync-banner'); if (!b || !st) return;
  if (st.sync==='sent'){ b.classList.add('ok'); $('#sync-banner-t').textContent = t('sync.bannerSent'); $('#sync-retry').hidden = true; return; }
  if (st.sync==='rejected'){ b.hidden = true; return; }
  const sending = st.sync==='sending';
  $('#sync-banner-t').textContent = t(sending ? 'sync.sending' : 'sync.banner');
  $('#sync-retry').disabled = sending; $('#sync-retry').textContent = sending ? t('sync.retrying') : t('sync.retry');
}
if (BK.onSync) BK.onSync((sid, state)=>{
  if (!st || st.sid!==sid) return;
  st.sync = state; save();
  const n = $('#sync-note'); if (n) n.textContent = syncText();
  syncBanner();
  if (state==='sent') renderPeerCard();
});

function renderResult(){
  const r = score(st), f = r.flags, el = $('#s-result');
  const warns = [];
  if (f.mostlyMid && r.kind!=='none') warns.push(t('warn.mid'));
  if (f.fast || f.longRun) warns.push(t('warn.fast'));
  let html = syncBannerHTML();
  html += warns.map(w=>`<div class="warn">${w}</div>`).join('');
  const confirmHTML = `<div class="confirm" id="again-confirm" hidden role="alert"><p>${t('again.confirm')}</p><button class="btn" id="again-cancel">${t('again.keep')}</button><button class="btn primary" id="again-ok">${t('again.ok')}</button></div>`;
  const shareBtns = (id) => `<button class="btn primary" data-share="${id}">${t('share.btn')}</button>`;
  const RATE_L = [1,2,3,4,5].map(v=>t('rate.'+v));
  const rating = `<div class="card rate-card"><div class="rate-head"><h3 class="hl">${t('rate.h')}</h3><span class="small muted">${t('rate.p')}</span></div><div class="rate" id="rate" role="group" aria-label="${t('rate.h')}">${[1,2,3,4,5].map(v=>`<button class="opt" data-v="${v}" aria-pressed="${st.rating===v}" aria-label="${v} ${RATE_L[v-1]}">${v}</button>`).join('')}</div><div class="rate-ends"><span aria-hidden="true">${RATE_L[0]}</span><span id="rate-msg" role="status">${st.rating?t('rate.thanks'):''}</span><span aria-hidden="true">${RATE_L[4]}</span></div></div>`;
  if (r.kind==='none'){
    html += `<div class="hero"><span class="eyebrow">${t('res.eyebrow')}</span><h1>${t('res.none')}</h1>
      <p class="one">${t('res.noneOne')}</p></div>
      <div class="report"><aside class="side"><div class="card">${chartSVG(r)}</div></aside>
      <div class="main">${rating}<div class="actions"><button class="btn primary" id="again">${t('again')}</button><button class="btn" id="go-home">${t('nav.home')}</button></div>${confirmHTML}${footMeta('')}</div></div>`;
  } else {
    const rep = REP()[r.key];
    const vals = {}; TYPES.forEach(t=>vals[t]=pct(r.mean[t]));
    const tentative = f.mostlyMid ? t('res.tentative') : '';
    /* 組合型、對角型：類型代號放在「你的動物本色」後面，例如「你的動物本色：DC 組合型」 */
    html += `<div class="hero"><span class="eyebrow">${t('res.eyebrow')}${subLine(r)?`${L.cjk?'：':': '}${subLine(r)}`:''}</span>
      <h1${titleLines(r)[0].length>1?' class="two-t"':''}>${titleHTML(r)}${tentative}</h1><p class="one">${akHTML(rep.one)}</p>`;
    if (r.kind==='single') html += `<p class="prom">${akHTML(promText(r))}${hasSub(r) ? `<br>${akHTML(t('res.secondary', {lbl:LBL(r.secondary), sub:SUBT()[r.primary+r.secondary]}))}` : ''}</p>`;
    html += `</div>`;
    html += `<div class="report">
      <aside class="side">
        <div class="seg" role="group" aria-label="${t('seg.aria')}"><button type="button" data-view="brand" aria-pressed="${VIEW==='brand'}">${t('seg.brand')}</button><button type="button" data-view="data" aria-pressed="${VIEW==='data'}">${t('seg.data')}</button></div>
        <div class="card only-brand"><h3>${t('card.donut')}</h3><div class="donut-side">${donutSVG(vals, animalLine(r), r.kind==='single' ? [r.primary] : (r.kind==='combo'||r.kind==='diag') ? r.order.slice(0,2) : [])}
          <div class="legend"><ul class="vs-avg">${donutNotes(r).map(t=>`<li>${akHTML(t)}</li>`).join('')}</ul></div></div></div>
        <div class="card only-brand"><h3>${t('card.patbars')}</h3>${patBarsHTML(vals, pct(r.avg))}
          <div class="legend">${vsAvgHTML(r)}</div></div>
        <div class="card chart-card only-data"><h3>${t('card.chart')}</h3><div class="chart-side">${chartSVG(r)}
          <div class="legend"><ul class="vs-avg"><li>${t('chart.l1', {avg:pct(r.avg)})}</li><li>${t('chart.l2')}</li><li>${t('chart.l3')}</li></ul></div></div></div>
        <div class="card only-data"><h3>${t('card.bars')}</h3>${patBarsHTML(vals, pct(r.avg))}
          <div class="legend">${vsAvgHTML(r)}</div></div>
      </aside>
      <div class="main">
        ${foldHTML(reportSections(rep))}
        <p class="small muted" id="disclaimer">${t('disclaimer')}</p>
        ${rating}
        <div class="pair">
          <div class="card" id="share-card"><h3 class="hl">${t('share.h')}</h3>${inAppNoteHTML('result')}
            <p class="small muted">${t('share.p')}</p>
            <div class="actions" style="margin-top:12px"><button class="btn primary" id="make-img">${t('share.make')}</button></div>
            <div id="share-out" hidden><img class="share-img" id="share-img" alt="${t('share.alt')}">
              <div class="actions" style="justify-content:center;margin-top:12px"><a class="btn primary" id="dl-img" download="${t('share.fileDefault')}">${t('share.download')}</a>${shareBtns('card')}</div>
              <p class="small muted share-msg" data-msg="card" style="text-align:center;margin-top:8px">${t('share.hold')}</p></div>
          </div>
          <div class="card" id="ai-card"><h3 class="hl">${t('ai.h')}</h3>
            <p class="small muted">${t('ai.p')}</p>
            <div class="ai3">${Object.entries(AI_SITES).map(([k,s])=>`<button class="btn primary" data-ai="${k}" aria-label="${t('ai.open', {name:s.name})}">${s.name}</button>`).join('')}</div>
            <div class="actions" style="margin-top:0"><button class="btn ai-copy" data-ai="">${t('ai.copyOnly')}</button></div>
            <p class="small muted" style="margin-top:10px">${t('ai.hint')}</p>
            <p class="small share-msg" data-msg="ai" role="status"></p>
            <details id="ai-preview"><summary>${t('ai.preview')}</summary><textarea class="ai-text" readonly>${esc(aiTextFor(r))}</textarea></details>
          </div>
        </div>
        <div class="actions"><button class="btn" id="again">${t('again')}</button><button class="btn" id="invite">${t('invite')}</button><button class="btn" id="go-home">${t('nav.home')}</button></div>
        ${confirmHTML}
        <p class="small muted" id="invite-msg" role="status"></p>
        ${footMeta('')}
      </div>
    </div>
    <div class="share-dock" id="share-dock"><button type="button" class="btn primary" id="dock-share">${t('share.dock')}</button></div>`;
  }
  el.innerHTML = html;
  /* 主色：單一型用主型，組合型用分數較高的那一型，變色龍不設定（用墨色） */
  const mainT = (r.kind==='single') ? r.primary : (r.kind==='combo'||r.kind==='diag') ? r.order[0] : null;
  if (mainT) el.style.setProperty('--main', TCOLOR[mainT]); else el.style.removeProperty('--main');
  el.classList.toggle('cham', r.kind==='chameleon');
  el.classList.toggle('mode-data', VIEW==='data');
  el.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click', ()=>setView(b.dataset.view)));
  const fb = $('#fold-btn');
  const fc = $('#fold-card');
  if (fb){
    const fold = fc.closest('.fold');
    const body = $('#fold-body');
    fb.addEventListener('click', ()=>{ const on = fb.getAttribute('aria-expanded')!=='true';
      fb.setAttribute('aria-expanded', String(on)); body.hidden = !on; fc.classList.toggle('open', on); fold.classList.toggle('open', on);
      if (on) body.after(fb); else fc.append(fb);
      $('#fold-lbl').textContent = on ? t('fold.close') : t('fold.open');
      if (on) requestAnimationFrame(()=>fold.scrollIntoView({behavior:'smooth', block:'start'})); });
    $('#fold-peek').addEventListener('click', ()=>fb.click());
  }
  if (fb && window.IntersectionObserver){
    const io = new IntersectionObserver(es=>es.forEach(e=>{
      if (!e.isIntersecting) return;
      if (fb.getAttribute('aria-expanded')==='true'){ io.disconnect(); return; }
      fc.classList.remove('nudge'); void fc.offsetWidth; fc.classList.add('nudge');
    }), {threshold:.6});
    io.observe(fc);
    fc.addEventListener('animationend', ()=>fc.classList.remove('nudge'));
  }
  $('#rate').addEventListener('click', e=>{const b=e.target.closest('.opt'); if(!b) return; st.rating=+b.dataset.v; save();
    if (BK.enabled && st.sid) BK.rate(st.sid, st.rating).catch(()=>{});
    document.querySelectorAll('#rate .opt').forEach(x=>x.setAttribute('aria-pressed', String(x===b))); $('#rate-msg').textContent=t('rate.thanks');});
  if (r.kind!=='none'){
    $('#make-img').addEventListener('click', ()=>buildShareImage(r, true));
    setupShareDock();
    el.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click', ()=>shareResult(r, b.dataset.share)));
    el.querySelectorAll('[data-ai]').forEach(b=>b.addEventListener('click', ()=>aiOpen(b.dataset.ai, aiTextFor(r), b)));
    $('#invite').addEventListener('click', inviteFriends);
  }
  $('#again').addEventListener('click', ()=>{ $('#again-confirm').hidden=false; $('#again-cancel').focus(); });
  /* 結果會保存在這個瀏覽器裡，首頁可以按「查看我的結果」再打開，所以不用再確認 */
  $('#go-home').addEventListener('click', goHome);
  $('#again-cancel').addEventListener('click', ()=>{ $('#again-confirm').hidden=true; $('#again').focus(); });
  $('#again-ok').addEventListener('click', ()=>{ clear(); st=null; lastImage=null; $('#agree').checked=false; syncStart(); $('#resume').hidden=true; $('#view-result').hidden=true; syncHomeButtons(); show('s-home'); });
  resultExtras(r);
  const rb = $('#sync-retry');
  if (rb){ rb.addEventListener('click', ()=>{ if (BK.flush) BK.flush().catch(()=>{}); }); syncBanner(); }
}

/* 底部固定按鈕在分享卡片或頁尾進入畫面時讓位 */
function setupShareDock(){
  const dock = $('#share-dock'), card = $('#share-card');
  if (!dock || !card) return;
  document.body.classList.add('dock-on');
  if (window.IntersectionObserver){
    const visible = new Set();
    const io = new IntersectionObserver(entries=>{
      for (const entry of entries){
        if (entry.intersectionRatio >= .25) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      dock.classList.toggle('away', visible.size > 0);
    }, {threshold:.25});
    io.observe(card);
    io.observe(document.querySelector('.site-footer'));
  }
  $('#dock-share').addEventListener('click', ()=>{
    card.scrollIntoView({behavior:reduceMotion()?'auto':'smooth', block:'start'});
    if ($('#share-out').hidden) $('#make-img').click();
  });
}
