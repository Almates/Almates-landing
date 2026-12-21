'use client';

import { useEffect, useRef, useState, type Ref, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { animate, stagger, type AnimationOptions, type AnimationPlaybackControlsWithThen, type DOMKeyframesDefinition } from 'motion';
import { Icono } from '@/components/ui/icono';
import type { DemoTextos } from '@/content/demo';
import type { ControlDemo, NodosDemo } from './demo-cliente';

/*
 * Recorrido automático de la demo (antes dist/recorrido.js). Mueve la aplicación de demo-cliente.tsx con `animate` de
 * Motion: cámara que encuadra, puntero que pulsa, subtítulos y líneas que vuelan del documento al pedido.
 * Toda espera pasa por `seguir`, así que se puede pausar y, si cambia la escena, la anterior no continúa.
 * Lo que se crea en cada paso de la demo (filas, decisión, historial…) se busca dentro de la ventana `.app`.
 */

type Animacion = AnimationPlaybackControlsWithThen;
type Nodo = HTMLElement | SVGElement;

export interface EstadoRecorrido {
  /** Los controles se muestran cuando el recorrido está listo. */
  mostrar: boolean;
  auto: boolean;
  pausado: boolean;
  terminado: boolean;
}
interface Vuelo {
  id: number;
  texto: string;
}
interface Manejadores {
  alModo(valor: 'auto' | 'manual'): void;
  alPausa(): void;
  alClicApp(): void;
  observar(): () => void;
}

// Velocidad de todo el recorrido. 1 dura unos 48 segundos; 1.3, unos 36.
const RITMO = 1.3;
const SALIDA = [0.16, 1, 0.3, 1] as const;
const SUAVE = [0.65, 0, 0.35, 1] as const;

const cn = (...partes: (string | false | null | undefined)[]) => partes.filter(Boolean).join(' ');

export function useRecorrido({
  textos,
  control,
  nodos,
  reduce,
}: {
  textos: DemoTextos;
  control: ControlDemo;
  nodos: NodosDemo;
  reduce: boolean | null;
}) {
  const [ui, setUi] = useState<EstadoRecorrido>({ mostrar: false, auto: false, pausado: false, terminado: false });
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);
  const manejadores = useRef<Manejadores>(null);
  const quietoRef = useRef(false);
  useEffect(() => {
    quietoRef.current = Boolean(reduce);
  }, [reduce]);

  useEffect(() => {
    const raiz = nodos.raiz.current;
    const app = nodos.app.current;
    const lente = nodos.lente.current;
    const cuerpo = nodos.cuerpo.current;
    const avanzar = nodos.avanzar.current;
    const sub = nodos.subtitulo.current;
    const mano = nodos.puntero.current;
    const aro = nodos.aro.current;
    const flecha = nodos.flecha.current;
    if (!raiz || !app || !lente || !cuerpo || !avanzar || !sub || !mano || !aro || !flecha) return;
    const pasos = nodos.pasos.current.filter((paso): paso is HTMLButtonElement => paso !== null);
    const estrecho = matchMedia('(max-width: 820px)');
    const uno = <T extends Element = HTMLElement>(selector: string, dentro: ParentNode = app) => dentro.querySelector<T>(selector)!;
    const todos = <T extends Element = HTMLElement>(selector: string, dentro: ParentNode = app) => [...dentro.querySelectorAll<T>(selector)];

    let auto = false;
    let escena = 0;
    let turno = 0;
    let visible = false;
    let pausado = false;
    let terminado = false;
    let empezado = false;
    let corriendo = false;
    let vivo = true;
    let ultimoVuelo = 0;
    const vivas = new Set<Animacion>();

    // `sincrono` cuando lo siguiente mide la ventana: con `auto` cambian su alto y lo que se ve.
    function publicar(sincrono = false) {
      const estado = { mostrar: true, auto, pausado, terminado };
      if (sincrono) flushSync(() => setUi(estado));
      else setUi(estado);
    }

    // Toda espera pasa por aquí: se puede pausar y, si cambia la escena, la anterior no continúa.
    function seguir(animacion: Animacion) {
      const mio = turno;
      animacion.speed = RITMO;
      vivas.add(animacion);
      if (!corriendo) animacion.pause();
      return new Promise<void>((resolver) => {
        animacion.then(() => {
          vivas.delete(animacion);
          if (mio === turno) resolver();
        });
      });
    }
    const contar = (segundos: number, alAvanzar: (t: number) => void = () => {}, ease: AnimationOptions['ease'] = 'linear') =>
      seguir(animate(0, 1, { duration: segundos, ease, onUpdate: alAvanzar }));
    const esperar = (segundos: number) => contar(segundos);
    const quieto = () => quietoRef.current;
    const entrar = (que: Nodo | Nodo[], desde: Record<string, number> = { y: 14 }, opciones: AnimationOptions = {}) => {
      const cuadros: Record<string, number[]> = { opacity: [0, 1] };
      if (!quieto()) for (const clave in desde) cuadros[clave] = [desde[clave], clave.startsWith('scale') ? 1 : 0];
      return seguir(animate(que as Element[], cuadros as DOMKeyframesDefinition, { duration: 0.55, ease: SALIDA, ...opciones }));
    };
    const ocultar = (...que: (Nodo | Nodo[] | null)[]) =>
      que.flat().forEach((nodo) => {
        if (nodo) nodo.style.opacity = '0';
      });

    // Cámara
    const camara = { x: 0, y: 0, z: 1 };
    function ponerCamara(x: number, y: number, z: number) {
      Object.assign(camara, { x, y, z });
      cuerpo!.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
    }
    function encuadrar(nodo: Element | null, zoom = 1, segundos = 0.95) {
      const ancho = lente!.clientWidth;
      const alto = lente!.clientHeight;
      let z = estrecho.matches || quieto() ? 1 : zoom;
      let [x, y] = [0, 0];
      if (nodo) {
        const caja = cuerpo!.getBoundingClientRect();
        const r = nodo.getBoundingClientRect();
        const k = cuerpo!.offsetWidth / caja.width;
        // Se acerca solo lo que permita ver el elemento entero.
        z = Math.max(1, Math.min(z, (alto - 24) / (r.height * k)));
        const limite = (valor: number, minimo: number) => Math.max(Math.min(0, minimo), Math.min(0, valor));
        const altoNodo = r.height * k * z;
        const arriba = (r.top - caja.top) * k * z;
        x = limite(ancho / 2 - (r.left + r.width / 2 - caja.left) * k * z, ancho - cuerpo!.offsetWidth * z);
        y = limite(altoNodo > alto ? 12 - arriba : alto / 2 - arriba - altoNodo / 2, alto - cuerpo!.offsetHeight * z);
      }
      const de = { ...camara };
      if (quieto()) segundos = 0;
      return contar(segundos, (t) => ponerCamara(de.x + (x - de.x) * t, de.y + (y - de.y) * t, de.z + (z - de.z) * t), SUAVE);
    }

    // Puntero de la persona
    const sitio = { x: 0, y: 0 };
    let aLaVista = false;
    function ponerPuntero(x: number, y: number) {
      Object.assign(sitio, { x, y });
      mano!.style.transform = `translate(${x}px, ${y}px)`;
    }
    function centro(nodo: Element, fx = 0.5, fy = 0.5) {
      const r = nodo.getBoundingClientRect();
      const a = app!.getBoundingClientRect();
      const k = app!.offsetWidth / a.width;
      return { x: (r.left + r.width * fx - a.left) * k, y: (r.top + r.height * fy - a.top) * k };
    }
    async function pulsar(nodo: Nodo, fx = 0.5, fy = 0.7) {
      const marco = lente!.getBoundingClientRect();
      const r = nodo.getBoundingClientRect();
      if (cuerpo!.contains(nodo) && (r.bottom > marco.bottom || r.top < marco.top)) await encuadrar(nodo, camara.z, 0.6);
      // En el botón de abajo la etiqueta va encima para que no se corte.
      mano!.classList.toggle('arriba', nodo === avanzar);
      const destino = centro(nodo, fx, fy);
      const de = { ...sitio };
      if (!aLaVista) {
        Object.assign(de, { x: destino.x - 90, y: destino.y - 110 });
        ponerPuntero(de.x, de.y);
        aLaVista = true;
        seguir(animate(mano!, { opacity: [0, 1] }, { duration: 0.2 }));
      }
      // Va en curva, como una mano.
      const arco = Math.min(60, Math.hypot(destino.x - de.x, destino.y - de.y) * 0.16);
      await contar(
        quieto() ? 0 : 0.85,
        (t) => ponerPuntero(de.x + (destino.x - de.x) * t + Math.sin(t * Math.PI) * arco, de.y + (destino.y - de.y) * t),
        SUAVE,
      );
      await esperar(0.15);
      seguir(animate(aro!, { scale: [0.2, 1.5], opacity: [0.65, 0] }, { duration: 0.55, ease: 'easeOut' }));
      if (!quieto()) seguir(animate(nodo, { scale: [1, 0.96, 1] }, { duration: 0.3 }));
      await seguir(animate(flecha!, { scale: [1, 0.82, 1] }, { duration: 0.26 }));
    }
    function soltar() {
      if (!aLaVista) return;
      aLaVista = false;
      seguir(animate(mano!, { opacity: [1, 0] }, { duration: 0.25 }));
    }

    function decir(texto: string) {
      sub!.textContent = texto;
      return entrar(sub!, {}, { duration: 0.4 });
    }
    function sumar(de: number, a: number, segundos: number) {
      const cifra = uno('.app-resumen b');
      return contar(segundos, (t) => (cifra.textContent = control.dinero.format(de + (a - de) * t)));
    }
    async function cambiarVista(nombre: 'documento' | 'pedido') {
      if (!estrecho.matches) return;
      control.verVista(nombre);
      ponerCamara(0, 0, 1);
      const panel = nombre === 'pedido' ? nodos.ficha.current : nodos.visor.current;
      await entrar(panel!, { x: nombre === 'pedido' ? 28 : -28 }, { duration: 0.4 });
    }

    // El texto de la línea sale del documento y cae en su fila del pedido.
    function crearVuelo(texto: string) {
      const id = ++ultimoVuelo;
      flushSync(() => setVuelos((antes) => [...antes, { id, texto }]));
      return { id, ficha: nodos.vuelos.current.get(id)! };
    }
    async function volar(origen: Element, destino: Element, texto: string) {
      if (estrecho.matches || quieto()) return;
      const marco = lente!.getBoundingClientRect();
      const k = lente!.offsetWidth / marco.width;
      const [a, b] = [origen, destino].map((nodo) => {
        const r = nodo.getBoundingClientRect();
        return { x: (r.left - marco.left) * k, y: (r.top - marco.top) * k };
      });
      const { id, ficha } = crearVuelo(texto);
      ficha.style.transform = `translate(${a.x}px, ${a.y}px)`;
      await contar(
        0.6,
        (t) => {
          ficha.style.transform = `translate(${a.x + (b.x - a.x) * t}px, ${a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 22}px)`;
          ficha.style.opacity = String(t > 0.85 ? (1 - t) / 0.15 : 1);
        },
        SUAVE,
      );
      setVuelos((antes) => antes.filter((vuelo) => vuelo.id !== id));
    }

    const r = textos.recorrido;
    const escenas = [
      {
        dura: 8,
        async rodar() {
          control.poner(0);
          const correo = uno('.correo');
          const hoja = uno('.hoja');
          const vacia = uno('.vacia');
          const huecos = todos('.vacia i');
          ocultar(correo, hoja, vacia, huecos);
          await esperar(0.3);
          decir(r.entra);
          await entrar(correo, { y: -18 });
          await entrar(hoja, { y: 70, rotate: 2.5 }, { duration: 0.9 });
          await esperar(1.5);
          await cambiarVista('pedido');
          decir(r.aMano);
          await entrar(vacia);
          await entrar(huecos, { scaleX: 0.2 }, { delay: stagger(0.12), duration: 0.45 });
          await esperar(1.3);
          decir(r.unClic);
          await pulsar(avanzar!, 0.8);
        },
      },
      {
        dura: 12.6,
        async rodar() {
          control.poner(1);
          const hoja = uno('.hoja');
          const haz = uno('.haz');
          const origen = todos('.hoja tbody tr');
          const destino = todos('.lineas tbody tr');
          const caja = uno('.decision');
          const total = control.total();
          origen.forEach((fila) => fila.classList.remove('leida', 'duda'));
          ocultar(destino, caja);
          sumar(0, 0, 0);
          soltar();
          decir(r.lee);
          await cambiarVista('documento');

          const marco = hoja.getBoundingClientRect();
          const k = hoja.offsetWidth / marco.width;
          const bajos = origen.map((fila) => (fila.getBoundingClientRect().bottom - marco.top) * k);
          const fin = bajos.at(-1)! + 16;
          const lectura = 3.4;
          haz.style.display = 'block';
          const barrido = contar(lectura, (t) => {
            haz.style.transform = `translateY(calc(${fin * t}px - 100%))`;
          });
          sumar(0, total, lectura + 0.9);
          // Si el documento no cabe entero, sube con la lectura. El pedido no se mueve.
          const sobra = (origen.at(-1)!.getBoundingClientRect().bottom - lente!.getBoundingClientRect().bottom) * k + 20;
          if (sobra > 20) {
            contar(lectura, (t) => {
              for (const nodo of [uno('.correo'), hoja]) nodo.style.transform = `translateY(${-sobra * t}px)`;
            });
          }
          await Promise.all([
            barrido.then(() => seguir(animate(haz, { opacity: 0 }, { duration: 0.3 }))),
            ...origen.map(async (fila, i) => {
              await esperar((bajos[i] / fin) * lectura);
              fila.classList.add('leida');
              const celda = fila.children[0];
              await volar(celda, destino[i], celda.textContent ?? '');
              await entrar(destino[i], { y: 6 }, { duration: 0.35 });
            }),
          ]);

          const duda = Number(uno('.marcada')?.dataset.linea);
          origen[duda].classList.add('duda');
          decir(r.pregunta);
          await esperar(1.3);
          await cambiarVista('pedido');
          caja.style.opacity = '1';
          await Promise.all([encuadrar(caja, 1.28), entrar(caja, { y: 24 }, { duration: 0.7 })]);
          await esperar(1.1);
          decir(r.decide);
          await pulsar(uno('label', caja), 0.4);
          await esperar(0.7);
          soltar();
          await encuadrar(null);
          await pulsar(avanzar!, 0.8);
        },
      },
      {
        dura: 14.2,
        async rodar() {
          control.poner(2);
          const controles = todos('.controles li');
          const existencias = todos('.lineas :is(.hay, .falta)');
          const falta = uno('.lineas .falta');
          let caja = uno('.decision');
          ocultar(controles, existencias, caja);
          soltar();
          decir(r.comprueba);
          await esperar(0.3);
          for (const comprobacion of controles) {
            await entrar(comprobacion, { scale: 0.8, y: 8 }, { duration: 0.4 });
            await esperar(0.2);
          }
          await Promise.all([
            encuadrar(uno('.lineas'), 1.12),
            entrar(existencias, { y: 8 }, { delay: stagger(0.12), duration: 0.4 }),
          ]);
          decir(r.faltan);
          await seguir(animate(falta, quieto() ? { opacity: [1, 1] } : { scale: [1, 1.7, 1, 1.45, 1] }, { duration: 1.1 }));
          await esperar(0.8);
          caja.style.opacity = '1';
          await Promise.all([encuadrar(caja, 1.28), entrar(caja, { y: 24 }, { duration: 0.7 })]);
          decir(r.elige);
          await esperar(1.2);
          await pulsar(todos('label', caja)[1], 0.4);

          const antes = control.total();
          control.elegir('control', 1);
          caja = uno('.decision');
          await Promise.all([esperar(0.7), sumar(antes, control.total(), 0.7)]);
          soltar();
          decir(r.total);
          const fila = uno('.marcada');
          await encuadrar(uno('.lineas'), 1.12);
          await seguir(animate(fila, { backgroundColor: ['#cfe0ff', '#fff1d9'] }, { duration: 0.9 }));
          await esperar(0.7);
          await encuadrar(null);
          await pulsar(avanzar!, 0.8);
        },
      },
      {
        dura: 11.5,
        async rodar() {
          control.poner(3, { control: 1 });
          const sello = uno('.hecho-titulo > .i');
          const titulo = uno('.hecho-titulo > h3');
          const destinos = todos('.destinos li');
          const respuesta = uno('.respuesta');
          const historial = todos('.registro-demo li');
          ocultar(sello, titulo, destinos, respuesta, historial);
          soltar();
          decir(r.registrada);
          entrar(sello, { scale: 0.2 }, quieto() ? {} : { type: 'spring', stiffness: 320, damping: 15 });
          await entrar(titulo, { x: -14 }, { delay: 0.15 });
          if (!estrecho.matches) entrar(historial, { y: 10 }, { delay: stagger(0.35), duration: 0.45 });
          await entrar(destinos, { y: 18 }, { delay: stagger(0.4), duration: 0.55 });
          await esperar(0.9);
          decir(r.respuesta);
          respuesta.style.opacity = '1';
          await Promise.all([encuadrar(respuesta, 1.15), entrar(respuesta, { y: 18 })]);
          await esperar(1.6);
          decir(r.historial);
          if (estrecho.matches) {
            await cambiarVista('documento');
            await entrar(historial, { y: 10 }, { delay: stagger(0.15), duration: 0.4 });
            await encuadrar(historial.at(-1)!);
          } else await encuadrar(uno('.registro-demo'), 1.15);
          await esperar(1.6);
          await encuadrar(null);
          await decir(r.pruebalo);
        },
      },
    ];

    function detener() {
      turno += 1;
      vivas.forEach((animacion) => animacion.stop());
      vivas.clear();
      setVuelos([]);
      for (const nodo of [nodos.cola.current, nodos.visor.current, nodos.ficha.current, avanzar]) {
        if (!nodo) continue;
        nodo.style.opacity = '';
        nodo.style.transform = '';
      }
    }

    async function reproducir(i: number): Promise<void> {
      detener();
      escena = i;
      terminado = false;
      empezado = true;
      ponerCamara(0, 0, 1);
      mano!.style.opacity = '0';
      aLaVista = false;
      actualizar();
      const paso = pasos[i];
      pasos.forEach((otro) => otro.style.removeProperty('--avance'));
      // La barra del paso se llena mientras dura la escena.
      await Promise.all([escenas[i].rodar(), contar(escenas[i].dura, (t) => paso.style.setProperty('--avance', `${t * 100}%`))]);
      if (i < escenas.length - 1) return reproducir(i + 1);
      terminado = true;
      actualizar();
    }

    function actualizar() {
      corriendo = auto && visible && !pausado && !terminado && !document.hidden;
      vivas.forEach((animacion) => (corriendo ? animacion.play() : animacion.pause()));
      if (vivo) publicar();
    }

    function cambiarModo(nuevo: boolean, etapa = 0) {
      auto = nuevo;
      detener();
      publicar(true);
      cuerpo!.style.transform = '';
      control.alPulsarPaso = auto ? saltar : null;
      if (auto) {
        pausado = false;
        empezado = false;
        control.poner(0);
        sub!.textContent = '';
        if (visible) reproducir(0);
      } else {
        pasos.forEach((paso) => paso.style.removeProperty('--avance'));
        control.poner(etapa, { control: etapa === 3 ? 1 : 0 });
      }
      actualizar();
    }
    // Quien toma el mando sigue donde estaba el recorrido. Si ya había acabado, empieza de cero.
    const tomarMando = () => cambiarModo(false, terminado ? 0 : control.etapa());
    function saltar(i: number) {
      pausado = false;
      reproducir(i);
    }

    const alVisibilidad = () => actualizar();
    let ancho = innerWidth;
    const alRedimensionar = () => {
      if (innerWidth === ancho) return;
      ancho = innerWidth;
      if (auto && empezado && !terminado) reproducir(escena);
    };
    document.addEventListener('visibilitychange', alVisibilidad);
    addEventListener('resize', alRedimensionar);

    manejadores.current = {
      alModo(valor) {
        if ((valor === 'auto') === auto) return;
        if (auto) tomarMando();
        else cambiarModo(true);
      },
      alPausa() {
        if (terminado) return saltar(0);
        pausado = !pausado;
        actualizar();
      },
      alClicApp() {
        if (auto) tomarMando();
      },
      // Empieza cuando ya está pintado el modo inicial, porque mide la ventana.
      observar() {
        const observador = new IntersectionObserver(
          ([entrada]) => {
            visible = entrada.isIntersecting;
            if (visible && auto && !empezado) reproducir(escena);
            else actualizar();
          },
          { threshold: 0.45 },
        );
        observador.observe(lente!);
        return () => observador.disconnect();
      },
    };

    // Modo inicial: el recorrido, salvo con movimiento reducido. La demo ya está en el primer paso.
    auto = !quieto();
    control.alPulsarPaso = auto ? saltar : null;
    actualizar();

    return () => {
      vivo = false;
      turno += 1;
      vivas.forEach((animacion) => animacion.stop());
      vivas.clear();
      control.alPulsarPaso = null;
      manejadores.current = null;
      document.removeEventListener('visibilitychange', alVisibilidad);
      removeEventListener('resize', alRedimensionar);
    };
    // Se monta una vez: todo lo que usa son referencias y textos fijos.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (ui.mostrar) return manejadores.current?.observar();
  }, [ui.mostrar]);

  return {
    ui,
    vuelos,
    alModo: (valor: 'auto' | 'manual') => manejadores.current?.alModo(valor),
    alPausa: () => manejadores.current?.alPausa(),
    alClicApp: () => manejadores.current?.alClicApp(),
  };
}

const BOTON =
  'min-h-11 whitespace-nowrap rounded-[0.35rem] px-[1.15rem] py-2 [font:var(--at-button)] [transition:color_0.2s,background_0.2s] max-[560px]:px-[0.8rem]';

/** Elegir entre el recorrido y probarlo a mano, y pausar el recorrido. */
export function Mando({
  textos,
  ui,
  alModo,
  alPausa,
}: {
  textos: DemoTextos['mando'];
  ui: EstadoRecorrido;
  alModo: (valor: 'auto' | 'manual') => void;
  alPausa: () => void;
}) {
  const [icono, texto] = ui.terminado ? ['repetir', textos.otraVez] : ui.pausado ? ['seguir', textos.seguir] : ['pausar', textos.pausar];
  return (
    <div className="mb-[1.4rem] flex items-center justify-between gap-4" hidden={!ui.mostrar}>
      <div className="flex rounded-marca bg-[#d9e3f0] p-1" role="group" aria-label={textos.grupo}>
        {(['auto', 'manual'] as const).map((valor) => {
          const pulsado = (valor === 'auto') === ui.auto;
          // Al acabar el recorrido, «Probarlo tú» invita a seguir a mano.
          const invita = valor === 'manual' && ui.auto && ui.terminado;
          return (
            <button
              key={valor}
              type="button"
              className={cn(
                BOTON,
                'max-[350px]:px-2 max-[350px]:text-[0.9rem]',
                invita ? 'bg-cobalto text-white' : pulsado ? 'bg-marino text-white' : 'hover:bg-[#ffffff8c]',
              )}
              value={valor}
              aria-pressed={pulsado}
              onClick={() => alModo(valor)}
            >
              {valor === 'auto' ? textos.auto : textos.manual}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={cn(
          BOTON,
          'inline-flex items-center gap-[0.6rem] hover:bg-[#d9e3f0] max-[560px]:w-11 max-[560px]:flex-none max-[560px]:justify-center max-[560px]:p-0!',
        )}
        hidden={!ui.auto}
        onClick={alPausa}
      >
        <Icono id={`i-${icono}`} />
        <span className="max-[560px]:absolute max-[560px]:size-px max-[560px]:overflow-hidden max-[560px]:[clip-path:inset(50%)]">{texto}</span>
      </button>
    </div>
  );
}

/** Subtítulo del recorrido, debajo de la ventana. El texto lo pone el recorrido. */
export function Subtitulo({ ref, auto }: { ref: Ref<HTMLDivElement>; auto: boolean }) {
  return (
    <div
      ref={ref}
      className={cn(
        auto
          ? 'grid h-[3.1rem] place-items-center bg-marino px-4 text-center text-[1.08rem] leading-[1.3] font-semibold tracking-[-0.015em] text-balance text-white max-[560px]:h-[3.6rem] max-[560px]:text-[1rem]'
          : 'hidden',
      )}
      aria-hidden="true"
    />
  );
}

/** Puntero de «Tu equipo» que pulsa los botones durante el recorrido. La clase `arriba` la pone el recorrido. */
export function Puntero({
  textos,
  raizRef,
  aroRef,
  flechaRef,
  auto,
}: {
  textos: DemoTextos['recorrido'];
  raizRef: Ref<HTMLDivElement>;
  aroRef: Ref<HTMLElement>;
  flechaRef: Ref<SVGSVGElement>;
  auto: boolean;
}) {
  return (
    <div
      ref={raizRef}
      className={cn(auto ? 'pointer-events-none absolute top-0 left-0 z-4 block opacity-0' : 'hidden')}
      aria-hidden="true"
    >
      <i ref={aroRef} className="absolute -top-6 -left-6 size-12 rounded-full bg-cielo opacity-0" />
      <svg
        ref={flechaRef}
        className="absolute -top-[0.2rem] -left-[0.3rem] size-[1.9rem] max-w-none origin-[15%_10%] fill-marino stroke-white [stroke-linejoin:round] [stroke-width:1.6]"
        viewBox="0 0 24 24"
      >
        <path d="M4 2.5 20 11l-7 2.3L9.6 20z" />
      </svg>
      <span className="absolute top-[1.55rem] left-[1.1rem] rounded-[0.25rem] bg-marino px-[0.55rem] py-[0.15rem] text-[0.82rem] font-semibold whitespace-nowrap text-white in-[.arriba]:-top-10 in-[.arriba]:-left-8 in-[.arriba]:bg-cobalto">
        {textos.puntero}
      </span>
    </div>
  );
}

/** Líneas que vuelan del documento al pedido. Las mueve el recorrido. */
export function Vuelos({ vuelos, nodosRef }: { vuelos: Vuelo[]; nodosRef: RefObject<Map<number, HTMLDivElement>> }) {
  return vuelos.map(({ id, texto }) => (
    <div
      key={id}
      ref={(nodo) => {
        if (nodo) nodosRef.current.set(id, nodo);
        return () => {
          nodosRef.current.delete(id);
        };
      }}
      className="absolute top-0 left-0 z-2 rounded-[0.3rem] bg-cobalto px-[0.6rem] py-[0.3rem] text-[0.85rem] font-semibold whitespace-nowrap text-white shadow-[0_10px_22px_-8px_#174edd99]"
      aria-hidden="true"
    >
      {texto}
    </div>
  ));
}
