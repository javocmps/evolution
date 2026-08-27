/* ------------------------------------------------------------------
   Especies y acentos
   Cada entrada del cuaderno se estampa con tres tacos. Aquí van las
   proporciones de cada animal y la marca roja que señala, en cada
   parada, la pieza del cuerpo que acaba de cambiar.
   ------------------------------------------------------------------ */
window.SP = (function () {
  'use strict';
  const F = window.Forms, { path, ribbon } = window.FX;

  const ESPECIES = {
    miacido: { p: { H: 130, Wx: 322, hipR: 1.06, bodyL: 1.80, chestD: 0.52, flankD: 0.46,
      tuck: 0.02, backArc: 0.04, neckL: 0.38, headRise: -0.02, headAng: 10, headL: 0.68,
      headD: 0.64, muzzle: 1.55, earH: 0.11, earW: 0.10, legW: 0.150, tailL: 1.90,
      tailW: 0.075, tailArc: -0.10, tailDrop: 0.24 }, marcas: 'dorsal' },

    feliforme: { p: { H: 150, Wx: 330, hipR: 1.04, bodyL: 1.62, chestD: 0.50, flankD: 0.44,
      tuck: 0.03, backArc: 0.03, neckL: 0.40, headAng: 8, headL: 0.60, headD: 0.68,
      muzzle: 1.35, earH: 0.13, earW: 0.11, legW: 0.135, tailL: 1.75, tailW: 0.070,
      tailArc: -0.14, tailDrop: 0.26 }, marcas: 'spots' },

    nimravido: { p: { H: 228, bodyL: 1.08, chestD: 0.52, flankD: 0.44, tuck: 0.05,
      neckL: 0.38, headL: 0.58, headD: 0.88, muzzle: 0.90, earH: 0.08, earW: 0.10,
      legW: 0.150, tailL: 0.55, tailW: 0.10, tailArc: -0.04, tailDrop: 0.50,
      saber: 0.95 }, marcas: 'spots' },

    proailurus: { p: { H: 162, bodyL: 1.52, chestD: 0.48, flankD: 0.42, tuck: 0.03,
      backArc: 0.03, neckL: 0.40, headL: 0.62, headD: 0.74, muzzle: 1.20, earH: 0.13,
      earW: 0.11, legW: 0.130, tailL: 1.85, tailW: 0.072, tailArc: -0.16,
      tailDrop: 0.22 }, marcas: 'spots' },

    machairodus: { p: { H: 250, bodyL: 1.20, hipR: 0.94, chestD: 0.50, flankD: 0.42,
      neckL: 0.44, headL: 0.54, headD: 0.86, muzzle: 0.92, earH: 0.08, earW: 0.09,
      legW: 0.155, tailL: 0.75, tailW: 0.090, tailArc: -0.10, tailDrop: 0.45,
      saber: 0.95 }, marcas: 'none' },

    blytheae: { p: { H: 190, bodyL: 1.22, chestD: 0.46, flankD: 0.42, neckL: 0.40,
      headL: 0.58, headD: 0.84, muzzle: 0.80, earH: 0.09, earW: 0.10, legW: 0.150,
      tailL: 1.55, tailW: 0.100, tailArc: -0.16, tailDrop: 0.30 }, marcas: 'rosettes' },

    homotherium: { p: { H: 255, bodyL: 1.12, hipR: 0.82, chestD: 0.50, flankD: 0.40,
      backArc: 0.06, neckL: 0.42, headL: 0.54, headD: 0.84, muzzle: 0.88, earH: 0.07,
      earW: 0.09, legW: 0.135, foreS: 1.10, hindS: 0.92, tailL: 0.50, tailW: 0.080,
      tailArc: -0.02, tailDrop: 0.50, saber: 0.72 }, marcas: 'none' },

    ocelote: { p: { H: 160, bodyL: 1.34, chestD: 0.46, flankD: 0.40, tuck: 0.04,
      neckL: 0.40, headL: 0.58, headD: 0.80, muzzle: 0.78, earH: 0.14, earW: 0.12,
      legW: 0.125, tailL: 1.20, tailW: 0.070, tailArc: -0.18, tailDrop: 0.30 },
      marcas: 'rosettes' },

    smilodon: { p: { H: 262, bodyL: 1.02, hipR: 0.86, chestD: 0.55, flankD: 0.44,
      tuck: 0.06, backArc: 0.06, neckL: 0.36, headRise: 0.05, headAng: 8, headL: 0.58,
      headD: 0.92, muzzle: 0.86, flange: 1, earH: 0.07, earW: 0.09, legW: 0.175,
      foreS: 1.14, tailL: 0.40, tailW: 0.110, tailArc: -0.02, tailDrop: 0.50,
      saber: 1.30 }, marcas: 'none' },

    guepardo: { p: { H: 258, bodyL: 1.12, hipR: 1.00, chestD: 0.44, flankD: 0.29,
      tuck: 0.11, backArc: 0.02, neckL: 0.46, headRise: 0.12, headAng: -4, headL: 0.48,
      headD: 0.80, muzzle: 0.80, earH: 0.06, earW: 0.08, legW: 0.098, tailL: 1.45,
      tailW: 0.058, tailArc: -0.06, tailDrop: 0.30 }, marcas: 'spots' },

    spelaea: { p: { H: 262, bodyL: 1.24, chestD: 0.47, flankD: 0.41, neckL: 0.40,
      headL: 0.56, headD: 0.86, muzzle: 0.86, earH: 0.08, earW: 0.09, legW: 0.150,
      tailL: 1.15, tailW: 0.048, tailArc: -0.16, tailDrop: 0.50, tailTip: 0.10,
      ruff: 0.18 }, marcas: 'dorsal' },

    montes: { p: { H: 170, bodyL: 1.26, chestD: 0.48, flankD: 0.42, tuck: 0.04,
      neckL: 0.40, headL: 0.60, headD: 0.82, muzzle: 0.74, earH: 0.15, earW: 0.13,
      legW: 0.125, tailL: 1.10, tailW: 0.095, tailArc: -0.20, tailDrop: 0.22 },
      marcas: 'stripes' },

    domestico: { p: { H: 176, bodyL: 1.30, chestD: 0.46, flankD: 0.40, tuck: 0.05,
      neckL: 0.38, headL: 0.62, headD: 0.82, muzzle: 0.70, earH: 0.18, earW: 0.15,
      legW: 0.118, tailL: 1.45, tailW: 0.060, tailArc: -0.26, tailDrop: 0.14 },
      marcas: 'stripes' }
  };

  /* ---- el rojo señala la pieza que cambia en cada parada --------- */
  const ACENTOS = {
    sable(ctx, p, k, tool) { const s = tool.saber(p); if (s) ctx.fill(s); },

    ojo(ctx, p, k, tool) { ctx.fill(tool.eye(p)); },

    diente(ctx, p, k) {
      const m = p.muzzle, f = v => 0.40 + (v - 0.40) * m;
      const a = F.hx(k, f(0.46), 0.30), b = F.hx(k, 0.70, 0.34);
      ctx.fill(ribbon([[a[0], a[1]], [b[0], b[1]]], k.hD * 0.16, k.hD * 0.09));
    },

    oido(ctx, p, k) {
      const c = F.hx(k, 0.90, -0.02), r = k.hD * 0.20;
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const a = 0.4 + (i / 8) * 4.4;
        pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * 0.9]);
      }
      ctx.fill(ribbon(pts, k.hD * 0.09, k.hD * 0.06));
    },

    garra(ctx, p, k) {
      const G = F.GROUND, H = k.H, x = k.Wx - H * 0.05, w = H * p.legW;
      for (let i = 0; i < 3; i++) {
        const ox = x - w * 0.66 + i * w * 0.52;
        ctx.fill(path([[ox, G - w * 0.30], [ox - w * 0.34, G - w * 0.02],
                       [ox - w * 0.16, G + w * 0.16, 1], [ox + w * 0.10, G - w * 0.10]],
                      true, 0.9));
      }
    }
  };

  /* ---- de una entrada del cuaderno a tres pasadas de tinta ------- */
  function spec(sello, INK, seed) {
    if (sello.tipo === 'lamina') {
      const L = window.Plates.make(sello.esp);
      return { vb: L.vb, layers: [
        { ink: INK[sello.tinta] || INK.umber, dx: -0.42, dy: 0.34, rot: -0.6,
          load: 0.88, alpha: 0.60, draw: L.color },
        { ink: INK.carbon, dx: 0.16, dy: -0.12, rot: 0.28, load: 1.0, alpha: 0.95,
          draw: L.key },
        { ink: INK.brick, dx: -0.22, dy: 0.44, rot: 0.85, load: 1.0, alpha: 0.90,
          draw: L.accent } ] };
    }
    const e = ESPECIES[sello.esp];
    const par = window.Forms.P(e.p);
    const acento = ACENTOS[sello.acento];
    const A = window.Forms.animal(par, {
      marcas: e.marcas, marks: e.marcas, seed: seed,
      saberAccent: sello.acento === 'sable',
      accent: acento
    });
    return { vb: A.vb, layers: [
      { ink: INK[sello.tinta] || INK.umber, dx: -0.40, dy: 0.30, rot: -0.7,
        load: 0.96, alpha: 0.90, draw: A.color },
      { ink: INK.carbon, dx: 0.18, dy: -0.12, rot: 0.32, load: 1.0, alpha: 0.95,
        draw: A.key },
      { ink: INK.brick, dx: -0.20, dy: 0.42, rot: 0.90, load: 1.0, alpha: 0.92,
        draw: A.accent } ] };
  }

  return { ESPECIES, ACENTOS, spec };
})();
