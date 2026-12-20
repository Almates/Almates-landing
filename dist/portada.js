'use strict';

// Portada: ventana en tres dimensiones sobre la aurora.
// Usa $, $$ y reduceMotion de demo.js, y encenderAurora de aurora.js.
(() => {
  const hero = $('.hero');
  const volumen = $('.volumen');
  const losa = $('.losa');
  const ventana = $('.app', losa);
  const limitar = (n) => Math.min(1, Math.max(0, n));

  /* Piezas de la pantalla que salen de ella: selector, desplazamiento y altura. */
  const piezas = [
    ['[aria-pressed="true"]', -56, 18, 70],
    ['.hoja', 12, 26, 95],
    ['.controles', 44, 10, 70],
    ['.decision', 70, 16, 130],
  ].map(([selector, dx, dy, z]) => {
    const origen = $(selector, ventana);
    const caja = document.createElement('div');
    caja.className = `app pieza${origen.closest('.app-cola') ? ' app-cola' : ''}`;
    caja.append(origen.cloneNode(true));
    $$('input', caja).forEach((input, i) => {
      input.name = 'portada-pieza';
      input.checked = i === 0;
    });
    losa.append(caja);
    return { origen, caja, dx, dy, z };
  });
  function colocar() {
    // Cuanto menos margen hay alrededor de la ventana, menos se separan las piezas.
    const margen = (hero.clientWidth - losa.offsetWidth) / 2;
    const k = Math.min(1, Math.max(0.15, margen / 150));
    piezas.forEach(({ origen, caja, dx, dy, z }) => {
      caja.hidden = !origen.offsetWidth;
      if (caja.hidden) return;
      let x = 0;
      let y = 0;
      for (let nodo = origen; nodo && nodo !== ventana; nodo = nodo.offsetParent) {
        x += nodo.offsetLeft;
        y += nodo.offsetTop;
      }
      caja.style.cssText = `left:${x}px;top:${y}px;width:${origen.offsetWidth}px;--dx:${dx * k}px;--dy:${dy}px;--z:${z * (0.4 + 0.6 * k)}px`;
      origen.classList.add('hueco');
    });
  }

  // La ventana gira un poco con el puntero y se endereza al bajar.
  const giro = { x: 0, y: 0, s: 0, tx: 0, ty: 0 };
  let entrada = 0;
  let pendiente = 0;
  function girar() {
    pendiente = 0;
    const baja = limitar(scrollY / 700);
    giro.x += (giro.tx - giro.x) * 0.08;
    giro.y += (giro.ty - giro.y) * 0.08;
    giro.s += (baja - giro.s) * 0.16;
    losa.style.setProperty('--px', giro.x.toFixed(4));
    losa.style.setProperty('--py', giro.y.toFixed(4));
    losa.style.setProperty('--ex', (entrada - giro.s * 11).toFixed(3));
    if (Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) + Math.abs(baja - giro.s) > 0.002) pedir();
  }
  function pedir() {
    if (!pendiente && !reduceMotion.matches) pendiente = requestAnimationFrame(girar);
  }

  encenderAurora(hero, { desde: 'h1', hasta: '.hero-actions' });
  colocar();
  new ResizeObserver(colocar).observe(ventana);
  addEventListener('scroll', () => scrollY < hero.offsetHeight && pedir(), { passive: true });
  hero.addEventListener('pointermove', (evento) => {
    if (evento.pointerType === 'touch') return;
    giro.tx = evento.clientX / innerWidth - 0.5;
    giro.ty = evento.clientY / innerHeight - 0.5;
    pedir();
  });
  reduceMotion.addEventListener('change', () => losa.removeAttribute('style'));

  volumen.classList.add('lista');
  if (!window.Motion || reduceMotion.matches) return;
  // Entrada: la ventana se levanta y después salen las piezas.
  const { animate } = window.Motion;
  const salida = [0.16, 1, 0.3, 1];
  losa.style.setProperty('--a', 0);
  animate(volumen, { opacity: [0, 1], y: [170, 0] }, { duration: 1.3, delay: 0.2, ease: salida });
  animate(34, 0, {
    duration: 1.5,
    delay: 0.2,
    ease: salida,
    onUpdate: (valor) => {
      entrada = valor;
      pedir();
    },
  });
  animate(0, 1, {
    type: 'spring',
    stiffness: 70,
    damping: 13,
    delay: 1,
    onUpdate: (valor) => losa.style.setProperty('--a', valor),
  });
})();
