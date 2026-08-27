# Cuaderno Felidae

Una línea de tiempo ilustrada de la evolución de los felinos, del primer carnívoro
con dientes de tijera del Eoceno al gato doméstico. Dieciocho paradas, cuatro
láminas de anatomía y las referencias de dónde sale cada fecha.

La página se estampa en el navegador: no carga ninguna imagen. Cada sello se talla
y se imprime con canvas —tres pasadas de tinta, registro desalineado uno o dos
milímetros, presión irregular y faltas de tinta seca— sobre un papel también
generado. Cada visita es una tirada distinta.

## Cómo se mira

Abrir `index.html` en un navegador. No hay dependencias ni compilación previa
necesaria: el archivo ya viene armado.

## Cómo se trabaja

El código vive en `src/` y se junta en un solo archivo con:

```
node build.mjs
```

Eso escribe dos salidas:

- `index.html` — documento completo, para abrir el repo tal cual.
- `dist/artifact.html` — sólo el contenido, para publicar como Artifact.

### Piezas

| archivo | qué hace |
| --- | --- |
| `src/js/00-util.js` | ruido, azar reproducible, curvas y líneas de grosor variable |
| `src/js/10-ink.js` | el motor de estampado: talla el contorno, reparte mal la tinta y desalinea el registro |
| `src/js/20-paper.js` | el papel: fibra, grano, manchas y marcas de uso |
| `src/js/30-forms.js` | el felino paramétrico: un cuerpo medido en alzadas de cruz |
| `src/js/40-plates.js` | las láminas de detalle: dientes, garra, cráneos, ojo, huella |
| `src/js/50-data.js` | el contenido: paradas, fichas y fuentes |
| `src/js/60-species.js` | proporciones de cada especie y la marca roja de cada etapa |
| `src/js/70-app.js` | monta la hoja, imprime a medida que se baja y abre las fichas |

Las tipografías (Courier Prime y Spectral, ambas con licencia SIL OFL) van
incrustadas en `src/css/90-fuentes.css`. Para regenerarlas:

```
node tools/fuentes.mjs
```

### Herramientas de revisión

`tools/lab.html` y `tools/lab-plates.html` son bancos de prueba para mirar los
sellos aislados. `tools/shot.mjs` y `tools/shot-accion.mjs` sacan capturas con
Playwright.

## Las fechas

Cada parada cita los trabajos en los que se apoya, y la lista completa está al pie
de la página. Donde el fósil y el reloj molecular no coinciden se da el rango y no
un número redondo.
