// Aplicación web de Google Apps Script para la web estática de Almates.
// Ejecutar instalar() una vez desde la cuenta de la empresa. Nunca se publica la hoja.
const BUZON = 'almatech@tecalmates.com';
const PRIVACIDAD = '2026-12-22';
const TIPOS = ['una aplicación a medida', 'una integración entre sistemas', 'una automatización con IA',
  'soporte para un sistema', 'otro tipo de proyecto'];
const PROGRAMAS = ['correo', 'Excel', 'WhatsApp', 'una tienda online', 'un ERP', 'un programa propio'];
const CABECERA = ['ID', 'Recibida', 'Correo', 'Etapa', 'Nombre', 'Empresa', 'Teléfono', 'Proyecto',
  'Descripción', 'Programas', 'Idioma', 'Privacidad aceptada', 'Último contacto', 'Próxima acción',
  'Responsable', 'Aviso al equipo', 'Confirmación', 'Huella'];
const ETAPAS = ['Nueva', 'Contactada', 'Reunión', 'Propuesta', 'Ganada', 'Perdida'];
const HOJA = 'Oportunidades';
const CLAVE = 'ALMATES_SHEET_ID';

function instalar() {
  if (Session.getEffectiveUser().getEmail().toLowerCase() !== BUZON) {
    throw new Error('Configura el proyecto desde la cuenta ' + BUZON);
  }
  const propiedades = PropertiesService.getScriptProperties();
  if (!propiedades.getProperty(CLAVE)) {
    const libro = SpreadsheetApp.create('Almates - Oportunidades comerciales');
    const hoja = libro.getSheets()[0].setName(HOJA);
    const cabecera = hoja.getRange(1, 1, 1, CABECERA.length);
    cabecera.setValues([CABECERA]).setBackground('#0B1D39').setFontColor('#FFFFFF').setFontWeight('bold');
    hoja.setFrozenRows(1);
    hoja.setRowHeight(1, 34);
    hoja.setColumnWidths(1, CABECERA.length, 160);
    hoja.setColumnWidth(1, 105);
    hoja.setColumnWidth(3, 240);
    hoja.setColumnWidth(8, 226);
    hoja.setColumnWidth(9, 380);
    hoja.setColumnWidth(14, 220);
    hoja.getRange('D2:D').setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(ETAPAS, true).setAllowInvalid(false).build());
    hoja.getRange('B2:B').setNumberFormat('yyyy-mm-dd hh:mm');
    hoja.getRange('M2:M').setNumberFormat('yyyy-mm-dd');
    hoja.getRange('G2:G').setNumberFormat('@');
    hoja.getRange('L2:L').setNumberFormat('@');
    hoja.hideColumns(CABECERA.length);
    propiedades.setProperty(CLAVE, libro.getId());
  }
  const hoja = hoja_();
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'procesarPendientes')) {
    ScriptApp.newTrigger('procesarPendientes').timeBased().everyMinutes(15).create();
  }
  console.log(hoja.getParent().getUrl());
}

function hoja_() {
  const clave = PropertiesService.getScriptProperties().getProperty(CLAVE);
  if (!clave) throw new Error('Falta ejecutar instalar().');
  const hoja = SpreadsheetApp.openById(clave).getSheetByName(HOJA);
  if (!hoja || hoja.getRange(1, 1, 1, CABECERA.length).getValues()[0].join('|') !== CABECERA.join('|')) {
    throw new Error('Comprueba la hoja y el orden de las columnas.');
  }
  return hoja;
}

function correoValido_(s) {
  if (typeof s !== 'string' || s.length > 120 || s.includes('..')) return false;
  const partes = s.split('@');
  return partes.length === 2 && partes[0].length <= 64 &&
    /^[a-z0-9_][a-z0-9_+.'%-]*$/i.test(partes[0]) && !partes[0].endsWith('.') &&
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(partes[1]);
}

function validar_(d) {
  if (!d || d.web !== '' || d.acepta !== true || !['es', 'en'].includes(d.idioma) ||
      typeof d.id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(d.id) ||
      !TIPOS.includes(d.tipo) || !Array.isArray(d.programas) || d.programas.length > PROGRAMAS.length ||
      new Set(d.programas).size !== d.programas.length || !d.programas.every(p => PROGRAMAS.includes(p))) return null;
  for (const campo of ['nombre', 'correo', 'empresa', 'telefono', 'tarea']) {
    const v = d[campo];
    if (typeof v !== 'string' || v.length > (campo === 'tarea' ? 1000 : 120) ||
        /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(v) || (campo !== 'tarea' && /[\r\n\t]/.test(v))) return null;
  }
  const correo = d.correo.trim().toLowerCase();
  if (!correoValido_(correo) || !d.nombre.trim() || !d.tarea.trim()) return null;
  return { correo, nombre: d.nombre.trim(), empresa: d.empresa.trim(), telefono: d.telefono.trim(),
    tipo: d.tipo, tarea: d.tarea.trim(), programas: d.programas.join(', '), idioma: d.idioma, privacidad: d.privacidad };
}

// Forzar texto literal incluso si una celda comienza con una fórmula o un prefijo telefónico.
function literal_(texto) {
  return /^[=+@'-]/.test(texto) ? "'" + texto : texto;
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const error = codigo => respuesta_({ ok: false, error: codigo });
  if (!e || !e.postData || e.contentLength > 16384 || !/^text\/plain(?:;|$)/i.test(e.postData.type)) return error('datos');
  let datos;
  try { datos = JSON.parse(e.postData.contents); } catch (_) { return error('datos'); }
  const d = validar_(datos);
  if (!d) return error('datos');
  if (d.privacidad !== PRIVACIDAD) return error('version');
  const id = datos.id;
  const recibo = { ok: true, id };
  const candado = LockService.getScriptLock();
  if (!candado.tryLock(5000)) return error('ocupado');
  try {
    const hoja = hoja_();
    const ahora = new Date();
    const huella = Utilities.base64EncodeWebSafe(Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256, JSON.stringify(d), Utilities.Charset.UTF_8));
    const fila = hoja.getLastRow() + 1;
    const registros = fila > 2 ? hoja.getRange(2, 1, fila - 2, 3).getValues() : [];
    const anterior = registros.findIndex(r => r[0] === id);
    if (anterior >= 0) {
      return hoja.getRange(anterior + 2, CABECERA.length).getValue() === huella
        ? respuesta_(recibo) : error('datos');
    }
    const hora = registros.filter(r => ahora - r[1] < 3600000);
    if (hora.length >= 40 || hora.filter(r => ahora - r[1] < 60000).length >= 6 ||
        hora.filter(r => r[2] === d.correo).length >= 3 ||
        registros.filter(r => ahora - r[1] < 86400000).length >= 200) return error('limite');
    const valores = [id, ahora, d.correo, 'Nueva', literal_(d.nombre), literal_(d.empresa),
      literal_(d.telefono), d.tipo, literal_(d.tarea), d.programas, d.idioma, PRIVACIDAD,
      ahora, 'Responder consulta', '', 'Pendiente', 'Pendiente', huella];
    if (fila > hoja.getMaxRows()) hoja.insertRowsAfter(hoja.getMaxRows(), 100);
    hoja.getRange(fila, 1, 1, valores.length).setValues([valores]);
    SpreadsheetApp.flush();
    // Una vez guardada la oportunidad, los avisos pendientes los recupera el activador.
    try { notificar_(hoja, fila); } catch (_) { console.warn('Avisos en espera de revisión.'); }
    return respuesta_(recibo);
  } catch (_) {
    return error('servidor');
  } finally {
    candado.releaseLock();
  }
}

function mensajes_(r) {
  const ref = r[0].slice(0, 8).toUpperCase();
  const en = r[10] === 'en';
  const equipo = [
    'Nueva consulta ' + ref + ' desde tecalmates.com', '',
    'Nombre: ' + r[4], 'Correo: ' + r[2], 'Empresa: ' + (r[5] || 'Sin indicar'),
    'Teléfono: ' + (r[6] || 'Sin indicar'), 'Idioma: ' + r[10],
    'Proyecto: ' + r[7], 'Programas: ' + (r[9] || 'Sin indicar'), '', r[8]
  ].join('\n');
  // La confirmación nunca reproduce el mensaje, enlaces o nombres escritos por un visitante.
  const cliente = en
    ? 'We received your request. Our team will review it and reply to this email address.\n\nReference: ' + ref +
      '\nReply to this email if you would like to add anything.\n\nAlmates\nhttps://www.tecalmates.com/'
    : 'Recibimos tu consulta. Nuestro equipo la revisará y te responderá a esta dirección.\n\nReferencia: ' + ref +
      '\nSi quieres añadir algo, responde a este correo.\n\nAlmates\nhttps://www.tecalmates.com/es/';
  return [
    { to: BUZON, replyTo: r[2], name: 'Almates', subject: 'Nueva oportunidad web ' + ref, body: equipo },
    { to: r[2], replyTo: BUZON, name: 'Almates', subject: en ? 'Almates received your request' : 'Almates recibió tu consulta', body: cliente },
  ];
}

const INTENTOS = ['Pendiente', 'Reintentar 1', 'Reintentar 2', 'Revisar'];

function notificar_(hoja, fila) {
  const r = hoja.getRange(fila, 1, 1, CABECERA.length).getValues()[0];
  if (!correoValido_(r[2])) return;
  const mensajes = mensajes_(r);
  for (let i = 0; i < mensajes.length; i++) {
    const n = INTENTOS.indexOf(r[15 + i]);
    if (n < 0 || n >= 3 || MailApp.getRemainingDailyQuota() < 1) continue;
    const estado = hoja.getRange(fila, 16 + i);
    // Si Google interrumpe la ejecución después del envío, dejar una señal para revisión manual.
    estado.setValue('Enviando');
    SpreadsheetApp.flush();
    let resultado;
    try {
      MailApp.sendEmail(mensajes[i]);
      resultado = 'Enviado';
    } catch (_) {
      resultado = INTENTOS[n + 1];
    }
    estado.setValue(resultado);
    SpreadsheetApp.flush();
  }
}

function procesarPendientes() {
  const candado = LockService.getScriptLock();
  if (!candado.tryLock(1000)) return;
  try {
    const hoja = hoja_();
    const n = hoja.getLastRow() - 1;
    if (n < 1) return;
    const estados = hoja.getRange(2, 16, n, 2).getValues();
    let atendidas = 0;
    for (let i = 0; i < estados.length && atendidas < 5; i++) {
      if (!estados[i].some(v => INTENTOS.slice(0, 3).includes(v))) continue;
      notificar_(hoja, i + 2);
      atendidas++;
    }
  } finally {
    candado.releaseLock();
  }
}
