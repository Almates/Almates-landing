'use strict';

// Recorrido automático de la demo. Mueve la aplicación de demo.js con la librería Motion.
// Si Motion no carga, la demo se queda en el modo manual.
(() => {
  if (!window.Motion) return;
  const { animate, stagger } = window.Motion;

  const root = $('#ejemplo');
  const app = $('.app', root);
  const lente = $('.app-lente', root);
  const cuerpo = $('.app-cuerpo', root);
  const pie = $('.app-pie', root);
  const avanzar = $('.app-avanzar', root);
  const pasos = $$('.paso', root);
  const mando = $('.mando', root);
  const modos = $$('.mando-modos button', root);
  const boton = $('.mando-pausa', root);
  const estrecho = matchMedia('(max-width: 820px)');
  // Velocidad de todo el recorrido. 1 dura unos 48 segundos; 1.3, unos 36.
  const ritmo = 1.3;
  const salida = [0.16, 1, 0.3, 1];
  const suave = [0.65, 0, 0.35, 1];

  const crear = (clase, html = '') => {
    const nodo = document.createElement('div');
    nodo.className = clase;
    nodo.setAttribute('aria-hidden', 'true');
    nodo.innerHTML = html;
    return nodo;
  };
  const subtitulo = crear('subtitulo');
  const puntero = crear(
    'puntero',
    '<i></i><svg viewBox="0 0 24 24"><path d="M4 2.5 20 11l-7 2.3L9.6 20z" /></svg><span>Tu equipo</span>',
  );
  lente.after(subtitulo);
  app.append(puntero);

  let auto = false;
  let escena = 0;
  let turno = 0;
  let visible = false;
  let pausado = false;
  let terminado = false;
  let empezado = false;
  let corriendo = false;
  const vivas = new Set();

  // Toda espera pasa por aquí: se puede pausar y, si cambia la escena, la anterior no continúa.
  function seguir(animacion) {
    const mio = turno;
    animacion.speed = ritmo;
    vivas.add(animacion);
    if (!corriendo) animacion.pause();
    return new Promise((resolver) => {
      animacion.then(() => {
        vivas.delete(animacion);
        if (mio === turno) resolver();
      });
    });
  }
  const contar = (segundos, alAvanzar, ease = 'linear') =>
    seguir(animate(0, 1, { duration: segundos, ease, onUpdate: alAvanzar }));
  const esperar = (segundos) => contar(segundos);
  const quieto = () => reduceMotion.matches;
  const entrar = (nodos, desde = { y: 14 }, opciones = {}) => {
    const cuadros = { opacity: [0, 1] };
    if (!quieto()) for (const clave in desde) cuadros[clave] = [desde[clave], clave.startsWith('scale') ? 1 : 0];
    return seguir(animate(nodos, cuadros, { duration: 0.55, ease: salida, ...opciones }));
  };
  const ocultar = (...nodos) => nodos.flat().forEach((nodo) => nodo && (nodo.style.opacity = 0));

  // Cámara
  const camara = { x: 0, y: 0, z: 1 };
  function ponerCamara(x, y, z) {
    Object.assign(camara, { x, y, z });
    cuerpo.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
  }
  function encuadrar(nodo, zoom = 1, segundos = 0.95) {
    const ancho = lente.clientWidth;
    const alto = lente.clientHeight;
    let z = estrecho.matches || quieto() ? 1 : zoom;
    let [x, y] = [0, 0];
    if (nodo) {
      const caja = cuerpo.getBoundingClientRect();
      const r = nodo.getBoundingClientRect();
      const k = cuerpo.offsetWidth / caja.width;
      // Se acerca solo lo que permita ver el elemento entero.
      z = Math.max(1, Math.min(z, (alto - 24) / (r.height * k)));
      const limite = (valor, minimo) => Math.max(Math.min(0, minimo), Math.min(0, valor));
      const altoNodo = r.height * k * z;
      const arriba = (r.top - caja.top) * k * z;
      x = limite(ancho / 2 - (r.left + r.width / 2 - caja.left) * k * z, ancho - cuerpo.offsetWidth * z);
      y = limite(altoNodo > alto ? 12 - arriba : alto / 2 - arriba - altoNodo / 2, alto - cuerpo.offsetHeight * z);
    }
    const de = { ...camara };
    if (quieto()) segundos = 0;
    return contar(
      segundos,
      (t) => ponerCamara(de.x + (x - de.x) * t, de.y + (y - de.y) * t, de.z + (z - de.z) * t),
      suave,
    );
  }

  // Puntero de la persona
  const sitio = { x: 0, y: 0 };
  let aLaVista = false;
  function ponerPuntero(x, y) {
    Object.assign(sitio, { x, y });
    puntero.style.transform = `translate(${x}px, ${y}px)`;
  }
  function centro(nodo, fx = 0.5, fy = 0.5) {
    const r = nodo.getBoundingClientRect();
    const a = app.getBoundingClientRect();
    const k = app.offsetWidth / a.width;
    return { x: (r.left + r.width * fx - a.left) * k, y: (r.top + r.height * fy - a.top) * k };
  }
  async function pulsar(nodo, fx = 0.5, fy = 0.7) {
    const marco = lente.getBoundingClientRect();
    const r = nodo.getBoundingClientRect();
    if (cuerpo.contains(nodo) && (r.bottom > marco.bottom || r.top < marco.top)) await encuadrar(nodo, camara.z, 0.6);
    // En el botón de abajo la etiqueta va encima para que no se corte.
    puntero.classList.toggle('arriba', nodo === avanzar);
    const destino = centro(nodo, fx, fy);
    const de = { ...sitio };
    if (!aLaVista) {
      Object.assign(de, { x: destino.x - 90, y: destino.y - 110 });
      ponerPuntero(de.x, de.y);
      aLaVista = true;
      seguir(animate(puntero, { opacity: [0, 1] }, { duration: 0.2 }));
    }
    // Va en curva, como una mano.
    const arco = Math.min(60, Math.hypot(destino.x - de.x, destino.y - de.y) * 0.16);
    await contar(
      quieto() ? 0 : 0.85,
      (t) => ponerPuntero(de.x + (destino.x - de.x) * t + Math.sin(t * Math.PI) * arco, de.y + (destino.y - de.y) * t),
      suave,
    );
    await esperar(0.15);
    seguir(animate($('i', puntero), { scale: [0.2, 1.5], opacity: [0.65, 0] }, { duration: 0.55, ease: 'easeOut' }));
    if (!quieto()) seguir(animate(nodo, { scale: [1, 0.96, 1] }, { duration: 0.3 }));
    await seguir(animate($('svg', puntero), { scale: [1, 0.82, 1] }, { duration: 0.26 }));
  }
  function soltar() {
    if (!aLaVista) return;
    aLaVista = false;
    seguir(animate(puntero, { opacity: [1, 0] }, { duration: 0.25 }));
  }

  function decir(texto) {
    subtitulo.textContent = texto;
    return entrar(subtitulo, {}, { duration: 0.4 });
  }
  function sumar(de, a, segundos) {
    const cifra = $('.app-resumen b', app);
    return contar(segundos, (t) => (cifra.textContent = demoPedidos.euros.format(de + (a - de) * t)));
  }
  async function cambiarVista(nombre) {
    if (!estrecho.matches) return;
    demoPedidos.verVista(nombre);
    ponerCamara(0, 0, 1);
    await entrar($(nombre === 'pedido' ? '.app-ficha' : '.app-visor', app), { x: nombre === 'pedido' ? 28 : -28 }, { duration: 0.4 });
  }

  // El texto de la línea sale del documento y cae en su fila del pedido.
  async function volar(origen, destino, texto) {
    if (estrecho.matches || quieto()) return;
    const marco = lente.getBoundingClientRect();
    const k = lente.offsetWidth / marco.width;
    const [a, b] = [origen, destino].map((nodo) => {
      const r = nodo.getBoundingClientRect();
      return { x: (r.left - marco.left) * k, y: (r.top - marco.top) * k };
    });
    const ficha = crear('vuelo', texto);
    ficha.style.transform = `translate(${a.x}px, ${a.y}px)`;
    lente.append(ficha);
    await contar(
      0.6,
      (t) => {
        ficha.style.transform = `translate(${a.x + (b.x - a.x) * t}px, ${a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 22}px)`;
        ficha.style.opacity = t > 0.85 ? (1 - t) / 0.15 : 1;
      },
      suave,
    );
    ficha.remove();
  }

  const escenas = [
    {
      dura: 8,
      async rodar() {
        demoPedidos.poner(0);
        const pedido = $('.app-cola [aria-pressed="true"]', app);
        const correo = $('.correo', app);
        const hoja = $('.hoja', app);
        const vacia = $('.vacia', app);
        const huecos = $$('.vacia i', app);
        ocultar(pedido, correo, hoja, vacia, huecos);
        await esperar(0.3);
        decir('Entra un correo con un pedido en PDF');
        entrar(pedido, { x: -24 });
        await entrar(correo, { y: -18 });
        await entrar(hoja, { y: 70, rotate: 2.5 }, { duration: 0.9 });
        await esperar(1.5);
        await cambiarVista('pedido');
        decir('Hoy, alguien lo copiaría a mano línea por línea');
        await entrar(vacia);
        await entrar(huecos, { scaleX: 0.2 }, { delay: stagger(0.12), duration: 0.45 });
        await esperar(1.3);
        decir('Con el sistema, basta un clic');
        await pulsar(avanzar, 0.8);
      },
    },
    {
      dura: 12.6,
      async rodar() {
        demoPedidos.poner(1);
        const hoja = $('.hoja', app);
        const haz = $('.haz', app);
        const origen = $$('.hoja tbody tr', app);
        const destino = $$('.lineas tbody tr', app);
        const caja = $('.decision', app);
        const total = demoPedidos.total();
        origen.forEach((fila) => fila.classList.remove('leida', 'duda'));
        ocultar(destino, caja);
        sumar(0, 0, 0);
        soltar();
        decir('La IA lee el documento y lo pasa al pedido');
        await cambiarVista('documento');

        const marco = hoja.getBoundingClientRect();
        const k = hoja.offsetWidth / marco.width;
        const bajos = origen.map((fila) => (fila.getBoundingClientRect().bottom - marco.top) * k);
        const fin = bajos.at(-1) + 16;
        const lectura = 3.4;
        haz.style.display = 'block';
        const barrido = contar(lectura, (t) => {
          haz.style.transform = `translateY(calc(${fin * t}px - 100%))`;
        });
        sumar(0, total, lectura + 0.9);
        // Si el documento no cabe entero, sube con la lectura. El pedido no se mueve.
        const sobra = (origen.at(-1).getBoundingClientRect().bottom - lente.getBoundingClientRect().bottom) * k + 20;
        if (sobra > 20) {
          contar(lectura, (t) => {
            for (const nodo of [$('.correo', app), hoja]) nodo.style.transform = `translateY(${-sobra * t}px)`;
          });
        }
        await Promise.all([
          barrido.then(() => seguir(animate(haz, { opacity: 0 }, { duration: 0.3 }))),
          ...origen.map(async (fila, i) => {
            await esperar((bajos[i] / fin) * lectura);
            fila.classList.add('leida');
            const celda = fila.children[1];
            await volar(celda, destino[i], celda.textContent);
            await entrar(destino[i], { y: 6 }, { duration: 0.35 });
          }),
        ]);

        const duda = $('.marcada', app)?.dataset.linea;
        origen[duda].classList.add('duda');
        decir('Una línea no trae código. La IA propone y pregunta');
        await esperar(1.3);
        await cambiarVista('pedido');
        caja.style.opacity = 1;
        await Promise.all([encuadrar(caja, 1.28), entrar(caja, { y: 24 }, { duration: 0.7 })]);
        await esperar(1.1);
        decir('Una persona confirma el modelo');
        await pulsar($('label', caja), 0.4);
        await esperar(0.7);
        soltar();
        await encuadrar(null);
        await pulsar(avanzar, 0.8);
      },
    },
    {
      dura: 14.2,
      async rodar() {
        demoPedidos.poner(2);
        const controles = $$('.controles li', app);
        const existencias = $$('.lineas :is(.hay, .falta)', app);
        const falta = $('.lineas .falta', app);
        let caja = $('.decision', app);
        ocultar(controles, existencias, caja);
        soltar();
        decir('El sistema compara cliente, tarifa y almacén');
        await esperar(0.3);
        for (const control of controles) {
          await entrar(control, { scale: 0.8, y: 8 }, { duration: 0.4 });
          await esperar(0.2);
        }
        await Promise.all([
          encuadrar($('.lineas', app), 1.12),
          entrar(existencias, { y: 8 }, { delay: stagger(0.12), duration: 0.4 }),
        ]);
        decir('Piden 14 ratones y solo quedan 12');
        await seguir(animate(falta, quieto() ? { opacity: [1, 1] } : { scale: [1, 1.7, 1, 1.45, 1] }, { duration: 1.1 }));
        await esperar(0.8);
        caja.style.opacity = 1;
        await Promise.all([encuadrar(caja, 1.28), entrar(caja, { y: 24 }, { duration: 0.7 })]);
        decir('Propone dos salidas y tu equipo elige');
        await esperar(1.2);
        await pulsar($$('label', caja)[1], 0.4);

        const antes = demoPedidos.total();
        demoPedidos.elegir('control', 1);
        caja = $('.decision', app);
        await Promise.all([esperar(0.7), sumar(antes, demoPedidos.total(), 0.7)]);
        soltar();
        decir('El pedido y el total se actualizan al momento');
        const fila = $('.marcada', app);
        await encuadrar($('.lineas', app), 1.12);
        await seguir(animate(fila, { backgroundColor: ['#cfe0ff', '#fff1d9'] }, { duration: 0.9 }));
        await esperar(0.7);
        await encuadrar(null);
        await pulsar(avanzar, 0.8);
      },
    },
    {
      dura: 11.5,
      async rodar() {
        demoPedidos.poner(3, { control: 1 });
        const sello = $('.hecho-titulo > .i', app);
        const titulo = $('.hecho-titulo > div', app);
        const destinos = $$('.destinos li', app);
        const respuesta = $('.respuesta', app);
        const parrafos = $$('.respuesta p', app);
        const historial = $$('.registro-demo li', app);
        ocultar(sello, titulo, destinos, respuesta, parrafos, historial);
        soltar();
        decir('La venta se registra y el almacén reserva las unidades');
        entrar(sello, { scale: 0.2 }, quieto() ? {} : { type: 'spring', stiffness: 320, damping: 15 });
        await entrar(titulo, { x: -14 }, { delay: 0.15 });
        if (!estrecho.matches) entrar(historial, { y: 10 }, { delay: stagger(0.35), duration: 0.45 });
        await entrar(destinos, { y: 18 }, { delay: stagger(0.4), duration: 0.55 });
        await esperar(0.9);
        decir('La respuesta al cliente ya está escrita');
        respuesta.style.opacity = 1;
        await Promise.all([encuadrar(respuesta, 1.15), entrar(respuesta, { y: 18 })]);
        await entrar(parrafos, { y: 8 }, { delay: stagger(0.35), duration: 0.5 });
        await esperar(1.6);
        decir('Y queda escrito quién hizo cada cosa');
        if (estrecho.matches) {
          await cambiarVista('documento');
          await entrar(historial, { y: 10 }, { delay: stagger(0.15), duration: 0.4 });
          await encuadrar(historial.at(-1));
        } else await encuadrar($('.registro-demo', app), 1.15);
        await esperar(1.6);
        await encuadrar(null);
        await decir('Ahora te toca a ti: pulsa «Probarlo tú»');
      },
    },
  ];

  function detener() {
    turno += 1;
    vivas.forEach((animacion) => animacion.stop());
    vivas.clear();
    $$('.vuelo', lente).forEach((nodo) => nodo.remove());
    $$('.app-cola, .app-visor, .app-ficha, .app-avanzar', app).forEach((nodo) => {
      nodo.style.opacity = '';
      nodo.style.transform = '';
    });
  }

  async function reproducir(i) {
    detener();
    escena = i;
    terminado = false;
    empezado = true;
    ponerCamara(0, 0, 1);
    puntero.style.opacity = 0;
    aLaVista = false;
    actualizar();
    const paso = pasos[i];
    pasos.forEach((otro) => otro.style.removeProperty('--avance'));
    // La barra del paso se llena mientras dura la escena.
    await Promise.all([
      escenas[i].rodar(),
      contar(escenas[i].dura, (t) => paso.style.setProperty('--avance', `${t * 100}%`)),
    ]);
    if (i < escenas.length - 1) return reproducir(i + 1);
    terminado = true;
    actualizar();
  }

  function actualizar() {
    corriendo = auto && visible && !pausado && !terminado && !document.hidden;
    vivas.forEach((animacion) => (corriendo ? animacion.play() : animacion.pause()));
    const [icono, texto] = terminado ? ['repetir', 'Ver otra vez'] : pausado ? ['seguir', 'Seguir'] : ['pausar', 'Pausar'];
    $('use', boton).setAttribute('href', `#i-${icono}`);
    $('span', boton).textContent = texto;
    boton.hidden = !auto;
    mando.classList.toggle('invita', auto && terminado);
  }

  function cambiarModo(nuevo, etapa) {
    auto = nuevo;
    detener();
    modos.forEach((modo) => modo.setAttribute('aria-pressed', String((modo.value === 'auto') === auto)));
    root.classList.toggle('en-auto', auto);
    cuerpo.inert = auto;
    pie.inert = auto;
    cuerpo.style.transform = '';
    demoPedidos.alPulsarPaso = auto ? saltar : null;
    if (auto) {
      pausado = false;
      empezado = false;
      demoPedidos.poner(0);
      subtitulo.textContent = '';
      if (visible) reproducir(0);
    } else {
      pasos.forEach((paso) => paso.style.removeProperty('--avance'));
      demoPedidos.poner(etapa, { control: etapa === 3 ? 1 : 0 });
    }
    actualizar();
  }
  // Quien toma el mando sigue donde estaba el recorrido. Si ya había acabado, empieza de cero.
  const tomarMando = () => cambiarModo(false, terminado ? 0 : demoPedidos.etapa());
  function saltar(i) {
    pausado = false;
    reproducir(i);
  }

  modos.forEach((modo) =>
    modo.addEventListener('click', () => {
      if ((modo.value === 'auto') === auto) return;
      if (auto) tomarMando();
      else cambiarModo(true);
    }),
  );
  boton.addEventListener('click', () => {
    if (terminado) return saltar(0);
    pausado = !pausado;
    actualizar();
  });
  app.addEventListener('click', () => auto && tomarMando());

  document.addEventListener('visibilitychange', actualizar);
  new IntersectionObserver(
    ([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible && auto && !empezado) reproducir(escena);
      else actualizar();
    },
    { threshold: 0.45 },
  ).observe(lente);
  let ancho = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === ancho) return;
    ancho = innerWidth;
    if (auto && empezado && !terminado) reproducir(escena);
  });

  mando.hidden = false;
  cambiarModo(!reduceMotion.matches, 0);
})();
