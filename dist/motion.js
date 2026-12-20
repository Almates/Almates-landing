'use strict';

// Movimiento ligado al desplazamiento. Usa $, $$, mast y reduceMotion de demo.js.
// Cada cuadro lee primero todas las posiciones y después escribe los estilos.
(() => {
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const ease = (t) => t * t * (3 - 2 * t);
  const wide = matchMedia('(min-width: 961px) and (min-height: 620px)');

  const problem = $('.problema');
  const track = $('.problema-pista');
  const pinned = $('.problema-fijo');
  const table = $('.mesa');
  const phaseList = $('.fases');
  const phases = $$('li', phaseList);
  const art = $('.canvas');
  const demoPanel = $('#ejemplo');
  const demoSlot = $('.demo-hueco');
  const floating = $$('[data-velocidad]').map((node) => ({
    node,
    frame: node.parentElement,
    speed: Number(node.dataset.velocidad),
  }));
  const links = $$('#navigation a, .nav-contact').map((link) => ({ link, target: $(link.hash) }));

  let pending = false;

  function paint() {
    pending = false;
    const h = innerHeight;
    const y = Math.max(0, scrollY);

    // Lecturas
    const trackBox = track.getBoundingClientRect();
    const tableTop = table.getBoundingClientRect().top;
    const pinnedHeight = pinned.offsetHeight;
    const listBox = phaseList.getBoundingClientRect();
    const phaseTops = phases.map((phase) => phase.getBoundingClientRect().top);
    const demoTop = demoSlot.getBoundingClientRect().top;
    const boxes = floating.map(({ frame }) => frame.getBoundingClientRect());
    const tops = links.map(({ target }) => target.getBoundingClientRect().top);
    const atEnd = y + h >= document.documentElement.scrollHeight - 2;

    // Cabecera y sección activa
    mast.classList.toggle('scrolled', y > 24);
    let active = atEnd ? links.length - 1 : -1;
    if (!atEnd) tops.forEach((top, i) => top <= h * 0.4 && (active = i));
    links.forEach(({ link }, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    // Proceso
    const mark = h * 0.5;
    const phase = Math.max(0, phaseTops.filter((top) => top < mark).length - 1);
    phaseList.style.setProperty('--avance', clamp((mark - listBox.top) / listBox.height).toFixed(4));
    if (art.dataset.fase !== String(phase)) art.dataset.fase = phase;

    if (reduceMotion.matches) return;

    // Las cuatro piezas llegan a su sitio una tras otra.
    if (trackBox.top < h && trackBox.bottom > 0) {
      const progress = wide.matches
        ? clamp(-trackBox.top / Math.max(1, trackBox.height - pinnedHeight))
        : clamp((h * 0.6 - tableTop) / (h * 0.55));
      for (let i = 0; i < 4; i++) {
        const t = ease(clamp((progress - 0.08 - i * 0.09) / 0.36));
        problem.style.setProperty('--t' + (i + 1), t.toFixed(4));
      }
      problem.style.setProperty('--fin', ease(clamp((progress - 0.64) / 0.14)).toFixed(4));
      problem.classList.toggle('resuelto', progress > 0.42);
    }

    if (demoTop < h && demoTop > -h) {
      const t = clamp((h - demoTop) / (h * 0.75));
      demoPanel.style.setProperty('--tilt', ((1 - t) * 13).toFixed(2) + 'deg');
      demoPanel.style.setProperty('--scale', (0.93 + t * 0.07).toFixed(4));
    }

    floating.forEach(({ node, speed }, i) => {
      const box = boxes[i];
      if (box.bottom < -h * 0.5 || box.top > h * 1.5) return;
      const offset = (box.top + box.height / 2 - h / 2) * speed;
      node.style.setProperty('--y', offset.toFixed(1) + 'px');
    });
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }

  function reset() {
    for (const node of [problem, demoPanel, ...floating.map((f) => f.node)]) {
      node.removeAttribute('style');
    }
    problem.classList.toggle('resuelto', reduceMotion.matches);
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  new ResizeObserver(schedule).observe(document.body);
  reduceMotion.addEventListener('change', reset);
  wide.addEventListener('change', reset);
  reset();
})();

// El panel de tecnologías se monta del centro hacia fuera la primera vez que se ve.
(() => {
  const honeycomb = $('.panal ul');
  const cells = $$('li', honeycomb);
  if (!window.Motion || reduceMotion.matches) return;
  cells.forEach((cell) => (cell.style.opacity = 0));
  const show = () => cells.forEach((cell) => cell.removeAttribute('style'));
  reduceMotion.addEventListener('change', show);
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (reduceMotion.matches) return;
      const box = honeycomb.getBoundingClientRect();
      const places = cells.map((cell) => {
        const { left, top, width, height } = cell.getBoundingClientRect();
        return { x: left + width / 2 - box.left - box.width / 2, y: top + height / 2 - box.top - box.height / 2 };
      });
      cells.forEach((cell, i) => {
        const { x, y } = places[i];
        Motion.animate(
          cell,
          { opacity: [0, 1], x: [x * 0.22, 0], y: [y * 0.22, 0], scale: [0.6, 1] },
          { type: 'spring', stiffness: 130, damping: 17, delay: (Math.hypot(x, y) / box.width) * 0.9 },
        );
      });
    },
    { threshold: 0.3 },
  ).observe(honeycomb);
})();
