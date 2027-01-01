/* ===== 3. 抽題與計分（不碰畫面） ===== */
const GATE = 0.40;
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

function drawSequence(){
  const pairs = shuffle(PAIRS).slice(0,2);
  const forced = new Set(pairs.map(p=>p.orig));
  const picked = [];
  TYPES.forEach(t=>{
    const counts = shuffle([3,3,2,2]);
    for (let f=0; f<4; f++){
      const pool = ITEMS.filter(x=>x.t===t && x.f===f);
      const must = pool.filter(x=>forced.has(x.id));
      const rest = shuffle(pool.filter(x=>!forced.has(x.id)));
      picked.push(...must, ...rest.slice(0, counts[f]-must.length));
    }
  });
  for (let tries=0; tries<200; tries++){
    const seq = shuffle(picked.map(x=>x.id));
    seq.splice(14 + Math.floor(Math.random()*5), 0, 'Q01');
    seq.splice(30 + Math.floor(Math.random()*5), 0, 'Q02');
    pairs.forEach(p=>seq.splice(Math.floor(Math.random()*(seq.length+1)),0,p.id));
    const ok = pairs.every(p=>Math.abs(seq.indexOf(p.id)-seq.indexOf(p.orig))>=6) && seq.indexOf('Q01')>3 && seq.indexOf('Q02')<seq.length-3;
    if (ok) return seq;
  }
  return shuffle([...picked.map(x=>x.id),'Q01','Q02',...pairs.map(p=>p.id)]);
}

const ADJ = {DI:'DI',ID:'DI',IS:'IS',SI:'IS',SC:'SC',CS:'SC',CD:'CD',DC:'CD'};
const DIAG = {DS:'DS',SD:'DS',IC:'IC',CI:'IC'};

/* 情境題（js/scenario-bank.js）。2026-12-25 短暫上線過，現在出題用回 1–5 分的原題；這段保留給當天做過情境題的人看結果、把沒做完的做完 */
const SB = window.ScenarioBank;
const isSc = s => !!(s && s.seq && s.seq.some(SB.isScenarioId));
const scText = id => (L.sc && L.sc[id]) || SB.ITEMS[id] || SB.ATTN[id];

function score(st){
  if (isSc(st)) return SB.score(st);
  const sums={D:0,I:0,S:0,C:0}, n={D:0,I:0,S:0,C:0};
  const scoredIds = st.seq.filter(id=>BYID[id].kind==='score');
  scoredIds.forEach(id=>{const it=BYID[id]; sums[it.t]+=st.answers[id]; n[it.t]++;});
  const mean={}; TYPES.forEach(t=>mean[t]=sums[t]/n[t]);
  const avg = TYPES.reduce((a,t)=>a+mean[t],0)/4;
  const rel={}; TYPES.forEach(t=>rel[t]=mean[t]-avg);
  const order = TYPES.slice().sort((a,b)=>rel[b]-rel[a]);
  const [a,b,c,d] = order, e=1e-9;
  const gap = rel[a]-rel[b], spread = rel[a]-rel[d];
  let key, kind, primary=a, secondary=b, level=null;
  if (TYPES.every(t=>Math.abs(mean[t]-mean.D)<e)) { kind='none'; }
  else if (spread < GATE-e) { kind='chameleon'; key='CH'; }
  else if (gap >= GATE-e) { kind='single'; key=a; level = gap>=0.8-e ? 'high':'mid'; }
  else if (ADJ[a+b]) { kind='combo'; key=ADJ[a+b]; }
  else if (rel[a]-rel[c] >= GATE-e && rel[b]-rel[c] >= GATE-e) { kind='diag'; key=DIAG[a+b]; }
  else { kind='single'; key=a; level='low'; }
  // quality flags
  const vals = st.seq.map(id=>st.answers[id]);
  const scoredVals = scoredIds.map(id=>st.answers[id]);
  const midRatio = scoredVals.filter(v=>v===3).length/scoredVals.length;
  let run=1, maxRun=1; for (let i=1;i<vals.length;i++){ run = vals[i]===vals[i-1]?run+1:1; maxRun=Math.max(maxRun,run); }
  const totalMs = st.seq.reduce((s,id)=>s+(st.times[id]||0),0);
  const attnFail = ATTN.filter(q=>st.seq.includes(q.id) && st.answers[q.id]!==q.ans).map(q=>q.id);
  const pairBad = PAIRS.filter(p=>st.seq.includes(p.id)).filter(p=>Math.abs(st.answers[p.orig]-(6-st.answers[p.id]))>=3).map(p=>p.id);
  return {mean,avg,rel,order,gap,spread,kind,key,primary,secondary,level,
    flags:{midRatio,maxRun,totalMs,attnFail,pairBad,fast:totalMs<88000,longRun:maxRun>=15,mostlyMid:midRatio>0.8}};
}
