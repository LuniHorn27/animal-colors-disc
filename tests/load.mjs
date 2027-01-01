// 測試共用：載入 index.html 用到的資料、字典和不碰畫面的程式，在 Node 裡執行（不需要瀏覽器）
import fs from 'node:fs';
import { createRequire } from 'node:module';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
// 一個頁面由 <script src="js/<資料夾>/…"> 載入的程式，照載入順序接起來
export const scriptsOf = (page, dir) => [...read(page).matchAll(new RegExp(`<script src="(js/${dir}/[^"]+)"`, 'g'))].map((m) => read(m[1])).join('\n');
export const bankSource = read('js/question-bank.js');
export const source = scriptsOf('index.html', 'app');
// 畫面骨架加上程式裡的樣板，檢查固定文字時兩邊都要看
export const html = read('index.html') + bankSource + source;
export const LANGS = createRequire(import.meta.url)('../js/langs.js');
// 讀一種語言的字典：dictOf('es')＝主測驗、dictOf('es', true)＝換個角度看自己
export function dictOf(code, peer) {
  const w = {};
  new Function('window', read(`js/${peer ? 'peer-' : ''}lang-${code}.js`))(w);
  return w[LANGS.varName(code, peer)];
}
export function load() {
  const code = [bankSource, ...['basics', 'i18n', 'report-text', 'ai-prompt', 'scoring'].map((f) => read(`js/app/${f}.js`))].join('\n');
  const window = { ScenarioBank: createRequire(import.meta.url)('../js/scenario-bank.js') };
  const api = new Function('window', 'location', code + ';return {ZH, get L(){return L;}, useDict, t, LBL, markAnimals, qText, scaleT, addLang, ITEMS, PAIRS, ATTN, SCALE, BLIND, R_V3, SUB_V3, BYID, aiPrompt, pct, aiUrl, AI_SITES, AI_URL_MAX, score, drawSequence};')(window, { search: '' });
  return { ...api, html, source, EN: dictOf('en'), src: JSON.parse(read('js/lang-en.src.json')) };
}
