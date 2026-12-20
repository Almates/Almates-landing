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
      cliente: t('Estudio Arce'),
      contacto: 'Marta',
      entrega: t('el jueves por la mañana'),
      lineas: [
        { pide: t('Monitor de 27"'), nombre: t('Monitor de 27"'), cantidad: 3, precio: 189, stock: 6 },
        { pide: t('Ratón ergonómico'), nombre: t('Ratón ergonómico'), cantidad: 14, precio: 28.5, stock: 12 },
        { pide: t('Auriculares, los de siempre'), nombre: t('Auriculares con micrófono'), cantidad: 4, precio: 64, stock: 7 },
      ],
      lectura: {
        linea: 2,
        titulo: t('¿Cuáles son «los de siempre»?'),
        opciones: [
          { titulo: t('Con micrófono'), detalle: t('Los compró 2 veces'), cambia: {}, registro: t('Confirmas los auriculares') },
          {
            titulo: t('Con cable USB'),
            detalle: t('Nunca los compró'),
            cambia: { nombre: t('Auriculares con cable USB'), precio: 52, stock: 18 },
            registro: t('Cambias los auriculares'),
          },
        ],
      },
      control: {
        tipo: 'existencias',
        linea: 1,
        titulo: t('Piden 14 ratones y quedan 12'),
        opciones: [
          {
            titulo: t('Enviar 12 ahora'),
            detalle: t('Y 2 en 5 días'),
            cambia: { espera: 2 },
            registro: t('Divides la entrega'),
            correo: t('Los 2 ratones que faltan saldrán 5 días después.'),
          },
          {
            titulo: t('Cambiar de modelo'),
            detalle: t('Quedan 30, a 31,00 €'),
            cambia: { nombre: t('Ratón ergonómico Plus'), precio: 31, stock: 30 },
            registro: t('Cambias el modelo de ratón'),
            correo: t('Hemos cambiado los ratones por el modelo Plus, que tenemos en almacén.'),
          },
        ],
      },
    },
    {
      id: 1053,
      cliente: t('Librería Central'),
      contacto: 'Andrés',
      entrega: t('el viernes'),
      lineas: [
        { pide: t('Lector de códigos'), nombre: t('Lector de códigos'), cantidad: 2, precio: 78, stock: 9 },
        { pide: t('Impresora de tickets'), nombre: t('Impresora de tickets'), cantidad: 1, precio: 146, stock: 4 },
        { pide: t('Rollos térmicos, caja'), nombre: t('Caja de rollos térmicos'), cantidad: 6, precio: 23.5, stock: 40 },
      ],
    },
    {
      id: 1054,
      cliente: t('Academia Puente'),
      contacto: 'Lucía',
      entrega: t('el lunes'),
      lineas: [
        { pide: t('Cámara web, a 72 €'), nombre: t('Cámara web'), cantidad: 6, precio: 72, stock: 14 },
        { pide: t('Micrófono de mesa'), nombre: t('Micrófono de mesa'), cantidad: 6, precio: 54, stock: 8 },
        { pide: t('Soporte para portátil'), nombre: t('Soporte para portátil'), cantidad: 12, precio: 26, stock: 25 },
      ],
      control: {
        tipo: 'precios',
        linea: 0,
        titulo: t('La cámara cuesta 79 €, no 72 €'),
        opciones: [
          {
            titulo: t('Cobrar 79 €'),
            detalle: t('Su tarifa actual'),
            cambia: { precio: 79 },
            registro: t('Aplicas la tarifa actual'),
            correo: t('La cámara web cuesta ahora 79 €.'),
          },
          {
            titulo: t('Respetar 72 €'),
            detalle: t('Solo esta vez'),
            cambia: {},
            registro: t('Autorizas el precio anterior'),
            correo: t('Mantenemos el precio de 72 € de la cámara web en este pedido.'),
          },
        ],
      },
    },
  ];

  const root = $('#ejemplo');
  const app = $('.app', root);
  const pasos = $$('.paso', root);
  const cola = $('.app-cola', root);
  const visor = $('.app-visor', root);
  const ficha = $('.app-ficha', root);
  const resumen = $('.app-resumen', root);
  const avanzar = $('.app-avanzar', root);
  const volver = $('.app-volver', root);
  const vistas = $$('.app-vistas button', root);
  const aviso = $('.app-aviso', root);

  const dinero = new Intl.NumberFormat(
    ...(document.documentElement.lang === 'en'
      ? ['en-US', { style: 'currency', currency: 'USD' }]
      : ['es-ES', { style: 'currency', currency: 'EUR', useGrouping: 'always' }]),
  );
  const icono = (id) => `<svg class="i" aria-hidden="true"><use href="#${id}" /></svg>`;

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
        const [texto, tono] = etapa === 3 ? [t('Aprobado'), 'bien'] : pendiente(i) ? [t('Por revisar'), 'ojo'] : etapa ? [t('Sin dudas'), 'bien'] : [t('Nuevo'), 'nuevo'];
        return `<li><button type="button" data-pedido="${i}" aria-pressed="${i === actual}"><b>${pedido.cliente}</b><em class="${tono}">${texto}</em></button></li>`;
      })
      .join('');
  }

  function documento(pedido, etapa) {
    const duda = pedido.lectura?.linea;
    return `<h3 class="correo">${icono('i-correo')}${t('Correo de {0}', pedido.contacto)}</h3>
      <div class="hoja">
        <b class="hoja-cabeza">${pedido.cliente}</b>
        <table><caption class="oculto">${t('Documento enviado por el cliente')}</caption>
          <thead class="oculto"><tr><th scope="col">${t('Artículo')}</th><th scope="col">${t('Unidades')}</th></tr></thead>
          <tbody>${pedido.lineas
            .map(
              (linea, i) => `<tr data-linea="${i}" style="--i:${i}" class="${etapa ? 'leida' : ''} ${etapa === 1 && i === duda ? 'duda' : ''}">
                <td>${linea.pide}</td><td>${linea.cantidad}</td></tr>`,
            )
            .join('')}</tbody></table>
        <i class="haz" aria-hidden="true"></i>
      </div>`;
  }

  function registro(pedido, datos) {
    const tu = t('Tú');
    const entradas = [
      [t('IA'), t('Lee el PDF')],
      ...(pedido.lectura ? [[tu, datos.elegidas[0].registro]] : []),
      [t('Sistema'), t('Comprueba el pedido')],
      ...(pedido.control ? [[tu, datos.elegidas.at(-1).registro]] : []),
      [tu, t('Apruebas')],
    ];
    return `<div class="registro-demo"><h3>${t('Quién hizo qué')}</h3>
      <ol>${entradas.map(([quien, texto], i) => `<li style="--i:${i}" class="${quien === tu ? 'persona' : ''}"><b>${quien}</b>${texto}</li>`).join('')}</ol></div>`;
  }

  function decision(clave, caso) {
    const elegida = estado[actual][clave];
    return `<fieldset class="decision"><legend>${caso.titulo}</legend>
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
    return `<table class="lineas"><caption class="oculto">${t('Artículos del pedido {0}', pedido.id)}</caption>
      <thead><tr><th scope="col">${t('Artículo')}</th><th scope="col">${t('Uds.')}</th>${stock ? `<th scope="col">${t('Quedan')}</th>` : ''}<th scope="col">${t('Importe')}</th></tr></thead>
      <tbody>${datos.lineas
        .map((linea, i) => {
          const falta = linea.cantidad > linea.stock;
          return `<tr data-linea="${i}" style="--i:${i}" class="${i === marcada ? 'marcada' : ''}">
            <td>${linea.nombre}</td><td>${linea.cantidad}</td>
            ${stock ? `<td class="${falta ? 'falta' : 'hay'}">${linea.stock}<span class="oculto">${falta ? t(', no alcanza') : t(', suficiente')}</span></td>` : ''}
            <td>${dinero.format(linea.cantidad * linea.precio)}</td></tr>`;
        })
        .join('')}</tbody></table>`;
  }

  function comprobaciones(pedido) {
    return `<ul class="controles">${[
      ['cliente', t('Cliente')],
      ['precios', t('Precios')],
      ['existencias', t('Existencias')],
    ]
      .map(([tipo, texto], i) => {
        const bien = tipo !== pedido.control?.tipo;
        return `<li style="--i:${i}" class="${bien ? 'bien' : 'ojo'}">${icono(bien ? 'i-hecho' : 'i-revision')}${texto}<span class="oculto">${bien ? t(', correcto') : t(', por revisar')}</span></li>`;
      })
      .join('')}</ul>`;
  }

  function resultado(pedido, datos) {
    const salen = datos.unidades - datos.espera;
    const extra = datos.elegidas.map((opcion) => opcion.correo).filter(Boolean);
    return `<div class="hecho"><div class="hecho-titulo">${icono('i-hecho')}<h3>${t('Pedido aprobado')}</h3></div>
      <ul class="destinos">
        <li style="--i:0"><small>${t('Ventas')}</small><b>${dinero.format(datos.total)}</b></li>
        <li style="--i:1"><small>${t('Almacén')}</small><b>${salen === 1 ? t('{0} unidad reservada', salen) : t('{0} unidades reservadas', salen)}</b></li>
        <li style="--i:2"><small>${t('Cliente')}</small><b>${t('Respuesta lista')}</b></li>
      </ul>
      <p class="respuesta">${t('Hola, {0}: tu pedido está confirmado y llega {1}.', pedido.contacto, pedido.entrega)} ${extra.join(' ')}</p></div>`;
  }

  function pintarFicha(pedido, datos, etapa) {
    if (etapa === 3) return resultado(pedido, datos);
    if (etapa === 0) {
      return `<div class="vacia"><h3>${t('Aún no está en tu sistema')}</h3>
        <div aria-hidden="true">${pedido.lineas.map(() => '<i></i>').join('')}</div></div>`;
    }
    const caso = pendiente();
    return `<h3>${t('En tu sistema')}</h3>
      ${etapa === 2 ? comprobaciones(pedido) : ''}
      ${tabla(pedido, datos, etapa)}
      ${caso ? decision(etapa === 1 ? 'lectura' : 'control', caso) : `<p class="calma">${icono('i-hecho')}${etapa === 1 ? t('Leído sin dudas') : t('Todo cuadra')}</p>`}`;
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
    vistas[0].textContent = etapa === 3 ? t('Historial') : t('Documento');
    vistas[1].textContent = etapa === 3 ? t('Resultado') : t('Pedido');

    pasos.forEach((paso, i) => {
      paso.classList.toggle('hecho-paso', i < etapa);
      if (i === etapa) paso.setAttribute('aria-current', 'step');
      else paso.removeAttribute('aria-current');
    });
    $('.app-titulo', root).textContent = t('Pedido {0}', pedido.id);
    resumen.innerHTML = etapa ? `<span>${t('Total')}</span><b>${dinero.format(datos.total)}</b>` : '';
    $('span', avanzar).textContent = [t('Leer con IA'), caso ? t('Confirmar') : t('Comprobar'), t('Aprobar'), t('Ver otro pedido')][etapa];
    volver.hidden = etapa === 0;
    volver.textContent = etapa === 3 ? t('Repetir') : t('Atrás');
  }

  function ir(etapa) {
    const foco = document.activeElement;
    estado[actual].etapa = etapa;
    verVista(etapa ? 'pedido' : 'documento');
    pintar(true);
    aviso.textContent = `${t('Paso {0} de 4.', etapa + 1)} ${$('b', pasos[etapa]).textContent}. ${pendiente()?.titulo ?? ''}`;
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
    paso.setAttribute('aria-label', paso.textContent);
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
    dinero,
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
