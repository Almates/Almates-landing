// HTML de correo para Google Apps Script. El paquete incluye la cabecera como imagen CID.
const SITIO_CORREO = 'https://www.tecalmates.com';
const FUENTE_CORREO = 'Arial, Helvetica, sans-serif';
const TABLA_CORREO = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

function textoHtml_(valor) {
  const entidades = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(valor).replace(/[&<>"']/g, c => entidades[c]).replace(/\r\n?|\n/g, '<br>');
}

function fechaCorreo_(fecha, en) {
  const [ano, mes, dia] = Utilities.formatDate(fecha, 'America/Chicago', 'yyyy-MM-dd').split('-').map(Number);
  const meses = en ? 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec' : 'ene feb mar abr may jun jul ago sep oct nov dic';
  const nombre = meses.split(' ')[mes - 1];
  return en ? nombre + ' ' + dia + ', ' + ano : dia + ' ' + nombre + ' ' + ano;
}

function accionCorreo_(url, texto, secundario) {
  return `<table ${TABLA_CORREO} width="100%" style="margin-top:26px"><tr>
    <td class="accion" valign="middle" style="width:1%;white-space:nowrap">
      <table ${TABLA_CORREO}><tr><td bgcolor="#174EDD" style="border-radius:9px;mso-padding-alt:15px 21px">
        <a href="${textoHtml_(url)}" style="display:inline-block;padding:15px 21px;font:700 15px/20px ${FUENTE_CORREO};color:#FFFFFF;text-decoration:none;white-space:nowrap">${texto}<span aria-hidden="true" style="padding-left:12px">&#8599;</span></a>
      </td></tr></table>
    </td>
    <td class="accion secundaria" valign="middle" style="padding-left:20px;font:14px/21px ${FUENTE_CORREO};color:#465B73">${secundario}</td>
  </tr></table>`;
}

function plantillaCorreo_(en, vistaPrevia, titulo, contenido, interno) {
  const web = SITIO_CORREO + (en ? '/' : '/es/');
  const enlace = 'color:#465B73;text-decoration:underline';
  const privacidad = en ? 'Privacy policy' : 'Privacidad';
  const pie = interno ? 'Uso interno' : `<a href="${web}${en ? 'privacy.html' : 'privacidad.html'}" style="${enlace}">${privacidad}</a>`;
  return `<!doctype html>
<html lang="${en ? 'en' : 'es'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting"><title>${titulo} · AlmaTech</title>
<style>
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
  table,td{mso-table-lspace:0;mso-table-rspace:0}
  @media screen and (max-width:540px){
    .exterior{padding:12px 8px!important}
    .contenido{padding:26px 20px 22px!important}
    .titulo{font-size:28px!important;line-height:33px!important;letter-spacing:-1px!important}
    .accion{display:block!important;width:100%!important;text-align:center!important}
    .accion table{width:100%!important}
    .secundaria{padding:12px 0 0!important}
    .dato{padding:15px 12px!important}
    .etiqueta{font-size:10px!important;letter-spacing:1px!important}
    .valor{font-size:15px!important}
    .contacto{display:block!important;width:auto!important;padding:0 0 5px!important}
    .detalle{padding:0 0 13px!important}
    .firma{font-size:13px!important}
  }
</style></head>
<body style="margin:0;padding:0;background-color:#F1F5FA;color:#0B1D39">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px">${vistaPrevia}${'&#847; &zwnj; '.repeat(25)}</div>
<table ${TABLA_CORREO} width="100%" bgcolor="#F1F5FA"><tr>
<td class="exterior" align="center" style="padding:32px 12px 24px">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table ${TABLA_CORREO} width="100%" bgcolor="#FFFFFF" style="max-width:640px;table-layout:fixed;border-radius:18px;box-shadow:0 5px 24px #0b1d390d">
<tr><td bgcolor="#0B1D39" style="border-radius:18px 18px 0 0">
<a href="${web}" style="text-decoration:none"><img src="cid:almatech" width="640" alt="AlmaTech" style="display:block;width:100%;max-width:640px;height:auto;border:0;border-radius:18px 18px 0 0;color:white;font:700 30px/64px ${FUENTE_CORREO}"></a>
</td></tr>
<tr><td class="contenido" style="padding:36px 42px 30px;font:16px/26px ${FUENTE_CORREO};color:#0B1D39;word-wrap:break-word;overflow-wrap:anywhere">
<h1 class="titulo" style="font:700 36px/42px ${FUENTE_CORREO};letter-spacing:-1.4px;margin:0;color:#0B1D39">${titulo}<span style="color:#174EDD">.</span></h1>
${contenido}
<table ${TABLA_CORREO} width="100%" style="margin-top:32px;border-top:1px solid #D8E2EF"><tr>
<td class="firma" style="padding-top:21px;font:700 15px/22px ${FUENTE_CORREO};color:#0B1D39">${interno ? 'AlmaTech' : en ? 'The AlmaTech team' : 'El equipo de AlmaTech'}</td>
<td align="right" class="firma" style="padding-top:21px;font:14px/22px ${FUENTE_CORREO}"><a style="text-decoration:none;color:#174EDD" href="${web}">tecalmates.com</a></td>
</tr></table>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
<div style="padding:20px 6px 4px;color:#536780;font:12px/20px ${FUENTE_CORREO}">ALMATECH LLC &nbsp;·&nbsp; Richmond, Texas &nbsp;·&nbsp; ${pie}</div>
</td></tr></table></body></html>`;
}

function fichaCorreo_(ref, fecha, en) {
  const etiqueta = 'font:700 11px/16px ' + FUENTE_CORREO + ';letter-spacing:1.4px;color:#506784;text-transform:uppercase';
  return `<table ${TABLA_CORREO} width="100%" bgcolor="#F1F6FF" style="margin-top:24px;border-radius:11px">
<tr><td class="dato" width="46%" style="padding:18px 22px">
<div class="etiqueta" style="${etiqueta}">${en ? 'Reference' : 'Referencia'}</div>
<div class="valor" style="padding-top:4px;color:#1446C8;font:700 19px/24px Consolas,'Courier New',monospace">#${ref}</div>
</td><td width="1" style="padding:17px 0"><div style="background:#CDDCF4;width:1px;height:42px;line-height:42px;font-size:1px">&nbsp;</div></td>
<td class="dato" style="padding:18px 22px">
<div class="etiqueta" style="${etiqueta}">${en ? 'Received' : 'Recibida el'}</div>
<div class="valor" style="padding-top:4px;color:#0B1D39;font:700 17px/24px ${FUENTE_CORREO}">${fecha}</div>
</td></tr></table>`;
}

// La confirmación no incluye nombres, enlaces ni textos libres aportados por el visitante.
function confirmacionCorreo_(ref, recibida, en) {
  const fecha = fechaCorreo_(recibida, en);
  const titulo = en ? 'We received your request' : 'Recibimos tu consulta';
  const descripcion = en
    ? 'Thanks for reaching out. Our team will review your message and reply to this email address.'
    : 'Gracias por escribirnos. Nuestro equipo revisará tu mensaje y te responderá a esta dirección de correo.';
  const asunto = (en ? 'AlmaTech received your request' : 'AlmaTech recibió tu consulta') + ' · ' + ref;
  const responder = 'mailto:' + BUZON + '?subject=' + encodeURIComponent('Re: ' + asunto);
  const accion = accionCorreo_(responder, en ? 'Add details' : 'Añadir detalles',
    en ? 'or reply directly to this email.' : 'o responde directamente a este correo.');
  const html = `<p style="margin:14px 0 0;font:17px/27px ${FUENTE_CORREO};color:#425874">${descripcion}</p>${fichaCorreo_(ref, fecha, en)}${accion}`;
  return {
    subject: asunto,
    body: [titulo + '.', descripcion, (en ? 'Reference' : 'Referencia') + ' #' + ref + ' · ' + fecha,
      en ? 'Reply to this email to add details.' : 'Para añadir detalles, responde a este correo.',
      (en ? 'The AlmaTech team' : 'El equipo de AlmaTech') + '\n' + SITIO_CORREO + (en ? '/' : '/es/')].join('\n\n'),
    htmlBody: plantillaCorreo_(en, descripcion, titulo, html, false),
  };
}

function avisoCorreo_(r, ref, urlHoja) {
  const nombre = String(r[4]);
  const proyecto = String(r[7]);
  const idioma = r[10] === 'en' ? 'Inglés' : 'Español';
  const datos = [['Nombre', nombre], ['Correo', r[2]], ['Empresa', r[5]], ['Teléfono', r[6]],
    ['Idioma', idioma], ['Programas', r[9]]].filter(par => par[1]);
  const filas = datos.map(([k,v]) => `<tr>
    <td class="contacto" width="112" valign="top" style="padding:0 0 8px;font:14px/22px ${FUENTE_CORREO};color:#506784">${k}</td>
    <td class="contacto detalle" style="padding:0 0 8px;font:600 15px/22px ${FUENTE_CORREO};color:#0B1D39;word-break:break-word;overflow-wrap:anywhere">${textoHtml_(v)}</td>
  </tr>`).join('');
  const mailto = 'mailto:' + encodeURIComponent(r[2]).replace('%40','@') + '?subject=' + encodeURIComponent('AlmaTech · ' + (r[10] === 'en' ? 'Your request' : 'Tu consulta') + ' #' + ref);
  const enlace = `<a href="${textoHtml_(urlHoja)}" style="color:#174EDD;text-decoration:underline">Abrir en Google Sheets</a>`;
  const html = `<p style="margin:10px 0 0;color:#465B73">Solicitud de ${textoHtml_(proyecto)}</p>
    ${fichaCorreo_(ref, fechaCorreo_(r[1], false), false)}
    <table ${TABLA_CORREO} width="100%" style="margin-top:26px;table-layout:fixed">${filas}</table>
    <p style="margin:14px 0 0;border-left:3px solid #174EDD;padding:2px 0 2px 16px;font:16px/25px ${FUENTE_CORREO};color:#243D60;word-break:break-word;overflow-wrap:anywhere">${textoHtml_(r[8])}</p>
    ${accionCorreo_(mailto,'Responder al contacto',enlace)}`;
  return {
    subject: 'Nueva oportunidad web ' + ref,
    body: ['Nueva consulta #' + ref + ' desde tecalmates.com', 'Proyecto: ' + proyecto, '',
      ...datos.map(([k,v]) => k + ': ' + v), '', r[8], '', 'Google Sheets', urlHoja].join('\n'),
    htmlBody: plantillaCorreo_(false, 'Consulta en ' + idioma.toLowerCase() + ' · ' + ref + ' · Formulario de AlmaTech', 'Nueva oportunidad', html, true),
  };
}

function mensajes_(r, urlHoja) {
  const ref = String(r[0]).slice(0, 8).toUpperCase();
  if (!/^[0-9A-F]{8}$/.test(ref) || !correoValido_(r[2])) throw new Error('Datos de contacto inválidos.');
  const inlineImages = { almatech: Utilities.newBlob(Utilities.base64Decode(imagenCorreo_()), 'image/jpeg', 'AlmaTech.jpg') };
  return [
    { to: BUZON, replyTo: r[2], name: 'AlmaTech', inlineImages, ...avisoCorreo_(r, ref, urlHoja) },
    { to: r[2], replyTo: BUZON, name: 'AlmaTech', inlineImages, ...confirmacionCorreo_(ref, r[1], r[10] === 'en') },
  ];
}

// Prueba manual desde el editor. No agrega oportunidades ni recibe direcciones externas.
function probarCorreos() {
  if (Session.getEffectiveUser().getEmail().toLowerCase() !== BUZON) throw new Error('Usa la cuenta de AlmaTech.');
  const url = hoja_().getParent().getUrl();
  const fila = [Utilities.getUuid(), new Date(), BUZON, 'Nueva', 'Prueba interna', 'AlmaTech', '',
    TIPOS[1], 'Prueba de la plantilla de AlmaTech. Queremos conectar la tienda con el sistema de inventario.\nNo requiere respuesta.', 'Excel, correo', 'es'];
  const [aviso, es] = mensajes_(fila, url);
  fila[0] = Utilities.getUuid();
  fila[10] = 'en';
  const en = mensajes_(fila, url)[1];
  for (const correo of [aviso, es, en]) {
    MailApp.sendEmail({ ...correo, to: BUZON, replyTo: BUZON, subject: '[Prueba] ' + correo.subject });
  }
}
