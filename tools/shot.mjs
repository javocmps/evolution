import { chromium } from 'playwright';
const url = process.argv[2];
const out = process.argv[3] || 'shot.png';
const w = parseInt(process.argv[4] || '1400', 10);
const h = parseInt(process.argv[5] || '900', 10);
const full = process.argv[6] === 'full';
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const b = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, ignoreHTTPSErrors: true });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
await p.goto(url, { waitUntil: 'networkidle' });
const scroll = parseInt(process.env.SCROLL || '0', 10);
if (scroll) { await p.evaluate(y => window.scrollTo(0, y), scroll); await p.waitForTimeout(900); }
await p.waitForTimeout(1400);
await p.screenshot({ path: out, fullPage: full });
if (errs.length) console.log(errs.join('\n')); else console.log('no errors');
await b.close();
