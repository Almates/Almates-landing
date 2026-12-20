'use strict';

// Correo y formulario. Usa los atajos $, $$ y mast definidos en demo.js.
const copy = $('.copy');
const email = $('.email a');
const copyStatus = $('.copy-status');
let clearStatus;
copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(clearStatus);
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyStatus.textContent = t('Correo copiado');
  } catch {
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.selectAllChildren(email);
    copyStatus.textContent = t('Dirección seleccionada. Usa la opción Copiar.');
  }
  clearStatus = setTimeout(() => {
    copyStatus.textContent = '';
  }, 3500);
});

// Dirección que recibe el formulario por POST, en JSON:
// { idioma, tipo, tarea, programas: [], nombre, correo, empresa, telefono, privacidad }
// idioma es 'en' o 'es'. tipo y programas llegan siempre en español, en los dos idiomas.
// privacidad es la fecha de la versión de la política que aceptó el visitante.
// Cualquier respuesta 2xx cuenta como recibida. Mientras esté vacía no se envía nada y el cuadro lo dice.
const ENVIO = '';

const brief = $('.brief');
const summary = $('#summary');
const note = $('.brief-nota');
const noteText = note.textContent;
const send = $('.cta', brief);
const received = $('.recibido');
const types = $$('[name="tipo"]', brief);
const tools = $$('[name="programa"]', brief);
const hints = {
  'una aplicación a medida': t('Los pedidos llegan por correo y los copiamos a mano en…'),
  'una integración entre sistemas': t('Los datos del CRM no llegan a facturación, así que cada viernes…'),
  'una automatización con IA': t('Cada mañana alguien lee los correos, los clasifica y contesta…'),
  'soporte para un sistema': t('Tenemos una aplicación hecha hace unos años y necesitamos…'),
  'otro tipo de proyecto': t('Cuéntanos qué tienes hoy y qué te gustaría que pasara…'),
};
// Cada ejemplo rellena el cuadro entero: tipo de proyecto, texto y programas.
const examples = [
  {
    type: 'una automatización con IA',
    task: t('Los pedidos llegan por correo en PDF y los copiamos a mano en el ERP. Cada uno nos lleva unos minutos y a veces se cuela un error.'),
    tools: ['correo', 'un ERP'],
  },
  {
    type: 'una automatización con IA',
    task: t('Las reservas entran por WhatsApp y por correo. Las apuntamos en una hoja y contestamos una a una.'),
    tools: ['correo', 'Excel', 'WhatsApp'],
  },
  {
    type: 'una integración entre sistemas',
    task: t('La tienda online y el almacén no comparten existencias. Las cuadramos cada día en una hoja.'),
    tools: ['Excel', 'una tienda online'],
  },
];
const exampleBox = $('.ejemplos');
const exampleButtons = $$('button', exampleBox);
brief.hidden = false;
exampleBox.hidden = false;

function showNote(text, missing = false) {
  note.textContent = text;
  note.classList.toggle('falta', missing);
}
function refresh() {
  summary.placeholder = hints[types.find((input) => input.checked).value];
  // El cuadro crece con el texto también donde no existe field-sizing.
  if (!CSS.supports('field-sizing', 'content')) {
    summary.style.height = 'auto';
    summary.style.height = summary.scrollHeight + 'px';
  }
  const current = examples.findIndex(({ task }) => task === summary.value);
  exampleButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
  // Los ejemplos se apartan en cuanto alguien escribe lo suyo, para no borrárselo.
  exampleBox.hidden = current < 0 && summary.value.trim() !== '';
}
function chooseType(value) {
  types.find((input) => input.value === value).checked = true;
  refresh();
}
// Devuelve lo primero que falta, en el orden en que se lee el cuadro.
function problem() {
  const { nombre, correo, acepta } = brief.elements;
  if (!summary.value.trim()) return [summary, t('Cuéntanos la tarea, aunque sea en una frase.')];
  if (!nombre.value.trim()) return [nombre, t('Dinos cómo te llamas.')];
  if (!correo.value.trim()) return [correo, t('Necesitamos un correo para responderte.')];
  if (!correo.checkValidity()) return [correo, t('Revisa el correo: parece que falta algo.')];
  if (!acepta.checked) return [acepta, t('Marca la casilla de privacidad para poder responderte.')];
  return null;
}
function answers() {
  const text = (name) => brief.elements[name].value.trim();
  return {
    idioma: document.documentElement.lang,
    tipo: types.find((input) => input.checked).value,
    tarea: summary.value.trim(),
    programas: tools.filter((input) => input.checked).map((input) => input.value),
    nombre: text('nombre'),
    correo: text('correo'),
    empresa: text('empresa'),
    telefono: text('telefono'),
    privacidad: brief.elements.acepta.value,
  };
}
function setSending(sending) {
  send.disabled = sending;
  $('span', send).textContent = sending ? t('Enviando…') : t('Enviar a Almates');
}
function showReceived({ nombre, correo, tarea }) {
  $('h3', received).textContent = t('Recibido, {0}.', nombre);
  $('p', received).textContent = t('Lo leemos y te respondemos a {0}.', correo);
  $('blockquote', received).textContent = tarea;
  brief.hidden = true;
  exampleBox.hidden = true;
  received.hidden = false;
  received.focus({ preventScroll: true });
  if (received.getBoundingClientRect().top < mast.offsetHeight) $('#contact').scrollIntoView();
}
brief.addEventListener('input', (event) => {
  event.target.removeAttribute('aria-invalid');
  showNote(noteText);
  refresh();
});
// Todo el cuadro se comporta como una hoja: un clic en un hueco lleva al texto.
brief.addEventListener('click', (event) => {
  if (event.target === brief) summary.focus();
});
brief.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (send.disabled) return;
  $$('[aria-invalid]', brief).forEach((field) => field.removeAttribute('aria-invalid'));
  const missing = problem();
  if (missing) {
    missing[0].setAttribute('aria-invalid', 'true');
    missing[0].focus();
    showNote(missing[1], true);
    return;
  }
  if (!ENVIO) {
    showNote(t('El envío por la web aún no está activo. Escríbenos a {0}.', email.textContent), true);
    return;
  }
  const data = answers();
  setSending(true);
  showNote(t('Enviando tu mensaje…'));
  try {
    const response = await fetch(ENVIO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('Respuesta ' + response.status);
    showReceived(data);
    showNote(noteText);
  } catch {
    // Lo escrito se conserva para volver a intentarlo.
    showNote(t('No hemos podido enviarlo. Prueba otra vez o escríbenos a {0}.', email.textContent), true);
  } finally {
    setSending(false);
  }
});
$('button', received).addEventListener('click', () => {
  // Se vacía la tarea y se conservan los datos de contacto.
  summary.value = '';
  tools.forEach((input) => (input.checked = false));
  received.hidden = true;
  brief.hidden = false;
  refresh();
  summary.focus();
});
exampleButtons.forEach((button, i) =>
  button.addEventListener('click', () => {
    const example = examples[i];
    summary.value = example.task;
    tools.forEach((input) => (input.checked = example.tools.includes(input.value)));
    summary.removeAttribute('aria-invalid');
    chooseType(example.type);
    showNote(t('Cámbialo con tus palabras antes de enviarlo.'));
  }),
);
refresh();

// Las páginas de servicio enlazan con ?type=… y el formulario se abre con ese tipo marcado.
const asked = {
  software: 'una aplicación a medida',
  integration: 'una integración entre sistemas',
  ai: 'una automatización con IA',
  support: 'soporte para un sistema',
}[new URLSearchParams(location.search).get('type')];
if (asked) chooseType(asked);

// Los enlaces con data-tipo dejan marcado el tipo de proyecto en el formulario.
$$('[data-tipo]').forEach((link) =>
  link.addEventListener('click', () => {
    if (!received.hidden) $('button', received).click();
    chooseType(link.dataset.tipo);
  }),
);

encenderAurora($('.contact'), { desde: '.contact-cabeza', hasta: '.contact-cabeza', segundos: 46 });
