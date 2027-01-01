/* =====================================================================
   情境題題庫與計分（index.html、admin.html 使用；Node 測試也會載入）
   題目組成、計分、判定必須和 backend/functions/submit/index.ts 一致，
   tests/scenario-bank.test.mjs 會比對兩邊。

   每題一個情境、四種做法（各對應 D、I、S、C），選最像自己的一個。題庫 32 題，每人隨機做 23 題，
   再加 2 題確認題；題目和做法的順序每個人都不同。答案存成一個字母，例如 'D'。
   題號 L 是生活情境、W 是工作情境，只用來整理題目，不分開計分，畫面上也不顯示。
   ===================================================================== */
(function () {
  'use strict';

  const BANK_VERSION = 's1.0';
  const TYPES = ['D', 'I', 'S', 'C'];
  const N_SCORED = 23;
  // 判定門檻，單位是題數（第一名比第二名多選幾題）。暫定：tools/scenario_threshold_sim.py 的模擬，
  // 要等真人試做資料用 scenario_calibrate.py 校正
  const GATE = 4;
  const HIGH = 8;
  const FAST_MS = 75000;           // 25 題不到 75 秒（每題約 3 秒）讀不完情境
  const LONG_RUN = 8;              // 連續 8 題都選同一個位置

  const ITEMS = {
    L01: { stem: '四個朋友約好週末出去玩，群組聊了三天，地點還是沒決定。',
      D: '挑一個地點，直接問大家「就這裡，可以嗎？」', I: '丟幾張漂亮的照片，把大家講到想出門',
      S: '問還沒表示意見的人想去哪裡', C: '查好車程、費用和天氣，列出來給大家比較' },
    L02: { stem: '和朋友聚餐，你的餐等了四十分鐘，送來卻是別道菜，朋友都已經開動了。',
      D: '請店員過來，要求換成原本點的', I: '拿這件事跟朋友開個玩笑，再笑著跟店員說',
      S: '覺得還可以吃就吃了，不想讓大家等', C: '先看點餐單，確認是哪邊弄錯再說' },
    L03: { stem: '出遊當天早上下大雨，原本的行程不能走了。',
      D: '馬上換一個室內的地方，叫大家出發', I: '說下雨也有下雨的玩法，逗大家開心',
      S: '問大家還想不想出門，再一起決定', C: '查雨什麼時候停，重新排一次行程' },
    L04: { stem: '好朋友突然說想辭職去開咖啡店，問你覺得怎麼樣。',
      D: '明白告訴他你覺得可不可行', I: '跟著興奮起來，開始幫他想店名',
      S: '聽他慢慢說，問他最近是不是工作很累', C: '問他資金、店租和客源算過了沒' },
    L05: { stem: '家人不認同你的一個決定，晚餐時又提起這件事。',
      D: '說這件事你已經決定了，不用再討論', I: '用輕鬆的方式講，想辦法讓他們也覺得不錯',
      S: '聽他們擔心什麼，不急著反駁', C: '把你考慮過的理由一條一條說清楚' },
    L06: { stem: '你第一次參加一個活動，到了現場，沒有人告訴你該做什麼。',
      D: '找到主辦人問清楚，然後開始行動', I: '跟旁邊的人聊起來，很快就混熟',
      S: '跟著大家做，慢慢熟悉', C: '先看現場的說明和流程表' },
    L07: { stem: '買了一個要自己組裝的櫃子，打開發現零件很多。',
      D: '看一眼成品圖就開始組，卡住再說', I: '找人一起組，邊聊邊弄比較好玩',
      S: '找個不趕時間的下午，慢慢組', C: '先把零件數過一遍，照說明書一步一步來' },
    L08: { stem: '朋友剛分手，晚上打電話給你。',
      D: '幫他想接下來要做什麼，讓他有事可忙', I: '約他出來走走，想辦法讓他笑',
      S: '靜靜聽他說，陪到他想掛電話為止', C: '陪他把事情從頭理一遍，看問題在哪' },
    L09: { stem: '你記錯時間，讓朋友在餐廳等了半小時。',
      D: '一句話道歉，說這餐你請，然後趕快點餐', I: '一到就誇張地賠罪，把朋友逗笑',
      S: '問他等得累不累，整晚多留意他的心情', C: '說明是哪裡記錯，下次約好就設提醒' },
    L10: { stem: '朋友請你週末幫忙搬家，但你已經有安排了。',
      D: '跟他說這週不行，改天再約', I: '幫他在群組裡吆喝，找一群人一起去',
      S: '想辦法把自己的安排挪開，去幫他', C: '先問要搬多少、搬多久，再看排不排得進去' },
    L11: { stem: '輪到家人洗碗，碗卻放了兩天還沒洗。',
      D: '叫他現在就去洗', I: '用開玩笑的方式提醒他',
      S: '順手幫他洗掉，不想為這個不開心', C: '提議排一張家事表，寫清楚誰做什麼' },
    L12: { stem: '朋友跟你說，你上次講的話讓他不太舒服。',
      D: '問清楚是哪一句，當場把話講開', I: '趕快說你不是那個意思，逗他開心',
      S: '跟他道歉，之後和他講話更留意', C: '回想當時說了什麼，弄清楚他為什麼不舒服' },
    L13: { stem: '手機壞了，得買一支新的。',
      D: '到店裡看順眼就買，當天搞定', I: '問朋友都用哪一支，邊聊邊決定',
      S: '買跟原本差不多的，用起來習慣', C: '比較過規格和價格，才決定買哪支' },
    L14: { stem: '到了熱門餐廳，前面還排了四十組。',
      D: '不等了，馬上換一家', I: '跟朋友聊天拍照，排隊也可以很好玩',
      S: '朋友想吃就陪著等，不急', C: '算一下大概要等多久，再決定值不值得' },
    L15: { stem: '原本的約取消了，突然多出一整個週六。',
      D: '把一直想完成的事一口氣做完', I: '馬上找人出來玩',
      S: '待在家，照平常的步調好好休息', C: '把房間和待辦事項整理一遍' },
    L16: { stem: '你想說服家人，今年換個地方過年。',
      D: '說出你的想法，請大家這週就決定', I: '描述那裡有多好玩，讓大家越聽越想去',
      S: '一個一個問大家在意什麼，慢慢談', C: '把行程和花費都排好，再拿給大家看' },
    W01: { stem: '小組開會開了一小時，做法還是沒決定。',
      D: '說「先照這個做，有問題再改」', I: '講一個有畫面的例子，讓大家重新有興趣',
      S: '請還沒說話的人也講講他的想法', C: '把每個做法的優缺點寫出來，一項一項比' },
    W02: { stem: '同事傳來的檔案有幾個數字不對，而你下午就要用。',
      D: '打給他，請他一小時內改好', I: '傳個輕鬆的訊息，邊開玩笑邊請他改',
      S: '自己先默默改好，之後再找機會跟他說', C: '把錯的地方一個個標出來，再請他核對' },
    W03: { stem: '明天早上要交的東西，今天傍晚才被告知方向要改。',
      D: '當場決定哪些留、哪些刪，馬上動手', I: '找夥伴邊聊邊想，把新點子聊出來',
      S: '關心一起做的人今晚方不方便，再調整分工', C: '先問清楚新的要求，列出哪些地方要改' },
    W04: { stem: '同事提了一個沒人試過的新做法，問你的意見。',
      D: '覺得可以就說「那這禮拜就試試看」', I: '越聊越起勁，幫他想怎麼讓大家也喜歡',
      S: '謝謝他願意提出來，問他需要什麼幫忙', C: '問他有沒有前例，哪些地方可能出問題' },
    W05: { stem: '開會時，有人當場反對你的提案。',
      D: '當場回應，把你的立場講清楚', I: '用一個例子把氣氛帶回來，爭取大家支持',
      S: '聽完他的顧慮，看能不能兩邊都照顧到', C: '拿出資料，針對他的問題一點一點回答' },
    W06: { stem: '第一天到新單位，主管在開會，還沒有人帶你。',
      D: '自己找事情做，先動起來', I: '到處打招呼，先認識附近的同事',
      S: '在旁邊看大家怎麼做，不打擾別人', C: '把拿到的資料和規定先讀過一遍' },
    W07: { stem: '公司換了新系統，下週開始大家都要用。',
      D: '打開就開始操作，邊用邊學', I: '找同事一起試，互相分享好玩的功能',
      S: '對照原本習慣的做法，慢慢轉過去', C: '先看完操作說明，把步驟記下來' },
    W08: { stem: '同事剛被主管唸了一頓，回到座位很沮喪。',
      D: '跟他說重點是怎麼補救，陪他馬上處理', I: '講幾句好笑的話，拉他去買飲料',
      S: '傳訊息問他還好嗎，讓他知道有人在', C: '幫他看看是哪裡出錯，下次怎麼避免' },
    W09: { stem: '你發現剛寄給客戶的檔案是舊版。',
      D: '馬上重寄一份，一句話說明就好', I: '打電話給客戶，用輕鬆的語氣講清楚',
      S: '提醒一起做的同事，免得他們被影響', C: '先核對新舊版差在哪，再寫信說明' },
    W10: { stem: '你正在趕東西，同事跑來請你幫忙。',
      D: '說現在沒空，忙完再說', I: '跟他聊幾句，順便幫他想到可以找誰',
      S: '停下手邊的事，幫他看一下', C: '問清楚要做什麼、多急，再排進順序' },
    W11: { stem: '小組裡有一個人一直沒交他負責的部分。',
      D: '找他講定最晚什麼時候要交', I: '找他聊聊，幫他打氣，讓他想動起來',
      S: '問他是不是遇到困難，需要的話分擔一些', C: '把進度和期限列出來，讓大家都看得到' },
    W12: { stem: '主管說你交的報告「還可以更好」。',
      D: '問他最想改哪一點，改完馬上交', I: '跟他多聊一點，順便說說你的新點子',
      S: '說好，照他的意思慢慢修', C: '請他說明標準，再逐項檢查一遍' },
    W13: { stem: '你要幫公司選一家合作的廠商。',
      D: '挑最能趕上進度的，盡快簽下來', I: '約對方見面聊聊，看合不合得來',
      S: '優先找以前合作過、比較放心的', C: '列出條件打分數，選分數最高的' },
    W14: { stem: '另一個部門答應要給的資料，過了兩天還沒來。',
      D: '打電話過去催，要一個明確時間', I: '走過去找他們聊聊，順便提一下',
      S: '再等一天，他們應該也很忙', C: '查當初約定的日期，寫信附上紀錄詢問' },
    W15: { stem: '今天的工作提早做完，離下班還有兩小時。',
      D: '接著開始下一個重要的工作', I: '找同事聊聊最近的新點子',
      S: '看看有沒有人忙不過來，去幫一把', C: '回頭檢查今天做的，把檔案整理好' },
    W16: { stem: '你有一個新想法，想讓主管點頭。',
      D: '先講結論和好處，請他當場決定', I: '講一個生動的故事，讓他也覺得興奮',
      S: '私下和同事談過，取得大家的支持', C: '準備好數據和可能的風險，再去報告' },
  };
  const ATTN = {
    Q03: { stem: '這一題是確認題：請選「藍色」。',
      D: '藍色', I: '黃色', S: '紅色', C: '綠色', ans: 'D' },
    Q04: { stem: '這一題也是確認題：請選「星期三」。',
      D: '星期一', I: '星期五', S: '星期三', C: '星期六', ans: 'S' },
  };

  const ADJ = { DI: 'DI', ID: 'DI', IS: 'IS', SI: 'IS', SC: 'SC', CS: 'SC', CD: 'CD', DC: 'CD' };
  const DIAG = { DS: 'DS', SD: 'DS', IC: 'IC', CI: 'IC' };
  const ID_RE = /^[LW](0[1-9]|1[0-6])$/;

  const isScenarioId = (id) => ID_RE.test(id) || id in ATTN;
  const isPick = (v) => TYPES.includes(v);

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // 出題：16 個主題各抽一題，再從前 8 個主題補 7 題另一種情境，共 23 題；同主題的兩題至少隔 8 題。
  // 兩題確認題一題在前段、一題在後段。
  // orders：每題四個做法的顯示順序，例如 { L01: 'SDCI' }，送出時一起存，用來檢查有沒有人偏好某個位置
  function makeQuiz(rng = Math.random) {
    const themes = shuffle(Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0')), rng);
    const front = themes.map((t) => (rng() < 0.5 ? 'L' : 'W') + t);
    const back = front.slice(0, 8).map((id) => (id[0] === 'L' ? 'W' : 'L') + id.slice(1));
    const seq = [...front, ...shuffle(back, rng).slice(0, N_SCORED - 16)];
    const [q1, q2] = shuffle(Object.keys(ATTN), rng);
    seq.splice(15 + Math.floor(rng() * 5), 0, q2);
    seq.splice(5 + Math.floor(rng() * 5), 0, q1);
    const orders = Object.fromEntries(seq.map((id) => [id, shuffle(TYPES, rng).join('')]));
    return { seq, orders };
  }

  function count(ids, answers) {
    const s = { D: 0, I: 0, S: 0, C: 0 };
    ids.forEach((id) => { s[answers[id]] += 1; });
    return s;
  }
  // 題數換成原本的 1–5 分格式，畫面上的 0–100 分就是「選了這一型做法的比例」，四型平均一定是 25 分。
  // 統計表、後台、報告都不用改算法
  const toMean = (s, n) => Object.fromEntries(TYPES.map((t) => [t, 1 + 4 * s[t] / n]));

  // 同分時，作答時先選到的那一型排前面。題目順序是隨機的，所以不會固定偏向哪一型
  function classify(s, firstSeen = TYPES) {
    const order = firstSeen.slice().sort((x, y) => s[y] - s[x]);
    const [a, b, c, d] = order;
    const gap = s[a] - s[b];
    let kind, key, level = null;
    if (s[a] - s[d] < GATE) { kind = 'chameleon'; key = 'CH'; }
    else if (gap >= GATE) { kind = 'single'; key = a; level = gap >= HIGH ? 'high' : 'mid'; }
    else if (ADJ[a + b]) { kind = 'combo'; key = ADJ[a + b]; }
    else if (s[b] - s[c] >= GATE) { kind = 'diag'; key = DIAG[a + b]; }
    else { kind = 'single'; key = a; level = 'low'; }
    return { kind, key, primary: a, secondary: b, order, level };
  }
  const seenOrder = (ids, answers) => [...new Set([...ids.map((id) => answers[id]), ...TYPES])];

  // 連續選在同一個位置的最長次數；沒有順序資料時回傳 0
  function longestRun(seq, answers, orders) {
    let run = 0, max = 0, last = -1;
    for (const id of seq) {
      const o = orders && orders[id];
      if (!o) return 0;
      const at = o.indexOf(answers[id]);
      run = at === last ? run + 1 : 1; last = at;
      max = Math.max(max, run);
    }
    return max;
  }

  // st：{ seq, answers, times, orders }。回傳的欄位和 js/app/scoring.js 舊題的 score() 相同，多一個 share（分數是比例，平均固定 25）
  function score(st) {
    const ids = st.seq.filter((id) => ID_RE.test(id));
    const s = count(ids, st.answers), mean = toMean(s, ids.length);
    const c = classify(s, seenOrder(ids, st.answers));
    const rel = Object.fromEntries(TYPES.map((t) => [t, mean[t] - 2]));
    const totalMs = st.seq.reduce((sum, id) => sum + ((st.times || {})[id] || 0), 0);
    const maxRun = longestRun(st.seq, st.answers, st.orders);
    return Object.assign({
      mean, avg: 2, rel, gap: rel[c.order[0]] - rel[c.order[1]], spread: rel[c.order[0]] - rel[c.order[3]], share: true,
      flags: {
        midRatio: 0, maxRun, totalMs,
        attnFail: Object.keys(ATTN).filter((q) => st.seq.includes(q) && st.answers[q] !== ATTN[q].ans),
        pairBad: [], fast: totalMs < FAST_MS, longRun: maxRun >= LONG_RUN, mostlyMid: false,
      },
    }, c);
  }

  const api = {
    BANK_VERSION, TYPES, N_SCORED, GATE, HIGH, FAST_MS, LONG_RUN, ITEMS, ATTN,
    isScenarioId, isPick, makeQuiz, count, toMean, classify, seenOrder, longestRun, score,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.ScenarioBank = api;
})();
