/* ------------------------------------------------------------------
   Figuras
   Un felino de perfil se arma con un tronco continuo —dorso, grupa,
   ijar, vientre, pecho y cuello—, una cabeza aparte con su propio
   perfil, las patas, la cola y las orejas. Todo se mide en alzadas de
   cruz (H): así las proporciones aguantan de un carnívoro de tres kilos
   a un león.
   Cada sello son tres tacos que se aprietan por separado y no encajan
   del todo: el color propio del animal, el negro de contorno y detalle,
   y una mancha mínima de rojo que señala lo que cambió en esa etapa.
   ------------------------------------------------------------------ */
window.Forms = (function () {
  'use strict';
  const { path, ribbon, rng, spline } = window.FX;

  const VB = [1000, 620];
  const GROUND = 556;

  const BASE = {
    H: 250,          // alzada a la cruz, unidad de todo lo demás
    Wx: 356,         // abscisa del hombro
    hipR: 0.98,      // alzada a la grupa / H
    bodyL: 1.18,     // hombro a cadera / H
    chestD: 0.46, flankD: 0.40, tuck: 0.06, backArc: 0.00,
    neckL: 0.46, neckD: 0.30, headRise: 0.06, headAng: 4, throat: 0,
    headL: 0.50, headD: 0.82, muzzle: 1.0, jaw: 0, flange: 0,
    earH: 0.12, earW: 0.11, tuft: 0,
    legW: 0.125, foreS: 1.0, hindS: 1.0, stance: 0,
    tailL: 1.15, tailW: 0.085, tailArc: -0.10, tailDrop: 0.42, tailTip: 0,
    saber: 0, ruff: 0
  };

  const P = o => Object.assign({}, BASE, o);

  function rig(p) {
    const H = p.H, G = GROUND;
    const shY = G - H, hipY = G - H * p.hipR;
    const Wx = p.Wx, Cx = Wx + H * p.bodyL;
    const hL = H * p.headL, hD = hL * p.headD;
    const hb = { x: Wx - H * p.neckL, y: shY - H * p.headRise };
    const a = (p.headAng * Math.PI) / 180;
    return { H, G, shY, hipY, Wx, Cx, hL, hD, hb, a,
             brisket: shY + H * p.chestD, flank: hipY + H * p.flankD };
  }

  /* coordenadas locales de la cabeza -> lienzo */
  function hx(k, fx, fy, corner) {
    const x = (fx - 1) * k.hL, y = fy * k.hD;
    const c = Math.cos(k.a), s = Math.sin(k.a);
    return [k.hb.x + x * c - y * s, k.hb.y + x * s + y * c, corner];
  }

  /* ---------- tronco y cuello ------------------------------------ */
  function body(p) {
    const k = rig(p), H = k.H;
    const nkTop = hx(k, 0.94, -0.30), nkBot = hx(k, 0.90, 0.40 + p.throat);
    return path([
      [nkTop[0], nkTop[1]],                                   // arranque de la nuca
      [(nkTop[0] + k.Wx) / 2, (nkTop[1] + k.shY) / 2 - H * 0.02],
      [k.Wx, k.shY],                                          // cruz
      [(k.Wx + k.Cx) * 0.5, (k.shY + k.hipY) * 0.5 + H * p.backArc],
      [k.Cx - H * 0.10, k.hipY + H * 0.004],                  // riñonada
      [k.Cx + H * 0.20, k.hipY + H * 0.055],                  // grupa
      [k.Cx + H * 0.29, k.hipY + H * 0.20],                   // isquion
      [k.Cx + H * 0.30, k.hipY + H * 0.46],                   // muslo
      [k.Cx + H * 0.17, k.hipY + H * 0.64],
      [k.Cx - H * 0.04, k.flank + H * 0.02],                  // ijar
      [(k.Wx + k.Cx) * 0.52, k.brisket - H * p.tuck],         // vientre
      [k.Wx + H * 0.16, k.brisket - H * 0.010],
      [k.Wx - H * 0.08, k.brisket - H * 0.06],                // esternón
      [k.Wx - H * 0.17, k.brisket - H * 0.24],                // delantera del pecho
      [nkBot[0], nkBot[1]]                                    // garganta
    ], true, 1);
  }

  /* ---------- cabeza: perfil corto, cráneo abovedado -------------- */
  function head(p) {
    const k = rig(p), m = p.muzzle;
    const f = v => 0.40 + (v - 0.40) * m;      // sólo se estira la cara
    return path([
      hx(k, f(0.00), 0.07, 1),                 // trufa
      hx(k, f(0.04), -0.06),
      hx(k, f(0.13), -0.16),                   // caña nasal
      hx(k, f(0.26), -0.21),
      hx(k, f(0.36), -0.30),                   // tope frontal
      hx(k, 0.47, -0.42),                      // arco superciliar
      hx(k, 0.62, -0.50),
      hx(k, 0.80, -0.51),                      // bóveda craneal
      hx(k, 0.97, -0.40),                      // occipucio
      hx(k, 1.03, -0.16),
      hx(k, 1.01, 0.10),                       // nuca
      hx(k, 0.90, 0.30),                       // carrillo
      hx(k, 0.74, 0.40 + p.jaw),               // gonion
      hx(k, f(0.44), 0.44 + p.jaw * 0.6),      // cuerpo de la mandíbula
      hx(k, f(0.20), 0.43 + p.flange * 0.58),  // reborde mentoniano
      hx(k, f(0.08), 0.34, 1),                 // barbilla
      hx(k, f(0.02), 0.21)                     // belfo
    ], true, 1);
  }

  function ear(p, far) {
    const k = rig(p), H = k.H;
    const w = p.earW * H / k.hL, h = p.earH * H / k.hD;
    const bx = far ? 0.88 : 0.63, by = -0.47;
    return path([
      hx(k, bx - w * 0.42, by + 0.06),
      hx(k, bx - w * 0.26, by - h * 0.66),
      hx(k, bx + w * 0.06, by - h * (1 + p.tuft), 1),
      hx(k, bx + w * 0.40, by - h * 0.46),
      hx(k, bx + w * 0.46, by + 0.08)
    ], true, 0.9);
  }

  function ruff(p) {
    if (!p.ruff) return null;
    const k = rig(p), r = p.ruff;
    const pts = [];
    const cx = k.hb.x + k.hL * 0.30, cy = k.hb.y + k.hD * 0.16;
    for (let i = 0; i < 18; i++) {
      const t = i / 18, a = t * Math.PI * 2;
      const rad = k.hD * (1.06 + r * 0.50) * (1 + 0.11 * Math.sin(t * 9 + 1));
      pts.push([cx + Math.cos(a) * rad * 1.00, cy + Math.sin(a) * rad * 1.06]);
    }
    return path(pts, true, 0.9);
  }

  /* ---------- patas ----------------------------------------------- */
  function paw(x, y, w) {
    return path([
      [x - w * 0.52, y - w * 0.72],
      [x + w * 0.62, y - w * 0.60],
      [x + w * 1.00, y - w * 0.22],
      [x + w * 0.94, y - w * 0.02, 1],
      [x - w * 0.60, y, 1],
      [x - w * 0.74, y - w * 0.40]
    ], true, 0.85);
  }

  function foreleg(p, far) {
    const k = rig(p), H = k.H, G = k.G;
    const x = k.Wx + (far ? H * 0.095 : 0) - H * 0.05;
    const w = H * p.legW * (far ? 0.88 : 1) * p.foreS;
    const lean = H * p.stance * 0.10;
    const top = k.brisket - H * 0.14;
    return [
      ribbon([[x + w * 0.30, top], [x + w * 0.40, top + (G - top) * 0.34],
              [x - lean * 0.5, top + (G - top) * 0.70], [x - lean, G - H * 0.026]],
             w * 1.12, w * 0.54, t => Math.sin(t * 7) * 0.05),
      paw(x - lean, G, w * 0.90)
    ];
  }

  function hindleg(p, far) {
    const k = rig(p), H = k.H, G = k.G;
    const x = k.Cx + (far ? -H * 0.085 : H * 0.02);
    const w = H * p.legW * (far ? 0.88 : 1) * p.hindS;
    const crouch = H * p.stance * 0.05;
    const top = k.flank - H * 0.10;
    return [
      ribbon([[x + H * 0.03, top],
              [x - H * 0.08, top + (G - top) * 0.30 + crouch],    // rodilla adelante
              [x + H * 0.11, top + (G - top) * 0.62],             // corvejón atrás
              [x + H * 0.07, G - H * 0.026]],
             w * 1.16, w * 0.52, t => Math.sin(t * 6 + 1) * 0.06),
      paw(x + H * 0.07, G, w * 0.90)
    ];
  }

  function tail(p) {
    const k = rig(p), H = k.H;
    const x0 = k.Cx + H * 0.22, y0 = k.hipY + H * 0.14;
    const L = H * p.tailL, pts = [];
    for (let i = 0; i <= 7; i++) {
      const t = i / 7;
      pts.push([x0 + L * t * 0.76 + L * p.tailTip * t * t * 0.24,
                y0 + H * p.tailArc * Math.sin(t * Math.PI * 0.85) + L * t * t * p.tailDrop * 0.7]);
    }
    return ribbon(pts, H * p.tailW * 1.20, H * p.tailW * 0.46, t => Math.sin(t * 9) * 0.08);
  }

  function saber(p) {
    if (!p.saber) return null;
    const k = rig(p), m = p.muzzle, s = p.saber;
    const f = v => 0.40 + (v - 0.40) * m;
    const root = hx(k, f(0.32), 0.06);
    const len = k.hD * 1.02 * s, wid = k.hD * 0.155;
    const pts = [];
    /* borde anterior, casi recto */
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      pts.push([root[0] - wid * 0.48 + len * 0.07 * t * t, root[1] + len * t]);
    }
    pts[pts.length - 1][2] = 1;                       // punta
    /* borde posterior, que cierra la hoja */
    for (let i = 4; i >= 0; i--) {
      const t = i / 4;
      pts.push([root[0] + wid * (0.52 - 0.44 * t * t) + len * 0.07 * t * t,
                root[1] + len * t * 0.96]);
    }
    return path(pts, true, 0.9);
  }

  function eye(p) {
    const k = rig(p), m = p.muzzle, f = v => 0.44 + (v - 0.44) * m;
    const e = hx(k, f(0.40), -0.18);
    const r = k.hD * 0.17;
    return path([[e[0] - r, e[1] + r * 0.1], [e[0], e[1] - r * 0.8],
                 [e[0] + r, e[1]], [e[0] + r * 0.2, e[1] + r * 0.8]], true, 1);
  }

  function nose(p) {
    const k = rig(p), m = p.muzzle, f = v => 0.40 + (v - 0.40) * m;
    const n = hx(k, f(0.03), 0.04), r = k.hD * 0.11;
    return path([[n[0], n[1] - r], [n[0] + r * 1.6, n[1] - r * 0.55],
                 [n[0] + r * 1.3, n[1] + r * 0.75], [n[0] - r * 0.1, n[1] + r * 0.35]], true, 1);
  }

  /* la línea del belfo: sin ella la cabeza es un canto rodado */
  function mouth(p) {
    const k = rig(p), m = p.muzzle, f = v => 0.40 + (v - 0.40) * m;
    const a = hx(k, f(0.05), 0.19), b = hx(k, f(0.22), 0.25), c = hx(k, f(0.40), 0.22);
    const out = [ribbon([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]],
                        k.hD * 0.075, k.hD * 0.035, t => Math.sin(t * 6) * 0.25)];
    const d = hx(k, f(0.12), 0.06), e = hx(k, f(0.16), 0.19);
    out.push(ribbon([[d[0], d[1]], [e[0], e[1]]], k.hD * 0.05, k.hD * 0.03));
    return out;
  }

  function brow(p) {
    const k = rig(p), m = p.muzzle, f = v => 0.40 + (v - 0.40) * m;
    const a = hx(k, f(0.32), -0.30), b = hx(k, 0.52, -0.40);
    return ribbon([[a[0], a[1]], [b[0], b[1]]], k.hD * 0.055, k.hD * 0.025);
  }

  /* ---------- marcas del pelaje ------------------------------------ */
  const MARKS = {
    none() { return []; },
    stripes(p, seed) {
      const k = rig(p), r = rng(seed), out = [], H = k.H, n = 8;
      for (let i = 0; i < n; i++) {
        const t = 0.08 + i * (0.76 / n);
        const x = k.Wx + (k.Cx - k.Wx) * t + H * 0.04;
        const yTop = k.shY + H * 0.02 + (k.hipY - k.shY) * t + r() * H * 0.02;
        const len = (k.brisket - k.shY) * (0.40 + r() * 0.36);
        out.push(ribbon([[x, yTop], [x - H * 0.03 + r() * H * 0.04, yTop + len * 0.55],
                         [x - H * 0.015, yTop + len]],
                        H * 0.036 + r() * H * 0.016, H * 0.010, t2 => Math.sin(t2 * 8) * 0.22));
      }
      return out;
    },
    spots(p, seed) {
      const k = rig(p), r = rng(seed), out = [], H = k.H;
      for (let i = 0; i < 18; i++) {
        const t = r();
        const x = k.Wx + H * 0.02 + t * (k.Cx - k.Wx + H * 0.18);
        const yb = k.shY + (k.hipY - k.shY) * t;
        const y = yb + H * 0.06 + r() * (k.brisket - k.shY - H * 0.14);
        const rad = H * (0.014 + r() * 0.014);
        out.push(path([[x - rad, y], [x, y - rad * 0.76], [x + rad, y], [x, y + rad * 0.76]], true, 1));
      }
      return out;
    },
    rosettes(p, seed) {
      const k = rig(p), r = rng(seed), out = [], H = k.H;
      for (let i = 0; i < 11; i++) {
        const t = r();
        const x = k.Wx + H * 0.05 + t * (k.Cx - k.Wx + H * 0.12);
        const yb = k.shY + (k.hipY - k.shY) * t;
        const y = yb + H * 0.09 + r() * (k.brisket - k.shY - H * 0.20);
        const rad = H * (0.028 + r() * 0.018), pts = [];
        for (let q = 0; q < 6; q++) {
          const a = (q / 6) * Math.PI * 2 + r() * 0.4;
          pts.push([x + Math.cos(a) * rad * (0.8 + r() * 0.4), y + Math.sin(a) * rad * 0.72]);
        }
        pts.push(pts[0]);
        out.push(ribbon(pts, H * 0.016, H * 0.010, t2 => Math.sin(t2 * 11) * 0.3));
      }
      return out;
    },
    dorsal(p) {
      const k = rig(p), H = k.H;
      return [ribbon([[k.Wx + H * 0.02, k.shY + H * 0.035],
                      [(k.Wx + k.Cx) / 2, (k.shY + k.hipY) / 2 + H * (p.backArc + 0.05)],
                      [k.Cx + H * 0.18, k.hipY + H * 0.10]],
                     H * 0.040, H * 0.016, t => Math.sin(t * 7) * 0.3)];
    },
    maneStrokes(p) {
      const k = rig(p), out = [];
      const cx = k.hb.x + k.hL * 0.30, cy = k.hb.y + k.hD * 0.16;
      for (let i = 0; i < 11; i++) {
        const t = i / 11, a = -1.15 + t * 5.0;
        const r0 = k.hD * 0.72, r1 = k.hD * (0.95 + p.ruff * 0.42);
        out.push(ribbon([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0],
                         [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]],
                        k.H * 0.030, k.H * 0.008, t2 => Math.sin(t2 * 6 + i) * 0.2));
      }
      return out;
    }
  };

  /* ---------- montaje --------------------------------------------- */
  function animal(p, opt) {
    opt = opt || {};
    const marks = MARKS[opt.marks || 'none'];
    const seed = opt.seed || 3;
    const k = rig(p);
    const lw = k.H * 0.024;

    const near = () => [].concat(foreleg(p, false), hindleg(p, false));
    const far = () => [].concat(foreleg(p, true), hindleg(p, true));
    const mass = () => {
      const m = [body(p), head(p)];
      const rf = ruff(p); if (rf) m.push(rf);
      return m;
    };

    return {
      vb: VB.slice(),
      color(ctx) {
        const rf = ruff(p); if (rf) ctx.fill(rf);
        ctx.fill(body(p));
        ctx.fill(head(p));
        near().forEach(x => ctx.fill(x));
        ctx.fill(tail(p));
      },
      /* El taco negro se talla de una pieza: se trazan todos los perfiles
         al doble de grueso y luego se vacía el interior de la masa del
         cuerpo. Queda el contorno exterior limpio, sin costuras internas
         donde una pieza se monta sobre otra. */
      key(ctx) {
        far().forEach(x => ctx.fill(x));                     // patas del otro lado
        ctx.fill(ear(p, true));
        ctx.lineWidth = lw * 2;
        [].concat(mass(), near(), [tail(p), ear(p, false), ear(p, true)])
          .forEach(pp => ctx.stroke(pp));
        ctx.globalCompositeOperation = 'destination-out';
        mass().forEach(pp => ctx.fill(pp));
        ctx.globalCompositeOperation = 'source-over';

        /* detalle interior, ya sobre el hueco */
        ctx.lineWidth = lw;
        ctx.fill(nose(p));
        ctx.fill(eye(p));
        mouth(p).forEach(mm => ctx.fill(mm));
        if (opt.brow !== false) ctx.fill(brow(p));
        const sb = saber(p);
        if (sb) { if (opt.saberAccent) { ctx.lineWidth = lw * 0.7; ctx.stroke(sb); ctx.lineWidth = lw; }
                  else ctx.fill(sb); }
        marks(p, seed).forEach(m => ctx.fill(m));
        if (opt.ground !== false) {
          ctx.fill(ribbon([[k.Wx - k.H * 1.05, GROUND + k.H * 0.05],
                           [(k.Wx + k.Cx) / 2, GROUND + k.H * 0.068],
                           [k.Cx + k.H * 1.00, GROUND + k.H * 0.045]],
                          k.H * 0.024, k.H * 0.012, t => Math.sin(t * 9) * 0.5));
        }
      },
      /* rojo: sólo lo que cambió en esta etapa */
      accent(ctx) { if (opt.accent) opt.accent(ctx, p, k, { saber, eye, nose, head, paw, ear, body }); }
    };
  }

  return { VB, GROUND, P, BASE, rig, hx, animal, body, head, ear, ruff, foreleg, hindleg,
           tail, saber, eye, nose, mouth, brow, paw, MARKS, ribbon, path, spline };
})();
