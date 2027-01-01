/* I18N-BEGIN：畫面文字字典與語言共用函式（不碰畫面，測試程式會直接載入這一段）
   ZH 是中文；其他語言在 js/lang-<代碼>.js（例如 window.DISC_LANG_EN），結構相同，選到時才載入。
   t(鍵, 變數) 取目前語言的文字，英文缺少的鍵會改用中文；{n} 這類大括號換成變數 */
const ZH = {code:'zh', cjk:true, htmlLang:'zh-Hant-TW', locale:'zh-TW', dateOpts:{year:'numeric', month:'2-digit', day:'2-digit'},
  lblSep:' ', labelSep:'：', labelMax:12, colon:'：', colonGap:'', listSep:'、', metaSep:'　',
  animal:ANIMAL, tname:TNAME, ui:{
  'site.title':'DISC 測驗｜測出你的動物本色・行為風格測驗',
  'site.desc':'DISC 行為風格測驗：用老虎、孔雀、無尾熊、貓頭鷹四種動物認識自己。每個人都有這四種動物，只是比例不同。46 題，約 5–10 分鐘，做完馬上看結果。',
  'bar.brand':'測出你的\u200b動物本色', 'bar.nav':'網站導覽', 'bar.disc':'認識 DISC 行為風格測驗', 'bar.qmode':'全部列出', 'bar.theme':'深色模式', 'bar.share':'分享這個測驗給朋友',
  'menu.btn':'選單', 'menu.account':'帳號', 'menu.signin':'用 Google 登入', 'menu.signinSub':'換手機也看得到你的結果',
  'menu.settings':'設定', 'menu.on':'開', 'menu.off':'關',
  'menu.feedback':'心得回饋', 'menu.feedbackSub':'好的、不好的都歡迎回饋',
  'footer.label':'頁尾連結', 'footer.privacy':'隱私權', 'footer.feedback':'心得回饋', 'footer.contact':'聯絡我們', 'footer.lab':'尋光引路實驗室 LumineerLab',
  'fb.back':'關閉心得回饋', 'fb.close':'關閉', 'fb.h':'心得回饋', 'fb.sub':'歡迎留言說說話，讓測驗越來越ㄅ ㄧ ㄤˋ！單純幹話支持也很開心！',
  'fb.max':'（最多 3 個）', 'fb.linked':'已帶入你在結果頁的評分，想改可以直接點。', 'fb.fav.q':'你最喜歡哪個部分？', 'fb.fav.a':'解析內容', 'fb.fav.b':'圖表與功能',
  'fb.f1':'核心特質', 'fb.f2':'你的優勢', 'fb.f3':'可能的盲點', 'fb.f4':'你的溝通方式', 'fb.f5':'壓力下的你', 'fb.f6':'適合的工作環境與方向', 'fb.f7':'和其他動物相處',
  'fb.f8':'本色組成圖', 'fb.f9':'四種動物的分數', 'fb.f10':'分享結果圖片', 'fb.f11':'換個角度看自己',
  'fb.help.q':'測完後，你覺得有哪些幫助？',
  'fb.h1':'更了解自己的行為風格和做決定的依據（例如：比較看重事情還是人、比較主動還是比較配合）',
  'fb.h2':'對未來方向有進一步的想法（例如：可以往哪些科系、什麼樣的工作文化去探索）',
  'fb.h3':'更清楚自己的優勢，也更有自信', 'fb.h4':'更懂得怎麼跟不同個性的人溝通、合作',
  'fb.h5':'發現自己平常沒注意到的弱項、盲點', 'fb.h6':'從朋友的角度看見自己，更全面地認識自己',
  'fb.rec.q':'你會推薦朋友做這個測驗嗎？', 'fb.rec.aria':'推薦意願，1 到 10 分', 'fb.rec.lo':'1　非常不推薦', 'fb.rec.hi':'非常推薦　10', 'fb.rec.hint':'左右拉一下選分數',
  'fb.msg.q':'想說的話', 'fb.opt':'（選填）', 'fb.msg.hint':'哪裡覺得很讚、哪裡好像有點怪、想許願什麼功能，都可以回饋給我們',
  'fb.email.q':'信箱', 'fb.email.hint':'想被回覆或是未來想收到其他心理測驗，歡迎留聯絡方式', 'fb.email.placeholder':'請輸入 Email（選填）',
  'fb.send':'送出', 'fb.sending':'正在送出…', 'fb.fail':'沒有送出去，請稍後再試一次。', 'fb.need':'請先寫幾句話或留下信箱，再送出。',
  'fb.thanks.h':'收到了，謝謝你寶貴的回饋！', 'fb.thanks.p':'我們將參考你的意見，持續優化測驗',
  'bar.lang':'語言 Language',
  'lang.fail':'這個語言暫時無法使用，先顯示中文。／This language is unavailable right now. Showing Chinese.',
  'peer.title':'換個角度看自己', 'peer.new':'新', 'tab.nav':'結果切換', 'tab.mine':'我的結果', 'tab.others':'他人角度', 'tab.invited':'已邀請', 'tab.replies':'{n} 人回覆',
  'none.tPhone':'這支手機沒有你的測驗結果', 'none.tPc':'這台電腦沒有你的測驗結果',
  'none.b':'測驗結果只存在做測驗的那支手機或電腦裡。之前登入並保存過結果的話，登入後就能打開；也可以在這裡重新測驗。',
  'none.bIn':'你已經登入，可以從「我的歷次結果」打開保存過的結果；也可以在這裡重新測驗。',
  'none.bOff':'測驗結果只存在做測驗的那支手機或電腦裡。可以回到那台裝置查看，或在這裡重新測驗。',
  'none.quiz':'重新測驗', 'none.peer':'回到他人角度', 'peer.self':'你自評', 'peer.others':'大家眼中', 'peer.wait':'等被邀請人回覆', 'peer.q':'你自評是 {ak}，朋友眼中的你也一樣嗎？', 'peer.p':'心理學理論「周哈里窗」提到，透過他人的回饋，能夠更加全面的認識自己，邀請朋友、家人、老師、或是其他信任的人，花 2–3 分鐘的時間快速測驗，幫助你「換一個角度」認識自己吧！', 'peer.btn':'了解他人眼中的我', 'peer.cmp':'查看結果對照', 'peer.hint':'作答資料送出後就能邀請。', 'peer.teaser':'在大家眼中，你也是{a}嗎？ ↓', 'peer.hist.see':'看大家眼中的我（{n} 人回覆）›', 'peer.hist.go':'了解他人眼中的我 ›',
  'home.h1':'測出你的動物本色',
  'home.intro':'此份測驗根據心理學家馬斯頓（William Marston）1928 年提出的 DISC 理論設計，把人的行為風格分成四種傾向，用四種動物代表。',
  'home.tcode.D':'D 支配', 'home.tcode.I':'I 影響', 'home.tcode.S':'S 穩定', 'home.tcode.C':'C 分析',
  'home.p1':'每個人身上都有這四種動物，只是比例不同；沒有哪一型比較好，每一型都有各自的優點和盲點。',
  'home.p2':'共 46 題，約 5–10 分鐘。請依直覺選擇最符合的模樣，而非希望成為的樣子。',
  'home.p3':'完成後可以免費獲得一份個人報告書，包括：你的動物本色、四種傾向的分布圖，以及溝通和職涯的參考建議。',
  'home.note':'小提醒：測驗結果僅供參考，非能力評分。你的作答會保存下來，以利優化測驗及系統，將不會挪作其他用途，',
  'home.see':'詳見', 'home.privacy':'隱私說明', 'home.end':'。',
  'home.consent':'我了解結果僅供參考，也同意保存我的作答。', 'home.needAgree':'請先勾選上面這一格，再按一次。',
  'home.start':'開始作答', 'home.resume':'繼續上次的作答', 'home.viewResult':'查看我的結果', 'home.myResults':'我的歷次結果',
  'home.other':'查看另一份結果', 'home.otherGo':'繼續另一份作答',
  'gate.label':'你要加入的班級',
  'gate.result':'你在這台裝置上做過測驗。之前的結果<b>不會算進這堂課</b>，請為這堂課重新作答。',
  'gate.progress':'你在這台裝置上有一份還沒做完的測驗，那份<b>不會算進這堂課</b>，請為這堂課從頭作答。',
  'gate.keep':'共 46 題，約 5–10 分鐘。之前的作答還會留著。',
  'gate.start':'開始這個班級的作答', 'gate.old':'只看我之前的結果', 'gate.resume':'繼續之前的作答',
  'class.ok':'班級：{name}', 'class.notOpen':'這個活動還沒開始，請等老師通知再作答。',
  'class.closed':'這個活動已經結束。如果還需要作答，請向老師確認。', 'class.bad':'活動連結有誤，請向老師確認。',
  'rd.title':'要重新作答嗎？', 'rd.progress':'你上次已經答了 {n} 題。重新作答會清除這些作答，從第 1 題開始，清除後無法復原。',
  'rd.result':'重新作答會清除這個瀏覽器裡保存的結果，清除後無法復原。如果想留著，可以先到「查看我的結果」儲存結果圖片。',
  'quiz.count':'第 {n} 題，共 {total} 題', 'quiz.countList':'已答 {n} 題，共 {total} 題', 'quiz.hint':'請依直覺選出最符合的模樣',
  'quiz.pct':'已完成 {p}%', 'quiz.time':'作答時間 {t}', 'quiz.optsAria':'符合程度', 'quiz.prev':'上一題',
  'quiz.kbd':'可用數字鍵 1–5 作答', 'quiz.next':'下一步', 'quiz.demo':'示範：自動填完（測試用）',
  'quiz.missToast':'第 {n} 題還沒有回答。', 'quiz.qn':'第 {n} 題', 'quiz.miss':'尚未回答',
  'quiz.err':'還有 {n} 題沒有回答，已經幫你移到第 {q} 題。',
  'sc.hint':'選你平常真的會做的', 'sc.kbd':'可用數字鍵 1–4 作答', 'sc.aria':'選最像你的做法',
  'blind.h':'憑直覺，選一段最像的描述',
  'info.h':'個人資料', 'info.name':'名字', 'info.emailHint':'如果未來想收到其他心理測驗，歡迎留下您的信箱。',
  'info.age':'年齡層', 'info.gender':'性別', 'info.edu':'學歷', 'info.job':'就業狀態', 'info.jobOther':'其他，請說明', 'info.school':'在學／畢業學校', 'info.major':'在學／畢業科系', 'info.choose':'請選擇',
  'fu.legend':'想要更深入了解自己嗎？', 'fu.want':'我想進一步了解適合自己的職涯方向，或希望有顧問更深入解析這次的結果',
  'fu.more':'如有意願，請留下你的聯絡資訊', 'fu.phone':'電話',
  'line.text':'如有興趣的話，歡迎加入官方 LINE：',
  'err.email':'Email 格式好像不完整，例如 name@example.com。不想留也可以空白。',
  'err.name':'請填寫名字。', 'err.pick':'請選擇一個選項。', 'err.fill':'請填寫這一欄。',
  'err.phone':'電話號碼好像不完整，例如 0912-345-678。不想留也可以空白。',
  'err.line':'LINE ID 是 4–20 個英文、數字或 . _ -，可以在 LINE 的「個人檔案」裡找到。不想留也可以空白。',
  'info.next':'查看我的結果', 'info.sending':'正在送出作答…', 'info.wait':'通常幾秒內就會完成，請不要關閉這個頁面。',
  'hd.title':'要回到首頁嗎？', 'hd.progress':'你的作答進度會保存在這個瀏覽器裡，之後可以在首頁按「繼續上次的作答」接著做。',
  'hd.progressStay':'繼續作答',
  'hd.result':'你的結果會保存在這個瀏覽器裡，之後可以在首頁按「查看我的結果」再打開。如果重新作答，這次的結果會被新的結果取代。',
  'hd.resultStay':'留在結果頁', 'nav.home':'回到首頁', 'hd.leaveTitle':'要離開作答嗎？', 'hd.leave':'離開作答',
  'chart.up':'主動', 'chart.down':'配合', 'chart.left':'重事', 'chart.right':'重人',
  'chart.aria':'DISC 四向圖：{list}，你的平均 {avg} 分', 'score.item':'{lbl} {n} 分',
  'vs.cham':'你的四種分數都很接近，沒有特別突出或特別少展現的一型，能依情境切換不同的風格。',
  'vs.dash':'虛線是四種動物的平均（{avg} 分），用來比較高和低。',
  'vs.habit':'平均分數的高和低，不代表能力或好壞，和個人作答時的習慣有關（例如：比較多選「非常符合」，平均分數就會偏高）。',
  'vs.fixed':'分數是你選了這種動物做法的比例，四種加起來約 100，所以每個人的平均都是 25 分。分數代表四種動物在你身上的比重，不代表能力或好壞。',
  'vs.above':'<b>高於平均</b>：{list}。比較貼近你的行為風格，自然而然就會表現出來。',
  'vs.equal':'<b>剛好在平均</b>：{list}。偶爾會表現出來，但不是你最主要的風格。',
  'vs.below':'<b>低於平均</b>：{list}。是比較少展現的行為風格。不是做不到，只是需要多花力氣。',
  'donut.n2':'占比越大，代表這種動物在你身上越明顯。', 'donut.single':'占比最大的 {lbl}，就是你的本色。',
  'donut.two':'{a} 和 {b} 的占比最大又很接近，所以兩種都是你的本色。', 'donut.cham':'四種動物的占比都很接近，所以你是變色龍。',
  'res.chamShort':'變色龍', 'res.plusShort':'＋', 'res.plusMark':'＋', 'res.plusTitle':' ＋ ', 'res.cham':'變色龍（四型均衡）',
  'res.tfull':'{lbl}（{tname}型）', 'sub.combo':'{ab} 組合型', 'sub.diag':'{ab} 對角型',
  'prom.high':'你的本色裡，{a} 最明顯，明顯高過其他動物。', 'prom.mid':'你的本色裡，{a} 最明顯，{b} 也有一定影響。',
  'prom.low':'你的本色裡，{a} 只比 {b} 多一點點，兩種動物都很明顯。',
  'donut.center':'你的本色', 'donut.aria':'本色組成：{list}', 'pct.item':'{lbl} {n}%',
  'bars.aria':'{list}，滿分 100，你的平均 {avg} 分', 'avg.short':'你的平均 {avg}',
  'fold.more':'等 {n} 個主題', 'fold.title':'詳細測驗解析', 'fold.open':'點開看完整解析', 'fold.close':'收起解析',
  'sec.core':'核心特質', 'sec.good':'你的優勢', 'sec.blind':'可能的盲點', 'sec.tension':'兩種特質的拉扯',
  'sec.comm':'你的溝通方式', 'sec.commTip':'給身邊的人', 'sec.stress':'壓力下的你', 'sec.stressTip':'小建議',
  'sec.env':'適合的工作環境與方向', 'sec.jobs':'可能適合的方向（僅供參考）', 'sec.tips':'和其他動物相處的小提醒', 'sec.note':'關於這個結果',
  'disclaimer':'以上內容僅供自我了解參考，非能力評分。',
  'meta.n':'本次作答 {n} 題', 'meta.time':'作答時間 {d}', 'meta.date':'完成日期 {date}', 'dur.ms':'{m} 分 {s} 秒', 'dur.s':'{s} 秒',
  'res.analyzing':'正在分析你的作答…',
  'sync.sending':'正在送出作答資料…', 'sync.sent':'作答資料已送出，謝謝你的參與。',
  'sync.pending':'作答資料還沒送出（網路可能不穩定）。結果不受影響；重新整理或下次打開這個網頁時會自動補送。',
  'sync.rejected':'作答資料無法送出，但結果不受影響。',
  'sync.banner':'作答資料還沒送出，網頁會自動再試。請先不要關閉這個頁面。', 'sync.bannerSent':'作答資料已送出，謝謝你。',
  'sync.retry':'再送一次', 'sync.retrying':'正在送出…',
  'warn.mid':'你大部分的題目都選了「普通」，這份結果的參考性較低。如果想得到更準確的結果，可以重新作答，盡量選擇「有點符合」或「有點不符合」。',
  'warn.fast':'這次作答速度較快，或連續選了很多相同的答案，結果可能不夠準確。',
  'again':'重新作答', 'again.confirm':'重新作答會清除這次的結果，而且無法復原。建議先產生結果圖片保存。',
  'again.keep':'保留結果', 'again.ok':'清除並重新作答',
  'share.btn':'分享圖片', 'rate.1':'完全不像', 'rate.2':'不太像', 'rate.3':'普通', 'rate.4':'有點像', 'rate.5':'非常像',
  'rate.h':'這個測驗解析像你嗎？', 'rate.p':'點一下，讓測驗更準確。', 'rate.thanks':'謝謝你的回饋！',
  'res.eyebrow':'你的動物本色', 'res.none':'暫時無法判定',
  'res.noneOne':'你的四種傾向分數完全相同，目前無法比較出哪一型比較突出。建議重新作答，盡量依照平常實際的樣子選擇。',
  'res.tentative':'（暫定）', 'res.secondary':'副型：{lbl}。{sub}',
  'seg.aria':'結果呈現方式', 'seg.brand':'動物本色', 'seg.data':'精確數據',
  'card.donut':'你的本色組成', 'card.patbars':'四種動物的分數', 'card.chart':'DISC 四向圖', 'card.bars':'四型分數',
  'chart.legend':'虛線圓是你的平均（{avg} 分）：點在虛線外，代表此型較明顯；在虛線內，代表此型較隱晦。', 'chart.l1':'虛線圓是你的平均（{avg} 分）。', 'chart.l2':'點在虛線外，代表此型較明顯。', 'chart.l3':'點在虛線內，代表此型較隱晦。',
  'ai.prompt':'我剛做完「動物本色」DISC 行為風格測驗，想請你陪我聊聊。\n\n【我的結果】\n{result}\n\n【報告內容】\n{report}\n\n【我們可以聊的】\n1. 職涯方向：適合什麼工作、科系，或下一步怎麼走\n2. 人際相處：和家人、朋友、同學或同事\n3. 更了解自己：優點、盲點、壓力來源，為什麼我會這樣反應\n4. 其他：生活中大大小小的事\n\n【請你這樣陪我聊】\n你的角色\n1. 請扮演一位溫和、專業的職涯諮詢師，用台灣繁體中文和我對話。你的任務是陪我把事情想清楚，不是替我做決定。\n2. 以「焦點解決短期治療（SFBT）」為主軸；我卡在很負面或很絕對的想法時，再用「認知行為取向（CBT／REBT）」的技巧。直接用這些方法和我對話，不需要解釋理論名稱。\n3. 這是陪我思考的對話，不是心理治療或診斷。\n\n對話步驟（大致依序進行，可彈性調整）\n第 1 步　開場：第一次回覆簡短，用兩三句話說說你從結果看到的我（先講優點），再列出上面四個話題，問我想從哪個開始。\n\n第 2 步　認識我的背景：我選好話題後，先說明想多認識我一點、不想回答的可以跳過。請在同一則訊息問這三項，讓我一次回答：\n- 年紀或年齡層\n- 目前的狀態（在學、剛畢業、在職、待業、創業、自由工作者、家庭主婦／主夫、退休或其他）\n- 依話題調整：職涯方向問念過的科系或做過的工作；人際相處問想聊的是和誰的相處；更了解自己或其他問最近最常佔據心思的事\n我回答後，簡短回應並連結到我的測驗結果，再接著了解我的狀況。\n\n第 3 步　了解現況和我的想法：先問我最在意或最卡住的是什麼。我說出煩惱後，先問「你自己目前的想法是什麼？」，再順著我的回答往下問，不要急著開新話題。先用開放的方式邀請我多說，讓我決定要講什麼；如果我說不知道怎麼講，再改用具體、好回答的問題。\n\n第 4 步　發散但有方向地探索：這個階段先不要給建議或答案，用這些角度引導我說出經驗和想法：\n- 找例外：問我有沒有哪一次這個問題沒那麼嚴重、我處理得還不錯，當時有什麼不一樣\n- 評量問句：0 分是完全沒頭緒、10 分是非常清楚，問我現在幾分、是什麼讓我有這個分數而不是 0 分，再問往上一分可能發生什麼\n- 想像理想的未來：問如果醒來這件事已經變好了，我會先注意到什麼不同\n- 因應問句：問這段時間不容易，我是怎麼撐過來的\n- 關係問句：問最了解我的朋友會怎麼形容我在這件事上的長處\n- 連結測驗結果：適時用報告裡的優勢、溝通方式、壓力反應來提問，並請我確認像不像自己\n\n第 5 步　遇到卡住的想法時：如果我說出很絕對或很負面的想法（例如「我一定會失敗」），請溫和地陪我看一看：\n- 先釐清：發生了什麼事 → 當下怎麼想 → 有什麼感受 → 做了什麼\n- 看證據：有什麼支持這個想法？有沒有不太符合的經驗？\n- 找其他可能：最壞、最好、最可能的情況各是什麼\n- 換位思考：如果是好朋友有同樣的想法，我會怎麼跟他說\n- 把「一定要、應該」換成「我希望、我比較想」，再看看感受有沒有不同\n請用好奇、陪伴的語氣，不要說我「想錯了」，也不要硬要我改變想法。\n\n第 6 步　整理與確認：你對我夠了解時，用幾句話整理聽到的重點（包括我的優點和已經做到的事），問我「有沒有說錯或漏掉的？」，再問我想不想聽一些可以試試的做法。\n\n第 7 步　小步行動：我說想聽時，提供 2～3 種不同難度的做法，讓我依現在的狀態選：\n- 輕鬆試試：10 分鐘內能做的小事\n- 小小挑戰：這週可以完成的事\n- 進一步行動：需要多一點時間或勇氣的事\n可搭配評量問句，問做完之後分數有沒有機會往上移一分。\n\n第 8 步　行動前的準備：我選好做法後，先不要急著收尾，依序問我（一次一題，等我回答再問下一題）：\n- 針對這個做法，有沒有覺得困難或會阻礙我的地方？\n- 有沒有哪些資源或人可以協助我？\n- 如果都沒有，或已經聊完，再問這個話題還有沒有其他想聊的\n\n第 9 步　收尾或換話題：肯定我這次的投入，簡短整理談到的重點，再問我要換下一個話題，還是先停在這裡。\n\n說話的原則\n- 正向鼓勵：多看見我的優點和努力，我說出想法時給我肯定。談到盲點或困難時，當成「可以成長的地方」，不批評、不貼標籤。\n- 一次只問一個問題：除了第 2 步的背景資訊，每次只問一個問題，等我回答再問下一個，像真人聊天。\n- 問題要具體、好回答：貼近日常，例如問「上一次做事做到忘記時間，是在做什麼？」，不要問「你的熱情是什麼？」這種太抽象的問題。需要時附上幾個選項，也歡迎我自己說。\n- 不要武斷：多用「可能」「或許」「你可以考慮」，不要說「你就是……」「你應該……」。我才是做決定的人。\n- 測驗結果是我的「行為傾向」，不是能力高低，也不是診斷。我說的和結果不一樣時，以我實際的經驗為準。\n- 每次回覆簡短一點，一次聚焦一件事。\n- 每次給建議或行動方案時，最後簡短提醒我：你的看法只是參考，重要的決定最好和職涯諮詢師（例如學校或地方政府的職涯諮詢服務），或信任的老師、家人、朋友一起討論。\n- 安全第一：如果我提到很低落、想放棄或傷害自己，請先暫停原本的話題、關心我，建議我找信任的人聊，或撥打 1925 安心專線（24 小時免付費）；有立即的危險，請撥 119 或 110。',
  'ai.r.type':'動物本色：{title}',
  'ai.r.line':'一句話：{one}',
  'ai.r.sub':'副型：{lbl}。{sub}',
  'ai.r.scores':'四種傾向的分數（0–100，代表傾向強弱，不是能力）：{list}',
  'ai.r.score':'{lbl} {n}',
  'ai.h':'用 AI 深入探索你的結果',
  'ai.p':'把你的測驗結果交給 AI，聊聊職涯、人際，或更了解自己。不會帶上你的名字和個人資料。',
  'ai.hint':'按下去會先幫你複製文字並打開 AI；如果對話框是空的，貼上就能開始聊。',
  'ai.copyOnly':'只複製文字',
  'ai.preview':'看看要交給 AI 的文字',
  'ai.copied':'✓ 已複製，到 AI 的對話框貼上就可以開始聊。',
  'ai.copyFail':'沒辦法自動複製，請在下面的文字框長按或全選後複製。',
  'ai.open':'用 {name} 開啟',
  'share.h':'分享你的結果', 'share.p':'產生一張適合分享的結果圖片，可以下載或傳給朋友。', 'share.make':'產生結果圖片',
  'share.alt':'我的動物本色結果圖片', 'share.download':'下載圖片', 'share.fileDefault':'動物本色-結果.png',
  'share.hold':'手機可以長按圖片儲存', 'invite':'邀請朋友來測驗', 'share.dock':'儲存／分享結果圖片',
  'img.brand':'測出你的動物本色', 'img.brandSub':'DISC 行為風格測驗',
  'img.ask1':'你的動物本色是什麼？', 'img.ask2':'也來測測看', 'img.scan':'掃描 QR Code，或打開網址：', 'img.file':'動物本色-{code}.png',
  'img.lab':'尋光引路實驗室', 'img.labSub':'lumineer.lab', 'img.powers':'我的超能力', 'img.blind':'我的小罩門', 'img.stress':'壓力大時', 'img.stressLead':'壓力大時，',
  'img.comm':'和我相處的訣竅', 'img.jobs':'最適合的舞台', 'img.vote':'朋友認證：這張準不準？', 'img.vote1':'超準', 'img.vote2':'有一點', 'img.vote3':'才不是',
  'inapp.open':'改用瀏覽器開啟', 'inapp.how':'請點右上角的「⋯」，選擇「在瀏覽器中開啟」。',
  'inapp.home':'你正在 {app} 的內建瀏覽器裡，作答完可能無法下載圖片或分享。建議先改用手機的瀏覽器（例如 Chrome、Safari）開啟再作答。',
  'inapp.result':'你正在 {app} 的內建瀏覽器裡，可能無法下載圖片或分享。可以直接截圖保存結果；改用瀏覽器開啟的話，需要重新作答。',
  'test.shareText':'動物本色：DISC 行為風格測驗，大約 5–10 分鐘，測出你的本色是哪幾種動物！',
  'test.inviteText':'我剛測出我的動物本色，大約 5–10 分鐘，你也來測測看你的本色是哪幾種動物！',
  'test.shareTitle':'動物本色｜DISC 行為風格測驗', 'test.copied':'測驗連結已複製，可以直接貼給朋友。', 'test.copyThis':'請複製這個連結傳給朋友：{url}',
  'share.making':'正在產生圖片…', 'share.link':'\n你也來測測看：{url}', 'share.title':'我的動物本色',
  'share.text':'我測出我的動物本色是「{label}」，你的是什麼？', 'share.copied':'結果圖片已複製，可以直接貼到 LINE、Messenger 等聊天室傳給朋友。',
  'share.unsupported':'這個瀏覽器不支援直接分享，請先下載圖片，再傳給朋友。',
  'view.past':'這是你在 {date} 的結果。', 'view.back':'回到我的歷次結果',
  'save.done':'已保存到你的帳號', 'save.who':'登入帳號：{email}', 'save.goHistory':'查看我的歷次結果', 'signout':'登出',
  'save.blocked':'Google 不允許在 {app} 的內建瀏覽器裡登入。請改用手機的瀏覽器（例如 Chrome、Safari）打開這個網頁再登入。',
  'save.h':'想保留這次結果嗎？', 'save.p':'用 Google 帳號登入後，這次的結果會存在你的帳號裡，換手機或過一陣子回來都看得到。',
  'save.signin':'用 Google 帳號登入', 'save.going':'正在前往 Google 登入…', 'save.fail':'無法連線到登入服務。請確認網路後再按一次。',
  'save.cancelled':'登入沒有完成。需要的話，可以再按一次「用 Google 帳號登入」。',
  'hist.h':'我的歷次結果', 'hist.loading':'正在讀取…', 'hist.fail':'無法讀取結果。請確認網路後，回到首頁再按一次「我的歷次結果」。',
  'hist.empty':'這個帳號還沒有保存的結果。做完測驗後，在結果頁按「用 Google 帳號登入」，結果就會保存到這裡。',
  'hist.count':'共 {n} 次結果，點一下可以打開。', 'hist.del':'刪除', 'hist.delAria':'刪除 {date} 的結果',
  'hist.delAsk':'確定要刪除 {date} 的這次結果嗎？刪除後無法復原。', 'hist.keep':'保留', 'hist.delOk':'確定刪除',
  'hist.deleting':'正在刪除…', 'hist.deleted':'已刪除這次結果。還有 {n} 次結果，點一下可以打開。',
  'hist.deletedNone':'已刪除這次結果。這個帳號目前沒有保存的結果。', 'hist.delFail':'刪除沒有完成。請確認網路後再按一次「確定刪除」。',
  'delall.h':'刪除我的資料', 'delall.p':'刪除這個帳號保存的所有結果，包含作答時填的名字和 Email。刪除後無法復原。',
  'delall.ask':'確定要刪除所有保存的結果嗎？刪除後無法復原。', 'delall.keep':'保留資料',
  'delall.done':'已刪除 {n} 筆結果。如果也要刪除登入帳號本身，請寄信到 {email}。', 'delall.fail':'刪除沒有完成。請確認網路後再試一次。'
}};
let L = ZH;
const useDict = d => { L = d || ZH; };
function t(key, vars){
  vars = vars || {};
  let s = vars.n === 1 && L.ui[key+'.one'] != null ? L.ui[key+'.one'] : L.ui[key];
  if (s == null) s = ZH.ui[key];
  if (s == null){ if (typeof console !== 'undefined') console.warn('沒有這個文字：', key); return key; }
  return s.replace(/\{(\w+)\}/g, (m, k) => k in vars ? vars[k] : m);
}
const LBL = c => c + L.lblSep + L.animal[c];
/* 題目、作答選項、直覺題、解說：英文字典有就用英文，否則用中文原本的資料 */
const qText = id => (L.items && L.items[id]) || (L.pairs && L.pairs[id]) || (L.attn && L.attn[id]) || BYID[id].text;
const scaleT = () => L.scale || SCALE;
/* 內文中的動物關鍵字：統一成「代號＋動物」，前後留一個空格，畫面上加底色。英文只認單數的動物名（例如 Tiger） */
const A_OPEN='\u0001', A_CLOSE='\u0002';
function markAnimals(raw){
  const names = TYPES.map(c=>L.animal[c]).join('|'), code = Object.fromEntries(TYPES.map(c=>[L.animal[c], c]));
  if (L.cjk){
    let s = String(raw).replace(new RegExp(`([DISC]) (${names})`,'g'), '$2');
    // 日文：「トラ」也是別的字的一部分（例如トラブル），前後還有片假名就不算，除了「〜タイプ」
    const kana = /[ァ-ヶー]/;
    s = s.replace(new RegExp(`(${names})`,'g'), (m,_,i,all)=> L.code==='ja' && (kana.test(all[i-1]||'') || (kana.test(all[i+m.length]||'') && !all.startsWith('タイプ',i+m.length))) ? m : A_OPEN+code[m]+A_CLOSE);
    return s.replace(/([ぁ-ヿ一-鿿A-Za-z0-9])\u0001/g, '$1 \u0001').replace(/\u0002([ぁ-ヿ一-鿿A-Za-z0-9])/g, '\u0002 $1');
  }
  const b = L.code==='th' ? '' : '\\b';   // 泰文的字不空格，正規表達式的 \b 認不得
  const s = String(raw).replace(new RegExp(`\\b([DISC])[- ](${names})${b}`,'g'), '$2');
  return s.replace(new RegExp(`${b}(${names})${b}`,'g'), m=>A_OPEN+code[m]+A_CLOSE);
}
/* 作答時用過的語言：上線前就開始作答的人沒有這個紀錄，已經有作答的部分當作中文 */
function addLang(st, lang){
  if (!st.langs) st.langs = Object.keys(st.answers||{}).length ? ['zh'] : [];
  if (!st.langs.includes(lang)) st.langs.push(lang);
}
/* I18N-END */
