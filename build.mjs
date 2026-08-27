/* Junta las piezas de src/ en dos salidas:
     index.html          documento completo, para abrir el repo tal cual
     dist/artifact.html  sólo el contenido, para publicar como Artifact   */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = dirname(fileURLToPath(import.meta.url));
const leerDir = d => readdirSync(join(raiz, d)).filter(f => !f.startsWith('.')).sort()
  .map(f => '/* ' + f + ' */\n' + readFileSync(join(raiz, d, f), 'utf8')).join('\n');

const css = leerDir('src/css');
const js = leerDir('src/js');
const pagina = readFileSync(join(raiz, 'src/page.html'), 'utf8')
  .replace('/*@css*/', () => '\n' + css + '\n')
  .replace('/*@js*/', () => '\n' + js + '\n');

writeFileSync(join(raiz, 'index.html'),
  '<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
  '<meta name="description" content="Línea de tiempo ilustrada de la evolución de los felinos, ' +
  'de los primeros carnívoros del Eoceno al gato doméstico, estampada como un cuaderno de campo.">\n' +
  pagina.replace('<title>Cuaderno Felidae</title>', '<title>Cuaderno Felidae</title>') +
  '\n</body>\n</html>\n');

mkdirSync(join(raiz, 'dist'), { recursive: true });
writeFileSync(join(raiz, 'dist/artifact.html'), pagina);

const kb = n => (n / 1024).toFixed(0) + ' kB';
console.log('index.html         ', kb(readFileSync(join(raiz, 'index.html')).length));
console.log('dist/artifact.html ', kb(readFileSync(join(raiz, 'dist/artifact.html')).length));
