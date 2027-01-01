/* 四種類型的名稱和時間格式 */
const TYPES = ['D','I','S','C'];
const ANIMAL = {D:'老虎', I:'孔雀', S:'無尾熊', C:'貓頭鷹'};
const TNAME = {D:'支配', I:'影響', S:'穩定', C:'分析'};
const TCOLOR = {D:'var(--d)', I:'var(--i)', S:'var(--s)', C:'var(--c)'};
const sumTimes = st => Object.values(st.times||{}).reduce((a,b)=>a+b,0);
const fmtClock = ms => { const s=Math.floor(ms/1000); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); };
const fmtDur = ms => { const s=Math.round(ms/1000), m=Math.floor(s/60); return m ? t('dur.ms', {m, s:s%60}) : t('dur.s', {s}); };
