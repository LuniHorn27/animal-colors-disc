/* 文章頁（disc*.html 和各語言版本）共用：上方的閱讀進度條、目錄標出目前讀到的段落 */
(function () {
  'use strict';
  const doc = document.documentElement;
  function follow(update) {
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  const bar = document.getElementById('rbar-i');
  if (bar) follow(() => {
    const max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = (max > 0 ? Math.min(100, doc.scrollTop / max * 100) : 0) + '%';
  });

  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
  // 段落開頭過了畫面上方三成就算讀到；捲到頁面最底時一律標最後一段
  if (links.length) follow(() => {
    const line = window.innerHeight * 0.3;
    let now = 0;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= line) now = i; });
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) now = targets.length - 1;
    links.forEach((a, i) => a.classList.toggle('on', i === now));
  });
})();
