/* ------------------------------------------------------------------
   Papel
   Beige cálido, fibra corta, grano mate y algunas marcas de uso.
   Se genera una baldosa que se repite y, encima, una capa de manchas
   a escala de página que nunca se repite.
   ------------------------------------------------------------------ */
window.Paper = (function () {
  'use strict';
  const { rng, hash2, NoiseField, clamp } = window.FX;

  function tile(seed, size) {
    const S = size || 560;
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const r = rng(seed);

    ctx.fillStyle = '#e9dfc6';
    ctx.fillRect(0, 0, S, S);

    /* fibras: hilos cortos de pasta, unos más claros y otros más oscuros */
    for (let i = 0; i < 2600; i++) {
      const x = r() * S, y = r() * S;
      const ang = r() * Math.PI;
      const len = 3 + r() * 16;
      const pale = r() > 0.42;
      ctx.strokeStyle = pale ? 'rgba(255,251,236,0.30)' : 'rgba(146,126,92,0.16)';
      ctx.lineWidth = r() > 0.85 ? 1.4 : 0.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }

    /* grano: sin él el papel parece plástico */
    const img = ctx.getImageData(0, 0, S, S);
    const d = img.data;
    const nf = new NoiseField(70, seed + 5);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const p = (y * S + x) * 4;
        const fine = (hash2(x, y, seed) - 0.5) * 17;
        const soft = (nf.at(x / S, y / S) - 0.5) * 13;
        const v = fine + soft;
        d[p] = clamp(d[p] + v * 1.02, 0, 255);
        d[p + 1] = clamp(d[p + 1] + v, 0, 255);
        d[p + 2] = clamp(d[p + 2] + v * 0.88, 0, 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
  }

  /* manchas, dobleces y sombra de borde: la capa que delata el uso */
  function wear(canvas, seed) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    const r = rng(seed);

    for (let i = 0; i < 9; i++) {
      const x = r() * w, y = r() * h, rad = (0.06 + r() * 0.22) * Math.max(w, h);
      const g = ctx.createRadialGradient(x, y, rad * 0.15, x, y, rad);
      const warm = r() > 0.5;
      g.addColorStop(0, warm ? 'rgba(150,112,58,0.085)' : 'rgba(120,104,74,0.07)');
      g.addColorStop(1, 'rgba(150,112,58,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }

    /* pecas de foxing, muy contadas */
    for (let i = 0; i < 26; i++) {
      const x = r() * w, y = r() * h, rad = 0.6 + r() * 2.4;
      ctx.fillStyle = 'rgba(134,96,48,' + (0.05 + r() * 0.09).toFixed(3) + ')';
      ctx.beginPath();
      ctx.ellipse(x, y, rad, rad * (0.6 + r() * 0.8), r() * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    /* un par de dobleces largos */
    for (let i = 0; i < 3; i++) {
      const vertical = r() > 0.45;
      const pos = (0.15 + r() * 0.7) * (vertical ? w : h);
      ctx.strokeStyle = 'rgba(126,104,68,0.055)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      let t = 0;
      const steps = 26, span = vertical ? h : w;
      for (let s = 0; s <= steps; s++) {
        t = (s / steps) * span;
        const off = Math.sin(s * 0.6 + i) * 5 + (r() - 0.5) * 3;
        if (vertical) { s ? ctx.lineTo(pos + off, t) : ctx.moveTo(pos + off, t); }
        else { s ? ctx.lineTo(t, pos + off) : ctx.moveTo(t, pos + off); }
      }
      ctx.stroke();
    }

    /* el borde de la hoja siempre está más sucio */
    const edge = ctx.createLinearGradient(0, 0, w, 0);
    edge.addColorStop(0, 'rgba(122,98,60,0.14)');
    edge.addColorStop(0.09, 'rgba(122,98,60,0)');
    edge.addColorStop(0.91, 'rgba(122,98,60,0)');
    edge.addColorStop(1, 'rgba(122,98,60,0.14)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  return { tile, wear };
})();
