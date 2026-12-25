// 講師產品頁「申請免費試用」表單的欄位檢查
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const mod = { exports: {} };
vm.runInNewContext(read('js/trial.js'), { module: mod, crypto: globalThis.crypto });
const { check, SIZES, MAX, newSid } = mod.exports;
const ok = { name: '王老師', email: 'a@example.com', phone: '', org: '', when: '', size: '', message: '' };
const keys = (v) => Object.keys(check({ ...ok, ...v }));

test('只填姓名和 Email 就能送出', () => assert.deepEqual(keys({}), []));
test('必填、信箱格式、字數', () => {
  assert.deepEqual(keys({ name: '', email: '' }), ['name', 'email']);
  assert.deepEqual(keys({ email: 'a@b' }), ['email']);
  assert.deepEqual(keys({ message: '字'.repeat(501) }), ['message']);
  assert.deepEqual(keys({ message: '字'.repeat(500) }), []);
});
test('電話選填，填了要像電話', () => {
  for (const p of ['0912-345-678', '+886 2 2345 6789', '(02) 2345-6789 轉 12', '02-23456789 ext 12', '02-23456789#12']) assert.deepEqual(keys({ phone: p }), [], p);
  for (const p of ['12345', '沒有電話', '0'.repeat(31)]) assert.deepEqual(keys({ phone: p }), ['phone'], p);
});
test('號碼牌符合伺服器格式', () => assert.match(newSid(), /^[A-Za-z0-9-]{8,64}$/));
test('網頁上的人數選項和字數上限跟程式一致', () => {
  const html = read('for-trainers.html');
  assert.deepEqual([...html.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]), [...SIZES]);
  for (const [k, n] of Object.entries(MAX)) assert.match(html, new RegExp(`name="${k}"[^>]*maxlength="${n}"`));
});
