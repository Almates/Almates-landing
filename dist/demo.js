'use strict';

const $ = (query, root = document) => root.querySelector(query);
const $$ = (query, root = document) => [...root.querySelectorAll(query)];
const mast = $('.mast');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Demo de pedidos con datos de ejemplo. No carga archivos, no llama a ningún servicio y no guarda nada.
// Devuelve lo que recorrido.js necesita para mover la aplicación por su cuenta.
const demoPedidos = (() => {
  // Cada pedido tiene como mucho una duda de lectura y una incidencia de comprobación.
  // Las opciones describen lo que cambia en la línea si la persona las elige.
  const pedidos = [
    {
      id: 1052,
      cliente: 'Estudio Arce',
      contacto: 'Marta',
      actividad: 'Arquitectura e interiores',
      recibido: '09:41',
      entrega: 'Jueves, por la mañana',
      resumen: '5 artículos',
      nota: 'Entregar en recepción. Gracias.',
      lineas: [
        { pide: 'Teclado inalámbrico', ref: 'TEC-04', sku: 'TEC-04', nombre: 'Teclado inalámbrico', cantidad: 8, precio: 42, stock: 10 },
        { pide: 'Monitor 27 pulgadas', ref: 'MON-27', sku: 'MON-27', nombre: 'Monitor de 27"', cantidad: 3, precio: 189, stock: 6 },
        { pide: 'Ratón ergonómico', ref: 'RAT-02', sku: 'RAT-02', nombre: 'Ratón ergonómico', cantidad: 14, precio: 28.5, stock: 12 },
        { pide: 'Auriculares, los de siempre', ref: '', sku: 'AUD-08', nombre: 'Auriculares con micrófono', cantidad: 4, precio: 64, stock: 7 },
        { pide: 'Base de conexión USB-C', ref: 'BAS-11', sku: 'BAS-11', nombre: 'Base de conexión USB-C', cantidad: 3, precio: 95, stock: 5 },
      ],
      lectura: {
        linea: 3,
        titulo: '«Auriculares, los de siempre» no trae código',
        texto: 'La IA propone el modelo que este cliente compró en sus dos últimos pedidos.',
        opciones: [
          { titulo: 'AUD-08, con micrófono', detalle: '64,00 € · Comprado 2 veces', cambia: {}, registro: 'Confirmas AUD-08 para la línea 4' },
          {
            titulo: 'AUD-12, con cable USB',
            detalle: '52,00 € · Nunca comprado',
            cambia: { sku: 'AUD-12', nombre: 'Auriculares con cable USB', precio: 52, stock: 18 },
            registro: 'Cambias la línea 4 a AUD-12',
          },
        ],
      },
      control: {
        linea: 2,
        titulo: 'Faltan 2 ratones: piden 14 y quedan 12',
        texto: 'El sistema ya ha calculado las salidas posibles. Elige una.',
        opciones: [
          {
            titulo: 'Enviar 12 ahora y 2 después',
            detalle: 'Las 2 que faltan llegan en 5 días',
            cambia: { espera: 2 },
            registro: 'Divides la entrega de ratones',
            correo: 'Los 2 ratones ergonómicos que faltan saldrán 5 días después.',
          },
          {
            titulo: 'Cambiar a otro modelo',
            detalle: 'RAT-05 · 31,00 € · Quedan 30',
            cambia: { sku: 'RAT-05', nombre: 'Ratón ergonómico Plus', precio: 31, stock: 30 },
            registro: 'Cambias los ratones a RAT-05',
            correo: 'Hemos cambiado los ratones por el modelo RAT-05, que tenemos en almacén.',
          },
        ],
      },
    },
    {
      id: 1053,
      cliente: 'Librería Central',
      contacto: 'Andrés',
      actividad: 'Libros y papelería',
      recibido: '09:58',
      entrega: 'Viernes',
      resumen: '3 artículos',
      nota: 'Misma dirección que la última vez.',
      lineas: [
        { pide: 'Lector de códigos', ref: 'LEC-03', sku: 'LEC-03', nombre: 'Lector de códigos', cantidad: 2, precio: 78, stock: 9 },
        { pide: 'Impresora de tickets', ref: 'IMP-07', sku: 'IMP-07', nombre: 'Impresora de tickets', cantidad: 1, precio: 146, stock: 4 },
        { pide: 'Rollos térmicos, caja', ref: 'ROL-20', sku: 'ROL-20', nombre: 'Caja de rollos térmicos', cantidad: 6, precio: 23.5, stock: 40 },
      ],
    },
    {
      id: 1054,
      cliente: 'Academia Puente',
      contacto: 'Lucía',
      actividad: 'Centro de formación',
      recibido: '10:07',
      entrega: 'Lunes',
      resumen: '4 artículos',
      nota: 'Precios según el catálogo impreso.',
      lineas: [
        { pide: 'Cámara web', ref: 'CAM-01', sku: 'CAM-01', nombre: 'Cámara web', cantidad: 6, precio: 72, stock: 14 },
        { pide: 'Micrófono de mesa', ref: 'MIC-06', sku: 'MIC-06', nombre: 'Micrófono de mesa', cantidad: 6, precio: 54, stock: 8 },
        { pide: 'Soporte para portátil', ref: 'SOP-02', sku: 'SOP-02', nombre: 'Soporte para portátil', cantidad: 12, precio: 26, stock: 25 },
        { pide: 'Cable HDMI 3 m', ref: 'CAB-30', sku: 'CAB-30', nombre: 'Cable HDMI de 3 m', cantidad: 10, precio: 9.5, stock: 60 },
      ],
      control: {
        linea: 0,
        titulo: 'El precio de la cámara no coincide',
        texto: 'El cliente escribió 72,00 €. Su tarifa actual es de 79,00 €.',
        opciones: [
          {
            titulo: 'Aplicar la tarifa actual',
            detalle: '79,00 € por unidad',
            cambia: { precio: 79 },
            registro: 'Aplicas la tarifa actual a CAM-01',
            correo: 'La cámara web cuesta ahora 79,00 €. El catálogo impreso tenía el precio anterior.',
          },
          {
            titulo: 'Respetar el precio esta vez',
            detalle: '72,00 € por unidad',
            cambia: {},
            registro: 'Autorizas 72,00 € para CAM-01',
            correo: 'Mantenemos el precio de 72,00 € de la cámara web en este pedido.',
          },
        ],
      },
    },
  ];

  const root = $('#ejemplo');
  const app = $('.app', root);
  const pasos = $$('.paso', root);
  const cola = $('.app-cola ul', root);
  const visor = $('.app-visor', root);
  const ficha = $('.app-ficha', root);
  const resumen = $('.app-resumen', root);
  const avanzar = $('.app-avanzar', root);
  const volver = $('.app-volver', root);
  const vistas = $$('.app-vistas button', root);
  const aviso = $('.app-aviso', root);

  const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', useGrouping: 'always' });
  const icono = (id) => `<svg class="i" aria-hidden="true"><use href="#${id}" /></svg>`;
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  // La etapa y las decisiones se guardan por pedido, así que se puede cambiar de uno a otro.
  const estado = pedidos.map(() => ({ etapa: 0, lectura: 0, control: 0 }));
  let actual = 0;

  function calcular(i = actual) {
    const pedido = pedidos[i];
    const { etapa, lectura, control } = estado[i];
    const lineas = pedido.lineas.map((linea) => ({ espera: 0, ...linea }));
    const elegidas = [];
    for (const [clave, opcion, desde] of [
      ['lectura', lectura, 1],
      ['control', control, 2],
    ]) {
      if (!pedido[clave] || etapa < desde) continue;
      const elegida = pedido[clave].opciones[opcion];
      Object.assign(lineas[pedido[clave].linea], elegida.cambia);
      elegidas.push(elegida);
    }
    return {
      lineas,
      elegidas,
      total: lineas.reduce((suma, l) => suma + l.cantidad * l.precio, 0),
      unidades: lineas.reduce((suma, l) => suma + l.cantidad, 0),
      espera: lineas.reduce((suma, l) => suma + l.espera, 0),
    };
  }

  function pendiente(i = actual) {
    return [null, 'lectura', 'control', null].map((clave) => clave && pedidos[i][clave])[estado[i].etapa];
  }

  function pintarCola() {
    cola.innerHTML = pedidos
      .map((pedido, i) => {
        const { etapa } = estado[i];
        const [texto, tono] =
          etapa === 3 ? ['Aprobado', 'bien'] : pendiente(i) ? ['Necesita revisión', 'ojo'] : etapa ? ['Sin incidencias', 'bien'] : ['Nuevo', 'nuevo'];
        return `<li><button type="button" data-pedido="${i}" aria-pressed="${i === actual}">
          <span><b>${pedido.cliente}</b><time>${pedido.recibido}</time></span>
          <small>Pedido ${pedido.id} · ${pedido.resumen}</small>
          <em class="${tono}">${texto}</em></button></li>`;
      })
      .join('');
  }

  function documento(pedido, etapa) {
    const duda = pedido.lectura?.linea;
    return `<div class="correo">${icono('i-correo')}<p><b>${pedido.contacto}, de ${pedido.cliente}</b>
        <span>Hola, adjunto nuestro pedido. ¿Me lo confirmáis?</span></p><time>${pedido.recibido}</time></div>
      <div class="hoja">
        <div class="hoja-cabeza"><b>${pedido.cliente}</b><small>${pedido.actividad}</small><span>Pedido ${pedido.id}</span></div>
        <table><caption class="oculto">Documento enviado por el cliente</caption>
          <thead><tr><th scope="col">Ref.</th><th scope="col">Artículo</th><th scope="col">Uds.</th><th scope="col">Precio</th></tr></thead>
          <tbody>${pedido.lineas
            .map(
              (linea, i) => `<tr data-linea="${i}" style="--i:${i}" class="${etapa ? 'leida' : ''} ${etapa === 1 && i === duda ? 'duda' : ''}">
                <td>${linea.ref || '—'}</td><td>${linea.pide}</td><td>${linea.cantidad}</td><td>${linea.ref ? euros.format(linea.precio) : '—'}</td></tr>`,
            )
            .join('')}</tbody></table>
        <p>Entrega: ${pedido.entrega.toLowerCase()}.<br />${pedido.nota}</p>
        <i class="haz" aria-hidden="true"></i>
      </div>`;
  }

  function registro(pedido, datos) {
    const [hora, minuto] = pedido.recibido.split(':').map(Number);
    const reloj = (n) => `${String(hora).padStart(2, '0')}:${String(minuto + n).padStart(2, '0')}`;
    const entradas = [
      [0, 'Correo', `Llega el PDF de ${pedido.cliente}`],
      [0, 'IA', `Lee ${plural(pedido.lineas.length, 'línea', 'líneas')} del documento`],
      ...(pedido.lectura ? [[1, 'Tú', datos.elegidas[0].registro]] : []),
      [1, 'Sistema', 'Comprueba cliente, precios y existencias'],
      ...(pedido.control ? [[1, 'Tú', datos.elegidas.at(-1).registro]] : []),
      [1, 'Tú', 'Apruebas el pedido'],
      [1, 'Sistema', 'Registra la venta y reserva las unidades'],
    ];
    return `<div class="registro-demo"><h3>Historial del pedido</h3><p>Queda escrito quién hizo cada cosa y cuándo.</p>
      <ol>${entradas
        .map(([m, quien, texto], i) => `<li style="--i:${i}" class="${quien === 'Tú' ? 'persona' : ''}"><time>${reloj(m)}</time><span><b>${quien}</b>${texto}</span></li>`)
        .join('')}</ol></div>`;
  }

  function decision(clave, caso) {
    const elegida = estado[actual][clave];
    return `<fieldset class="decision"><legend>${icono('i-revision')}${caso.titulo}</legend><p>${caso.texto}</p>
      <div>${caso.opciones
        .map(
          (opcion, i) => `<label><input type="radio" name="${clave}" value="${i}" ${i === elegida ? 'checked' : ''} />
            <span><b>${opcion.titulo}</b><small>${opcion.detalle}</small></span></label>`,
        )
        .join('')}</div></fieldset>`;
  }

  function tabla(pedido, datos, etapa) {
    const marcada = pendiente()?.linea;
    const stock = etapa === 2;
    return `<table class="lineas ${stock ? 'con-stock' : ''}"><caption class="oculto">Artículos del pedido ${pedido.id}</caption>
      <thead><tr><th scope="col">Artículo</th><th scope="col">Uds.</th>${stock ? '<th scope="col">Quedan</th>' : ''}<th scope="col" class="precio">Precio</th><th scope="col">Importe</th></tr></thead>
      <tbody>${datos.lineas
        .map((linea, i) => {
          const falta = linea.cantidad > linea.stock;
          return `<tr data-linea="${i}" style="--i:${i}" class="${i === marcada ? 'marcada' : ''}">
            <td><b>${linea.nombre}</b><small>${linea.sku}</small></td><td>${linea.cantidad}</td>
            ${stock ? `<td class="${falta ? 'falta' : 'hay'}">${linea.stock}<span class="oculto">${falta ? ', no alcanza' : ', suficiente'}</span></td>` : ''}
            <td class="precio">${euros.format(linea.precio)}</td><td>${euros.format(linea.cantidad * linea.precio)}</td></tr>`;
        })
        .join('')}</tbody></table>`;
  }

  function comprobaciones(pedido) {
    const problema = pedido.control?.titulo.startsWith('Faltan') ? 'stock' : pedido.control ? 'precio' : '';
    return `<ul class="controles">${[
      ['Cliente reconocido', true],
      [problema === 'precio' ? '1 precio distinto' : 'Precios de su tarifa', problema !== 'precio'],
      [problema === 'stock' ? '1 artículo sin stock' : 'Hay existencias', problema !== 'stock'],
    ]
      .map(([texto, bien], i) => `<li style="--i:${i}" class="${bien ? 'bien' : 'ojo'}">${icono(bien ? 'i-hecho' : 'i-revision')}${texto}</li>`)
      .join('')}</ul>`;
  }

  function resultado(pedido, datos) {
    const salen = datos.unidades - datos.espera;
    const extra = datos.elegidas.map((opcion) => opcion.correo).filter(Boolean);
    return `<div class="hecho"><div class="hecho-titulo">${icono('i-hecho')}<div><h3>Pedido ${pedido.id} aprobado</h3><p>Nadie ha copiado una sola línea a mano.</p></div></div>
      <ul class="destinos">
        <li style="--i:0"><small>ERP</small><b>Venta registrada</b><span>${euros.format(datos.total)} sin IVA</span></li>
        <li style="--i:1"><small>Almacén</small><b>${plural(salen, 'unidad reservada', 'unidades reservadas')}</b><span>${datos.espera ? plural(datos.espera, 'queda', 'quedan') + ' en espera' : 'Listas para preparar'}</span></li>
        <li style="--i:2"><small>Correo</small><b>Respuesta preparada</b><span>Lista para enviar</span></li>
      </ul>
      <div class="respuesta"><div><span>Para</span>${pedido.contacto}, de ${pedido.cliente}</div>
        <p>Hola, ${pedido.contacto}:</p>
        <p>Tu pedido ${pedido.id} está confirmado por ${euros.format(datos.total)} sin IVA. Enviamos ${plural(salen, 'unidad', 'unidades')} el ${pedido.entrega.toLowerCase()}. ${extra.join(' ')}</p>
        <p>Un saludo,<br />Equipo de ventas</p></div></div>`;
  }

  function pintarFicha(pedido, datos, etapa) {
    if (etapa === 3) return resultado(pedido, datos);
    if (etapa === 0) {
      return `<div class="vacia"><h3>Este pedido aún no está en el sistema</h3>
        <p>Sin automatizar, alguien abriría el PDF, copiaría ${plural(pedido.lineas.length, 'línea', 'líneas')} y preguntaría al almacén.</p>
        <div aria-hidden="true">${pedido.lineas.map(() => '<i></i>').join('')}</div></div>`;
    }
    const caso = pendiente();
    const clave = etapa === 1 ? 'lectura' : 'control';
    const calma =
      etapa === 1
        ? ['Documento leído sin dudas', 'Todas las líneas traen un código que existe en tu catálogo.']
        : ['Todo cuadra', 'Los precios coinciden con su tarifa y hay unidades de todos los artículos.'];
    return `<div class="ficha-cabeza"><h3>Pedido ${pedido.id}</h3><dl><div><dt>Cliente</dt><dd>${pedido.cliente}</dd></div><div><dt>Entrega</dt><dd>${pedido.entrega}</dd></div></dl></div>
      ${etapa === 2 ? comprobaciones(pedido) : ''}
      ${tabla(pedido, datos, etapa)}
      ${caso ? decision(clave, caso) : `<div class="calma">${icono('i-hecho')}<p><b>${calma[0]}</b>${calma[1]}</p></div>`}`;
  }

  function verVista(nombre) {
    app.dataset.vista = nombre;
    vistas.forEach((boton) => boton.setAttribute('aria-pressed', String(boton.value === nombre)));
  }

  // "entrada" activa las animaciones. Al cambiar una opción solo se actualizan los datos.
  function pintar(entrada = false) {
    const pedido = pedidos[actual];
    const { etapa } = estado[actual];
    const datos = calcular();
    const caso = pendiente();
    app.dataset.etapa = etapa;
    app.classList.toggle('entra', entrada && !reduceMotion.matches);
    pintarCola();
    visor.innerHTML = etapa === 3 ? registro(pedido, datos) : documento(pedido, etapa);
    ficha.innerHTML = pintarFicha(pedido, datos, etapa);
    vistas[0].textContent = etapa === 3 ? 'Historial' : 'Documento';
    vistas[1].textContent = etapa === 3 ? 'Resultado' : 'Pedido';

    pasos.forEach((paso, i) => {
      paso.classList.toggle('hecho-paso', i < etapa);
      if (i === etapa) paso.setAttribute('aria-current', 'step');
      else paso.removeAttribute('aria-current');
    });
    $('.app-migas b', root).textContent = `Pedido ${pedido.id}`;
    resumen.innerHTML = etapa
      ? `<span>Total sin IVA</span><b>${euros.format(datos.total)}</b>`
      : `<span>Siguiente</span><b>Leer el PDF del cliente</b>`;
    $('span', avanzar).textContent = [
      'Leer con IA',
      caso ? 'Confirmar y comprobar' : 'Comprobar pedido',
      'Aprobar pedido',
      'Ver otro pedido',
    ][etapa];
    volver.hidden = etapa === 0;
    volver.textContent = etapa === 3 ? 'Repetir este' : 'Atrás';
  }

  function ir(etapa) {
    const foco = document.activeElement;
    estado[actual].etapa = etapa;
    verVista(etapa ? 'pedido' : 'documento');
    pintar(true);
    aviso.textContent = `Paso ${etapa + 1} de 4. ${$('b', pasos[etapa]).textContent}. ${pendiente()?.titulo ?? ''}`;
    if (foco === volver && volver.hidden) avanzar.focus({ preventScroll: true });
    // La explicación del paso actual siempre queda a la vista.
    if (root.getBoundingClientRect().top < mast.offsetHeight) {
      root.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    }
  }

  function abrir(i) {
    actual = i;
    ir(estado[i].etapa);
  }

  avanzar.addEventListener('click', () => {
    const { etapa } = estado[actual];
    if (etapa < 3) return ir(etapa + 1);
    const siguiente = estado.findIndex((e) => e.etapa < 3);
    if (siguiente < 0) estado.forEach((e) => Object.assign(e, { etapa: 0, lectura: 0, control: 0 }));
    abrir(Math.max(0, siguiente));
  });
  volver.addEventListener('click', () => {
    const { etapa } = estado[actual];
    ir(etapa === 3 ? 0 : etapa - 1);
  });
  // En pantallas pequeñas solo se ve el texto del paso actual, así que cada botón lleva su nombre.
  pasos.forEach((paso, i) => {
    paso.setAttribute('aria-label', $$('b, span', paso).map((parte) => parte.textContent).join('. '));
    paso.addEventListener('click', () => (control.alPulsarPaso ?? ir)(i));
  });
  vistas.forEach((boton) => boton.addEventListener('click', () => verVista(boton.value)));
  cola.addEventListener('click', (event) => {
    const boton = event.target.closest('button');
    if (!boton) return;
    const i = boton.dataset.pedido;
    abrir(Number(i));
    $(`[data-pedido="${i}"]`, cola).focus({ preventScroll: true });
  });
  ficha.addEventListener('change', ({ target }) => {
    estado[actual][target.name] = Number(target.value);
    pintar();
    $(`[name="${target.name}"]:checked`, ficha).focus({ preventScroll: true });
  });

  // Al señalar una línea se marca la misma línea en el documento y en el pedido.
  function enlazar(event) {
    const linea = event.type === 'pointerover' ? event.target.closest('[data-linea]')?.dataset.linea : undefined;
    $$('[data-linea]', app).forEach((fila) => fila.classList.toggle('enlazada', fila.dataset.linea === linea));
  }
  app.addEventListener('pointerover', enlazar);
  app.addEventListener('pointerleave', enlazar);

  const control = {
    alPulsarPaso: null,
    euros,
    verVista,
    total: () => calcular().total,
    etapa: () => estado[actual].etapa,
    // Coloca el pedido 1052 en una etapa, sin animación ni desplazamiento.
    poner(etapa, decisiones = {}) {
      actual = 0;
      Object.assign(estado[0], { lectura: 0, control: 0 }, decisiones, { etapa });
      verVista(etapa ? 'pedido' : 'documento');
      pintar();
    },
    elegir(clave, opcion) {
      estado[actual][clave] = opcion;
      pintar();
    },
  };

  $('#demo').hidden = false;
  $('.demo-link').hidden = false;
  $('.nav-demo').hidden = false;
  verVista('documento');
  pintar();
  return control;
})();
