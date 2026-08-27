/* ------------------------------------------------------------------
   Montaje del cuaderno
   Arma la hoja, reparte las estampas por la página, imprime cada sello
   cuando se acerca a la vista y deja abrir la ficha de cada parada.
   Cada carga es una tirada nueva: la semilla cambia y con ella el
   registro, la presión y las faltas de tinta.
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  const D = window.DATA, SP = window.SP, Ink = window.Ink, Paper = window.Paper;
  const INK = { carbon: '#22201c', forest: '#334f39', brick: '#9c4028',
                ochre: '#b5872c', slate: '#4e6878', umber: '#6e5c49' };
  const MAX = 56;
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (t, c, txt) => { const n = document.createElement(t);
    if (c) n.className = c; if (txt !== undefined) n.textContent = txt; return n; };

  let semilla = (Math.random() * 1e6) | 0;
  const rnd = () => Math.random();

  /* ---------- papel ------------------------------------------------ */
  function vestirPapel() {
    const url = 'url(' + Paper.tile(semilla % 9973) + ')';
    document.body.style.backgroundImage = url;
    document.documentElement.style.setProperty('--textura', url);
    const c = $('#desgaste');
    const w = Math.min(window.innerWidth, 1800), h = Math.min(window.innerHeight, 1400);
    c.width = Math.round(w / 2); c.height = Math.round(h / 2);
    Paper.wear(c, semilla + 31);
  }

  /* ---------- máquina de escribir ---------------------------------- */
  function maquina(node) {
    const texto = node.textContent;
    if (!texto.trim()) return;
    node.setAttribute('aria-label', texto);
    const caja = el('span');
    caja.setAttribute('aria-hidden', 'true');
    /* se golpea letra a letra, pero la palabra no se parte al final de línea */
    texto.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { caja.appendChild(document.createTextNode(tok)); return; }
      const pal = el('span', 'palabra');
      for (const ch of tok) {
        const s = el('span', null, ch);
        const dy = (rnd() - 0.5) * 1.5, rot = (rnd() - 0.5) * 2.4, dx = (rnd() - 0.5) * 0.7;
        s.style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) +
          'px) rotate(' + rot.toFixed(2) + 'deg)';
        const r = rnd();
        if (r > 0.93) s.className = 'doble';
        else if (r < 0.07) s.className = 'flojo';
        pal.appendChild(s);
      }
      caja.appendChild(pal);
    });
    node.textContent = '';
    node.appendChild(caja);
  }
  const escribirTodo = raiz => (raiz || document).querySelectorAll('.tw').forEach(maquina);

  /* ---------- impresión diferida ----------------------------------- */
  const pendientes = new Map();
  let mirador = null;

  function encolar(canvas, hacerSpec, ancho) {
    canvas.style.width = '100%';
    canvas.style.maxWidth = ancho + 'px';
    canvas._spec = hacerSpec;          // la receta queda guardada por si hay otra tirada
    pendientes.set(canvas, hacerSpec);
    mirador.observe(canvas);
  }

  function imprimir(canvas) {
    const f = pendientes.get(canvas);
    if (!f) return;
    pendientes.delete(canvas);
    const s = (semilla + (canvas.dataset.orden | 0) * 6173) | 0;
    try { Ink.render(canvas, f(s), s); } catch (e) { /* un sello fallido no tumba la hoja */ }
  }

  function prepararMirador() {
    mirador = new IntersectionObserver(ent => {
      ent.forEach(e => {
        if (!e.isIntersecting) return;
        mirador.unobserve(e.target);
        imprimir(e.target);
      });
    }, { rootMargin: '600px 0px' });
  }

  /* ---------- regla proporcional ------------------------------------ */
  function construirRegla(caja) {
    const regla = el('div', 'regla');
    const eje = el('div', 'regla-eje');
    regla.appendChild(eje);
    [50, 40, 30, 20, 10, 0].forEach(v => {
      const n = el('div', 'regla-num tw', v === 0 ? 'hoy' : v + ' Ma');
      n.style.left = ((1 - v / MAX) * 100).toFixed(2) + '%';
      regla.appendChild(n);
    });
    const marcas = [];
    D.T.forEach((e, i) => {
      const b = el('button', 'marca');
      b.type = 'button';
      b.style.left = ((1 - e.ma / MAX) * 100).toFixed(3) + '%';
      b.appendChild(el('i'));
      b.title = e.edad + ' · ' + e.titulo;
      b.setAttribute('aria-label', 'Ir a ' + e.titulo + ', ' + e.edad);
      b.addEventListener('click', () => {
        const d = document.getElementById(e.id);
        if (d) d.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      regla.appendChild(b);
      marcas.push({ b: b, ma: e.ma });
    });
    caja.appendChild(regla);

    /* las paradas recientes se amontonan: se reparten en varias filas
       para que cada una siga siendo un blanco al que se puede apuntar */
    function repartir() {
      const w = regla.clientWidth || 1;
      const filas = [];
      marcas.forEach(m => {
        const x = (1 - m.ma / MAX) * w;
        let f = 0;
        while (filas[f] !== undefined && x - filas[f] < 15) f++;
        filas[f] = x;
        const alto = 34 + f * 13;
        m.b.style.top = alto + 'px';
        m.b.style.setProperty('--conector', (alto - 26) + 'px');
      });
      regla.style.height = (46 + (filas.length - 1) * 13) + 'px';
    }
    repartir();
    window.addEventListener('resize', repartir);
    return regla;
  }

  /* ---------- filtros ------------------------------------------------ */
  function construirFiltros(caja) {
    const activos = new Set();
    caja.appendChild(el('span', 'titulillo', 'seguir un rasgo'));
    Object.keys(D.EJES).forEach(k => {
      const b = el('button', 'chip', D.EJES[k]);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        if (activos.has(k)) activos.delete(k); else activos.add(k);
        b.setAttribute('aria-pressed', activos.has(k) ? 'true' : 'false');
        aplicar();
      });
      caja.appendChild(b);
    });
    function aplicar() {
      document.querySelectorAll('.parada').forEach(p => {
        if (!activos.size) { p.classList.remove('apagada'); return; }
        const ejes = (p.dataset.ejes || '').split(',');
        const hay = ejes.some(e => activos.has(e));
        p.classList.toggle('apagada', !hay);
      });
    }
  }

  /* ---------- ficha --------------------------------------------------- */
  let ultimoFoco = null;
  function abrirFicha(e) {
    const fondo = $('#fondo-ficha'), art = $('#ficha');
    ultimoFoco = document.activeElement;
    art.innerHTML = '';
    const cerrar = el('button', 'cerrar', '×');
    cerrar.type = 'button';
    cerrar.setAttribute('aria-label', 'Cerrar la ficha');
    cerrar.addEventListener('click', cerrarFicha);
    art.appendChild(cerrar);

    art.appendChild(el('p', 'edad tw', e.edad + ' · ' + e.epoca));
    const h = el('h2', 'tw', e.titulo);
    h.id = 'titulo-ficha';
    art.appendChild(h);
    art.appendChild(el('p', 'taxon cientifico', e.taxon));

    if (e.medidas) {
      const m = el('div', 'campo');
      m.appendChild(el('h3', null, 'Talla'));
      m.appendChild(el('p', 'mono', e.medidas));
      art.appendChild(m);
    }
    [['Qué cambió', e.cambio], ['De dónde se sabe', e.evidencia]].forEach(par => {
      const c = el('div', 'campo');
      c.appendChild(el('h3', null, par[0]));
      c.appendChild(el('p', null, par[1]));
      art.appendChild(c);
    });

    const cr = el('div', 'campo');
    cr.appendChild(el('h3', null, 'Referencias'));
    const ul = el('ul', 'refs');
    e.fuentes.forEach(f => ul.appendChild(el('li', null, D.FUENTES[f])));
    cr.appendChild(ul);
    art.appendChild(cr);

    const ejes = el('div', 'ejes');
    e.ejes.forEach(k => ejes.appendChild(el('span', null, D.EJES[k])));
    art.appendChild(ejes);

    escribirTodo(art);
    fondo.hidden = false;
    document.body.style.overflow = 'hidden';
    cerrar.focus();
  }
  function cerrarFicha() {
    $('#fondo-ficha').hidden = true;
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  }

  /* ---------- paradas -------------------------------------------------- */
  const COLOC = ['p-a', 'p-b', 'p-c', 'p-d'];

  /* El sello crece con el animal, pero la escala va comprimida: si fuera
     exacta, el primer carnivoraforme sería una mota junto a Smilodon. */
  function anchoSello(sello) {
    if (sello.tipo === 'lamina' || !sello.talla) return 290;
    const t = Math.max(0, Math.min(1, (sello.talla - 15) / 105));
    return Math.round(196 + 168 * Math.sqrt(t));
  }

  function construirParadas(cinta) {
    D.T.forEach((e, i) => {
      const sec = el('section', 'parada ' + COLOC[i % COLOC.length]);
      sec.id = e.id;
      sec.dataset.ejes = e.ejes.join(',');

      const canto = el('div', 'canto');
      canto.appendChild(el('span', 'ma tw', e.edad));
      canto.appendChild(el('span', 'epoca tw', e.epoca));

      const caja = el('div', 'estampa');
      const cv = el('canvas');
      cv.dataset.orden = i;
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', 'Sello de ' + e.taxon + ', ' + e.edad);
      const giro = (rnd() - 0.5) * 2.2;
      caja.style.transform = 'rotate(' + giro.toFixed(2) + 'deg)';
      caja.appendChild(cv);

      const pie = el('div', 'pie');
      pie.appendChild(el('p', 'edad tw', e.edad));
      pie.appendChild(el('h2', 'tw', e.titulo));
      pie.appendChild(el('p', 'taxon cientifico', e.taxon));
      pie.appendChild(el('p', 'nota', e.nota));
      const b = el('button', 'abrir tw', 'ficha de campo');
      b.type = 'button';
      b.addEventListener('click', () => abrirFicha(e));
      pie.appendChild(b);

      sec.appendChild(canto);
      sec.appendChild(caja);
      sec.appendChild(pie);
      cinta.appendChild(sec);

      encolar(cv, s => SP.spec(e.sello, INK, s), anchoSello(e.sello));
    });
  }

  /* ---------- láminas -------------------------------------------------- */
  function construirLaminas(rej) {
    D.LAMINAS.forEach((L, i) => {
      const fig = el('figure', 'lamina');
      fig.style.margin = '0';
      const cv = el('canvas');
      cv.dataset.orden = 100 + i;
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', 'Lámina: ' + L.titulo);
      const caja = el('div');
      caja.style.transform = 'rotate(' + ((rnd() - 0.5) * 1.8).toFixed(2) + 'deg)';
      caja.appendChild(cv);
      fig.appendChild(caja);
      const cap = el('figcaption');
      cap.appendChild(el('h3', 'tw', L.titulo));
      cap.appendChild(el('p', 'sub tw', L.sub));
      cap.appendChild(el('p', null, L.texto));
      fig.appendChild(cap);
      rej.appendChild(fig);
      encolar(cv, s => SP.spec({ tipo: 'lamina', esp: L.esp, tinta: L.tinta }, INK, s), 330);
    });
  }

  /* ---------- fuentes --------------------------------------------------- */
  function construirFuentes(ol) {
    const usadas = [];
    D.T.forEach(e => e.fuentes.forEach(f => { if (usadas.indexOf(f) < 0) usadas.push(f); }));
    Object.keys(D.FUENTES).forEach(f => { if (usadas.indexOf(f) < 0) usadas.push(f); });
    usadas.forEach(f => ol.appendChild(el('li', null, D.FUENTES[f])));
  }

  /* ---------- volver a estampar ----------------------------------------- */
  function reestampar() {
    semilla = (Math.random() * 1e6) | 0;
    vestirPapel();
    document.querySelectorAll('.estampa canvas, .lamina canvas, .sello-tapa canvas')
      .forEach(cv => {
        const f = cv._spec;
        /* los que aún no se han impreso ya saldrán con la semilla nueva */
        if (!f || cv.width < 10) return;
        const s = (semilla + (cv.dataset.orden | 0) * 6173) | 0;
        try { Ink.render(cv, f(s), s); } catch (err) { /* silencio */ }
      });
  }

  /* ---------- arranque --------------------------------------------------- */
  function iniciar() {
    prepararMirador();
    vestirPapel();

    const tapaCv = $('#sello-tapa');
    if (tapaCv) {
      tapaCv.dataset.orden = 7;
      encolar(tapaCv, s => SP.spec({ tipo: 'lamina', esp: 'track', tinta: 'umber' }, INK, s), 100);
    }
    construirRegla($('#regla-hueco'));
    construirFiltros($('#filtros'));
    construirParadas($('#cinta'));
    construirLaminas($('#rejilla-laminas'));
    construirFuentes($('#lista-fuentes'));

    $('#rehacer').addEventListener('click', reestampar);
    $('#fondo-ficha').addEventListener('click', ev => {
      if (ev.target === ev.currentTarget) cerrarFicha();
    });
    document.addEventListener('keydown', ev => {
      const fondo = $('#fondo-ficha');
      if (fondo.hidden) return;
      if (ev.key === 'Escape') { cerrarFicha(); return; }
      if (ev.key !== 'Tab') return;
      /* mientras la ficha está sobre la mesa, el foco no se va de ella */
      const foco = $('#ficha').querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
      if (!foco.length) return;
      const primero = foco[0], ultimo = foco[foco.length - 1];
      if (ev.shiftKey && document.activeElement === primero) { ev.preventDefault(); ultimo.focus(); }
      else if (!ev.shiftKey && document.activeElement === ultimo) { ev.preventDefault(); primero.focus(); }
    });

    escribirTodo();

    let ancho = window.innerWidth;
    let temp = null;
    window.addEventListener('resize', () => {
      if (Math.abs(window.innerWidth - ancho) < 90) return;
      ancho = window.innerWidth;
      clearTimeout(temp);
      temp = setTimeout(() => { vestirPapel(); reestampar(); }, 260);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else { iniciar(); }
})();
