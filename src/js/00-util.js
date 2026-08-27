/* ------------------------------------------------------------------
   Cuaderno Felidae — utilidades base
   Ruido, azar reproducible y trazado de curvas.
   ------------------------------------------------------------------ */
window.FX = (function () {
  'use strict';

  /* generador pseudoaleatorio reproducible: la misma semilla, el mismo sello */
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* hash entero -> [0,1). Para el grano fino, un valor por píxel. */
  function hash2(x, y, s) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  /* Campo de ruido de valor: celosía de baja resolución + interpolación suave.
     Barato de muestrear millones de veces, que es lo que pide la tinta. */
  function NoiseField(cells, seed) {
    const n = Math.max(2, cells | 0);
    const g = new Float32Array((n + 1) * (n + 1));
    const r = rng(seed);
    for (let i = 0; i < g.length; i++) g[i] = r();
    this.n = n; this.g = g;
  }
  NoiseField.prototype.at = function (u, v) {
    const n = this.n;
    let x = u * n, y = v * n;
    if (x < 0) x = 0; else if (x > n) x = n;
    if (y < 0) y = 0; else if (y > n) y = n;
    const xi = x | 0, yi = y | 0;
    const x1 = xi < n ? xi + 1 : xi, y1 = yi < n ? yi + 1 : yi;
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const g = this.g, w = n + 1;
    const a = g[yi * w + xi], b = g[yi * w + x1], c = g[y1 * w + xi], d = g[y1 * w + x1];
    return (a + (b - a) * fx) + ((c + (d - c) * fx) - (a + (b - a) * fx)) * fy;
  };

  /* fbm de dos octavas sobre dos campos */
  function fbm2(f1, f2, u, v) { return f1.at(u, v) * 0.68 + f2.at(u, v) * 0.32; }

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---- trazado ----------------------------------------------------
     Los contornos se declaran como listas de puntos. Catmull-Rom los
     convierte en curvas; un punto marcado como esquina corta la curva
     (garras, orejas, colmillos: aristas de verdad).                  */
  function spline(pts, closed, tension) {
    const t = tension === undefined ? 1 : tension;
    const P = pts.map(p => (Array.isArray(p) ? { x: p[0], y: p[1], c: !!p[2] } : p));
    const n = P.length;
    if (n < 2) return '';
    const get = i => P[closed ? (i + n) % n : clamp(i, 0, n - 1)];
    let d = 'M' + P[0].x.toFixed(2) + ',' + P[0].y.toFixed(2);
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      if (p1.c && p2.c) { d += 'L' + p2.x.toFixed(2) + ',' + p2.y.toFixed(2); continue; }
      const k = t / 6;
      const s1 = p1.c ? 0 : k, s2 = p2.c ? 0 : k;
      const c1x = p1.x + (p2.x - p0.x) * s1, c1y = p1.y + (p2.y - p0.y) * s1;
      const c2x = p2.x - (p3.x - p1.x) * s2, c2y = p2.y - (p3.y - p1.y) * s2;
      d += 'C' + c1x.toFixed(2) + ',' + c1y.toFixed(2) + ' ' + c2x.toFixed(2) + ',' + c2y.toFixed(2) +
           ' ' + p2.x.toFixed(2) + ',' + p2.y.toFixed(2);
    }
    if (closed) d += 'Z';
    return d;
  }

  function path(pts, closed, tension) { return new Path2D(spline(pts, closed, tension)); }

  /* Línea de grosor variable: el gubiazo nunca es parejo.
     Devuelve un contorno cerrado alrededor de la línea central. */
  function ribbon(pts, wStart, wEnd, wiggle) {
    const P = pts.map(p => (Array.isArray(p) ? { x: p[0], y: p[1] } : p));
    const n = P.length;
    if (n < 2) return new Path2D();
    const up = [], dn = [];
    for (let i = 0; i < n; i++) {
      const p = P[i];
      const a = i === 0 ? P[0] : P[i - 1];
      const b = i === n - 1 ? P[n - 1] : P[i + 1];
      let nx = -(b.y - a.y), ny = (b.x - a.x);
      const len = Math.hypot(nx, ny) || 1;
      nx /= len; ny /= len;
      const t = i / (n - 1);
      const w = (lerp(wStart, wEnd, t) * (1 + (wiggle ? wiggle(t, i) : 0))) / 2;
      up.push({ x: p.x + nx * w, y: p.y + ny * w });
      dn.push({ x: p.x - nx * w, y: p.y - ny * w });
    }
    dn.reverse();
    return new Path2D(spline(up.concat(dn), true, 0.85));
  }

  return { rng, hash2, NoiseField, fbm2, clamp, lerp, spline, path, ribbon };
})();
