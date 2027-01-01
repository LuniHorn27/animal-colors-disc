'use strict';
/* ---------- 路由 ---------- */
// 自動轉到對照頁：換掉目前這一筆，不多記一筆（按返回不會又被轉回來），也保留分頁標記
function goHash(h) { history.replaceState(history.state, '', h); render(); }
// 「我的結果｜他人角度」切換（index.html 有同一套）：從主頁點過來的，這一筆標成 tabBack，
// 點「我的結果」或「看我的個人結果」就用上一頁回去，瀏覽紀錄不會越疊越多；從這裡點過去的，主頁按返回會回到這裡
const TAB_KEY = 'disc-tab-from';
function markTab() { try { sessionStorage.setItem(TAB_KEY, 'peer:' + Date.now()); } catch (e) {} }
function takeTab(from) {
  try { const [f, at] = String(sessionStorage.getItem(TAB_KEY)).split(':'); sessionStorage.removeItem(TAB_KEY); return f === from && Date.now() - at < 30000; }
  catch (e) { return false; }
}
const onTabEntry = () => !!(history.state && history.state.tabBack);
if (takeTab('index')) try { history.replaceState({ tabBack: 1 }, ''); } catch (e) {}
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (!e.target.closest('#ptab-mine, .back-link')) return;
  if (onTabEntry()) { e.preventDefault(); history.back(); } else markTab();
});
async function render() {
  if (!P.enabled) return message(T('nobackend.t'), T('nobackend.b'));
  const h = P.parseHash(location.hash);
  const my = ++renderId;
  quizActive = false; guardLeft = false;
  if (document.querySelector('.leave')) document.querySelector('.leave').remove();
  // 「我的結果｜他人角度」分頁只給邀請人看（邀請頁、連結頁、對照頁），評的人看不到
  $('#ptabs').hidden = h.mode === 'rate';
  $('#bar-menu').hidden = h.mode === 'rate';   // 朋友作答的頁面只留 EN，作答完的結果頁才出現選單
  if (menu.open) menu.close();
  tabBadge(null);
  try {
    if (h.mode === 'rate') await renderRate(h.code, my);
    else if (h.mode === 'owner') await renderOwner(h.code, h.token, my);
    else await renderInvite(my, h.from || null);
  } catch (e) { if (!(e instanceof Stale) && my === renderId) failView(); }
}
$('#ptab-peer').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo(0, 0); });
window.addEventListener('hashchange', render);
render();
