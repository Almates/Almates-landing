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
    [
      'Orden de compra',
      'Simula cómo la IA lee un pedido recibido por correo.',
      'Extraer con IA',
      'Cantidad',
    ],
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
  function render(focus = true) {
    short = stage === 2 && products.some((product, i) => quantities[i] > product.stock);
    syncExamples();
    const [heading, desc, action, column] = stages[stage];
    title.textContent = short ? 'Faltan existencias' : heading;
    message.textContent = short ? 'El pedido supera el stock. Reduce las cantidades.' : desc;
    $('#qty-label').textContent = column;
    picker.disabled = stage !== 0;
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
      li.classList.toggle('current', i === Math.min(stage, 2));
      li.classList.toggle('done', i < stage);
      if (i === Math.min(stage, 2)) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    if (focus) {
      title.focus({ preventScroll: true });
      body.classList.remove('changing');
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('changing')));
      if (title.getBoundingClientRect().top < mast.offsetHeight) {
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
    body.classList.add('extracting');
    next.textContent = 'Leyendo PDF…';
    setTimeout(() => {
      next.disabled = false;
      $('.reset-demo').disabled = false;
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
  render(false);
}
startDemo();

// La página conserva el desplazamiento nativo. Cada cuadro empieza por leer
// la geometría y aplica los estilos al final, solo a las escenas visibles.
const hero = $('.hero');
const stack = $('.stack');
const sample = $('.sample');
const serviceList = $$('.service');
const panels = $$('.sample-panel');
const meter = $$('.step-meter span');
const phaseList = $$('.timeline li');
let lockedAt = null;
let selectedIndex = -1;
function showService(index, force = false) {
  if (index === selectedIndex && !force) return;
  selectedIndex = index;
  serviceList.forEach((article, i) => {
    const current = i === index;
    const control = $('button', article);
    control.removeAttribute(small.matches ? 'aria-pressed' : 'aria-expanded');
    control.setAttribute(small.matches ? 'aria-expanded' : 'aria-pressed', String(current));
    article.classList.toggle('selected', current);
    panels[i].hidden = !current;
  });
  stack.hidden = index < 0;
  if (small.matches && index >= 0) serviceList[index].after(stack);
  else if (stack.parentElement !== $('#servicios')) $('.service-list').before(stack);
}
serviceList.forEach((article, i) => {
  $('.choose', article).addEventListener('click', () => {
    lockedAt = scrollY;
    showService(small.matches && selectedIndex === i ? -1 : i);
    if (small.matches && selectedIndex >= 0) article.scrollIntoView({ block: 'start' });
  });
});
small.addEventListener('change', () => showService(Math.max(0, selectedIndex), true));
showService(0);
const timeline = $('.timeline');
const stripes = $$('.contact-art i');
const contact = $('#contacto');
const sections = $$('nav a').map((link) => ({ link, target: $(link.hash) }));
const clamp = (n) => Math.min(1, Math.max(0, n));
const visible = (box, h) => box.bottom > 0 && box.top < h;
let pending = false;
function paint() {
  pending = false;
  const h = innerHeight;
  const y = Math.max(0, scrollY);
  const range = document.documentElement.scrollHeight - h;
  const read = clamp(y / Math.max(1, range));
  const active = sections.filter(({ target }) => target.getBoundingClientRect().top <= h * 0.38).at(-1);
  const cover = hero.getBoundingClientRect();
  const tower = stack.getBoundingClientRect();
  const rowIndex = serviceList.findLastIndex((el) => el.getBoundingClientRect().top <= h * 0.5);
  const stepIndex = Math.max(
    0,
    phaseList.findLastIndex((el) => el.getBoundingClientRect().top <= h * 0.44),
  );
  const steps = timeline.getBoundingClientRect();
  const end = contact.getBoundingClientRect();
  mast.classList.toggle('scrolled', y > 28);
  mast.style.setProperty('--read', read.toFixed(4));
  for (const { link } of sections) {
    const selected = link === (read >= 0.999 ? sections.at(-1).link : active?.link);
    if (selected && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    else if (!selected && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
  }
  if (lockedAt !== null && Math.abs(lockedAt - y) > 110) lockedAt = null;
  if (!small.matches && lockedAt === null && visible(tower, h)) showService(Math.max(0, rowIndex));
  meter.forEach((node, i) => {
    node.classList.toggle('seen', i < stepIndex);
    node.classList.toggle('current', i === stepIndex);
    phaseList[i].classList.toggle('active', i === stepIndex);
  });
  if (reduceMotion.matches) return;
  if (visible(cover, h)) {
    hero.style.setProperty('--hero-y', y * (small.matches ? 0 : 0.19) + 'px');

    hero.style.setProperty('--copy-y', y * (small.matches ? 0 : 0.055) + 'px');
  }
  if (visible(tower, h)) {
    const t = clamp((h - tower.top) / (h + tower.height)) - 0.5;
    sample.style.setProperty('--turn', -t * 14 + 'deg');
    sample.style.setProperty('--travel', -t * 36 + 'px');
  }
  if (visible(steps, h))
    timeline.style.setProperty('--line', clamp((h * 0.77 - steps.top) / steps.height));
  if (visible(end, h)) {
    const t = clamp((h - end.top) / Math.min(h, end.height));
    stripes.forEach((stripe, i) =>
      stripe.style.setProperty('--stripe', (1 - t) * (58 + i * 18) - 12 + '%'),
    );
  }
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
  for (const node of [hero, sample, timeline, ...stripes]) node.removeAttribute('style');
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
