/* result */
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* 四向圖的刻度：以「你的平均」為基準圓，放大各型和平均的差距。
   差距至少以 ±15 分的範圍作圖，避免很小的差距被誇大；每圈相差 10 分。 */
function chartGeom(r){
  const s100 = m => (m-1)/4*100, avg = s100(r.avg);
  const dev = {}; TYPES.forEach(t=>dev[t]=s100(r.mean[t])-avg);
  const span = Math.max(15, ...TYPES.map(t=>Math.abs(dev[t])));
  const k = 0.42/span, frac = d => 0.5 + d*k;
  const rings = []; for (let d=10; d<=span; d+=10){ rings.push(frac(d)); if (frac(-d)>0.04) rings.push(frac(-d)); }
  return {dev, frac:t=>frac(dev[t]), mean:0.5, rings};
}
const DIRS = {D:[-1,-1],I:[1,-1],S:[1,1],C:[-1,1]};
function chartSVG(r){
  /* 尺寸對齊「本色組成圈」：畫布寬 480、圓直徑 224，兩種模式的圖一樣大 */
  const cx=240, cy=160, R=112, k=Math.SQRT1_2, G=chartGeom(r);
  let g='';
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
  G.rings.forEach(f=>g+=`<circle cx="${cx}" cy="${cy}" r="${R*f}" fill="none" stroke="var(--line)" stroke-width="1"/>`);
  g+=`<line x1="${cx}" y1="${cy-R-8}" x2="${cx}" y2="${cy+R+8}" stroke="var(--faint)" stroke-width="1"/>`;
  g+=`<line x1="${cx-R-8}" y1="${cy}" x2="${cx+R+8}" y2="${cy}" stroke="var(--faint)" stroke-width="1"/>`;
  const lab=(x,y,t,a='middle')=>`<text class="ax" x="${x}" y="${y}" text-anchor="${a}" font-size="14" fill="var(--muted)">${t}</text>`;
  g+=lab(cx,cy-R-26,t('chart.up'))+lab(cx,cy+R+40,t('chart.down'))+lab(cx-R-22,cy+5,t('chart.left'),'end')+lab(cx+R+22,cy+5,t('chart.right'),'start');
  TYPES.forEach(t=>{const d=DIRS[t]; g+=`<text class="an" x="${cx+d[0]*k*(R+46)}" y="${cy+d[1]*k*(R+46)+5}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)"><tspan fill="${TCOLOR[t]}">●</tspan> ${LBL(t)}</text>`;});
  g+=`<circle cx="${cx}" cy="${cy}" r="${R*G.mean}" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  const pts = TYPES.map(t=>{const d=DIRS[t], rr=R*G.frac(t); return [cx+d[0]*k*rr, cy+d[1]*k*rr];});
  g+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="var(--ink)" fill-opacity="0.08" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
  TYPES.forEach((t,i)=>{const [x,y]=pts[i], d=DIRS[t];
    g+=`<circle cx="${x}" cy="${y}" r="5" fill="${TCOLOR[t]}" stroke="var(--surface)" stroke-width="2"/>`;
    g+=`<text x="${x+d[0]*10}" y="${y+5}" class="vl" text-anchor="${d[0]<0?'end':'start'}" font-size="16" font-weight="700" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" paint-order="stroke">${pct(r.mean[t])}</text>`;});
  return `<svg class="chart-svg" viewBox="0 0 480 324" role="img" aria-label="${t('chart.aria', {list:TYPES.map(c=>t('score.item', {lbl:LBL(c), n:pct(r.mean[c])})).join(L.listSep), avg:pct(r.avg)})}">${g}</svg>`;
}
/* 高於／低於自己平均的動物（和自己比，不是和別人比） */
function avgGroups(r){
  const a = pct(r.avg), g = {above:[], below:[], equal:[]};
  TYPES.slice().sort((x,y)=>pct(r.mean[y])-pct(r.mean[x])).forEach(t=>{ const v=pct(r.mean[t]); (v>a?g.above:v<a?g.below:g.equal).push(t); });
  return g;
}
function vsAvgHTML(r){
  const g = avgGroups(r), ls = ts => ts.map(c=>akHTML(LBL(c))).join(L.listSep);
  let h = `<ul class="vs-avg"><li>${t('vs.dash', {avg:pct(r.avg)})}</li>`;
  h += `<li>${t(r.share ? 'vs.fixed' : 'vs.habit')}</li>`;
  if (r.kind==='chameleon') h += `<li>${t('vs.cham')}</li>`;
  else {
  if (g.above.length) h += `<li>${t('vs.above', {list:ls(g.above)})}</li>`;
  if (g.equal.length) h += `<li>${t('vs.equal', {list:ls(g.equal)})}</li>`;
  if (g.below.length) h += `<li>${t('vs.below', {list:ls(g.below)})}</li>`;
  }
  h += `</ul>`;
  return `<div>${h}</div>`;
}
/* 本色組成圈的說明：依結果類型給不同的第二點 */
function donutNotes(r){
  const top = r.kind==='single' ? t('donut.single', {lbl:LBL(r.primary)})
    : (r.kind==='combo'||r.kind==='diag') ? t('donut.two', {a:LBL(r.order[0]), b:LBL(r.order[1])})
    : r.kind==='chameleon' ? t('donut.cham') : '';
  return [t('donut.n2'), top].filter(Boolean);
}
/* 標題：依分數高低排列，每個動物用自己的顏色 */
function titleParts(r){
  if (r.kind==='chameleon') return [{text:t('res.chamShort'), t:null}];
  if (r.kind==='single') return [{text:LBL(r.primary), t:r.primary}];
  return [{text:LBL(r.order[0]), t:r.order[0]}, {text:t('res.plusShort'), t:null}, {text:LBL(r.order[1]), t:r.order[1]}];
}
/* 組合型、對角型的代號固定寫法，不隨分數高低對調：D 和 C 一律寫 DC（資料庫裡存的 key 仍是 CD） */
const pairCode = r => r.key==='CD' ? 'DC' : r.key;
function codeLine(r, rep){
  if (r.kind==='combo') return t('sub.combo', {ab:pairCode(r)});
  if (r.kind==='diag') return t('sub.diag', {ab:pairCode(r)});
  return rep.code;
}
/* 結果標題（兩種模式相同）：「D 老虎（支配型）」，文字用該動物的顏色；組合型、對角型分兩行 */
const TFULL = c => t('res.tfull', {lbl:LBL(c), tname:(L.tname||TNAME)[c]});
function titleLines(r){
  if (r.kind==='chameleon') return [[{text:t('res.cham'), t:null}]];
  if (r.kind==='single') return [[{text:TFULL(r.primary), t:r.primary}]];
  return [[{text:TFULL(r.order[0]), t:r.order[0]}, {text:t('res.plusTitle'), t:null}, {text:TFULL(r.order[1]), t:r.order[1]}]];
}
function titleHTML(r){ return titleLines(r).map(l=>`<span class="tl">${l.map(p=>p.t?`<span class="tp" style="color:${TCOLOR[p.t]}">${p.text}</span>`:p.text).join('')}</span>`).join(''); }
/* 標題下的小字：只有組合型、對角型需要（例如 DI 組合型） */
const subLine = r => (r.kind==='combo'||r.kind==='diag') ? t(r.kind==='combo'?'sub.combo':'sub.diag', {ab:pairCode(r)}) : '';
const animalLine = r => titleParts(r).map(p=>p.t?LBL(p.t):p.text).join('');
function promText(r){
  const a=LBL(r.primary), b=LBL(r.secondary);
  if (r.level==='high') return t('prom.high', {a});
  if (r.level==='mid') return t('prom.mid', {a, b});
  return t('prom.low', {a, b});
}
/* ===== 動物本色模式的兩張圖：本色組成圈（比例）＋花紋長條（分數）。網頁與分享圖片共用計算 ===== */
function donutGeom(vals){
  /* D 結束在 12 點鐘方向，接著 I、S、C 順時針：位置和四向圖一樣（D 左上、I 右上、S 右下、C 左下） */
  const sum = TYPES.reduce((a,t)=>a+Math.max(0,vals[t]),0) || 1; let a0 = -90 - Math.max(0,vals.D)/sum*360;
  return TYPES.map(t=>{ const p = Math.max(0,vals[t])/sum, a1 = a0+p*360, g = {t, p, a0, a1, mid:(a0+a1)/2}; a0 = a1; return g; });
}
/* 百分比用最大餘數法取整數，四個加起來剛好 100 */
function pctRound(segs){
  const raw = segs.map(g=>({t:g.t, v:g.p*100})), out = {};
  raw.forEach(o=>out[o.t]=Math.floor(o.v));
  let left = 100 - raw.reduce((a,o)=>a+Math.floor(o.v),0);
  raw.slice().sort((a,b)=>(b.v-Math.floor(b.v))-(a.v-Math.floor(a.v))).forEach(o=>{ if (left>0 && o.v>0){ out[o.t]++; left--; } });
  return out;
}
/* 圓外的標籤：同一側太近就往下推開 */
function spreadLabels(labs, gap){
  ['L','R'].forEach(sd=>{ const a = labs.filter(l=>l.side===sd).sort((m,n)=>m.y-n.y);
    for (let i=1;i<a.length;i++) if (a[i].y-a[i-1].y<gap) a[i].y = a[i-1].y+gap; });
}
function donutLabels(segs, cx, cy, r, gap){
  const labs = segs.filter(g=>g.p>0).map(g=>{ const a=g.mid*Math.PI/180, c=Math.cos(a);
    return {t:g.t, x:cx+r*c, y:cy+r*Math.sin(a), side:c<0?'L':'R', anchor:c<-.2?'end':c>.2?'start':'middle'}; });
  spreadLabels(labs, gap); return labs;
}
/* 冠軍頭冠圖示（本色組成的比例旁邊） */
const CROWN = c => `<svg class="crown" viewBox="0 0 28 24" aria-hidden="true">
    <path d="M4.2 17.2 2.8 7.9 9.2 12.4 14 4.2l4.8 8.2 6.4-4.5-1.4 9.3Z" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width="1" stroke-linejoin="round"/>
    <path d="M6.6 15.3h14.8" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" stroke-linecap="round"/>
    <rect x="3.8" y="17" width="20.4" height="4.6" rx="1.6" fill="url(#crown-${c}-band)" stroke="var(--crown-${c}-edge)" stroke-width="1"/>
    <circle cx="9" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/><circle cx="14" cy="19.3" r="1.3" fill="var(--crown-${c}-gem)"/><circle cx="19" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/>
    <circle cx="2.8" cy="6.8" r="1.9" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/><circle cx="14" cy="3.1" r="2.1" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/><circle cx="25.2" cy="6.8" r="1.9" fill="url(#crown-${c})" stroke="var(--crown-${c}-edge)" stroke-width=".9"/>
  </svg>`;
/* 本色組成：左邊放本色的花色圓（單一型一個、組合型兩個、變色龍用變色龍花色）＋「你的本色」＋動物名稱；右邊是比例和頭冠 */
function donutSVG(vals, center, tops=[]){
  const pr=pctRound(donutGeom(vals));
  const circles = (tops.length ? tops : ['X']).map(t=>`<svg viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="url(#pat-${t})"/></svg>`).join('');
  /* 右邊的比例：固定 D、I、S、C 的順序和大小；本色的型旁邊放冠軍頭冠。
     比例最高的是金色；組合型的第二型是銀色，但兩型分數完全一樣時兩個都是金色 */
  /* 用原始分數比較（百分比四捨五入後，一樣的分數也可能顯示成 34%、33%） */
  const ranked = tops.slice().sort((a,b)=>vals[b]-vals[a]);
  const crownOf = t => !tops.includes(t) ? '' : CROWN(t===ranked[0] || vals[t]===vals[ranked[0]] ? 'gold' : 'silver');
  const legend = `<ul class="donut-legend" aria-hidden="true">${TYPES.map(t=>`<li><svg class="pat" viewBox="0 0 18 18"><rect width="18" height="18" fill="url(#pat-${t})"/></svg>${LBL(t)}${crownOf(t)}<b>${pr[t]}%</b></li>`).join('')}</ul>`;
  return `<div class="donut" role="img" aria-label="${t('donut.aria', {list:TYPES.map(c=>t('pct.item', {lbl:LBL(c), n:pr[c]})).join(L.listSep)})}"><div class="cs">${circles}</div><span class="lb">${t('donut.center')}</span><span class="ty">${center.split(t('res.plusShort')).map(x=>`<span>${esc(x)}</span>`).join(t('res.plusMark'))}</span></div>${legend}`;
}
function patBarsHTML(vals, avg){
  const order = TYPES;
  const at = `calc(var(--nm) + 8px + (100% - var(--nm) - 50px) * ${avg/100})`;
  return `<div class="pbars" role="img" aria-label="${t('bars.aria', {list:order.map(c=>t('score.item', {lbl:LBL(c), n:vals[c]})).join(L.listSep), avg})}">${order.map(t=>`<div class="pbar"><span class="nm"><svg viewBox="0 0 18 18" aria-hidden="true"><rect width="18" height="18" fill="url(#pat-${t})"/></svg>${LBL(t)}</span><span class="tr"><span class="fl" style="width:${Math.max(1.5,vals[t])}%"><svg preserveAspectRatio="none" aria-hidden="true"><rect width="100%" height="100%" fill="url(#pat-${t})"/></svg></span></span><span class="v">${vals[t]}</span></div>`).join('')}<span class="avgline" style="left:${at}"></span><span class="avglab" style="left:${at}">${t('avg.short', {avg})}</span></div>`;
}
/* 結果呈現方式：brand＝動物本色（組成圈＋花紋長條），data＝精確數據（四向圖＋長條圖）。記住使用者的選擇 */
let VIEW = (()=>{ try{ return localStorage.getItem('disc-view')==='data' ? 'data' : 'brand'; }catch(e){ return 'brand'; } })();
function setView(v){
  VIEW = v; try{ localStorage.setItem('disc-view', v); }catch(e){}
  const el = $('#s-result'); el.classList.toggle('mode-data', v==='data');
  el.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.view===v)));
  lastImage = null; const so = $('#share-out'); if (so) so.hidden = true;
}

/* 內文中的動物關鍵字：統一成「代號＋動物」，前後留一個空格，畫面上加底色 */
const akHTML = raw => esc(markAnimals(raw)).replace(/\u0001([DISC])\u0002/g, (m,c)=>`<span class="ak ak-${c}">${LBL(c)}</span>`);
const akPlain = raw => markAnimals(raw).replace(/\u0001([DISC])\u0002/g, (m,c)=>LBL(c));
function splitLabel(x){ const i=x.indexOf(L.labelSep); return i>0&&i<L.labelMax ? [x.slice(0,i), x.slice(i+L.labelSep.length)] : [null, x]; }
function list(arr){ return `<ul>${arr.map(x=>{const [l,b]=splitLabel(x); return l?`<li><b>${akHTML(l)}</b>${L.colon}${L.colonGap}${akHTML(b)}</li>`:`<li>${akHTML(b)}</li>`;}).join('')}</ul>`; }

/* 解說的段落結構（網頁與分享圖片共用） */
/* 較長的段落（核心特質、溝通方式、壓力、關於這個結果）：v3 是陣列，顯示成條列；v1 是一段文字 */
const textOrList = v => Array.isArray(v) ? {bullets:v} : {paras:[v]};
/* 詳細解析收進「詳細測驗解析」：預設收起來，讓結果頁一開始不會太長 */
function foldHTML(secs){
  const names = secs.map(x=>x.title);
  const hint = names.slice(0,3).join(L.listSep) + (names.length>3 ? t('fold.more', {n:names.length}) : '');
  return `<div class="fold"><div class="fold-card" id="fold-card">
      <span class="fold-h">${t('fold.title')}</span><span class="small fold-hint">${akHTML(hint)}</span>
      <div class="fold-peek" id="fold-peek" aria-hidden="true">${sectionBody(secs[0])}</div>
      <button type="button" class="fold-btn" id="fold-btn" aria-expanded="false" aria-controls="fold-body"><span id="fold-lbl">${t('fold.open')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <div class="fold-body" id="fold-body" hidden>${secs.map(sectionHTML).join('')}</div></div>`;
}
function reportSections(rep){
  const out = [
    {title:t('sec.core'), ...textOrList(rep.core)},
    {title:t('sec.good'), items:rep.good},
    {title:rep.blindTitle||t('sec.blind'), items:rep.blind},
    ...(rep.tension ? [{title:t('sec.tension'), items:rep.tension}] : []),
    {title:t('sec.comm'), ...textOrList(rep.comm), tip:rep.commTip?[t('sec.commTip'),rep.commTip]:null},
    {title:t('sec.stress'), ...textOrList(rep.stress), tip:[t('sec.stressTip'),rep.stressTip]},
    {title:t('sec.env'), items:rep.env, tip:[t('sec.jobs'),rep.jobs]},
  ];
  if (rep.tips.length) out.push({title:t('sec.tips'), items:rep.tips});
  if (rep.note) out.push({title:t('sec.note'), ...textOrList(rep.note)});
  return out;
}
function sectionBody(sec){
  let b = (sec.paras||[]).map(p=>`<p>${akHTML(p)}</p>`).join('');
  if (sec.bullets) b += `<ul>${sec.bullets.map(x=>`<li>${akHTML(x)}</li>`).join('')}</ul>`;
  if (sec.items) b += list(sec.items);
  if (sec.tip) b += `<p class="tip"><b>${sec.tip[0]}${L.colon}</b>${L.colonGap}${akHTML(sec.tip[1])}</p>`;
  return b;
}
function sectionHTML(sec){ return `<div class="card sec"><h3>${akHTML(sec.title)}</h3>${sectionBody(sec)}</div>`; }
/* 完成日期：中文照原本的寫法（例如 2026/10/17），英文寫成 17 Oct 2026 */
const fmtDay = d => L.cjk ? new Date(d).toLocaleDateString(L.locale || 'zh-TW') : new Date(d).toLocaleDateString(L.locale, L.dateOpts);
function metaText(){ return [t('meta.n', {n:st.seq.length + BLIND_N}), t('meta.time', {d:fmtDur(sumTimes(st))}), t('meta.date', {date:fmtDay(st.finishedAt||Date.now())})]; }
function footMeta(note){
  return `<div class="foot-meta">${note?`<p class="small muted">${note}</p>`:''}<p class="small muted" id="sync-note" role="status">${syncText()}</p><div class="meta">${metaText().map(m=>`<span>${m}</span>`).join('')}</div></div>`;
}
