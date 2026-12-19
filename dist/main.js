'use strict';

const $ = (query, root = document) => root.querySelector(query);
const $$ = (query, root = document) => [...root.querySelectorAll(query)];
const mast = $('.mast');
const menu = $('.menu-button');
const small = matchMedia('(max-width: 760px)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
menu.hidden = false;

function setMenu(open) {
  mast.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menu.addEventListener('click', () => setMenu(!mast.classList.contains('open')));
mast.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
for (const type of ['pointerdown', 'focusin']) {
  document.addEventListener(type, (event) => {
    if (mast.classList.contains('open') && !mast.contains(event.target)) setMenu(false);
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mast.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
small.addEventListener('change', () => setMenu(false));

const copy = $('.copy');
const email = $('.email a');
const copyStatus = $('.copy-status');
let clearStatus;
copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(clearStatus);
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyStatus.textContent = 'Correo copiado';
  } catch {
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.selectAllChildren(email);
    copyStatus.textContent = 'Dirección seleccionada. Usa la opción Copiar.';
  }
  clearStatus = setTimeout(() => {
    copyStatus.textContent = '';
  }, 3500);
});

// Recorrido local con datos de ejemplo. No se cargan archivos ni se envían pedidos.
function startDemo() {
  const orders = [
    [
      { name: 'Teclado', sku: 'TEC-04', quantity: 8, stock: 10 },
      { name: 'Monitor', sku: 'MON-27', quantity: 3, stock: 6 },
    ],
    [
      { name: 'Ratón', sku: 'RAT-02', quantity: 14, stock: 12 },
      { name: 'Auriculares', sku: 'AUD-08', quantity: 4, stock: 7 },
    ],
    [
      { name: 'Cámara', sku: 'CAM-01', quantity: 2, stock: 5 },
      { name: 'Portátil', sku: 'POR-15', quantity: 6, stock: 8 },
    ],
  ];
  const icons = {
    Teclado: 'M2 6h20v12H2zM5 10h1m2 0h1m2 0h1m2 0h1m2 0h1M7 14h10',
    Monitor: 'M2 4h20v13H2zM12 17v3m-5 0h10',
    Ratón: 'M6 8a6 6 0 0 1 12 0v8a6 6 0 0 1-12 0ZM12 6v3',
    Auriculares: 'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v7H3zm14 0h4v7h-4z',
    Cámara: 'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    Portátil: 'M4 5h16v12H4zM2 19h20',
  };
  const picker = $('#document');
  let products = orders[0];
  const stages = [
    ['Orden de compra', 'Extrae los artículos del documento adjunto.', 'Extraer con IA', 'Cantidad'],
    [
      'Revisa los datos',
      'Ajusta las cantidades antes de consultar el almacén.',
      'Consultar inventario',
      'Cantidad',
    ],
    [
      'Inventario disponible',
      'Hay existencias suficientes. Confirma para reservarlas.',
      'Confirmar pedido',
      'Pedido / stock',
    ],
    [
      'Pedido confirmado',
      'Reserva simulada. Estas son las unidades restantes.',
      'Repetir ejemplo',
      'Stock final',
    ],
  ];
  const body = $('.demo-body');
  const rows = $('#items');
  const title = $('#demo-title');
  const message = $('#demo-message');
  const next = $('#advance');
  const back = $('#back');
  let quantities = products.map((p) => p.quantity);
  let stage = 0;
  let short = false;
  function quantityControl(product, i) {
    const control = document.createElement('div');
    control.className = 'quantity';
    const minus = document.createElement('button');
    const plus = document.createElement('button');
    const amount = document.createElement('output');
    amount.setAttribute('aria-label', 'Cantidad de ' + product.name);
    function update() {
      amount.value = quantities[i];
      minus.disabled = quantities[i] <= 1;
      plus.disabled = quantities[i] >= 99;
    }
    for (const [button, sign] of [
      [minus, -1],
      [plus, 1],
    ]) {
      button.type = 'button';
      button.textContent = sign === 1 ? '+' : '−';
      button.setAttribute(
        'aria-label',
        (sign === 1 ? 'Aumentar' : 'Reducir') + ' cantidad de ' + product.name,
      );
      button.addEventListener('click', () => {
        quantities[i] += sign;
        update();
      });
    }
    control.append(minus, amount, plus);
    update();
    return control;
  }
  // Las tres vistas de servicios reflejan el pedido elegido en la portada.
  // La extracción conserva el documento original aunque se edite el pedido.
  function syncExamples() {
    const id = 1048 + Number(picker.value);
    $('.dashboard .sample-row span').textContent = 'Pedido ' + id;
    $('.dashboard .sample-row b').textContent = short
      ? 'Sin stock suficiente'
      : ['Recibido', 'En revisión', 'Pendiente', 'Confirmado'][stage];
    const reserved = stage === 3 ? quantities[0] : 0;
    const first = products[0];
    $('.terminal code').lastChild.textContent = ' /inventario/' + first.sku;
    const fields = $$('.terminal pre span');
    fields[0].textContent = JSON.stringify(first.name);
    fields[1].textContent = first.stock - reserved;
    fields[2].textContent = reserved;
    $('.scan-doc span').textContent = 'Pedido-' + id + '.pdf';
    const units = [
      ['teclados', 'monitores'],
      ['ratones', 'auriculares'],
      ['cámaras', 'portátiles'],
    ];
    const phrases = $$('.scan-doc b');
    $$('.scanner .sample-row').forEach((row, i) => {
      const { sku, quantity } = products[i];
      $('span', row).textContent = sku;
      $('b', row).textContent = quantity + ' unidades';
      phrases[i].textContent = quantity + ' ' + units[Number(picker.value)][i];
    });
  }
  const entries = $$('.order');
  const bars = $('.chart-bars');
  for (let i = 0; i < 20; i++) bars.append(document.createElement('i'));
  function reportInventory() {
    const total = products.reduce(
      (count, p, i) => count + p.stock - (stage === 3 ? quantities[i] : 0),
      0,
    );
    $('.stock-count b').textContent = total;
    [...bars.children].forEach((bar, i) => {
      bar.classList.toggle('filled', i < total);
      bar.style.transitionDelay = i * 17 + 'ms';
    });
    entries.forEach((entry, i) =>
      entry.setAttribute('aria-pressed', String(i === Number(picker.value))),
    );
    $('.demo-note span').textContent = [
      'Elige un pedido y prueba la extracción.',
      'Cambia las cantidades para consultar otro escenario.',
      'La reserva solo afecta a esta demo.',
      'Explora el resultado en Servicios.',
    ][stage];
  }
  function render(focus = true) {
    short = stage === 2 && products.some((product, i) => quantities[i] > product.stock);
    syncExamples();
    reportInventory();
    const [heading, desc, action, column] = stages[stage];
    title.textContent = short ? 'Faltan existencias' : heading;
    message.textContent = short ? 'El pedido supera el stock. Reduce las cantidades.' : desc;
    $('#qty-label').textContent = column;
    picker.disabled = false;
    body.dataset.step = short ? 'error' : String(stage);
    $('#ejemplo').dataset.step = body.dataset.step;
    $('.file-name').hidden = stage !== 0;
    $('.file-name span').textContent = 'Pedido-' + (1048 + Number(picker.value)) + '.pdf';
    rows.replaceChildren();
    products.forEach((product, i) => {
      const row = rows.insertRow();
      const item = row.insertCell();
      const sku = document.createElement('small');
      sku.textContent = product.sku;
      const name = document.createElement('span');
      name.textContent = product.name;
      name.append(sku);
      const glyph = document.createElement('i');
      glyph.innerHTML =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
        icons[product.name] +
        '"/></svg>';
      item.append(glyph, name);
      const qty = row.insertCell();
      const n = quantities[i];
      if (stage === 1) qty.append(quantityControl(product, i));
      else if (stage === 2) {
        qty.textContent = n + ' / ' + product.stock;
        if (n > product.stock) qty.className = 'insufficient';
      } else qty.textContent = stage === 3 ? product.stock - n : n;
      if (stage === 2 || stage === 3) {
        const bar = document.createElement('div');
        bar.className = 'stock-level';
        const available = stage === 2 ? n : product.stock - n;
        bar.style.setProperty('--stock', Math.min(1, available / product.stock));
        qty.append(bar);
      }
    });
    next.textContent = short ? 'Ajustar cantidades' : action;
    back.hidden = stage === 0 || stage === 3 || short;
    $$('.demo-steps li').forEach((li, i) => {
      li.classList.toggle('current', i === stage);
      li.classList.toggle('done', i < stage);
      if (i === stage) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    if (focus) {
      title.focus({ preventScroll: true });
      body.classList.remove('changing');
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('changing')));
      if (title.getBoundingClientRect().top < mast.offsetHeight && !body.closest('dialog')) {
        body.scrollIntoView({ block: 'start' });
      }
    }
  }
  function reset() {
    stage = 0;
    products = orders[Number(picker.value)];
    quantities = products.map((p) => p.quantity);
    render(false);
  }
  entries.forEach((entry, i) =>
    entry.addEventListener('click', () => {
      if (Number(picker.value) === i) return;
      picker.value = i;
      reset();
    }),
  );
  picker.addEventListener('change', reset);
  $('.reset-demo').addEventListener('click', reset);
  function advance() {
    stage = short ? 1 : (stage + 1) % stages.length;
    if (stage === 0) quantities = products.map((p) => p.quantity);
    render();
  }
  next.addEventListener('click', () => {
    if (stage !== 0 || reduceMotion.matches) return advance();
    next.disabled = true;
    picker.disabled = true;
    $('.reset-demo').disabled = true;
    entries.forEach((entry) => (entry.disabled = true));
    body.classList.add('extracting');
    next.textContent = 'Leyendo PDF…';
    setTimeout(() => {
      next.disabled = false;
      $('.reset-demo').disabled = false;
      entries.forEach((entry) => (entry.disabled = false));
      body.classList.remove('extracting');
      advance();
    }, 850);
  });
  back.addEventListener('click', () => {
    stage -= 1;
    render();
  });
  $('#ejemplo').hidden = false;
  $('.demo-link').hidden = false;
  $('.nav-demo').hidden = false;
  render(false);
}
startDemo();

// Se conserva el nodo de la demo al ampliarlo para no reiniciar el pedido.
const demo = $('#ejemplo');
const modal = $('.theater');
const expand = $('.expand-demo');
let savedY = 0;
function setExpandLabel(active) {
  expand.title = active ? 'Cerrar vista ampliada' : 'Ampliar demo';
  expand.setAttribute('aria-label', expand.title);
}
expand.addEventListener('click', () => {
  if (modal.open) return modal.close();
  savedY = scrollY;
  demo.parentElement.style.setProperty('--space', demo.offsetHeight + 'px');
  modal.append(demo);
  setExpandLabel(true);
  modal.showModal();
  expand.focus({ preventScroll: true });
});
modal.addEventListener('close', () => {
  modal.before(demo);
  demo.parentElement.style.removeProperty('--space');
  setExpandLabel(false);
  window.scrollTo({ top: savedY, behavior: 'instant' });
  expand.focus({ preventScroll: true });
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

const brief = $('.brief');
brief.hidden = false;
brief.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!$('#summary').value.trim()) {
    $('#summary').value = '';
    $('#summary').reportValidity();
    return;
  }
  const subject = encodeURIComponent('Proyecto con AlmaTech · ' + $('#type').value);
  const message = encodeURIComponent($('#summary').value.trim());
  location.href = 'mailto:' + email.textContent + '?subject=' + subject + '&body=' + message;
});

const services = $('#servicios');
const showcase = $('.showcase');
const choices = $$('.choose');
const panels = $$('.sample-panel');
const sticky = matchMedia(
  '(min-width: 961px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)',
);
let activeService = -1,
  lastScrollStep = -1;
function showService(index) {
  if (index === activeService) return;
  activeService = index;
  showcase.dataset.layer = index;
  choices.forEach((button, i) => {
    const chosen = i === index;
    button.setAttribute('aria-expanded', String(chosen));
    const article = button.closest('.service');
    article.classList.toggle('selected', chosen);
    $('.detail', article).inert = !chosen;
    panels[i].hidden = !chosen;
  });
}
choices.forEach((button, i) =>
  button.addEventListener('click', () => {
    showService(i);
    if (small.matches) $('.service-list').scrollIntoView({ block: 'start' });
  }),
);
showService(0);

const phases = $$('.phase');
const indicators = $$('.rail button');
let phaseIndex = 0;
$('.rail').hidden = $('.phase-controls').hidden = false;
function choosePhase(index) {
  phaseIndex = (index + phases.length) % phases.length;
  phases.forEach((phase, i) => {
    phase.hidden = i !== phaseIndex;
    indicators[i].setAttribute('aria-pressed', String(!phase.hidden));
  });
}
indicators.forEach((button, i) => button.addEventListener('click', () => choosePhase(i)));
$('.prev').addEventListener('click', () => choosePhase(phaseIndex - 1));
$('.next').addEventListener('click', () => choosePhase(phaseIndex + 1));
choosePhase(0);

const hero = $('.hero'),
  intro = $('.intro'),
  contact = $('#contacto');
const sections = $$('nav a, .nav-contact').map((link) => ({ link, target: $(link.hash) }));
const clamp = (n) => Math.min(1, Math.max(0, n));
let pending = false;
function paint() {
  pending = false;
  const h = innerHeight,
    y = Math.max(0, scrollY);
  const read = clamp(y / Math.max(1, document.documentElement.scrollHeight - h));
  const active = sections.filter(({ target }) => target.getBoundingClientRect().top <= h * 0.38).at(-1);
  const stage = services.getBoundingClientRect();
  const space = stage.height - showcase.offsetHeight;
  const progress = clamp((mast.offsetHeight - stage.top) / Math.max(1, space));
  const end = contact.getBoundingClientRect();
  const offset = intro.offsetHeight;
  const ease = 1 - clamp(y / Math.max(1, offset * 0.78));
  mast.classList.toggle('scrolled', y > 28);
  mast.style.setProperty('--read', read.toFixed(4));
  for (const { link } of sections) {
    const on = link === (read >= 0.999 ? sections.at(-1).link : active?.link);
    if (on && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    else if (!on) link.removeAttribute('aria-current');
  }
  if (sticky.matches && stage.bottom > 0 && stage.top < h) {
    const i = Math.min(2, Math.floor(progress * 3));
    if (i !== lastScrollStep) {
      if (lastScrollStep !== -1) showService(i);
      lastScrollStep = i;
    }
    showcase.style.setProperty('--scan', progress);
  }
  if (reduceMotion.matches) return;
  if (y < offset + h) {
    hero.style.setProperty('--drift', Math.min(y, offset) * 0.24 + 'px');
    hero.style.setProperty('--lag', Math.min(y, offset) * 0.08 + 'px');
    hero.style.setProperty('--visibility', clamp((0.68 - y / offset) * 4));
    hero.style.setProperty('--tilt', ease * (small.matches ? 0 : 9) + 'deg');
    hero.style.setProperty('--scale', 1 - ease * (small.matches ? 0.018 : 0.055));
  }
  if (stage.top < h && stage.bottom > 0) {
    const travel = clamp((h - stage.top) / (h + stage.height)) - 0.5;
    showcase.style.setProperty('--float', travel * 86 + 'px');
  }
  if (end.top < h) contact.style.setProperty('--shift', Math.max(0, end.top) * -0.24 + 'px');
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(paint);
  }
}
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
window.addEventListener('pageshow', schedule);
new ResizeObserver(schedule).observe(document.body);
reduceMotion.addEventListener('change', () => {
  for (const node of [hero, showcase, contact]) node.removeAttribute('style');
  schedule();
});
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.remove('pending');
          watch.unobserve(entry.target);
        }
    },
    { rootMargin: '0px 0px -4% 0px' },
  );
  for (const el of $$('.reveal')) {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('pending');
      watch.observe(el);
    }
  }
}
paint();
