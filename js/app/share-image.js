/* ===== 分享圖片：網址、QR Code 與產圖共用的小工具 ===== */
let lastImage = null;
/* 測驗網址：上線後若改用自訂網域，填在這裡（網域＋子路徑，前面不加 https://、後面不加斜線）；留空時自動用目前網站的網址，本機預覽時不顯示 */
const SITE_URL = 'lumineerlab.com/animal-colors-disc';
const siteHost = () => (SITE_URL && (SITE_URL + '/' + DiscLangs.get(LANG).dir).replace(/\/$/, '')) || (/^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[::1\])/.test(location.hostname) ? location.host : '');
/* QR Code 圖檔：brand/qr-site.svg（換網域時要重新產生）。載入失敗就不放 QR Code */
const loadImage = src => new Promise(res=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null); im.src=src; });
/* 分享圖片：直式 1080×1920 卡片，適合傳給朋友或放限時動態。
   由上到下：尋光引路品牌細條、測驗名稱、標題、一句話、本色比例（含頭冠）、超能力、四格重點、朋友認證、邀請細條。
   固定淺色配色；品牌條和邀請條壓低，把空間留給內容。內容較長時先縮小字，還是放不下才把圖片拉長，不截斷文字 */
/* 頭冠：和結果頁同一個圖形，顏色直接寫進 SVG（canvas 讀不到網頁的 CSS 變數） */
const CROWN_C = {gold:{a:'#FFE897',b:'#F4B72E',c:'#C98512',ba:'#E9A21B',bb:'#A86A06',edge:'#8A5A00',gem:'#C8372D'},
  silver:{a:'#FFFFFF',b:'#D2D7DE',c:'#9DA5B0',ba:'#B9C0CA',bb:'#7D8691',edge:'#5F6772',gem:'#3E6FB8'}};
const crownSrc = k => { const c=CROWN_C[k];
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" width="112" height="96"><defs>
  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.c}"/></linearGradient>
  <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.ba}"/><stop offset="1" stop-color="${c.bb}"/></linearGradient></defs>
  <path d="M4.2 17.2 2.8 7.9 9.2 12.4 14 4.2l4.8 8.2 6.4-4.5-1.4 9.3Z" fill="url(#g)" stroke="${c.edge}" stroke-width="1" stroke-linejoin="round"/>
  <path d="M6.6 15.3h14.8" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" stroke-linecap="round"/>
  <rect x="3.8" y="17" width="20.4" height="4.6" rx="1.6" fill="url(#b)" stroke="${c.edge}" stroke-width="1"/>
  <circle cx="9" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/><circle cx="14" cy="19.3" r="1.3" fill="${c.gem}"/><circle cx="19" cy="19.3" r=".95" fill="#fff" fill-opacity=".8"/>
  <circle cx="2.8" cy="6.8" r="1.9" fill="url(#g)" stroke="${c.edge}" stroke-width=".9"/><circle cx="14" cy="3.1" r="2.1" fill="url(#g)" stroke="${c.edge}" stroke-width=".9"/><circle cx="25.2" cy="6.8" r="1.9" fill="url(#g)" stroke="${c.edge}" stroke-width=".9"/></svg>`); };
/* 卡片上的短句：取解說的第一句（中文到「。！？」為止，英文到句點為止；泰文沒有句點，字典裡用看不見的 U+200B 標出第一句的結尾） */
const firstSentence = s => { s=String(s||''); if (LANG==='th') return s.split('\u200b ')[0]; const m = L.cjk ? s.match(/^.*?[。！？]」?/) : s.match(/^.*?[.!?]["”]?(?=\s|$)/); return m ? m[0] : s; };
async function buildShareImage(r, reveal){
  try { await document.fonts.ready; } catch(e){}
  const W=1080, PAD=90, maxW=W-PAD*2, H=1920, BRAND=100, BAND=210;
  const P={bg:'#F1F2F4',card:'#FFFFFF',ink:'#1F2329',muted:'#5B6068',line:'#D7DADF',sunk:'#E3E5E8',night:'#04070b',warm:'#ffd88f',cream:'#ece4d2',star:'#dfe8ff',
    D:'#D66A14',I:'#11968A',S:'#5E9A47',C:'#6576DC',Dt:'#F7E1D0',It:'#CFEAE8',St:'#DFEBDA',Ct:'#E0E4F8'};
  const OWN={'zh-hans':'"Noto Sans SC","PingFang SC","Microsoft YaHei",', ja:'"Noto Sans JP","Hiragino Sans","Yu Gothic",', th:'"Noto Sans Thai","Thonburi","Leelawadee UI",'}[LANG] || '';
  const SANS=OWN+'"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif', ROUND=OWN+'"Huninn","Noto Sans TC",sans-serif';
  // 泰文的字和字之間不空格，要用瀏覽器的斷詞功能找可以換行的地方；母音和聲調符號也不能和子音拆開
  const words = LANG==='th' && window.Intl && Intl.Segmenter ? new Intl.Segmenter('th',{granularity:'word'}) : null;
  const letters = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter(L.htmlLang,{granularity:'grapheme'}).segment(s)].map(g=>g.segment) : [...s];
  const rep=REP()[r.key];
  const host = siteHost();
  const [lab, qr, gold, silver] = await Promise.all([loadImage(BASE+'brand/lab-mark.svg'), host ? loadImage(BASE+(LANG==='zh' ? 'brand/qr-site.svg' : `brand/qr-site-${LANG}.svg`)) : null, loadImage(crownSrc('gold')), loadImage(crownSrc('silver'))]);
  const cv=document.createElement('canvas'); cv.width=W; cv.height=3200;
  const x=cv.getContext('2d'); x.textBaseline='alphabetic';

  // rich text: chips (D 老虎…) are atomic units with a tinted background; other text wraps per character
  // （英文以「單字加上後面的空格」為一個單位，避免單字被切成兩半）
  const units = (raw, bold=false) => { const out=[]; const s=markAnimals(raw); let i=0;
    while(i<s.length){ if(s[i]===A_OPEN){ const c=s[i+1]; out.push({s:LBL(c), chip:c, bold:true}); i+=3; }
      else if (words){ let j=i; while(j<s.length && s[j]!==A_OPEN) j++; for (const w of words.segment(s.slice(i,j))) out.push({s:w.segment, bold}); i=j; }
      else if (!L.cjk){ let j=i; while(j<s.length && s[j]!==A_OPEN && s[j]!==' ') j++; while(j<s.length && s[j]===' ') j++; out.push({s:s.slice(i, Math.max(j, i+1)), bold}); i=Math.max(j, i+1); }
      else { out.push({s:s[i], bold}); i++; } }
    return out; };
  const fontOf = (u,size) => `${u.bold?700:400} ${size}px ${SANS}`;
  const uw = (u,size) => { x.font=fontOf(u,size); return x.measureText(u.s).width + (u.chip?18:0); };
  // 「D 老虎 ＋ S 無尾熊」這種用＋連起來的動物要一起看，整組排在同一行，不從中間斷開（整組比一行還寬時才照常換行）
  const wrap = (us, width, size) => { const lines=[[]]; let w=0; const noStart = /^[，。、：；！？）」』,.!?]$/;
    const add = u => { const ww=uw(u,size); if (w+ww>width && lines[lines.length-1].length && !noStart.test(u.s)){ lines.push([]); w=0; if(u.s===' ') return; } lines[lines.length-1].push(u); w+=ww; };
    for (let i=0;i<us.length;){
      let end=i+1;
      if (us[i].chip){ for(;;){ let k=end; while (k<us.length && !us[k].chip && /^[\s＋+]+$/.test(us[k].s)) k++;
        if (k<us.length && us[k].chip && /[＋+]/.test(us.slice(end,k).map(u=>u.s).join(''))) end=k+1; else break; } }
      const grp = us.slice(i,end), gw = grp.reduce((a,u)=>a+uw(u,size),0);
      if (grp.length>1 && gw<=width && w+gw>width && lines[lines.length-1].length){ lines.push([]); w=0; }
      grp.forEach(u=>{ if (grp.length>1 && gw<=width){ lines[lines.length-1].push(u); w+=uw(u,size); } else add(u); });
      i=end; }
    return lines; };
  // 畫多行文字；Y 是第一行的基線，回傳最後一行的基線
  function drawRich(us, X, Y, width, size, lh, color){
    const lines = wrap(us, width, size);
    lines.forEach((ln,li)=>{ let px=X; const py=Y+li*lh;
      ln.forEach(u=>{ const ww=uw(u,size);
        if (u.chip){ x.fillStyle=P[u.chip+'t']; rr(px, py-size*0.95, ww, size*1.32, 8); x.fill(); x.fillStyle=P.ink; x.font=fontOf(u,size); x.fillText(u.s, px+9, py); }
        else { x.fillStyle=color; x.font=fontOf(u,size); x.fillText(u.s, px, py); }
        px+=ww; }); });
    return Y + (lines.length-1)*lh;
  }
  const rr=(X,Y,w,h,rad)=>{x.beginPath();x.moveTo(X+rad,Y);x.arcTo(X+w,Y,X+w,Y+h,rad);x.arcTo(X+w,Y+h,X,Y+h,rad);x.arcTo(X,Y+h,X,Y,rad);x.arcTo(X,Y,X+w,Y,rad);x.closePath();};
  // 字距（canvas 的 letterSpacing 舊版 Safari 不支援，所以一個字一個字畫）
  const spaced = (s, X, Y, gap) => { letters(s).forEach(ch=>{ x.fillText(ch, X, Y); X += x.measureText(ch).width + gap; }); return X; };

  const mainT = (r.kind==='single') ? r.primary : (r.kind==='combo'||r.kind==='diag') ? r.order[0] : null;
  const tint = mainT ? P[mainT+'t'] : P.sunk, hue = mainT ? P[mainT] : P.ink;
  const tops = r.kind==='single' ? [r.primary] : (r.kind==='combo'||r.kind==='diag') ? r.order.slice(0,2) : [];
  const vals = {}; TYPES.forEach(c=>vals[c]=pct(r.mean[c]));
  const pr = pctRound(donutGeom(vals));
  /* 頭冠：和結果頁相同的規則（最高金色、組合型第二高銀色、分數一樣都金色、變色龍不放） */
  const ranked = tops.slice().sort((a,b)=>vals[b]-vals[a]);
  const crownOf = c => !tops.includes(c) ? null : (c===ranked[0] || vals[c]===vals[ranked[0]] ? gold : silver);
  const stressRaw = firstSentence(Array.isArray(rep.stress) ? rep.stress[0] : rep.stress);
  const stressLead = t('img.stressLead');
  let stress = stressRaw.startsWith(stressLead) ? stressRaw.slice(stressLead.length) : stressRaw;
  stress = L.cjk ? stress.replace(/^你的?|^あなたは/, '') : stress.charAt(0).toUpperCase()+stress.slice(1);
  const boxes = [
    [t('img.blind'), rep.blind[0]],
    [t('img.stress'), stress],
    [t('img.comm'), firstSentence(rep.commTip)],
    [t('img.jobs'), String(rep.jobs).split(/、|, /).slice(0,6).join(L.listSep)],
  ];
  const tags = rep.good.map(g=>'#'+(splitLabel(g)[0] || g));

  /* 字級由大到小試排：放得下就用，剩下的空間平均分給區塊之間；最小一級仍放不下才把圖片拉長 */
  const FS = [
    {one:38, row:64, leg:36, tag:34, body:32, head:32},
    {one:36, row:62, leg:34, tag:32, body:30, head:30},
    {one:34, row:58, leg:34, tag:30, body:28, head:30},
    {one:32, row:56, leg:32, tag:28, body:26, head:28}];
  const titleRow = (r.kind==='combo'||r.kind==='diag') ? [{text:LBL(r.order[0]),t:r.order[0]},{text:t('res.plusTitle'),t:null},{text:LBL(r.order[1]),t:r.order[1]}] : titleLines(r)[0];
  function layout(f, extra){
    const s=FS[f], G=34+extra;
    x.clearRect(0,0,W,cv.height); x.fillStyle=P.card; x.fillRect(0,0,W,cv.height);
    // 品牌條（細條）：夜空底＋車燈光束＋星星＋尋光引路實驗室
    { const bh=BRAND; x.fillStyle=P.night; x.fillRect(0,0,W,bh);
      const g=x.createLinearGradient(140,0,W,0); g.addColorStop(0,'rgba(255,216,143,.38)'); g.addColorStop(1,'rgba(255,216,143,0)');
      x.save(); x.beginPath(); x.rect(0,0,W,bh); x.clip();
      x.fillStyle=g; x.beginPath(); x.moveTo(140,bh/2); x.lineTo(W,-24); x.lineTo(W,bh+24); x.closePath(); x.fill();
      x.fillStyle='rgba(223,232,255,.7)'; [[503,18,1.8],[727,80,1.4],[913,22,2]].forEach(([sx,sy,sr])=>{ x.beginPath(); x.arc(sx,sy,sr,0,Math.PI*2); x.fill(); });
      x.restore();
      const ls=56; if (lab) x.drawImage(lab, PAD, (bh-ls)/2, ls, ls);
      const tx = PAD + (lab ? ls+20 : 0), base = bh/2+11;
      x.fillStyle=P.warm; x.font=`500 30px ${SANS}`; spaced(t('img.lab'), tx, base, 30*.25);
      x.fillStyle='rgba(236,228,210,.7)'; x.font=`400 20px ${SANS}`; const sub=t('img.labSub'), sg=20*.2;
      const subW=[...sub].reduce((w,ch)=>w+x.measureText(ch).width+sg,0)-sg; spaced(sub, W-PAD-subW, base-2, sg); }
    let y = BRAND + G;
    // 測驗名稱：四色標誌＋名稱＋副標（英文太長時副標換到下一行）
    { const M=[['M48.4 48.4L.4 48.4A48 48 0 0 1 48.4 .4Z','D'],['M51.6 48.4L51.6 7.1A41.3 41.3 0 0 1 92.9 48.4Z','I'],['M51.6 51.6L86.2 51.6A34.6 34.6 0 0 1 51.6 86.2Z','S'],['M48.4 51.6L48.4 90A38.4 38.4 0 0 1 10 51.6Z','C']];
      x.save(); x.translate(PAD, y); x.scale(.56,.56); M.forEach(([d,c])=>{ x.fillStyle=P[c]; x.fill(new Path2D(d)); }); x.restore();
      const nx = PAD+56+18, by = y+41;
      x.fillStyle=P.ink; x.font=`400 44px ${ROUND}`; x.fillText(t('img.brand'), nx, by);
      const bw = x.measureText(t('img.brand')).width; x.font=`500 26px ${SANS}`; const sw = x.measureText(t('img.brandSub')).width;
      x.fillStyle=P.muted;
      if (nx+bw+18+sw <= W-PAD){ x.fillText(t('img.brandSub'), nx+bw+18, by); y += 52; }
      else { x.fillText(t('img.brandSub'), nx, by+38); y = by+48; } }
    // 標題：一律排成一行；組合型寫「D 老虎 ＋ S 無尾熊」（不加型名），太寬就縮小字
    { const lw = () => titleRow.reduce((w,p)=>w+x.measureText(p.text).width,0);
      let size = 96; x.font=`400 ${size}px ${ROUND}`;
      while (lw()>maxW && size>40){ size-=2; x.font=`400 ${size}px ${ROUND}`; }
      y += G*.8 + size*.92; let px=PAD;
      titleRow.forEach(p=>{ x.fillStyle=p.t?P[p.t]:P.ink; x.fillText(p.text,px,y); px+=x.measureText(p.text).width; });
      y += size*.22; }
    // 一句話
    { y += 14 + s.one; y = drawRich(units(rep.one), PAD, y, maxW, s.one, s.one*1.5, P.ink) + s.one*.45; }
    // 本色圓＋四型比例（固定 D I S C 的順序）＋頭冠
    { y += G; const lgH = s.row*3 + s.leg + 8, top=y, circ = tops.length>1 ? 180 : 210, overlap=44;
      const cH = Math.max(circ, lgH), cy = top + cH/2;
      const ts = tops.length ? tops : ['X'];
      ts.forEach((c,i)=>{ const cx = PAD + circ/2 + i*(circ-overlap), R=circ/2;
        x.beginPath(); x.arc(cx,cy,R,0,Math.PI*2); x.closePath();
        x.fillStyle = c==='X' ? chamPattern(x, circ/56, cx-R, cy-R) : canvasPattern(x,c,circ/56,cx-R,cy-R); x.fill();
        x.lineWidth=6; x.strokeStyle=P.card; x.stroke(); });
      const lx = PAD + circ + (ts.length-1)*(circ-overlap) + 60, rx = W-PAD;
      TYPES.forEach((c,i)=>{ const ry = cy - lgH/2 + s.leg/2 + 4 + i*s.row, tb = ry + s.leg*.36;
        x.beginPath(); x.arc(lx+18, ry, 18, 0, Math.PI*2); x.fillStyle=canvasPattern(x,c,36/56,lx,ry-18); x.fill();
        x.fillStyle=P.ink; x.font=`700 ${s.leg}px ${SANS}`; x.fillText(LBL(c), lx+36+14, tb);
        const cr = crownOf(c);
        if (cr){ const cx0 = lx+36+14+x.measureText(LBL(c)).width+12;
          x.save(); x.shadowColor='rgba(0,0,0,.25)'; x.shadowBlur=2; x.shadowOffsetY=1; x.drawImage(cr, cx0, ry-21, 44, 38); x.restore(); }
        x.textAlign='right'; x.fillText(`${pr[c]}%`, rx, tb); x.textAlign='left'; });
      y = top + cH; }
    // 我的超能力：每項「#標籤」各自一個淡色底框，排成一行；放不下先縮小字（最小 22，免得看不清楚），仍放不下才換行
    { y += G + 26; x.fillStyle=P.ink; x.font=`700 28px ${SANS}`; spaced(t('img.powers'), PAD, y, 28*.04);
      const gx=14; let sz=s.tag;
      const padOf = () => Math.round(sz*.62);
      const pillW = q => x.measureText(q).width + padOf()*2;
      const rowW = () => { x.font=`700 ${sz}px ${SANS}`; return tags.reduce((w,q)=>w+pillW(q),0) + gx*(tags.length-1); };
      while (rowW()>maxW && sz>22) sz--;
      x.font=`700 ${sz}px ${SANS}`; const bh=Math.round(sz*1.9);
      y += 16; let px=PAD;
      tags.forEach(q=>{ const w=pillW(q);
        if (px>PAD && px+w>PAD+maxW){ px=PAD; y += bh+12; }
        x.fillStyle=tint; rr(px, y, w, bh, bh/2); x.fill();
        const by=y+bh/2+sz*.36, tx=px+padOf();
        x.fillStyle=hue; x.fillText('#', tx, by); x.fillStyle=P.ink; x.fillText(q.slice(1), tx+x.measureText('#').width, by);
        px += w+gx; });
      y += bh; }
    // 四格重點（兩欄；同一列的高度取比較高的那格）
    { y += G; const g=22, bw=(maxW-g)/2, padX=30, padY=26, hs=s.head, sz=s.body, lh=sz*1.5;
      for (let i=0;i<boxes.length;i+=2){
        const pair = boxes.slice(i,i+2).map(([h,b])=>({h, us:units(b)}));
        const hgt = Math.max(...pair.map(p=>wrap(p.us, bw-padX*2, sz).length))*lh + hs*1.6 + 8 + padY*2;
        pair.forEach((p,j)=>{ const bx = PAD + j*(bw+g);
          x.fillStyle=P.bg; rr(bx, y, bw, hgt, 22); x.fill();
          // 標題前加一條主色短直條，一眼看出是標題
          { const hb=y+padY+hs*1.1; x.fillStyle=hue; rr(bx+padX, hb-hs*.86, 7, hs*1.02, 3.5); x.fill();
            x.fillStyle=P.ink; x.font=`700 ${hs}px ${SANS}`; spaced(p.h, bx+padX+20, hb, hs*.04); }
          drawRich(p.us, bx+padX, y+padY+hs*1.6+8+sz*1.05, bw-padX*2, sz, lh, '#454A51'); });
        y += hgt + (i+2<boxes.length ? g : 0); } }
    // 朋友認證：這張準不準？
    { y += G + 30; x.fillStyle=P.ink; x.font=`700 30px ${SANS}`; spaced(t('img.vote'), PAD, y, 30*.04); y += 20;
      const opts=[t('img.vote1'), t('img.vote2'), t('img.vote3')], g=18, w=(maxW-g*2)/3, h=84;
      opts.forEach((q,i)=>{ const bx=PAD+i*(w+g);
        x.lineWidth=3; x.strokeStyle=P.ink; rr(bx+1.5, y+1.5, w-3, h-3, (h-3)/2); x.stroke();
        x.font=`700 32px ${SANS}`; const sw=x.measureText(q).width, box=30, tot=box+12+sw, sx=bx+(w-tot)/2;
        rr(sx+1.5, y+h/2-box/2+1.5, box-3, box-3, 6); x.stroke();
        x.fillStyle=P.ink; x.fillText(q, sx+box+12, y+h/2+11); });
      y += h; }
    return y;
  }
  const limit = H-BAND-44;
  let f=0, end=layout(0,0);
  while (end>limit && f<FS.length-1){ f++; end=layout(f,0); }
  if (end<limit) end=layout(f, Math.min((limit-end)/6, 40));
  const outH = Math.max(H, Math.ceil(end + 44 + BAND));

  const out=document.createElement('canvas'); out.width=W; out.height=outH;
  const o=out.getContext('2d'); o.fillStyle=P.card; o.fillRect(0,0,W,outH);
  o.drawImage(cv,0,0);
  // 邀請條（細條）：貼在最下面，讓看到圖的朋友找得到測驗
  { const y=outH-BAND, tile=166; o.fillStyle=P.ink; o.fillRect(0, y, W, BAND); o.textBaseline='alphabetic';
    const avail = (qr ? W-PAD-tile-32 : W-PAD) - PAD;
    const one = t('img.ask1') + (L.cjk ? '' : ' ') + t('img.ask2');
    let sz=38; o.font=`400 ${sz}px ${ROUND}`; while (o.measureText(one).width>avail && sz>28){ sz--; o.font=`400 ${sz}px ${ROUND}`; }
    const twoLines = o.measureText(one).width>avail;
    o.fillStyle='#FFFFFF';
    let ty;
    if (twoLines){ o.fillText(t('img.ask1'), PAD, y+60); o.fillText(t('img.ask2'), PAD, y+60+sz*1.2); ty = y+60+sz*1.2; }
    else { o.fillText(one, PAD, y+(host?78:118)); ty = y+78; }
    if (host){
      if (qr){ o.fillStyle='rgba(255,255,255,.72)'; o.font=`500 22px ${SANS}`; o.fillText(t('img.scan'), PAD, ty+46); }
      o.fillStyle='#FFFFFF'; o.font=`500 26px ${SANS}`; o.fillText(host, PAD, ty+(qr?84:56)); }
    if (qr){ const qx=W-PAD-tile, qy=y+(BAND-tile)/2;
      o.fillStyle='#FFFFFF'; o.beginPath(); o.roundRect ? o.roundRect(qx, qy, tile, tile, 14) : o.rect(qx, qy, tile, tile); o.fill();
      o.imageSmoothingEnabled=false; o.drawImage(qr, qx+15, qy+15, tile-30, tile-30); o.imageSmoothingEnabled=true; } }

  /* 用 blob 網址而不是 data 網址：data 網址很大，安卓上常常下載失敗 */
  const blob = await new Promise(res=>out.toBlob(res,'image/png'));
  if (lastImage && lastImage.url) URL.revokeObjectURL(lastImage.url);
  const url = URL.createObjectURL(blob);
  lastImage = {url, blob, name:t('img.file', {code:codeLine(r,rep).split(' ')[0]})};
  if (reveal){ $('#share-img').src=url; $('#dl-img').href=url; $('#dl-img').download=lastImage.name; $('#share-out').hidden=false; }
  return lastImage;
}
