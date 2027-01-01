'use strict';
/* =====================================================================
   二、評的人
   ===================================================================== */
async function renderRate(code, my) {
  await P.init();
  const inv = await P.getInvite(code); still(my);
  // 找不到邀請、邀請暫停：下面放「測出自己的動物本色」卡片，留住點進來的人
  if (!inv) return message(T('nf.t'), T('nf.b'), ctaHTML());
  const done = P.loadRated(code);
  if (done) { P.clearDraft(code); return renderRaterResult(code, inv.nickname, done, true); }
  if (!inv.isOpen) return message(T('cl.t'), T('cl.b'), ctaHTML());
  const draft = P.loadDraft(code);
  if (draft && draft.seq.length === B.ITEM_COUNT && Object.keys(draft.picks).length) return askResume(code, inv.nickname, draft);
  const nm = esc(inv.nickname);  // 開頭頁提到被邀請的人時，引號放在字典句子裡
  view(`<div class="stack">
    <h1>${T('rs.h1', { nm })}</h1>
    ${typesHTML()}
    <div class="stack" style="gap:6px">
      <p class="lead">${T('rs.lead', { nm })}</p>
      <p class="muted small">${T('rs.count', { n: B.ITEM_COUNT, nm })}</p>
    </div>
    <div class="card stack" style="gap:10px">
      <p style="font-weight:500" id="rel-l">${T('rs.relQ', { nm })}</p>
      <div class="chips rel" role="group" aria-labelledby="rel-l">${B.RELATIONS.map((r) => `<button type="button" class="chip" aria-pressed="false" data-rel="${r}">${esc(X.rel(r))}</button>`).join('')}</div>
      <label class="f" id="rel-other" hidden>${T('rs.relOtherQ')}
        <input class="input" id="rnote" maxlength="${X.lang.startsWith('zh') ? 10 : 20}" placeholder="${T('rs.relOtherPh')}">
      </label>
    </div>
    <div class="card stack" style="gap:8px">
      <label class="f">${T('rs.nameQ')}
        <input class="input" id="rname" maxlength="20" autocomplete="name" aria-describedby="rname-n">
      </label>
      <p class="note" id="rname-n">${T('rs.nameNote')}</p>
    </div>
    <div class="stack" style="gap:6px">
      <p class="q-hint" id="r-hint" role="status">${T('rs.hint', { nm })}</p>
      <button class="btn primary block" id="r-start" aria-describedby="r-hint">${T('rs.start')}</button>
    </div>
  </div>`);
  let relation = null;
  // 選「其他」時跳出文字欄，要填了才能開始
  const note = () => $('#rnote').value.trim();
  const ready = () => !!relation && (relation !== '其他' || !!note());
  const sync = () => {
    if (relation) $('.chips.rel').classList.remove('need');
    if (ready() || relation !== '其他') $('#rnote').removeAttribute('aria-invalid');
    $('#r-hint').hidden = !!relation;
    $('#r-hint').classList.remove('need');
  };
  app.querySelectorAll('[data-rel]').forEach((b) => b.addEventListener('click', () => {
    relation = b.dataset.rel;
    app.querySelectorAll('[data-rel]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const other = relation === '其他';
    $('#rel-other').hidden = !other;
    if (other) $('#rnote').focus();
    sync();
  }));
  $('#rnote').addEventListener('input', sync);
  $('#r-start').addEventListener('click', () => {
    if (!ready()) {   // 還沒選關係，或選了「其他」還沒填：說明還缺什麼
      const h = $('#r-hint');
      if (relation) { h.textContent = T('rs.needOther'); $('#rnote').setAttribute('aria-invalid', 'true'); $('#rnote').focus(); }
      else { $('.chips.rel').classList.add('need'); $('.chips.rel').scrollIntoView({ block: 'nearest' }); }
      h.classList.add('need'); h.hidden = false;
      return;
    }
    P.prepareBot();
    runQuiz(code, inv.nickname, relation, $('#rname').value.trim(), relation === '其他' ? note() : null);
  });
}

// 上次作答到一半：從第 N 題繼續，或清掉重新開始（回到開頭頁）
function askResume(code, nick, d) {
  const i = Math.min(d.idx || 0, B.ITEM_COUNT - 1) + 1;
  view(`<div class="stack">
    <h1>${T('rs.resumeT', { i })}</h1>
    <p class="muted">${T('rs.resumeB', { i, n: B.ITEM_COUNT, nm: esc(nick) })}</p>
    <div class="stack" style="gap:10px">
      <button class="btn primary block" id="r-resume">${T('rs.resume')}</button>
      <button class="btn block" id="r-restart">${T('rs.restart')}</button>
    </div>
  </div>`);
  $('#r-resume').focus();
  $('#r-resume').addEventListener('click', () => { P.prepareBot(); runQuiz(code, nick, d.relation, d.name, d.relationNote, d); });
  $('#r-restart').addEventListener('click', () => { P.clearDraft(code); render(); });
}

// d：上次存的進度（接著作答時才有）
function runQuiz(code, nick, relation, name, relationNote, d = null) {
  const seq = d ? d.seq : B.makeSeq(), picks = d ? d.picks : {}, times = d ? d.times || {} : {}, n = seq.length, sid = d ? d.sid : P.newSid();
  let idx = d ? Math.min(d.idx || 0, n - 1) : 0, shownAt = Date.now(), advanceTimer = null, locked = false;
  const langs = new Set(d && d.langs ? d.langs : []).add(X.lang);  // 作答期間用過的語言，送出時記到資料庫（切換過就是 mixed）
  const nm = esc(nick);
  // 每選一次、換一題就存一次，離開後打開同一個連結可以接著作答
  const save = () => { quizDirty = true; P.saveDraft(code, { sid, seq, picks, times, idx, relation, relationNote, name, langs: [...langs] }); };

  quizActive = true; quizDirty = !!d;
  quizGuard();
  relang = () => { langs.add(X.lang); draw(); };  // 換語言：留在同一題、答案不動
  // 還差什麼才能往下：一個敘述不能同時是最像和最不像
  function hint(p, last) {
    if (!p.most && !p.least) return T('q.h0');
    if (!p.least) return T('q.h1');
    if (!p.most) return T('q.h2');
    return T(last ? 'q.h3last' : 'q.h3');
  }
  // 還沒選完就按下一題：把「還差什麼」的提示變成紅字
  const need = () => { const h = app.querySelector('.q-hint'); h.classList.add('need'); h.scrollIntoView({ block: 'nearest' }); };
  // focus：重畫後要把焦點放回去的按鈕 [敘述, most|least]；同一題重畫時不捲動
  function draw(focus = null) {
    const it = seq[idx], key = B.itemKey(it.i), p = picks[key] || {};
    const complete = p.most && p.least, last = idx === n - 1;
    view(`<div class="stack">
      <div class="top"><span>${T('q.progress', { i: idx + 1, n })}</span><span>${Math.round(idx / n * 100)}%</span></div>
      <div class="progress" aria-hidden="true"><i style="width:${idx / n * 100}%"></i></div>
      <p class="qt">${T('q.title', { nm })}</p>
      <div class="pick-head" aria-hidden="true"><span></span><span>${T('q.most')}</span><span>${T('q.least')}</span></div>
      <div class="words">${it.w.map((w) => `<div class="word${p.most === w ? ' is-most' : p.least === w ? ' is-least' : ''}">
        <span>${esc(wordOf(w))}</span>
        <button type="button" class="pick most" aria-pressed="${p.most === w}" data-w="${w}" data-k="most" aria-label="${esc(T('q.aMost', { w: wordOf(w) }))}"${locked ? ' disabled' : ''}>${ICON_CHECK}</button>
        <button type="button" class="pick least" aria-pressed="${p.least === w}" data-w="${w}" data-k="least" aria-label="${esc(T('q.aLeast', { w: wordOf(w) }))}"${locked ? ' disabled' : ''}>${ICON_X}</button>
      </div>`).join('')}</div>
      <p class="q-hint" role="status">${hint(p, last)}</p>
      <p class="err" id="q-err" hidden></p>
      <div class="btns">
        <button class="btn" id="q-prev" ${idx === 0 || locked ? 'disabled' : ''}>${T('q.prev')}</button>
        ${last ? `<button class="btn primary" id="q-send">${T('q.send')}</button>`
               : `<button class="btn primary" id="q-next">${T('q.next')}</button>`}
      </div>
    </div>`, !!focus);
    app.querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => choose(b.dataset.w, b.dataset.k)));
    if (focus) { const f = app.querySelector(`.pick[data-w="${focus[0]}"][data-k="${focus[1]}"]`); if (f) f.focus({ preventScroll: true }); }
    $('#q-prev').addEventListener('click', () => go(-1));
    const nx = $('#q-next'); if (nx) nx.addEventListener('click', () => (complete ? go(1) : need()));
    const sd = $('#q-send'); if (sd) sd.addEventListener('click', () => (complete ? send() : need()));
  }
  function choose(w, kind) {
    if (locked) return;
    const it = seq[idx], key = B.itemKey(it.i), p = picks[key] = picks[key] || {};
    const other = kind === 'most' ? 'least' : 'most';
    p[kind] = w;
    if (p[other] === w) delete p[other];
    if (p.most && p.least) times[key] = (times[key] || 0) + (Date.now() - shownAt), shownAt = Date.now();
    save();
    draw([w, kind]);
    clearTimeout(advanceTimer);
    if (p.most && p.least && idx < n - 1) advanceTimer = setTimeout(() => go(1), 350);
  }
  function go(d) {
    if (locked) return;
    clearTimeout(advanceTimer);
    idx = Math.max(0, Math.min(n - 1, idx + d));
    shownAt = Date.now();
    if (quizDirty) save();
    draw();
  }
  async function send() {
    // 送出後答案就固定：之後重送（同一個號碼牌）送的一定是同一份答案
    locked = true;
    app.querySelectorAll('.pick').forEach((b) => { b.disabled = true; });
    const btn = $('#q-send');
    btn.disabled = true; btn.textContent = T('q.sending');
    $('#q-prev').disabled = true;
    seq.forEach((it) => { const k = B.itemKey(it.i); times[k] = Math.min(600000, Math.round(times[k] || 0)); });
    const out = await P.submitRating({ sid, code, relation, relationNote, name, seq, picks, times, lang: DiscLangs.server([...langs]) });
    if (out.ok) { track('peer_complete'); quizActive = false; guardLeft = !!(history.state && history.state[QUIZ_GUARD]); P.clearDraft(code); return renderRaterResult(code, nick, out, false); }
    const msg = T('q.e.' + (['closed', 'not_found', 'network'].includes(out.error) ? out.error : 'invalid'));
    const e = $('#q-err'); e.textContent = msg; e.hidden = false;
    if (out.error === 'network') { btn.disabled = false; btn.textContent = T('q.again'); }
    else btn.textContent = T('q.cant');
  }
  draw();
}

/* ---------- 朋友作答完的本色組成（同主測驗結果頁）：左邊本色花色圓＋「在你眼中」＋動物名稱，右邊四種動物的比例；本色的型旁邊放頭冠 ---------- */
const CROWN = c => `<svg class="crown" viewBox="0 0 28 24" aria-hidden="true">
    <path d="M4.2 17.2 2.8 7.9 9.2 12.4 14 4.2l4.8 8.2 6.4-4.5-1.4 9.3Z" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width="1" stroke-linejoin="round"/>
    <path d="M6.6 15.3h14.8" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" stroke-linecap="round"/>
    <rect x="3.8" y="17" width="20.4" height="4.6" rx="1.6" fill="url(#crown-${c}-band)" stroke="var(--crown-${c}-edge)" stroke-width="1"/>
    <circle cx="9" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/><circle cx="14" cy="19.3" r="1.3" fill="var(--crown-${c}-gem)"/><circle cx="19" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/>
    <circle cx="2.8" cy="6.8" r="1.9" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/><circle cx="14" cy="3.1" r="2.1" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/><circle cx="25.2" cy="6.8" r="1.9" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/>
  </svg>`;
// 比例：每題「最像」+1、「最不像」−1，換成 0–100 的明顯程度（50＋50×分數÷題數），四型加起來是 200，再換成加總 100 的比例（最大餘數法取整數）
function compPct(scores) {
  const raw = TYPES.map((t) => ({ t, v: (50 + 50 * scores[t] / B.ITEM_COUNT) / 2 })), out = {};
  raw.forEach((o) => { out[o.t] = Math.floor(o.v); });
  let left = 100 - raw.reduce((a, o) => a + Math.floor(o.v), 0);
  raw.slice().sort((a, b) => (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v))).forEach((o) => { if (left > 0) { out[o.t]++; left--; } });
  return out;
}
function compHTML(rec, nick) {
  const ts = typesOf(rec.result), pr = compPct(rec.scores), sc = rec.scores, nm = esc(nick);
  const ranked = ts.slice().sort((a, b) => sc[b] - sc[a]);
  const crownOf = (t) => !ts.includes(t) ? '' : CROWN(t === ranked[0] || sc[t] === sc[ranked[0]] ? 'gold' : 'silver');
  const circles = (ts.length ? ts : ['X']).map((t) => `<svg viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="url(#pat-${t})"/></svg>`).join('');
  const name = ts.length ? ts.map((t) => `<span>${t} ${ANIMAL[t]}</span>`).join(T('join.names')) : `<span>${T('cham')}</span>`;
  const top = ts.length === 1 ? T('rr.top1', { a: ak(ts[0]), nm })
    : ts.length === 2 ? T('rr.top2', { a: ak(ts[0]), b: ak(ts[1]), nm })
    : T('rr.top3', { nm });
  return `<div class="donut-side">
      <div class="donut" role="img" aria-label="${T('rr.aria', { nick: esc(nick), names: ts.length ? ts.map((t) => ANIMAL[t]).join(T('join.names')) : T('cham'), mix: TYPES.map((t) => ANIMAL[t] + ' ' + pr[t] + '%').join(T('rr.sep')) })}"><div class="cs">${circles}</div><span class="lb">${T('rr.inEyes')}</span><span class="ty">${name}</span></div>
      <ul class="donut-legend" aria-hidden="true">${TYPES.map((t) => `<li>${swatchSm(t)}${t} ${ANIMAL[t]}${crownOf(t)}<b>${pr[t]}%</b></li>`).join('')}</ul>
      <ul class="notes"><li>${T('rr.n1')}</li><li>${top}</li></ul>
    </div>`;
}
const swatchSm = (t) => `<svg class="pat" viewBox="0 0 18 18"><rect width="18" height="18" fill="url(#pat-${t})"/></svg>`;

// 作答完的畫面：頁尾的「測出自己的動物本色」卡片（也用在找不到邀請的畫面）。中間放主測驗首頁的四種動物小卡
const ctaHTML = () => `<div class="card stack" id="cta-card" style="gap:10px">
      <h2 style="font-size:20px">${T('cta.t')}</h2>
      <p class="small">${T('cta.b1')}</p>
      ${typesHTML()}
      <p class="small">${T('cta.b2')}</p>
      <p class="small muted">${T('cta.meta', { n: PeerI18n.MAIN_ITEM_COUNT })}</p>
      <a class="btn primary block" href="./">${T('cta.btn')}</a>
    </div>`;
// 底部固定按鈕列（同主測驗結果頁的「儲存／分享結果圖片」）：一直顯示「測出自己的動物本色」；頁尾那張卡片出現在畫面上時先藏起來，同一件事不同時出現兩個按鈕
function setupCtaDock() {
  const dock = $('#cta-dock'), card = $('#cta-card');
  if (!dock || !card) return;
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((es) => es.forEach((e) => dock.classList.toggle('away', e.isIntersecting)), { threshold: 0.25 });
    io.observe(card);
  }
}
// 「這個測驗像「某某」嗎？」（同主測驗結果頁的評分卡）：分數只用來改善測驗，邀請人看不到
function rateHTML(nm, v) {
  const L = [1, 2, 3, 4, 5].map((i) => T('rr.rate.' + i));
  return `<div class="card rate-card"><div class="rate-head"><h3 class="hl" id="rate-h">${T('rr.rate.h', { nm })}</h3><span class="small muted">${T('rr.rate.p')}</span></div><div class="rate" id="rate" role="group" aria-labelledby="rate-h">${[1, 2, 3, 4, 5].map((i) => `<button type="button" class="opt" data-v="${i}" aria-pressed="${v === i}" aria-label="${i} ${L[i - 1]}">${i}</button>`).join('')}</div><div class="rate-ends"><span aria-hidden="true">${L[0]}</span><span id="rate-msg" role="status">${v ? T('rr.rate.thanks') : ''}</span><span aria-hidden="true">${L[4]}</span></div></div>`;
}
function renderRaterResult(code, nick, rec, again) {
  const key = keyOf(rec.result), t = R.TEXT[key], nm = esc(nick);
  const main = mainColor(rec.result);
  const secs = R.sections(key, nick);
  const peek = secs[0].items.slice(0, 3);
  view(`<div class="stack${key === 'CH' ? ' cham' : ''}" style="gap:20px${main ? ';--main:' + main : ''}">
    ${again ? `<p class="muted small">${T('rr.again', { nm })}</p>`
            : `<div class="sent" role="status"><span class="ok" aria-hidden="true">✓</span>${T('rr.sent', { nm })}</div>`}
    <div class="hero">
      <p class="eyebrow">${T('rr.eyebrow', { nm, code: heroCode(rec.result) })}</p>
      ${heroH1(rec.result)}
      <p class="one">${R.fill(t.one, nick)}</p>
    </div>
    <div class="card stack" style="gap:8px">
      <h3 style="font-size:18px">${T('rr.mix')}</h3>
      ${compHTML(rec, nick)}
    </div>
    <div class="fold-card" id="fold">
      <p class="fold-h">${R.fill(T('rr.full'), nick)}</p>
      <div class="fold-peek" aria-hidden="true"><ul>${peek.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <button type="button" class="fold-btn" aria-expanded="false" aria-controls="fold-body">${T('rr.seeFull')}${ICON_DOWN}</button>
      <div class="fold-body" id="fold-body" hidden>
        ${secs.map((x) => `<div class="card sec"><h3>${x.title}</h3><ul>${x.items.map((y) => `<li>${y}</li>`).join('')}</ul>${x.tip ? `<div class="tip"><b>${x.tip[0]}</b>${x.tip[1]}</div>` : ''}</div>`).join('')}
      </div>
    </div>
    ${rateHTML(nm, rec.rating)}
    <p class="note">${T('rr.ref')}</p>
    ${ctaHTML()}
  </div>
  <div class="cta-dock" id="cta-dock"><a class="btn primary" href="./">${T('cta.btn')}</a></div>`);
  setupCtaDock();
  $('#bar-menu').hidden = false;
  $('#rate').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b) return;
    P.rateResult(code, +b.dataset.v).catch(() => {});
    document.querySelectorAll('#rate .opt').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('#rate-msg').textContent = T('rr.rate.thanks');
  });
  const fold = $('#fold'), fb = fold.querySelector('.fold-btn');
  fb.addEventListener('click', () => {
    const open = fb.getAttribute('aria-expanded') !== 'true';
    fb.setAttribute('aria-expanded', String(open));
    fb.firstChild.textContent = open ? T('rr.hide') : T('rr.seeFull');
    fold.classList.toggle('open', open);
    $('#fold-body').hidden = !open;
  });
}
