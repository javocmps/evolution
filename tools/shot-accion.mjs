/* Captura la hoja después de hacer clic en algo: sirve para revisar la ficha. */
import { chromium } from 'playwright';
const [, , url, out, sel, w = '1400', h = '1000'] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 2 });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(900);
if (sel) { await p.evaluate(s => document.querySelector(s).click(), sel); await p.waitForTimeout(900); }
await p.screenshot({ path: out });
console.log(errs.join('\n') || 'sin errores');
await b.close();
