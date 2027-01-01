'use strict';
/* =====================================================================
   三、對照結果頁（邀請人）
   ===================================================================== */
async function renderOwner(code, token, my) {
  await P.init(); still(my);
  const own = P.loadOwner();
  if (!token && own && own.code === code) token = own.ownerToken;
  const res = await P.getResults(code, token); still(my);
  if (!res) {
    if (own && own.code === code) P.saveOwner(null);
    return message(T('ow.bad.t'), T('ow.bad.b'),
      `${P.user ? '' : `<button class="btn primary block" id="go-login">${T('need.login')}</button>`}<a class="btn block" href="#">${T('ow.bad.back')}</a>`) || bindLogin();
  }
  if (token && !P.user && (!own || own.code !== code || own.ownerToken !== token)) P.saveOwner({ code, ownerToken: token, nickname: res.nickname });
  tabBadge(+res.groups[0].n || 'invited');
  let group = '全部', nameGroup = '全部';   // nameGroup：「每個人眼中的你」名單自己的篩選
  // keep：重畫時不捲回最上面（切換頁尾的開關時用）
  const draw = (keep = false) => {
    const g = res.groups.find((x) => x.relation === group) || res.groups[0];
    const total = res.groups[0].n, few = total > 0 && total < 3;  // 少於 3 人時提醒再邀請幾位
    const inviteUrl = pageUrl('#r=' + code);
    let body;
    if (!total) {
      // 還沒有人回覆：先放自己的花色和打問號的「大家眼中」，提醒自己的結果是什麼
      body = `<div class="card stack" style="gap:10px;text-align:center" id="empty-box">
        ${pairHTML(typesOf(res.self_result), true)}
        <p style="font-weight:700">${T('ow.empty.t')}</p>
        <p class="small muted">${T('ow.empty.b')}</p>
        ${shareBtnsHTML(res.nickname || '', inviteUrl, { line: false, copyLabel: T('lk.copy') })}
      </div>
      ${backLink()}`;
    } else {
      // 兩邊各自換算成「形狀」再比（見 peer-bank.js profile）：自評和他評的尺度不同，直接比他評會顯得比較極端
      const selfN = B.profile(B.normSelf(res.self_mean)), peerN = B.profile(B.normPeer(g.scores));
      const selfKey = keyOf(res.self_result), peerRes = B.classify(g.scores), peerKey = peerRes.key;
      const lines = B.gapLines(selfN, peerN);
      // 落差說明：每一型一張卡片，開頭標動物和「你可能沒注意到的一面／大家比較少看見的一面」
      const gapCard = (x) => { const g2 = R.GAP[x.dir === 'peer' ? 'up' : 'down'];
        return `<div class="gap" style="--gc:${COLOR[x.t]}"><p class="gh">${ak(x.t, true)}${g2.title}</p><p class="tag">${g2.tag}</p><p class="hl">${g2[x.t][0]}</p><p>${g2[x.t][1]}</p>${g2[x.t][3] ? `<p class="tip">${g2[x.t][3]}</p>` : ''}<p class="ask">${T('ow.ask', { q: g2[x.t][2] })}</p></div>`; };
      const gapHTML = lines.length ? lines.map(gapCard).join('') : `<div class="gap"><p class="gh">${R.GAP.sameTitle}</p><p class="tag">${R.GAP.sameTag}</p><p>${R.GAP.same}</p></div>`;
      // 每個人眼中的你：留名字的人（名字＋關係＋類型），接著是匿名的人（只寫「匿名」和類型，不顯示關係）。
      // 後端升級 v12 之前沒有 anon 清單，匿名的人只顯示人數
      // 名單上方可依關係篩選（只看留名字的人的關係；匿名的人不顯示關係，只出現在「全部」）。篩了也不會變的時候不顯示
      const anonList = Array.isArray(res.anon) ? res.anon : null;
      const nRels = ['朋友', '家人', '老師', '同學', '同事', '其他'].filter((r) => res.named.some((x) => x.relation === r));
      res.named.forEach((x) => { if (!nRels.includes(x.relation)) nRels.push(x.relation); });
      const nAnon = anonList ? anonList.length : res.n_anon || 0;
      if (!nRels.includes(nameGroup)) nameGroup = '全部';
      const nAll = nameGroup === '全部';
      const nameChips = nRels.length > 1 || (nRels.length === 1 && nAnon) ? `<div class="chips sm" role="group" aria-label="${T('ow.filter')}">${[['全部', res.named.length + nAnon], ...nRels.map((r) => [r, res.named.filter((x) => x.relation === r).length])].map(([r, n]) => `<button type="button" class="chip" aria-pressed="${r === nameGroup}" data-ng="${esc(r)}">${esc(r === '全部' ? T('ow.all') : X.rel(r))}<span class="n">${n}</span></button>`).join('')}</div>` : '';
      const rowsNamed = res.named.filter((x) => nAll || x.relation === nameGroup).map((x) => `<div class="row"><span>${esc(x.name)}<span class="tag">${esc(x.relation === '其他' && x.relation_note ? x.relation_note : X.rel(x.relation))}</span></span><span>${akList(x.result)}</span></div>`).join('');
      const rowsAnon = anonList && nAll ? anonList.map((x) => `<div class="row"><span class="muted">${T('ow.anon')}</span><span>${akList(x.result)}</span></div>`).join('') : '';
      const anonNote = anonList || !nAll ? '' : res.n_anon ? `<p class="small muted">${T('ow.anonMore', { n: res.n_anon })}</p>` : '';
      const named = rowsNamed || rowsAnon ? `<div class="card named">
          <p style="font-weight:700">${T('ow.eachT')}</p>
          ${nameChips}
          ${rowsNamed}${rowsAnon}${anonNote}
        </div>` : `<p class="small muted">${T('ow.anonAll', { n: res.n_anon })}</p>`;
      // 最上面的結論：大家眼中的類型＋兩行對照「你的角度／他人角度」（他人角度只講落差最大的那一型）
      const up = lines.find((x) => x.dir === 'peer'), down = lines.find((x) => x.dir === 'self');
      const peerLine = up ? T('ow.s.up', { a: animalsOf([up.t], true), f: featureOf(up.t) })
        : down ? T('ow.s.down', { a: animalsOf([down.t], true), f: featureOf(down.t) })
        : T('ow.s.same');
      // 「他人角度」跟著上面的篩選器換成朋友角度、家人角度…
      const rel = group === '全部' ? '' : (g.n === 1 ? X.relLo(group) : X.relPl(group));
      const vs = `<div class="one vs"><span class="k">${T('ow.v.self')}</span><span class="v-self" style="--self:${mainColor(res.self_result) || 'var(--ink)'}">${animalsOf(typesOf(res.self_result), true)}</span>`
        + `<span class="k">${rel ? T('ow.v.rel', { rel: esc(rel) }) : T('ow.v.all')}</span><span>${peerLine}</span></div>`;
      const who = group === '全部' ? T('ow.who.all', { n: g.n }) : T('ow.who.rel', { n: g.n, rel: esc(g.n === 1 ? X.relLo(group) : X.relPl(group)) });
      const SHOW_SHARE = false;   // 「四種動物的比例」圖先收起來，測試完沒問題再改成 true
      // 對照圖：兩邊各自換成「占總分的比例」（四型加起來是 100%），每一型上下兩條；他評那條的名稱跟著上面的篩選走
      const pLab = group === '全部' ? T('sr.all') : esc(X.rel(group));
      const shr = (o) => { const s = TYPES.reduce((a, t) => a + (o[t] || 0), 0); return Object.fromEntries(TYPES.map((t) => [t, s > 0 ? (o[t] || 0) / s : 0])); };
      const selfSh = shr(res.self_mean), peerSh = shr(g.scores);
      const srBar = (cls, lb, v) => `<div class="sr-bl ${cls}"><b>${lb}</b><span class="sr-t"><span class="sr-f" style="width:${(v * 100).toFixed(1)}%"></span></span><span class="sr-n">${Math.round(v * 100)}%</span></div>`;
      const shareHTML = `<div class="card">
          <p style="font-weight:700;margin:0 0 4px">${T('sr.h')}</p>
          <p class="sr-sub">${T('sr.sub', { p: pLab })}</p>
          <div class="sr-leg"><span><span class="sr-lg"></span>${T('sr.leg.you')}</span><span><span class="sr-lg lt"></span>${T('sr.leg.peer', { p: pLab })}</span></div>
          ${TYPES.map((t) => `<div class="sr-item sr-${t}"><div class="sr-name">${codeName(t)}</div>${srBar('sr-you', T('sr.you'), selfSh[t])}${srBar('sr-peer', pLab, peerSh[t])}</div>`).join('')}
          <p class="sr-note">${T('sr.note', { p: pLab })}</p>
        </div>`;
      body =`<div class="chips" role="group" aria-label="${T('ow.filter')}">${res.groups.map((x) => `<button type="button" class="chip" aria-pressed="${x.relation === group}" data-g="${x.relation}">${esc(x.relation === '全部' ? T('ow.all') : X.rel(x.relation))}<span class="n">${x.n}</span></button>`).join('')}</div>
        ${few ? `<div class="warn stack" style="gap:10px" id="few-box"><p>${T('ow.few', { n: total })}</p>${shareBtnsHTML(res.nickname || '', inviteUrl, { copy: false, line: false })}</div>` : ''}
        <div class="hero" style="--main:${mainColor(peerRes) || 'var(--ink)'}">
          <p class="eyebrow">${T('ow.eyebrow', { who, code: heroCode(peerRes) })}</p>
          ${heroH1(peerRes, true)}
          ${vs}
        </div>
        <div class="card stack" style="gap:8px">${duoHTML(typesOf(res.self_result), typesOf(peerRes))}${backLink()}</div>
        ${SHOW_SHARE ? shareHTML : ''}
        <div class="gaps">${gapHTML}</div>
        ${named}
        <p class="note">${T('ow.ref')}</p>
        ${few ? '' : `<div class="card stack" style="gap:10px" id="more-box">
          <div class="stat"><span style="font-weight:700">${T('ow.more.n', { n: total })}</span><b>${total}</b></div>
          <p class="small muted">${T('ow.more.b')}</p>
          ${shareBtnsHTML(res.nickname || '', inviteUrl, { copy: false })}
        </div>`}`;
    }
    view(`<div class="stack">
      <h1 style="font-size:24px">${T('title')}</h1>
      ${body}
      <div class="settings">
        <div class="switch"><span id="sw-l">${T('ow.swL')}</span><button type="button" role="switch" aria-labelledby="sw-l" aria-describedby="sw-d" aria-checked="${res.is_open}" id="sw"></button></div>
        <p class="note" id="sw-d">${T('ow.swD')}</p>
      </div>
    </div>`, keep);
    app.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { group = b.dataset.g; draw(); }));
    // 名單篩選：原地重畫，不捲動，焦點留在剛按的按鈕
    app.querySelectorAll('[data-ng]').forEach((b) => b.addEventListener('click', () => {
      nameGroup = b.dataset.ng; draw(true);
      [...app.querySelectorAll('[data-ng]')].find((x) => x.dataset.ng === nameGroup)?.focus({ preventScroll: true });
    }));
    ['#more-box', '#few-box', '#empty-box'].forEach((q) => { const el = $(q); if (el) bindShare(el, res.nickname || '', inviteUrl); });
    $('#sw').addEventListener('click', async (e) => {
      const want = !res.is_open, b = e.currentTarget;
      b.disabled = true;
      try {
        if (!(await P.setOpen(code, token, want))) throw new Error('rejected');
        res.is_open = want;
        toast(T(want ? 'ow.swOn' : 'ow.swOff'));
      } catch (err) { toast(T('ow.swFail')); }
      draw(true);
      $('#sw').focus({ preventScroll: true });
    });
  };
  draw();
}
