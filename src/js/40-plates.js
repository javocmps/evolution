/* ------------------------------------------------------------------
   Láminas
   Dibujos de detalle, como los del margen del cuaderno: dientes, garras,
   cráneos, un ojo, una huella. Aquí el taco negro es línea, no mancha;
   el color va detrás, en una aguada pequeña y mal registrada, y el rojo
   señala exactamente la pieza de la que habla la nota.
   ------------------------------------------------------------------ */
window.Plates = (function () {
  'use strict';
  const { path, ribbon, rng } = window.FX;
  const VB = [1000, 620];

  /* aguada suelta: pequeña, nunca detrás de todo el dibujo */
  function wash(cx, cy, w, h, seed) {
    const r = rng(seed), pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * w * (0.80 + r() * 0.30),
                cy + Math.sin(a) * h * (0.80 + r() * 0.30)]);
    }
    return path(pts, true, 1);
  }

  const line = (pts, w1, w2) => ribbon(pts, w1, w2 === undefined ? w1 * 0.72 : w2,
                                       t => Math.sin(t * 6) * 0.10);
  const close = a => a.concat([a[0]]);

  /* ---------- cráneo paramétrico: de canino cónico a sable -------- */
  function skull(s, ox, oy, S) {
    const X = x => ox + x * S, Y = y => oy + y * S;
    const canL = 0.13 + s * 0.42;
    const cran = [
      [X(0.00), Y(0.13)], [X(0.00), Y(0.02)], [X(0.09), Y(-0.03)], [X(0.24), Y(-0.09)],
      [X(0.35), Y(-0.13)], [X(0.45), Y(-0.17)], [X(0.58), Y(-0.22 - s * 0.03)],
      [X(0.74), Y(-0.27 - s * 0.04)], [X(0.89), Y(-0.23)], [X(0.98), Y(-0.10 + s * 0.03)],
      [X(1.00), Y(0.03)], [X(0.92), Y(0.11)], [X(0.86), Y(0.06)], [X(0.80), Y(0.15 + s * 0.05)],
      [X(0.71), Y(0.16)], [X(0.62), Y(0.12)], [X(0.55), Y(0.16)], [X(0.49), Y(0.11)],
      [X(0.30), Y(0.16)], [X(0.13), Y(0.17)], [X(0.05), Y(0.19)]
    ];
    const orbit = [];
    for (let i = 0; i <= 9; i++) {
      const a = -2.5 + (i / 9) * 5.3;
      orbit.push([X(0.375 + Math.cos(a) * 0.095), Y(-0.025 + Math.sin(a) * 0.095)]);
    }
    const zyg = [[X(0.29), Y(0.14)], [X(0.42), Y(0.22)], [X(0.56), Y(0.21)], [X(0.66), Y(0.13)]];
    const canine = [
      [X(0.055), Y(0.16)], [X(0.075), Y(0.16 + canL * 0.5)], [X(0.105), Y(0.16 + canL), 1],
      [X(0.145), Y(0.16 + canL * 0.46)], [X(0.155), Y(0.15)]
    ];
    const jaw = [
      [X(0.02), Y(0.31 + s * 0.05)], [X(0.19), Y(0.35 + s * 0.06)], [X(0.44), Y(0.36)],
      [X(0.57), Y(0.33)], [X(0.615), Y(0.19)], [X(0.68), Y(0.27)], [X(0.63), Y(0.42)],
      [X(0.40), Y(0.45)], [X(0.15), Y(0.43 + s * 0.09)], [X(0.01), Y(0.39 + s * 0.19)]
    ];
    return {
      key(ctx, w) {
        ctx.fill(line(close(cran), w, w * 0.74));
        ctx.fill(line(orbit, w * 0.82, w * 0.62));
        ctx.fill(line(zyg, w * 0.88, w * 0.70));
        ctx.fill(line(close(jaw), w * 0.94, w * 0.70));
        for (let i = 0; i < 4; i++) {
          const x = 0.22 + i * 0.075;
          ctx.fill(line([[X(x), Y(0.175)], [X(x + 0.008), Y(0.235)]], w * 0.66, w * 0.38));
        }
      },
      canine(ctx) { ctx.fill(path(canine, true, 0.9)); },
      wash(ctx) { ctx.fill(wash(ox + S * 0.72, oy - S * 0.06, S * 0.19, S * 0.13, 21)); }
    };
  }

  /* ---------- huella de felino ------------------------------------ */
  function trackShape(cx, cy, S) {
    const pads = [[-0.30, -0.42, 0.105, 0.125, -0.30], [-0.10, -0.60, 0.108, 0.130, -0.10],
                  [0.12, -0.58, 0.108, 0.130, 0.12], [0.30, -0.38, 0.100, 0.120, 0.34]];
    const out = [];
    pads.forEach(q => {
      const pts = [];
      for (let i = 0; i < 9; i++) {
        const t = (i / 9) * Math.PI * 2;
        pts.push([cx + S * (q[0] + Math.cos(t + q[4]) * q[2]),
                  cy + S * (q[1] + Math.sin(t + q[4]) * q[3])]);
      }
      out.push(path(pts, true, 1));
    });
    out.push(path([[cx - S * 0.26, cy + S * 0.30], [cx - S * 0.32, cy + S * 0.02],
                   [cx - S * 0.20, cy - S * 0.18], [cx - S * 0.06, cy - S * 0.10],
                   [cx + S * 0.02, cy - S * 0.20], [cx + S * 0.18, cy - S * 0.16],
                   [cx + S * 0.30, cy + S * 0.02], [cx + S * 0.26, cy + S * 0.30],
                   [cx, cy + S * 0.40]], true, 1));
    return out;
  }

  /* ---------- fichas ---------------------------------------------- */
  const P = {
    /* la tijera carnicera: P4 arriba y m1 abajo, cizallando */
    carnassial() {
      const up = [[240, 182], [286, 118], [332, 180], [420, 174], [466, 116], [512, 178],
                  [700, 192], [712, 252], [660, 302], [610, 240], [520, 332], [430, 246],
                  [346, 320], [278, 250]];
      const lo = [[290, 468], [336, 532], [382, 470], [470, 476], [516, 534], [562, 472],
                  [748, 458], [760, 398], [706, 348], [656, 410], [566, 350], [476, 416],
                  [392, 356], [326, 422]];
      const lo2 = lo.map(q => [q[0], 700 - q[1] + 92]);
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(500, 336, 168, 44, 5)); },
        key(ctx) {
          ctx.fill(line(close(up), 10, 7));
          ctx.fill(line(close(lo), 10, 7));

        },
        accent(ctx) {
          /* la faceta de corte: el filo gastado donde ambas hojas se cruzan */
          ctx.fill(line([[268, 300], [500, 350], [738, 302]], 9, 5));
        }
      };
    },

    /* garra retráctil: guardada en reposo, sacada al agarrar */
    claw() {
      /* falange media tumbada, con los cóndilos marcados */
      function bone(ox, oy, S) {
        return path([
          [ox - S * 1.00, oy - S * 0.10], [ox - S * 0.86, oy - S * 0.20],
          [ox - S * 0.70, oy - S * 0.11], [ox - S * 0.16, oy - S * 0.13],
          [ox - S * 0.02, oy - S * 0.22], [ox + S * 0.12, oy - S * 0.10],
          [ox + S * 0.13, oy + S * 0.10], [ox - S * 0.02, oy + S * 0.20],
          [ox - S * 0.18, oy + S * 0.11], [ox - S * 0.70, oy + S * 0.12],
          [ox - S * 0.86, oy + S * 0.22], [ox - S * 1.00, oy + S * 0.11]
        ], true, 1);
      }
      /* falange distal y uña, girando sobre el cóndilo */
      function unguis(ox, oy, S, deg) {
        const a = (deg * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
        const L = [[0.00, -0.20], [0.26, -0.24], [0.52, -0.12], [0.74, 0.14],
                   [0.82, 0.48, 1], [0.64, 0.30], [0.42, 0.12], [0.16, 0.08], [0.00, 0.16]];
        return path(L.map(q => {
          const x = q[0] * S, y = q[1] * S;
          return [ox + x * c - y * sn, oy + x * sn + y * c, q[2]];
        }), true, 0.95);
      }
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(250, 250, 96, 46, 3)); ctx.fill(wash(690, 300, 90, 46, 7)); },
        key(ctx) {
          ctx.fill(line([[100, 470], [430, 470]], 5, 3));
          ctx.fill(line([[560, 470], [900, 470]], 5, 3));
          ctx.lineWidth = 9;
          ctx.stroke(bone(300, 268, 200));
          ctx.stroke(unguis(313, 268, 190, -108));      // recogida
          ctx.stroke(bone(740, 318, 200));
          ctx.stroke(unguis(753, 318, 190, 22));        // sacada
        },
        accent(ctx) {
          /* ligamento elástico dorsal: la devuelve sola a su vaina */
          ctx.fill(line([[196, 236], [268, 200], [318, 230]], 10, 5));
          ctx.fill(line([[636, 286], [706, 250], [762, 286]], 10, 5));
        }
      };
    },

    sabreSkull() {
      const sk = skull(1, 170, 250, 660);
      return { vb: VB.slice(), color() {}, colorDraw: sk.wash,
               key: c => sk.key(c, 10), accent: sk.canine };
    },
    conicalSkull() {
      const sk = skull(0, 170, 250, 660);
      return { vb: VB.slice(), color() {}, colorDraw: sk.wash,
               key: c => sk.key(c, 10), accent: sk.canine };
    },
    /* dos soluciones para el mismo problema, lado a lado */
    twoSkulls() {
      const a = skull(0.02, 60, 250, 420), b = skull(1, 520, 250, 420);
      return {
        vb: VB.slice(), color() {},
        colorDraw(ctx) { a.wash(ctx); b.wash(ctx); },
        key(ctx) { a.key(ctx, 8); b.key(ctx, 8); },
        accent(ctx) { a.canine(ctx); b.canine(ctx); }
      };
    },

    /* ojo: pupila en hendidura y el rebote del tapete lúcido */
    eye() {
      const lid = [[240, 320], [380, 232], [560, 214], [720, 250], [790, 316],
                   [700, 388], [520, 414], [350, 392]];
      const iris = [];
      for (let i = 0; i <= 12; i++) {
        const t = (i / 12) * Math.PI * 2;
        iris.push([515 + Math.cos(t) * 118, 314 + Math.sin(t) * 100]);
      }
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(500, 306, 96, 82, 11)); },
        key(ctx) {
          ctx.fill(line(close(lid), 13, 9));
          ctx.fill(line(iris, 8, 6));
          ctx.fill(path([[500, 226], [534, 228], [546, 314], [534, 400], [498, 398],
                         [488, 314]], true, 1));
          for (let i = 0; i < 7; i++) {
            const t = -1.05 + i * 0.35;
            ctx.fill(line([[515 + Math.cos(t) * 152, 314 + Math.sin(t) * 134],
                           [515 + Math.cos(t) * 200, 314 + Math.sin(t) * 176]], 7, 3));
          }
        },
        accent(ctx) { ctx.fill(path([[432, 266], [474, 248], [502, 262], [462, 288]], true, 1)); }
      };
    },

    /* huella: cuatro dedos, almohadilla trilobulada, ninguna uña */
    track() {
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(430, 330, 96, 100, 13)); },
        key(ctx) { trackShape(520, 340, 340).forEach(s => ctx.fill(s)); },
        accent(ctx) {
          /* donde marcaría la uña un cánido: aquí no hay nada */
          const dx = [-0.30, -0.10, 0.12, 0.30], dy = [-0.42, -0.60, -0.58, -0.38];
          for (let i = 0; i < 4; i++) {
            const x = 520 + 340 * dx[i] * 1.16, y = 340 + 340 * dy[i] - 66;
            ctx.fill(line([[x, y], [x + dx[i] * 60, y - 34]], 7, 3));
          }
        }
      };
    },

    /* el peine de los ocho linajes vivos */
    lineages() {
      const n = 8, x0 = 130, y0 = 530, x1 = 880, y1 = 170, top = 120;
      const pt = t => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(560, 150, 260, 44, 17)); },
        key(ctx) {
          const sp = [];
          for (let i = 0; i <= 6; i++) sp.push(pt(i / 6));
          ctx.fill(line(sp, 17, 9));
          for (let i = 0; i < n; i++) {
            const t = 0.04 + (i / (n - 1)) * 0.94;
            const b = pt(t), tipx = b[0] + 26 - i * 1.5;
            ctx.fill(line([[b[0], b[1]], [b[0] + 16, (b[1] + top) / 2], [tipx, top + 16]], 11, 6));
            ctx.fill(path([[tipx - 14, top + 14], [tipx + 12, top + 6], [tipx + 17, top + 30],
                           [tipx - 9, top + 36]], true, 1));
          }
          ctx.fill(line([[100, 560], [900, 560]], 5, 3));
          for (let i = 0; i < 6; i++) {
            ctx.fill(line([[150 + i * 148, 560], [150 + i * 148, 584]], 5, 3));
          }
        },
        accent(ctx) {
          const b = pt(0.04);
          ctx.fill(path([[b[0] + 12, top + 14], [b[0] + 38, top + 6], [b[0] + 43, top + 30],
                         [b[0] + 17, top + 36]], true, 1));
        }
      };
    },

    /* dos costas y un paso de tierra entre ellas */
    bridge() {
      const north = [[90, 250], [250, 196], [400, 232], [452, 300], [360, 344], [190, 336],
                     [80, 306]];
      const south = [[560, 420], [700, 372], [880, 400], [920, 470], [800, 512], [630, 500],
                     [548, 464]];
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(240, 276, 120, 52, 19)); ctx.fill(wash(760, 448, 128, 48, 23)); },
        key(ctx) {
          ctx.fill(line(close(north), 11, 7));
          ctx.fill(line(close(south), 11, 7));
          for (let i = 0; i < 5; i++) {
            ctx.fill(line([[150 + i * 56, 300 - i * 6], [166 + i * 56, 318 - i * 6]], 5, 3));
            ctx.fill(line([[620 + i * 56, 470 - i * 6], [636 + i * 56, 486 - i * 6]], 5, 3));
          }
        },
        accent(ctx) {
          /* el paso, marcado con huellas */
          for (let i = 0; i < 4; i++) {
            const x = 452 + i * 34, y = 322 + i * 34;
            trackShape(x, y, 44).forEach(s => ctx.fill(s));
          }
        }
      };
    },

    /* un colmillo suelto sobre la mesa: el final de una estrategia repetida */
    fang() {
      const t = [[430, 170], [478, 290], [530, 412], [560, 500], [524, 512],
                 [478, 424], [438, 306], [412, 188]];
      return {
        vb: VB.slice(),
        color() {},
        colorDraw(ctx) { ctx.fill(wash(474, 330, 52, 108, 29)); },
        key(ctx) {
          ctx.fill(line(close(t), 12, 8));
          for (let i = 0; i < 7; i++) {
            const u = 0.08 + (i / 7) * 0.86;
            ctx.fill(line([[424 + u * 92, 208 + u * 250], [440 + u * 92, 216 + u * 250]], 6, 3));
          }
          ctx.fill(line([[290, 556], [710, 556]], 5, 3));
        },
        /* el filo aserrado: lo que hacía funcionar la hoja */
        accent(ctx) {
          ctx.fill(line([[432, 182], [480, 300], [532, 418], [554, 492]], 9, 5));
        }
      };
    }
  };

  function make(name) {
    const f = P[name];
    if (!f) return null;
    const o = f();
    o.color = o.colorDraw || function () {};
    return o;
  }
  return { make, list: () => Object.keys(P), wash, line, skull, trackShape };
})();
