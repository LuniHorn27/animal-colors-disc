# 動物本色｜DISC 行為風格測驗

繁體中文的 DISC 行為風格測驗網站。依據馬斯頓（William Marston）1928 年提出的 DISC 理論設計，用老虎、孔雀、無尾熊、貓頭鷹四種動物代表四種行為傾向。

網站：https://lumineerlab.com/animal-colors-disc/（舊網址 animal-colors-disc.pages.dev 會自動轉過來）

- `index.html`：主測驗的畫面骨架；程式在 `js/app/`（題目、計分、結果、分享…各一個檔案），樣式在 `css/index.css`
- `peer.html`：換個角度看自己（他評）；程式在 `js/peer/`，樣式在 `css/peer.css`
- `disc*.html` 和各語言資料夾：介紹文章，共用 `css/article-*.css` 和 `js/article-page.js`
- `js/question-bank.js`：題庫（出題和後台匯出 Excel 共用）；`js/brand-patterns.js`：動物花紋；`js/backend.js`、`js/peer-backend.js`：後端串接；`js/lang-*.js`：語言字典
- `brand/`：品牌色彩設定、標誌、連結預覽圖
- `home/`：lumineerlab.com 首頁（夜晚山徑騎腳踏車的互動首頁，程式在 `home/ride/`，新增工具只改 `home/ride/tools.js`）與 `home/about/`（關於頁）
- `build.sh`：Cloudflare Pages 建置指令，測驗放在 `/animal-colors-disc/`，首頁放在最上層。`build-assets.mjs` 合併程式、放入樣式、加上版本號；`build-langs.mjs` 產生各語言首頁
- `tests/`：`node --test tests/*.test.mjs`；改版前後的畫面比對見 `tests/e2e/snap.mjs`

測驗結果僅供自我了解參考，不能作為招募、考核或任何診斷的依據。
