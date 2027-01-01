/* 四瓣花和 canvas 版花紋（圖案資料在 js/brand-patterns.js） */
const PAT = BrandPatterns.PAT;
/* canvas 版花紋：f = 花的 SVG 單位換算成 canvas 像素的倍率，(ox,oy) = SVG 原點在 canvas 上的位置 */
function canvasPattern(ctx, t, f, ox, oy){
  const p = PAT[t], k = 4, c = document.createElement('canvas');
  c.width = p.w*k; c.height = p.h*k;
  const g = c.getContext('2d'); g.scale(k,k); g.fillStyle = p.base; g.fillRect(0,0,p.w,p.h);
  p.els.forEach(e=>{
    if (e[0]==='path'){ g.fillStyle=e[2]; g.fill(new Path2D(e[1])); }
    else if (e[0]==='ell'){ g.fillStyle=e[6]; g.beginPath(); g.ellipse(e[1],e[2],e[3],e[4],e[5]*Math.PI/180,0,Math.PI*2); g.fill(); }
    else { g.strokeStyle=e[2]; g.lineWidth=e[3]; g.stroke(new Path2D(e[1])); }
  });
  const pat = ctx.createPattern(c,'repeat');
  if (pat.setTransform) pat.setTransform(new DOMMatrix().translateSelf(ox,oy).rotateSelf(p.rot||0).scaleSelf(f*(p.scale||1)/k));
  return pat;
}
/* canvas 版變色龍花紋（和 CHAM_PAT 相同：24×21 一格，灰底＋四色圓點） */
function chamPattern(ctx, f, ox, oy){
  const k = 4, c = document.createElement('canvas'); c.width = 24*k; c.height = 21*k;
  const g = c.getContext('2d'); g.scale(k,k); g.fillStyle = '#DADDE2'; g.fillRect(0,0,24,21);
  [[6,5,'#D66A14'],[18,5,'#11968A'],[0,15.5,'#5E9A47'],[12,15.5,'#6576DC'],[24,15.5,'#5E9A47']].forEach(([cx,cy,col])=>{ g.fillStyle=col; g.beginPath(); g.arc(cx,cy,4.6,0,Math.PI*2); g.fill(); });
  const pat = ctx.createPattern(c,'repeat');
  if (pat.setTransform) pat.setTransform(new DOMMatrix().translateSelf(ox,oy).scaleSelf(f/k));
  return pat;
}
/* 四瓣花：方向和四向圖相同（老虎左上、孔雀右上、無尾熊右下、貓頭鷹左下）。
   半徑用分數的平方根換算，花瓣面積才會和分數成正比；分數很低時保留一點點，避免花瓣完全消失。 */
const PETAL = {D:[180,270], I:[270,360], S:[0,90], C:[90,180]};
const petalR = (v, R) => R*Math.sqrt(Math.max(4, v)/100);
function petalPath(cx, cy, r, a1, a2){
  const p = a => [cx+r*Math.cos(a*Math.PI/180), cy+r*Math.sin(a*Math.PI/180)].map(v=>+v.toFixed(1));
  const [x1,y1]=p(a1), [x2,y2]=p(a2);
  return `M${cx} ${cy}L${x1} ${y1}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2} ${y2}Z`;
}
function flowerSVG(vals, {avg=null, labels=false, id='', label=''}={}){
  const cx=120, cy=120, R=104;
  let g = TYPES.map(t=>`<path class="pt" d="${petalPath(cx,cy,petalR(vals[t],R),...PETAL[t])}" fill="url(#pat-${t})" stroke-width="4"/>`).join('');
  if (avg!=null){ const ra=(R*Math.sqrt(avg/100)).toFixed(1);
    g += `<circle cx="${cx}" cy="${cy}" r="${ra}" fill="none" stroke="var(--surface)" stroke-width="4" opacity=".7"/><circle cx="${cx}" cy="${cy}" r="${ra}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/>`; }
  if (labels){ const L = {D:[6,16,'start'], I:[234,16,'end'], S:[234,234,'end'], C:[6,234,'start']};
    g += TYPES.map(t=>`<text x="${L[t][0]}" y="${L[t][1]}" text-anchor="${L[t][2]}" font-size="13">${LBL(t)} ${vals[t]}</text>`).join(''); }
  return `<svg class="flower"${id?` id="${id}"`:''} viewBox="0 0 240 240" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${g}</svg>`;
}
