'use strict';

// Los textos de los scripts se escriben en español con t('…'). Las páginas en inglés cargan antes en.js,
// que generar.py crea a partir de paginas/ingles.txt. {0}, {1}… se cambian por los valores.
const t = (texto, ...valores) => (window.EN?.[texto] ?? texto).replace(/\{(\d)\}/g, (_, i) => valores[i]);

// Cabecera de todas las páginas: menú del móvil y desplegable de Servicios. No depende de otros archivos.
(() => {
  const mast = document.querySelector('.mast');
  const menu = mast.querySelector('.menu-button');
  const group = mast.querySelector('.nav-grupo');
  const trigger = mast.querySelector('.nav-boton');
  const compact = matchMedia('(max-width: 960px)');
  let timer;
  let byMouse = false;

  document.documentElement.classList.add('js');
  menu.hidden = false;

  function setMenu(open) {
    mast.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? t('Cerrar menú') : t('Abrir menú'));
  }
  function setPanel(open) {
    clearTimeout(timer);
    byMouse = false;
    mast.classList.toggle('desplegado', open);
    trigger.setAttribute('aria-expanded', String(open));
  }
  const isOpen = () => mast.classList.contains('desplegado');
  function later(open, wait) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (open === isOpen()) return;
      setPanel(open);
      byMouse = open;
    }, wait);
  }

  menu.addEventListener('click', () => {
    setPanel(false);
    setMenu(!mast.classList.contains('open'));
  });

  // Con ratón se abre al pasar por encima. La espera deja cruzar la cabecera sin que parpadee.
  mast.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse' || compact.matches) return;
    if (group.contains(event.target)) later(true, isOpen() ? 0 : 90);
    else if (event.target.closest('a')) later(false, 160);
  });
  mast.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !compact.matches) later(false, 260);
  });
  trigger.addEventListener('click', () => {
    // Si ya lo abrió el ratón, el primer clic lo deja abierto.
    if (isOpen() && byMouse) byMouse = false;
    else setPanel(!isOpen());
  });

  mast.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    setPanel(false);
    setMenu(false);
  });
  for (const type of ['pointerdown', 'focusin']) {
    document.addEventListener(type, (event) => {
      if (!mast.contains(event.target)) setMenu(false);
      if (!group.contains(event.target) && !(compact.matches && mast.contains(event.target))) setPanel(false);
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isOpen()) {
      setPanel(false);
      trigger.focus();
    } else if (mast.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  // Al cambiar de idioma se conserva el apartado en el que se estaba.
  document.querySelectorAll('[data-idioma]').forEach((link) =>
    link.addEventListener('click', () => (link.hash = location.hash)),
  );
  compact.addEventListener('change', () => {
    setPanel(false);
    setMenu(false);
  });
})();
