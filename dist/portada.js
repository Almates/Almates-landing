'use strict';

// Portada: sistema abierto en tres capas sobre la aurora.
// Usa $, $$ y reduceMotion de demo.js, y encenderAurora de aurora.js.
(() => {
  const hero = $('.hero');
  const capas = $('.capas');
  const limitar = (n) => Math.min(1, Math.max(0, n));

  /* Hilos: cada haz va de un punto de la capa de abajo a otro de la de arriba. */
  const haces = {
    datos: [[130, 98], [130, 256], [350, 256], [350, 460], [570, 460], [570, 664], [790, 664], [790, 822]],
    conexiones: [[98, 150], [256, 240], [256, 400], [460, 400], [460, 560], [664, 560], [664, 720], [822, 780]],
  };
  // En el móvil hay dos tablas y tres programas. Las medidas van sobre 920, el ancho del dibujo.
  const estrecha = matchMedia('(max-width: 720px)');
  const hacesMovil = {
    datos: [[235, 156], [235, 476], [685, 476], [685, 782]],
    conexiones: [[156, 220], [156, 420], [476, 420], [476, 640], [782, 700]],
  };
  const tonos = ['#0fc2b3', '#3d9eff', '#174edd', '#7a4df5'];
  const tender = () => $$('.hilos', capas).forEach((svg) => {
    svg.replaceChildren();
    const trazo = (a, b, clase, color, opacidad, espera) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${a} 0C${a} 120 ${b} 130 ${b} 250`);
      p.setAttribute('pathLength', '100');
      p.setAttribute('stroke', color);
      p.setAttribute('stroke-opacity', opacidad);
      if (clase) p.setAttribute('class', clase);
      if (espera) p.style.setProperty('--espera', espera);
      svg.append(p);
    };
    (estrecha.matches ? hacesMovil : haces)[svg.dataset.hilos].forEach(([a, b], i) => {
      const color = tonos[i % tonos.length];
      for (let k = -5; k <= 5; k++) trazo(a + k * 5, b + k * 8, '', color, 0.9 - Math.abs(k) * 0.13);
      trazo(a, b, 'pulso', color, 1, `${-((i * 1.37) % 3.6)}s`);
    });
  });
  tender();
  estrecha.addEventListener('change', tender);

  // La escena gira un poco con el puntero y las capas se juntan cuando sale por arriba.
  const giro = { x: 0, y: 0, s: 0, tx: 0, ty: 0 };
  let apertura = 1;
  let pendiente = 0;
  function cierre() {
    const { bottom } = capas.getBoundingClientRect();
    return limitar((innerHeight * 0.82 - bottom) / (innerHeight * 0.5));
  }
  function girar() {
    pendiente = 0;
    const baja = cierre();
    giro.x += (giro.tx - giro.x) * 0.08;
    giro.y += (giro.ty - giro.y) * 0.08;
    giro.s += (baja - giro.s) * 0.16;
    capas.style.setProperty('--px', giro.x.toFixed(4));
    capas.style.setProperty('--py', giro.y.toFixed(4));
    capas.style.setProperty('--g', (apertura * (1 - giro.s * 0.78)).toFixed(4));
    if (Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) + Math.abs(baja - giro.s) > 0.002) pedir();
  }
  function pedir() {
    if (!pendiente && !reduceMotion.matches) pendiente = requestAnimationFrame(girar);
  }

  encenderAurora(hero, { desde: 'h1', hasta: '.hero-actions' });
  new IntersectionObserver(([e]) => capas.classList.toggle('viva', e.isIntersecting)).observe(capas);
  addEventListener('scroll', () => scrollY < hero.offsetHeight && pedir(), { passive: true });
  hero.addEventListener('pointermove', (evento) => {
    if (evento.pointerType === 'touch') return;
    giro.tx = evento.clientX / innerWidth - 0.5;
    giro.ty = evento.clientY / innerHeight - 0.5;
    pedir();
  });
  reduceMotion.addEventListener('change', () => capas.removeAttribute('style'));

  capas.classList.add('lista');
  if (!window.Motion || reduceMotion.matches) return;
  // Entrada: sube una sola pieza y después se abre en tres.
  const { animate } = window.Motion;
  apertura = 0.08;
  capas.style.setProperty('--g', apertura);
  animate(capas, { opacity: [0, 1], y: [120, 0] }, { duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] });
  animate(0.08, 1, {
    type: 'spring',
    stiffness: 46,
    damping: 13,
    delay: 0.85,
    onUpdate: (valor) => {
      apertura = valor;
      pedir();
    },
  });
})();
