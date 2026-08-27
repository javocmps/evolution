/* Descarga los cortes latinos de las dos tipografías y los deja incrustados
   en src/css/90-fuentes.css. Se ejecuta a mano; el resultado va al repo para
   que la compilación no dependa de la red.                                  */
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36';
const bajar = (url, bin) => execFileSync('curl',
  ['-sS', '--max-time', '40', '-A', UA, url], { maxBuffer: 1 << 26, encoding: bin ? null : 'utf8' });

const url = 'https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400'
  + '&family=Spectral:ital,wght@0,300;0,400;1,400&display=swap';
const css = bajar(url);

const bloques = css.split('@font-face').slice(1)
  .map(b => '@font-face' + b.slice(0, b.indexOf('}') + 1));

let salida = '/* Courier Prime y Spectral (SIL Open Font License 1.1), corte latino,\n'
  + '   incrustados para que la hoja no dependa de ninguna descarga. */\n';
let n = 0;
for (const b of bloques) {
  const rango = /unicode-range:\s*([^;]+);/.exec(b);
  if (!rango || !/U\+0000-00FF/.test(rango[1])) continue;   // sólo el latino básico
  const u = /url\((https:[^)]+\.woff2)\)/.exec(b);
  if (!u) continue;
  const datos = bajar(u[1], true);
  const b64 = Buffer.from(datos).toString('base64');
  salida += b.replace(/src:\s*url\([^)]+\)\s*format\('woff2'\)/,
    "src: url(data:font/woff2;base64," + b64 + ") format('woff2')")
    .replace(/\n\s*unicode-range:[^;]+;/, '') + '\n';
  n++;
  console.log('incrustada', /font-family:\s*'([^']+)'/.exec(b)[1],
    /font-weight:\s*(\d+)/.exec(b)[1], /font-style:\s*(\w+)/.exec(b)[1],
    (datos.length / 1024).toFixed(0) + ' kB');
}
writeFileSync('src/css/90-fuentes.css', salida);
console.log('caras:', n, '·', (salida.length / 1024).toFixed(0), 'kB');
