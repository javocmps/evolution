/* Cuánto tarda la hoja en armarse y en estampar todo. */
import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
const t0 = Date.now();
await p.goto(process.argv[2], { waitUntil: 'load' });
const listo = Date.now() - t0;
await p.waitForTimeout(500);
const t1 = Date.now();
await p.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 700) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 60));
  }
});
await p.waitForTimeout(1200);
const recorrido = Date.now() - t1;
const info = await p.evaluate(() => ({
  alto: document.body.scrollHeight,
  sellos: document.querySelectorAll('canvas').length,
  pintados: [...document.querySelectorAll('.estampa canvas, .lamina canvas')]
    .filter(c => c.width > 10).length,
  paradas: document.querySelectorAll('.parada').length,
  memoria: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null
}));
console.log('carga', listo + ' ms', '· recorrido completo', recorrido + ' ms');
console.log(info);
console.log(errs.join('\n') || 'sin errores');
await b.close();
