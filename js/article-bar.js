/* SEO 文章頁（disc*.html、disc*-en.html）頂欄右側的「語言」和「選單」按鈕。
   選單內容跟首頁選單一致，但「登入／我的歷次結果／心得回饋」要有測驗頁的資料才能用，文章頁沒有。
   語言看 <html lang>；語言選單來自 js/langs.js（要先載入），會連到同一篇文章的其他語言。 */
(function(){
  var bar = document.querySelector('.bar-in'); if (!bar) return;
  var DL = window.DiscLangs; if (!DL) return;   // 頁面要先載入 js/langs.js
  // 這一頁的語言看 <html lang>（zh-Hant-TW、zh-Hans、en、es）
  var page = document.documentElement.lang.toLowerCase();
  var LANG = (DL.LIST.filter(function(l){ return page.indexOf(l.html.toLowerCase()) === 0; })[0] || DL.LIST[0]).code;
  var S = {
    zh: {
      lab:'尋光引路實驗室 LumineerLab', menu:'選單', peer:'換個角度看自己', disc:'認識 DISC 行為風格測驗',
      settings:'設定', dark:'深色模式', on:'開', off:'關', share:'分享這個測驗給朋友',
      shareTitle:'測出你的動物本色｜DISC 行為風格測驗',
      shareText:'測出你的動物本色：DISC 行為風格測驗，約 5–10 分鐘，看看你是哪幾種動物！',
      copied:'已複製，貼給朋友就可以了', copyThis:'請複製這個連結：'
    },
    'zh-hans': {
      lab:'寻光引路实验室 LumineerLab', menu:'菜单', peer:'换个角度看自己', disc:'认识 DISC 行为风格测试',
      settings:'设置', dark:'深色模式', on:'开', off:'关', share:'把这个测试分享给朋友',
      shareTitle:'测出你的动物本色｜DISC 行为风格测试',
      shareText:'测出你的动物本色：DISC 行为风格测试，约 5–10 分钟，看看你是哪几种动物！',
      copied:'已复制，粘贴给朋友就可以了', copyThis:'请复制这个链接：'
    },
    en: {
      lab:'LumineerLab', menu:'Menu', peer:'See yourself from a different angle', disc:'About DISC',
      settings:'Settings', dark:'Dark mode', on:'On', off:'Off', share:'Share this test with friends',
      shareTitle:"What's Your Inner Animal? | DISC Behavioral Style Test",
      shareText:"What's Your Inner Animal? A DISC behavioral style test. In about 5–10 minutes, find out which animals you are!",
      copied:'Copied. Paste it to send to friends.', copyThis:'Copy this link: '
    },
    es: {
      lab:'LumineerLab', menu:'Menú', peer:'Mírate desde otro ángulo', disc:'Qué es el test DISC',
      settings:'Ajustes', dark:'Modo oscuro', on:'Sí', off:'No', share:'Compartir este test con amigos',
      shareTitle:'¿Qué animal llevas dentro? | Test DISC de estilos de comportamiento',
      shareText:'¿Qué animal llevas dentro? Un test DISC de estilos de comportamiento. En unos 5–10 minutos descubres qué animales eres.',
      copied:'Copiado. Pégalo para enviarlo a tus amigos.', copyThis:'Copia este enlace: '
    },
    ja: {
      lab:'LumineerLab', menu:"メニュー", peer:"別の角度から自分を見る", disc:"DISC診断とは",
      settings:"設定", dark:"ダークモード", on:"オン", off:"オフ", share:"この診断を友だちにシェア",
      shareTitle:"あなたの中の動物は？｜DISC行動スタイル診断",
      shareText:"あなたの中の動物は？ DISC行動スタイル診断。約5〜10分で、自分がどの動物かわかります！",
      copied:"コピーしました。友だちに貼り付けて送ってください。", copyThis:"このリンクをコピーしてください："
    },
    id: {
      lab:'LumineerLab', menu:"Menu", peer:"Lihat Diri dari Sudut Lain", disc:"Apa itu tes DISC",
      settings:"Pengaturan", dark:"Mode gelap", on:"Aktif", off:"Nonaktif", share:"Bagikan tes ini ke teman",
      shareTitle:"Hewan Apa dalam Diri Anda? | Tes Gaya Perilaku DISC",
      shareText:"Hewan Apa dalam Diri Anda? Tes gaya perilaku DISC. Dalam 5–10 menit, cari tahu Anda hewan yang mana!",
      copied:"Tersalin. Tempel untuk mengirimnya ke teman.", copyThis:"Salin tautan ini: "
    },
    ms: {
      lab:'LumineerLab', menu:"Menu", peer:"Lihat Diri dari Sudut Lain", disc:"Apakah ujian DISC",
      settings:"Tetapan", dark:"Mod gelap", on:"Hidup", off:"Mati", share:"Kongsi ujian ini dengan rakan",
      shareTitle:"Apakah Haiwan dalam Diri Anda? | Ujian Gaya Tingkah Laku DISC",
      shareText:"Apakah Haiwan dalam Diri Anda? Ujian gaya tingkah laku DISC. Dalam 5–10 minit, ketahui anda haiwan yang mana!",
      copied:"Disalin. Tampal untuk menghantarnya kepada rakan.", copyThis:"Salin pautan ini: "
    },
    fil: {
      lab:'LumineerLab', menu:"Menu", peer:"Tingnan ang Sarili sa Ibang Anggulo", disc:"Ano ang DISC test",
      settings:"Settings", dark:"Dark mode", on:"Naka-on", off:"Naka-off", share:"I-share ang test na ito sa mga kaibigan",
      shareTitle:"Anong Hayop ang Nasa Loob Mo? | DISC Behavioral Style Test",
      shareText:"Anong hayop ang nasa loob mo? Isang DISC behavioral style test. Sa mga 5–10 minuto, alamin kung anong hayop ka!",
      copied:"Nakopya na. I-paste ito para ipadala sa mga kaibigan.", copyThis:"Kopyahin ang link na ito: "
    },
    th: {
      lab:'LumineerLab', menu:"เมนู", peer:"มองตัวเองจากอีกมุม", disc:"แบบทดสอบ DISC คืออะไร",
      settings:"การตั้งค่า", dark:"โหมดมืด", on:"เปิด", off:"ปิด", share:"แชร์แบบทดสอบนี้ให้เพื่อน",
      shareTitle:"สัตว์ในตัวคุณคือตัวไหน? | แบบทดสอบสไตล์พฤติกรรม DISC",
      shareText:"สัตว์ในตัวคุณคือตัวไหน? แบบทดสอบสไตล์พฤติกรรม DISC ใช้เวลาแค่ 5–10 นาที มาดูกันว่าคุณเป็นสัตว์ตัวไหน!",
      copied:"คัดลอกแล้ว วางเพื่อส่งให้เพื่อนได้เลย", copyThis:"คัดลอกลิงก์นี้: "
    }
  }[LANG];
  var LBL_LANG = { en: 'Language', es: 'Idioma', zh: '語言 Language', 'zh-hans': '语言 Language', ja: '言語', id: 'Bahasa', ms: 'Bahasa', fil: 'Wika', th: 'ภาษา' };
  S.navLabel = S.menu;
  S.peerUrl = DL.base + 'peer.html' + (LANG === 'zh' ? '' : '?lang=' + LANG);
  var here = (location.pathname.replace(/^.*\//, '') || 'index').replace(/\.html$/, '') + '.html';
  var type = (here.match(/-(tiger|peacock|koala|owl)/) || [])[1] || '';   // 這一頁介紹的動物；總覽頁是空字串
  var discHref = DL.base + DL.article(LANG, '');
  var ico = function(d, extra){ return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'+(extra||'')+'>'+d+'</svg>'; };

  var actions = document.createElement('div'); actions.className = 'bar-actions';
  actions.innerHTML =
    '<button type="button" class="bar-btn" id="bar-lang">'+ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>')+'<span class="lbl">'+LBL_LANG[LANG]+'</span></button>'+
    '<button type="button" class="bar-btn" id="bar-menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu">'+
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span class="lbl">'+S.menu+'</span></button>';
  bar.appendChild(actions);

  var menu = document.createElement('dialog'); menu.id = 'menu'; menu.className = 'menu'; menu.setAttribute('aria-label', S.navLabel);
  menu.innerHTML = '<div class="menu-in" tabindex="-1"><div class="menu-grab" aria-hidden="true"></div>'+
    '<a class="menu-row" href="'+S.peerUrl+'">'+ico('<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>')+'<span>'+S.peer+'</span></a>'+
    '<a class="menu-row" href="'+discHref+'"'+(/^disc/.test(here)&&!type?' aria-current="page"':'')+'>'+ico('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".6" fill="currentColor"/>')+'<span>'+S.disc+'</span></a>'+
    (LANG!=='zh' ? '' : '<a class="menu-row" href="for-trainers.html"'+(here==='for-trainers.html'?' aria-current="page"':'')+'>'+ico('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M8 12v-2M12 12V7.5M16 12V9"/>')+'<span>給講師和學校</span></a>')+
    '<hr><h2 class="menu-sec">'+S.settings+'</h2>'+
    '<button type="button" class="menu-row" id="m-theme" role="switch" aria-checked="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor"/></svg><span>'+S.dark+'</span><span class="r" id="m-theme-v" aria-hidden="true"></span></button>'+
    '<button type="button" class="menu-row" id="m-share">'+ico('<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>')+'<span>'+S.share+'</span></button>'+
    '<hr><a class="menu-row" href="/">'+ico('<circle cx="4.5" cy="17.5" r="3"/><circle cx="14.5" cy="17.5" r="3"/><path d="M4.5 17.5L8 12h4.5l2 5.5"/><path d="M8 12l1.8-3.4 3.2.8"/><circle cx="10.2" cy="5.6" r="1.2" fill="currentColor"/><path d="M18.6 8.4L23.4 5.2v8.4l-4.8-3.2z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M13 9.4h2.6"/><path d="M15.6 8.1h2.4v2.6h-2.4z" stroke-width="1.2"/>', ' style="stroke-width:1.6"')+'<span>'+S.lab+'</span></a></div>';
  document.body.appendChild(menu);
  var toastEl = document.createElement('p'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastEl);

  var $ = function(s){ return document.querySelector(s); }, btn = $('#bar-menu'), tt;
  function toast(m){ toastEl.textContent = m; clearTimeout(tt); if (m) tt = setTimeout(function(){ toastEl.textContent = ''; }, 4000); }
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark(){ var t = document.documentElement.dataset.theme; return t ? t === 'dark' : !!(mq && mq.matches); }
  function syncTheme(){ var on = isDark(); $('#m-theme').setAttribute('aria-checked', String(on)); $('#m-theme-v').textContent = on ? S.on : S.off; }
  $('#m-theme').addEventListener('click', function(){
    var t = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; try { localStorage.setItem('disc-theme', t); } catch(e){}
    syncTheme();
  });
  if (mq && mq.addEventListener) mq.addEventListener('change', syncTheme);
  syncTheme();

  function copyText(t){
    function old(){ try { var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length); var ok = document.execCommand('copy'); ta.remove(); return ok; } catch(e){ return false; } }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function(){ return true; }, function(){ return old(); });
    return Promise.resolve(old());
  }
  $('#m-share').addEventListener('click', function(){
    menu.close();
    var url = new URL(DL.home(LANG), location.href).href;
    var data = {title:S.shareTitle, text:S.shareText, url:url};
    function fallback(){ copyText(data.text + '\n' + data.url).then(function(ok){ toast(ok ? S.copied : S.copyThis + data.url); }); }
    if (navigator.share) navigator.share(data).catch(function(e){ if (!(e && e.name === 'AbortError')) fallback(); });
    else fallback();
  });

  btn.addEventListener('click', function(){
    var wide = matchMedia('(min-width:768px)').matches, r = btn.getBoundingClientRect();
    menu.style.top = wide ? Math.round(r.bottom + 8) + 'px' : '';
    menu.style.right = wide ? Math.round(document.documentElement.clientWidth - r.right) + 'px' : '';
    menu.showModal(); $('.menu-in').focus();
    btn.setAttribute('aria-expanded', 'true');
  });
  DL.menu($('#bar-lang'), {current: function(){ return LANG; }, href: function(code){ return /^disc/.test(here) ? DL.base + DL.article(code, type) : DL.home(code); }});
  menu.addEventListener('close', function(){ btn.setAttribute('aria-expanded', 'false'); });
  menu.addEventListener('click', function(e){ if (e.target === menu) menu.close(); });
})();
