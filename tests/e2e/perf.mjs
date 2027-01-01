// 效能量測：node tests/e2e/perf.mjs <舊的 dist> <新的 dist>
// 模擬慢速 4G（1.6 Mbps、延遲 150 毫秒）和慢 4 倍的手機處理器，每種情況量 9 次取中位數；外部服務（字型、GA、Supabase）擋掉，只比網站本身
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { serve } from './server.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const CASES = [
  ['首頁 第一次來', null, ''], ['首頁 4 小時內再來', '', ''], ['首頁 換成英文', '', 'en/'],
  ['他人角度 第一次來', null, 'peer'], ['他人角度 從首頁過去', '', 'peer'],
  ['文章 第一次來', null, 'disc-tiger'], ['文章 看第二篇', 'disc-tiger', 'disc-owl'],
];
const med = (a) => a.sort((x, y) => x - y)[a.length >> 1], RUNS = +process.env.RUNS || 9;
// 臨時憑證：HTTP/2 要加密；只讓這次的瀏覽器信任它（忽略憑證錯誤的話，Chrome 不會快取檔案）
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'perf-')), k = path.join(tmp, 'k.pem'), c = path.join(tmp, 'c.pem');
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', k, '-out', c, '-days', '2', '-subj', '/CN=127.0.0.1', '-addext', 'subjectAltName=IP:127.0.0.1'], { stdio: 'pipe' });
const tls = { key: fs.readFileSync(k), cert: fs.readFileSync(c) }; fs.rmSync(tmp, { recursive: true });
const spki = crypto.createHash('sha256').update(new crypto.X509Certificate(tls.cert).publicKey.export({ type: 'spki', format: 'der' })).digest('base64');
// 外部網址用瀏覽器參數擋掉；用 Playwright 的 route 會讓瀏覽器快取失效
const browser = await chromium.launch({ args: ['--proxy-server=direct://', `--ignore-certificate-errors-spki-list=${spki}`, '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
async function one(base, warm, url) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'zh-TW' });
  const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  if (warm !== null) { await page.goto(base + warm, { waitUntil: 'load' }); await page.waitForTimeout(150); }
  let bytes = 0, reqs = 0; const local = new Set();
  cdp.on('Network.requestWillBeSent', (e) => { if (e.request.url.startsWith('https://127')) local.add(e.requestId); });
  cdp.on('Network.loadingFinished', (e) => { if (local.has(e.requestId) && e.encodedDataLength) { bytes += e.encodedDataLength; reqs++; } });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => { window.__lcp = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true }); });
  await page.goto(base + url, { waitUntil: 'load' }); await page.waitForTimeout(200);
  const t = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0, lcp: window.__lcp, ready: n.domContentLoadedEventEnd }; });
  if (process.env.TRACE) console.log(JSON.stringify(t), await page.evaluate(() => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).map((e) => `${Math.round(e.startTime)}-${Math.round(e.responseStart)}-${Math.round(e.responseEnd)} ${e.encodedBodySize} ${e.name.slice(-40)}`).join('\n')));
  await ctx.close(); return { ...t, bytes, reqs };
}
const sites = await Promise.all(process.argv.slice(2).map((d) => serve(d, tls)));
for (const [name, warm, url] of CASES.filter((x) => x[0].includes(process.env.ONLY || ''))) {
  const row = { name }, runs = sites.map(() => []);
  // 新舊交錯量，第一輪暖機不算
  for (let n = 0; n <= RUNS; n++) for (const [i, s] of sites.entries()) { const r = await one(s.url, warm, url); if (n) runs[i].push(r); }
  runs.forEach((r, i) => { row[i ? '新' : '舊'] = Object.fromEntries(['bytes', 'reqs', 'fcp', 'lcp', 'ready'].map((k) => [k, Math.round(med(r.map((x) => x[k])))])); });
  console.log(JSON.stringify(row));
}
await browser.close(); sites.forEach((s) => s.close());
