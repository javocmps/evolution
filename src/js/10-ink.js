/* ------------------------------------------------------------------
   Motor de estampado
   Cada capa de color se imprime por separado, como una pasada de sello
   de goma: se talla el contorno, se reparte mal la tinta, se desalinea
   el registro un par de milímetros y se aprieta con la mano torcida.
   ------------------------------------------------------------------ */
window.Ink = (function () {
  'use strict';
  const { hash2, NoiseField, clamp } = window.FX;

  /* supermuestreo: se talla grande y se imprime pequeño; así el borde
     queda roto de verdad y no suavizado por el navegador */
  const SS = 3;

  const pool = [];
  function scratch(w, h) {
    const c = pool.pop() || document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }
  function release(c) { if (pool.length < 4) pool.push(c); }

  function hex2rgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  /* Un juego de campos de ruido por sello: talla, presión, sequedad. */
  function fields(seed) {
    return {
      /* dos juegos independientes: uno mueve el contorno en x, otro en y.
         Si se reutilizara el mismo campo transpuesto aparecen rayas rectas. */
      xa: new NoiseField(9, seed + 11), xb: new NoiseField(27, seed + 23), xc: new NoiseField(61, seed + 31),
      ya: new NoiseField(9, seed + 101), yb: new NoiseField(27, seed + 113), yc: new NoiseField(61, seed + 127),
      press: new NoiseField(5, seed + 47),    // presión de la mano
      dry: new NoiseField(13, seed + 59),     // tinta que no llegó
      pit: new NoiseField(33, seed + 67),     // picaduras de la goma
      ghost: new NoiseField(4, seed + 71)     // dónde rebotó el sello
    };
  }

  /* --- pasada de tinta sobre una máscara ya dibujada en negro ------
     Sólo se recorren los bloques donde hay algo que entintar: en un
     sello medio, la mitad del lienzo es papel limpio y no hace falta
     preguntarle nada al ruido.                                        */
  const BLQ = 16;

  function ocupacion(src, W, H) {
    const bw = Math.ceil(W / BLQ), bh = Math.ceil(H / BLQ);
    const a = new Uint8Array(bw * bh);
    for (let y = 0; y < H; y++) {
      const by = (y / BLQ) | 0;
      for (let x = 0; x < W; x++) {
        if (src[y * W + x]) a[by * bw + ((x / BLQ) | 0)] = 1;
      }
    }
    /* se ensancha un bloque: el contorno se desplaza al tallar */
    const b = new Uint8Array(bw * bh);
    for (let j = 0; j < bh; j++) {
      for (let i = 0; i < bw; i++) {
        if (!a[j * bw + i]) continue;
        for (let dj = -1; dj <= 1; dj++) {
          for (let di = -1; di <= 1; di++) {
            const jj = j + dj, ii = i + di;
            if (jj >= 0 && jj < bh && ii >= 0 && ii < bw) b[jj * bw + ii] = 1;
          }
        }
      }
    }
    return { b, bw, bh };
  }

  function bite(img, W, H, f, opt) {
    const d = img.data;
    const src = new Uint8Array(W * H);
    for (let i = 0, p = 3; i < src.length; i++, p += 4) src[i] = d[p];

    const out = new Uint8Array(W * H);
    const ampA = opt.carve * SS, ampB = opt.nick * SS;
    const seed = opt.seed | 0;
    const iW = 1 / W, iH = 1 / H;
    const oc = ocupacion(src, W, H);

    for (let bj = 0; bj < oc.bh; bj++) {
      for (let bi = 0; bi < oc.bw; bi++) {
        if (!oc.b[bj * oc.bw + bi]) continue;
        const y1 = Math.min(H, (bj + 1) * BLQ), x1 = Math.min(W, (bi + 1) * BLQ);
        for (let y = bj * BLQ; y < y1; y++) {
          const v = y * iH;
          for (let x = bi * BLQ; x < x1; x++) {
            const u = x * iW;
            /* el contorno se desplaza: la goma nunca se cortó recta */
            const wx = (f.xa.at(u, v) - 0.5) * ampA + (f.xb.at(u, v) - 0.5) * ampB +
                       (f.xc.at(u, v) - 0.5) * ampB * 0.55;
            const wy = (f.ya.at(u, v) - 0.5) * ampA + (f.yb.at(u, v) - 0.5) * ampB +
                       (f.yc.at(u, v) - 0.5) * ampB * 0.55;
            const sx = (x + wx) | 0, sy = (y + wy) | 0;
            if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
            const a = src[sy * W + sx];
            if (a === 0) continue;

            /* presión irregular de la mano */
            let cov = opt.load * (0.80 + 0.56 * f.press.at(u, v));
            /* zonas donde la tinta se secó */
            const dry = f.dry.at(u, v);
            if (dry > 0.70) cov *= 1 - (dry - 0.70) * 2.9;
            /* picaduras de la goma */
            const pit = f.pit.at(u, v);
            if (pit > 0.87) cov *= 0.35;
            /* grano: un valor por píxel, sin suavizar */
            cov *= 0.83 + 0.29 * hash2(x, y, seed);

            out[y * W + x] = (a / 255) * cov > 0.5 ? 255 : 0;
          }
        }
      }
    }

    const [r, g, b] = opt.rgb;
    for (let i = 0, p = 0; i < out.length; i++, p += 4) {
      d[p] = r; d[p + 1] = g; d[p + 2] = b; d[p + 3] = out[i];
    }
    return out;
  }

  /* --- sombra doble local: el sello rebotó en una esquina ---------- */
  function ghostPass(base, W, H, f, opt) {
    const img = new ImageData(W, H);
    const d = img.data;
    const [r, g, b] = opt.rgb;
    const ox = Math.round(opt.gx * SS), oy = Math.round(opt.gy * SS);
    const iW = 1 / W, iH = 1 / H;
    let any = false;
    for (let y = 0; y < H; y++) {
      const sy = y - oy; if (sy < 0 || sy >= H) continue;
      for (let x = 0; x < W; x++) {
        const sx = x - ox; if (sx < 0 || sx >= W) continue;
        if (!base[sy * W + sx]) continue;
        const gz = f.ghost.at(x * iW, y * iH);
        if (gz < 0.56) continue;
        const p = (y * W + x) * 4;
        d[p] = r; d[p + 1] = g; d[p + 2] = b;
        d[p + 3] = Math.round(clamp((gz - 0.56) * 3.2, 0, 1) * 150);
        any = true;
      }
    }
    return any ? img : null;
  }


  /* ------------------------------------------------------------------
     medir(spec) — dónde cae realmente el dibujo
     Se hace una tirada de prueba diminuta, se busca la caja de lo que
     quedó entintado y se recorta el lienzo a esa caja. Así ningún sello
     arrastra un palmo de papel vacío encima.
     ------------------------------------------------------------------ */
  function medir(spec) {
    const S = 150, H = Math.max(8, Math.round(S * spec.vb[1] / spec.vb[0]));
    const c = scratch(S, H);
    const x = c.getContext('2d', { willReadFrequently: true });
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, S, H);
    const k = S / spec.vb[0];
    spec.layers.forEach(L => {
      x.save();
      x.globalCompositeOperation = 'source-over';
      x.scale(k, k);
      x.fillStyle = '#000'; x.strokeStyle = '#000';
      x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 6;
      try { L.draw(x); } catch (e) { /* una capa rota no impide medir el resto */ }
      x.restore();
    });
    const d = x.getImageData(0, 0, S, H).data;
    let x0 = S, y0 = H, x1 = -1, y1 = -1;
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < S; i++) {
        if (d[(j * S + i) * 4 + 3] < 16) continue;
        if (i < x0) x0 = i; if (i > x1) x1 = i;
        if (j < y0) y0 = j; if (j > y1) y1 = j;
      }
    }
    release(c);
    if (x1 < 0) return { x: 0, y: 0, w: spec.vb[0], h: spec.vb[1] };
    const m = 3;                                   // un dedo de margen
    x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m);
    x1 = Math.min(S - 1, x1 + m); y1 = Math.min(H - 1, y1 + m);
    return { x: x0 / k, y: y0 / k, w: (x1 - x0 + 1) / k, h: (y1 - y0 + 1) / k };
  }

  /* ------------------------------------------------------------------
     render(canvas, spec, seed)
     spec = { vb:[w,h], layers:[{ ink, dx, dy, rot, load, alpha, draw(ctx) }] }
     dx/dy van en milímetros de papel (≈3.8 px de pantalla por mm).
     ------------------------------------------------------------------ */
  const MM = 3.8;

  function render(canvas, spec, seed) {
    const cssW = canvas.clientWidth || parseInt(canvas.style.width, 10) || 200;
    const V = spec.vista || (spec.vista = medir(spec));
    const ratio = V.h / V.w;
    const cssH = Math.round(cssW * ratio);
    canvas.style.height = cssH + 'px';

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const W = Math.round(cssW * SS), H = Math.round(cssH * SS);
    const work = scratch(W, H);
    const wctx = work.getContext('2d', { willReadFrequently: true });
    const f = fields(seed);
    const r = window.FX.rng(seed + 97);
    const testigo = (canvas._tirada = (canvas._tirada || 0) + 1);

    /* cada color es una pasada aparte, y cada pasada espera al cuadro
       siguiente: así imprimir un sello no traba el desplazamiento */
    function pasada(li) {
      if (canvas._tirada !== testigo) { release(work); return; }
      const L = spec.layers[li];
      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.clearRect(0, 0, W, H);
      wctx.save();
      /* registro: cada color se aprieta un poco corrido y torcido */
      const dx = (L.dx || 0) * MM * SS, dy = (L.dy || 0) * MM * SS;
      const rot = ((L.rot || 0) * Math.PI) / 180;
      wctx.translate(W / 2 + dx, H / 2 + dy);
      wctx.rotate(rot);
      wctx.translate(-W / 2, -H / 2);
      wctx.scale(W / V.w, W / V.w);
      wctx.translate(-V.x, -V.y);
      wctx.fillStyle = '#000';
      wctx.strokeStyle = '#000';
      wctx.lineCap = 'round';
      wctx.lineJoin = 'round';
      wctx.globalCompositeOperation = 'source-over';
      L.draw(wctx);
      wctx.restore();

      const img = wctx.getImageData(0, 0, W, H);
      const opt = {
        rgb: hex2rgb(L.ink),
        carve: L.carve === undefined ? 2.0 : L.carve,
        nick: L.nick === undefined ? 0.9 : L.nick,
        load: L.load === undefined ? 1.0 : L.load,
        seed: (seed + li * 977) | 0,
        gx: (r() - 0.5) * 2.2,
        gy: (r() - 0.5) * 1.6
      };
      const mask = bite(img, W, H, f, opt);

      ctx.save();
      ctx.globalCompositeOperation = li === 0 ? 'source-over' : 'multiply';
      const alfa = L.alpha === undefined ? 0.94 : L.alpha;
      ctx.globalAlpha = alfa;

      const gimg = ghostPass(mask, W, H, f, opt);
      if (gimg) {
        wctx.setTransform(1, 0, 0, 1, 0, 0);
        wctx.globalCompositeOperation = 'source-over';
        wctx.putImageData(gimg, 0, 0);
        ctx.globalAlpha = alfa * 0.5;
        ctx.drawImage(work, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = alfa;
      }
      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.putImageData(img, 0, 0);
      ctx.drawImage(work, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      /* el ruido de talla se recicla entre capas, pero desfasado, para
         que ninguna pasada calque a la anterior */
      f.xb = new NoiseField(27, seed + 23 + li * 13);
      f.yb = new NoiseField(27, seed + 113 + li * 17);
      f.dry = new NoiseField(13, seed + 59 + li * 29);
      f.press = new NoiseField(5, seed + 47 + li * 41);

      if (li + 1 < spec.layers.length) requestAnimationFrame(() => pasada(li + 1));
      else release(work);
    }
    pasada(0);
  }

  return { render, medir, MM, SS };
})();
