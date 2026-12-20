'use strict';

// Menú, correo y formulario. Usa los atajos $, $$ y mast definidos en demo.js.
const menu = $('.menu-button');
const compact = matchMedia('(max-width: 960px)');
document.documentElement.classList.add('js');
menu.hidden = false;

function setMenu(open) {
  mast.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menu.addEventListener('click', () => setMenu(!mast.classList.contains('open')));
mast.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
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
compact.addEventListener('change', () => setMenu(false));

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

// El borrador se redacta con las respuestas. La página no envía nada.
const brief = $('.brief');
const summary = $('#summary');
const note = $('.carta-nota');
const noteText = note.textContent;
brief.hidden = false;

function draft() {
  const type = $('[name="tipo"]:checked').value;
  const tools = $$('[name="programa"]:checked').map((input) => input.value);
  return {
    type,
    subject: 'Proyecto con Almates: ' + type,
    task: summary.value.trim(),
    tools: tools.length
      ? 'Hoy trabajamos con ' + new Intl.ListFormat('es', { type: 'conjunction' }).format(tools) + '.'
      : '',
  };
}
function showDraft() {
  const { type, subject, task, tools } = draft();
  $('#carta-asunto').textContent = subject;
  $('#carta-tipo').textContent = type;
  $('#carta-tarea').textContent = task || 'Aquí aparecerá la tarea que describas.';
  $('#carta-tarea').classList.toggle('vacio', !task);
  $('#carta-programas').textContent = tools;
  $('#carta-programas').hidden = !tools;
}
function bodyText() {
  const { type, task, tools } = draft();
  return ['Hola, Almates:', 'Queremos construir ' + type + '.', task, tools].filter(Boolean);
}
function validTask() {
  if (summary.value.trim()) return true;
  summary.value = '';
  summary.reportValidity();
  return false;
}
brief.addEventListener('input', showDraft);
brief.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validTask()) return;
  const subject = encodeURIComponent(draft().subject);
  const message = encodeURIComponent(bodyText().join('\r\n\r\n'));
  location.href = 'mailto:' + email.textContent + '?subject=' + subject + '&body=' + message;
});
let clearNote;
$('.copiar-carta').addEventListener('click', async () => {
  if (!validTask()) return;
  clearTimeout(clearNote);
  try {
    await navigator.clipboard.writeText(bodyText().join('\n\n'));
    note.textContent = 'Texto copiado. Pégalo en un correo para ' + email.textContent + '.';
  } catch {
    getSelection().selectAllChildren($('.carta-texto'));
    note.textContent = 'Texto seleccionado. Usa la opción Copiar.';
  }
  clearNote = setTimeout(() => {
    note.textContent = noteText;
  }, 6000);
});
showDraft();

// Los casos se leen seguidos sin JavaScript. Aquí el índice pasa a ser un grupo de pestañas.
const caseList = $('.casos-lista');
const caseTabs = $$('a', caseList);
const cases = caseTabs.map((tab) => $(tab.hash));
function openCase(index, animate = true) {
  caseTabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    cases[i].hidden = i !== index;
    cases[i].classList.toggle('entra-caso', animate && i === index && !reduceMotion.matches);
  });
  const tab = caseTabs[index];
  caseList.scrollTo({ left: tab.offsetLeft - (caseList.clientWidth - tab.offsetWidth) / 2 });
  // Si ya se había bajado por el caso anterior, el nuevo se muestra desde el principio.
  if (animate && cases[index].getBoundingClientRect().top < mast.offsetHeight) cases[index].scrollIntoView();
}
caseList.setAttribute('role', 'tablist');
caseList.setAttribute('aria-label', 'Tipos de sistema');
caseTabs.forEach((tab, i) => {
  tab.setAttribute('role', 'tab');
  tab.id = 'pestana-' + cases[i].id;
  tab.setAttribute('aria-controls', cases[i].id);
  cases[i].setAttribute('role', 'tabpanel');
  cases[i].setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', (event) => {
    event.preventDefault();
    openCase(i);
  });
});
caseList.addEventListener('keydown', (event) => {
  const current = caseTabs.indexOf(event.target);
  const last = caseTabs.length - 1;
  const next = {
    ArrowDown: current === last ? 0 : current + 1,
    ArrowRight: current === last ? 0 : current + 1,
    ArrowUp: current === 0 ? last : current - 1,
    ArrowLeft: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  }[event.key];
  if (event.key === ' ') event.preventDefault();
  if (next === undefined) return;
  event.preventDefault();
  openCase(next);
  caseTabs[next].focus({ preventScroll: true });
});
openCase(Math.max(0, caseTabs.findIndex((tab) => tab.hash === location.hash)), false);

// «Necesito algo parecido» deja marcado el tipo de proyecto en el formulario.
$$('[data-tipo]').forEach((link) =>
  link.addEventListener('click', () => {
    $$('[name="tipo"]').find((input) => input.value === link.dataset.tipo).checked = true;
    showDraft();
  }),
);
