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
      entrega: 'el jueves por la mañana',
      lineas: [
        { pide: 'Monitor de 27"', nombre: 'Monitor de 27"', cantidad: 3, precio: 189, stock: 6 },
        { pide: 'Ratón ergonómico', nombre: 'Ratón ergonómico', cantidad: 14, precio: 28.5, stock: 12 },
        { pide: 'Auriculares, los de siempre', nombre: 'Auriculares con micrófono', cantidad: 4, precio: 64, stock: 7 },
      ],
      lectura: {
        linea: 2,
        titulo: '¿Cuáles son «los de siempre»?',
        opciones: [
          { titulo: 'Con micrófono', detalle: 'Los compró 2 veces', cambia: {}, registro: 'Confirmas los auriculares' },
          {
            titulo: 'Con cable USB',
            detalle: 'Nunca los compró',
            cambia: { nombre: 'Auriculares con cable USB', precio: 52, stock: 18 },
            registro: 'Cambias los auriculares',
          },
        ],
      },
      control: {
        tipo: 'existencias',
        linea: 1,
        titulo: 'Piden 14 ratones y quedan 12',
        opciones: [
          {
            titulo: 'Enviar 12 ahora',
            detalle: 'Y 2 en 5 días',
            cambia: { espera: 2 },
            registro: 'Divides la entrega',
            correo: 'Los 2 ratones que faltan saldrán 5 días después.',
          },
          {
            titulo: 'Cambiar de modelo',
            detalle: 'Quedan 30, a 31,00 €',
            cambia: { nombre: 'Ratón ergonómico Plus', precio: 31, stock: 30 },
            registro: 'Cambias el modelo de ratón',
            correo: 'Hemos cambiado los ratones por el modelo Plus, que tenemos en almacén.',
          },
        ],
      },
    },
    {
      id: 1053,
      cliente: 'Librería Central',
      contacto: 'Andrés',
      entrega: 'el viernes',
      lineas: [
        { pide: 'Lector de códigos', nombre: 'Lector de códigos', cantidad: 2, precio: 78, stock: 9 },
        { pide: 'Impresora de tickets', nombre: 'Impresora de tickets', cantidad: 1, precio: 146, stock: 4 },
        { pide: 'Rollos térmicos, caja', nombre: 'Caja de rollos térmicos', cantidad: 6, precio: 23.5, stock: 40 },
      ],
    },
    {
      id: 1054,
      cliente: 'Academia Puente',
      contacto: 'Lucía',
      entrega: 'el lunes',
      lineas: [
        { pide: 'Cámara web, a 72 €', nombre: 'Cámara web', cantidad: 6, precio: 72, stock: 14 },
        { pide: 'Micrófono de mesa', nombre: 'Micrófono de mesa', cantidad: 6, precio: 54, stock: 8 },
        { pide: 'Soporte para portátil', nombre: 'Soporte para portátil', cantidad: 12, precio: 26, stock: 25 },
      ],
      control: {
        tipo: 'precios',
        linea: 0,
        titulo: 'La cámara cuesta 79 €, no 72 €',
        opciones: [
          {
            titulo: 'Cobrar 79 €',
            detalle: 'Su tarifa actual',
            cambia: { precio: 79 },
            registro: 'Aplicas la tarifa actual',
            correo: 'La cámara web cuesta ahora 79 €.',
          },
          {
            titulo: 'Respetar 72 €',
            detalle: 'Solo esta vez',
            cambia: {},
            registro: 'Autorizas el precio anterior',
            correo: 'Mantenemos el precio de 72 € de la cámara web en este pedido.',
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
        const [texto, tono] = etapa === 3 ? ['Aprobado', 'bien'] : pendiente(i) ? ['Por revisar', 'ojo'] : etapa ? ['Sin dudas', 'bien'] : ['Nuevo', 'nuevo'];
        return `<li><button type="button" data-pedido="${i}" aria-pressed="${i === actual}"><b>${pedido.cliente}</b><em class="${tono}">${texto}</em></button></li>`;
      })
      .join('');
  }

  function documento(pedido, etapa) {
    const duda = pedido.lectura?.linea;
    return `<h3 class="correo">${icono('i-correo')}Correo de ${pedido.contacto}</h3>
      <div class="hoja">
        <b class="hoja-cabeza">${pedido.cliente}</b>
        <table><caption class="oculto">Documento enviado por el cliente</caption>
          <thead class="oculto"><tr><th scope="col">Artículo</th><th scope="col">Unidades</th></tr></thead>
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
    const entradas = [
      ['IA', 'Lee el PDF'],
      ...(pedido.lectura ? [['Tú', datos.elegidas[0].registro]] : []),
      ['Sistema', 'Comprueba el pedido'],
      ...(pedido.control ? [['Tú', datos.elegidas.at(-1).registro]] : []),
      ['Tú', 'Apruebas'],
    ];
    return `<div class="registro-demo"><h3>Quién hizo qué</h3>
      <ol>${entradas.map(([quien, texto], i) => `<li style="--i:${i}" class="${quien === 'Tú' ? 'persona' : ''}"><b>${quien}</b>${texto}</li>`).join('')}</ol></div>`;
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
    return `<table class="lineas"><caption class="oculto">Artículos del pedido ${pedido.id}</caption>
      <thead><tr><th scope="col">Artículo</th><th scope="col">Uds.</th>${stock ? '<th scope="col">Quedan</th>' : ''}<th scope="col">Importe</th></tr></thead>
      <tbody>${datos.lineas
        .map((linea, i) => {
          const falta = linea.cantidad > linea.stock;
          return `<tr data-linea="${i}" style="--i:${i}" class="${i === marcada ? 'marcada' : ''}">
            <td>${linea.nombre}</td><td>${linea.cantidad}</td>
            ${stock ? `<td class="${falta ? 'falta' : 'hay'}">${linea.stock}<span class="oculto">${falta ? ', no alcanza' : ', suficiente'}</span></td>` : ''}
            <td>${euros.format(linea.cantidad * linea.precio)}</td></tr>`;
        })
        .join('')}</tbody></table>`;
  }

  function comprobaciones(pedido) {
    return `<ul class="controles">${['Cliente', 'Precios', 'Existencias']
      .map((texto, i) => {
        const bien = texto.toLowerCase() !== pedido.control?.tipo;
        return `<li style="--i:${i}" class="${bien ? 'bien' : 'ojo'}">${icono(bien ? 'i-hecho' : 'i-revision')}${texto}<span class="oculto">${bien ? ', correcto' : ', por revisar'}</span></li>`;
      })
      .join('')}</ul>`;
  }

  function resultado(pedido, datos) {
    const salen = datos.unidades - datos.espera;
    const extra = datos.elegidas.map((opcion) => opcion.correo).filter(Boolean);
    return `<div class="hecho"><div class="hecho-titulo">${icono('i-hecho')}<h3>Pedido aprobado</h3></div>
      <ul class="destinos">
        <li style="--i:0"><small>Ventas</small><b>${euros.format(datos.total)}</b></li>
        <li style="--i:1"><small>Almacén</small><b>${plural(salen, 'unidad reservada', 'unidades reservadas')}</b></li>
        <li style="--i:2"><small>Cliente</small><b>Respuesta lista</b></li>
      </ul>
      <p class="respuesta">Hola, ${pedido.contacto}: tu pedido está confirmado y llega ${pedido.entrega}. ${extra.join(' ')}</p></div>`;
  }

  function pintarFicha(pedido, datos, etapa) {
    if (etapa === 3) return resultado(pedido, datos);
    if (etapa === 0) {
      return `<div class="vacia"><h3>Aún no está en tu sistema</h3>
        <div aria-hidden="true">${pedido.lineas.map(() => '<i></i>').join('')}</div></div>`;
    }
    const caso = pendiente();
    return `<h3>En tu sistema</h3>
      ${etapa === 2 ? comprobaciones(pedido) : ''}
      ${tabla(pedido, datos, etapa)}
      ${caso ? decision(etapa === 1 ? 'lectura' : 'control', caso) : `<p class="calma">${icono('i-hecho')}${etapa === 1 ? 'Leído sin dudas' : 'Todo cuadra'}</p>`}`;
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
    $('.app-titulo', root).textContent = `Pedido ${pedido.id}`;
    resumen.innerHTML = etapa ? `<span>Total</span><b>${euros.format(datos.total)}</b>` : '';
    $('span', avanzar).textContent = ['Leer con IA', caso ? 'Confirmar' : 'Comprobar', 'Aprobar', 'Ver otro pedido'][etapa];
    volver.hidden = etapa === 0;
    volver.textContent = etapa === 3 ? 'Repetir' : 'Atrás';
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
