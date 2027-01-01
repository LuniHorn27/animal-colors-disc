// 後台 Excel：題庫解析、公式、說明頁。用假的工作表測，不需要 ExcelJS，也沒有真實資料。
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { bankSource } from './load.mjs';

const api = createRequire(import.meta.url)('../js/admin-export.js');

function fakeSheet(cells = {}) {
  const get = (r, c) => { const k = `${r}:${c}`; return (cells[k] ||= { value: null }); };
  return {
    cells,
    getRow: (r) => ({ getCell: (c) => get(r, c) }),
    getCell: (a) => (cells[a] ||= { value: null }),
    eachRow(fn) {
      const rows = new Set(Object.keys(cells).filter((k) => k.includes(':')).map((k) => Number(k.split(':')[0])));
      for (const r of rows) {
        fn({
          getCell: (c) => get(r, c),
          eachCell: (f) => Object.keys(cells).filter((k) => k.startsWith(r + ':')).forEach((k) => f(cells[k])),
        });
      }
    },
  };
}
function fakeBook() {
  const sheets = {
    作答總表: fakeSheet(),
    統計: fakeSheet({ '3:2': { value: { formula: "COUNTIF('作答總表'!$F$3:$F$1001,\"單一型\")" } } }),
    每題答案: fakeSheet(),
    說明: fakeSheet({
      '2:1': { value: '資料來源' }, '2:2': { value: null },
      '4:1': { value: '測試資料' }, '4:2': { value: null },
      '18:1': { value: '類型「無法判定」' }, '18:2': { value: null },
      '19:1': { value: '重複作答' }, '19:2': { value: null },
    }),
  };
  return { sheets, getWorksheet: (n) => sheets[n] };
}
const row = (over) => ({
  no: 1, t: '2026-11-04 10:00:00', sid: 'a', name: '王小明', email: 'a@example.com', age: '25-34', gender: '生理男',
  kind: 'single', key: 'D', primary: 'D', d: 4, i: 3, s: 2, c: 1, ms: 120500, attn: 0, blind: 'D', blind2: 'I',
  rating: 5, is_test: false, answers: { D01: 5, R01: 1 }, peer_invited: true, peer_replies: 2, google: false, ...over,
});

test('題庫解析出 70 題，矛盾題有原題', () => {
  const b = api.parseBank(bankSource);
  assert.equal(Object.keys(b.txt).length, 70);
  assert.equal(Object.keys(b.pair).length, 4);
});

test('題庫題數不對時停下來，不產出錯誤檔案', () => {
  assert.throws(() => api.parseBank('<html></html>'));
});

test('填入作答列、公式範圍依人數調整、說明頁自動產生', () => {
  const b = api.parseBank(bankSource);
  const wb = fakeBook();
  const data = {
    code: 'demo', name: '示範班', closes_at: '2026-12-12T15:59:00Z',
    rows: [row(), row({ no: 2, sid: 'a', kind: 'none', key: 'none', primary: null }), row({ no: 3, sid: 'b', name: '李小華', kind: 'combo', key: 'DS', primary: 'S', is_test: true })],
  };
  api.fillWorkbook(wb, data, b, new Date('2026-11-04T08:00:00Z'));
  const s = wb.sheets.作答總表.cells;
  assert.equal(s['3:7'].value, 'D 老虎');
  assert.equal(s['4:8'].value, '無法判定');
  assert.equal(s['5:6'].value, '對角型');
  assert.equal(s['5:7'].value, 'D 老虎＋S 無尾熊');
  assert.equal(s['3:18'].value, 120, '120.5 秒和 Python 一樣取偶數');
  assert.match(s['3:21'].value.formula, /^IF\(R3<88/);
  assert.equal(s['3:30'].value, '是');
  assert.equal(wb.sheets.統計.cells['3:2'].value.formula, "COUNTIF('作答總表'!$F$3:$F$5,\"單一型\")");
  assert.equal(wb.sheets.統計.cells.A2.value, '班級代碼 demo；資料匯出時間 2026-11-04（台灣時間）');
  assert.equal(wb.sheets.每題答案.cells['2:3'].value, 5);
  const n = wb.sheets.說明.cells;
  assert.match(n['2:2'].value, /共 3 份作答（2 位學生）.*2026-12-12 23:59/);
  assert.match(n['4:2'].value, /有 1 筆/);
  assert.match(n['18:2'].value, /流水號 2/);
  assert.match(n['19:2'].value, /王小明（1、2）/);
});

test('檔名用台灣日期', () => {
  assert.equal(api.fileName('demo', new Date('2026-11-04T17:00:00Z')), 'demo_作答資料_2026-11-05.xlsx');
});

test('類型文字：變色龍的 key 是 CH，無法判定沒有 key', () => {
  assert.equal(api.typeLabel('single', 'D'), 'D 老虎');
  assert.equal(api.typeLabel('combo', 'IS'), 'I 孔雀＋S 無尾熊');
  assert.equal(api.typeLabel('combo', 'CD'), 'D 老虎＋C 貓頭鷹');
  assert.equal(api.typeLabel('chameleon', 'CH'), '變色龍');
  assert.equal(api.typeLabel('none', null), '無法判定');
  assert.equal(api.typeLabel(null, null), '');
});

test('沒收名字的班級：同一台裝置算同一位，並列出重複的流水號', () => {
  const wb = fakeBook();
  const anon = { sid: null, name: null, email: '' };
  api.fillWorkbook(wb, {
    code: 'demo', name: '示範班', closes_at: null,
    rows: [row({ ...anon, no: 1, dev: 'aaa' }), row({ ...anon, no: 2, dev: 'aaa' }), row({ ...anon, no: 3, dev: 'bbb' }), row({ ...anon, no: 4, dev: null }), row({ ...anon, no: 5, dev: null })],
  }, api.parseBank(bankSource), new Date('2026-12-25T08:00:00Z'));
  const text = JSON.stringify(wb.sheets.說明.cells);
  assert.match(text, /共 5 份作答（4 位學生）/);
  assert.match(text, /同一台裝置（1、2）作答超過一次/);
});

test('情境題：總表公式不讀舊題欄位，答案另外放一張工作表，新舊題可以同一班', () => {
  const b = api.parseBank(bankSource), wb = fakeBook(), extra = {}, notes = [];
  wb.addWorksheet = (n) => (wb.sheets[n] = extra[n] = fakeSheet());
  wb.sheets.說明.addRow = (v) => { notes.push(v); return { eachCell() {} }; };
  const answers = { L01: 'D', L02: 'D', W01: 'S', W02: 'S', Q03: 'D' };
  api.fillWorkbook(wb, { code: 'demo', name: '示範班', closes_at: null, rows: [row(), row({ no: 2, sid: 'b', answers, orders: { L01: 'SDCI' }, ms: 90000 })] }, b, new Date('2026-12-25T08:00:00Z'));
  const s = wb.sheets.作答總表.cells, a = extra.情境題答案.cells;
  assert.match(s['3:13'].value.formula, /每題答案/);
  assert.equal(s['4:13'].value.formula, 'ROUND((AVERAGE(I4:L4)-1)*25,0)');
  assert.equal(s['4:14'].value.formula, 'ROUND((I4-1)*25,0)');
  assert.equal(s['4:20'].value, 0);
  assert.equal(s['4:21'].value.formula, 'IF(R4<75,"是","否")');
  assert.equal(wb.sheets.每題答案.cells['3:3']?.value ?? null, null);
  assert.equal(a['2:1'].value, 2);
  assert.equal(a['2:3'].value, 'D');
  assert.match(a['1:3'].value, /^L01 四個朋友/);
  assert.equal(a['2:37'].value, 'L01:SDCI');
  assert.equal(notes.length, 4);
});
test('只有舊題的班級，匯出內容和以前一樣，沒有多一張工作表', () => {
  const wb = fakeBook(); wb.addWorksheet = () => assert.fail('不應該新增工作表');
  api.fillWorkbook(wb, { code: 'demo', name: '示範班', closes_at: null, rows: [row()] }, api.parseBank(bankSource), new Date());
});
