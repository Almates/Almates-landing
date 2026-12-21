'use client';

import { animate, type AnimationPlaybackControls } from 'motion';
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { fotogramas, type Pistas } from '@/lib/guion';
import { GUIONES, type Guion } from './guiones';

const ESTRECHO = '(max-width: 960px)';
const REDUCIDO = '(prefers-reduced-motion: reduce)';

const limitar = (n: number) => Math.min(1, Math.max(0, n));

/** Estado de una media query. En el servidor (y al hidratar) vale false: ancho y con movimiento. */
function useConsulta(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const lista = matchMedia(consulta);
      lista.addEventListener('change', avisar);
      return () => lista.removeEventListener('change', avisar);
    },
    () => matchMedia(consulta).matches,
    () => false,
  );
}

const Fase = createContext<{ fase: number; ponerLista: (lista: HTMLOListElement | null) => void }>({
  fase: 0,
  ponerLista: () => {},
});

/**
 * Fase activa de Proceso (la parte de dist/motion.js que mira la lista de fases). La fase es la última cuyo título
 * ha pasado la mitad de la ventana, y `--avance` (la línea azul de la lista) va de 0 a 1 según esa misma marca.
 * Sin JavaScript se queda la fase 0 y la línea entera, como en la web estática.
 */
export function ProcesoVivo({ children }: { children: ReactNode }) {
  const [lista, ponerLista] = useState<HTMLOListElement | null>(null);
  const [fase, ponerFase] = useState(0);

  useEffect(() => {
    if (!lista) return;
    let pendiente = 0;
    const pintar = () => {
      pendiente = 0;
      const marca = innerHeight * 0.5;
      const caja = lista.getBoundingClientRect();
      const cimas = [...lista.querySelectorAll(':scope > li')].map((li) => li.getBoundingClientRect().top);
      lista.style.setProperty('--avance', limitar((marca - caja.top) / caja.height).toFixed(4));
      ponerFase(Math.max(0, cimas.filter((cima) => cima < marca).length - 1));
    };
    const pedir = () => {
      if (!pendiente) pendiente = requestAnimationFrame(pintar);
    };
    const tamano = new ResizeObserver(pedir);
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    addEventListener('pageshow', pedir);
    tamano.observe(document.body);
    pedir();
    return () => {
      cancelAnimationFrame(pendiente);
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      removeEventListener('pageshow', pedir);
      tamano.disconnect();
    };
  }, [lista]);

  return <Fase.Provider value={{ fase, ponerLista }}>{children}</Fase.Provider>;
}

/** Lista de fases con su línea de avance (`--avance` la escribe ProcesoVivo). */
export function ListaFases({ className, children }: { className: string; children: ReactNode }) {
  const { ponerLista } = useContext(Fase);
  return (
    <ol ref={ponerLista} className={className}>
      {children}
    </ol>
  );
}

/** Marco de las láminas en pantallas anchas: se ve la de la fase activa. */
export function Lienzo({ className, children }: { className: string; children: ReactNode }) {
  const { fase } = useContext(Fase);
  return (
    <div className={className} data-fase={fase} aria-hidden="true">
      {children}
    </div>
  );
}

const TRANSFORMACIONES = ['x', 'y', 'rotate', 'scale', 'scaleX', 'scaleY'];

/**
 * La web estática usa Motion 14, que en SVG no tocaba `transform-origin`: giros y escalas partían de la esquina de
 * cada pieza (el 0 0 del navegador) salvo donde el CSS pone `center`. Motion 15 pone siempre 50 % 50 %. Para que el
 * dibujo se mueva igual, a las piezas que se transforman sin origen propio y sin origen en el CSS se les fija 0 0.
 */
function conOrigen(nodo: SVGElement, pistas: Pistas): Pistas {
  if ('originX' in pistas || 'originY' in pistas) return pistas;
  if (!TRANSFORMACIONES.some((clave) => clave in pistas)) return pistas;
  if (getComputedStyle(nodo).transformOrigin !== '0px 0px') return pistas;
  return { ...pistas, originX: [0], originY: [0] };
}

/**
 * Reproduce el guion sobre el SVG mientras `activa` sea true (dist/proceso.js). La primera vez crea las animaciones;
 * al pararse las pausa y al volver empiezan desde 0. Al desmontar las detiene.
 */
function useEscena(svg: React.RefObject<SVGSVGElement | null>, [dura, escribir]: Guion, activa: boolean, ronda: number) {
  const vivas = useRef<AnimationPlaybackControls[] | null>(null);

  useEffect(() => {
    const raiz = svg.current;
    if (!raiz || !activa) return;
    if (!vivas.current) {
      const creadas: AnimationPlaybackControls[] = [];
      escribir((que, pistas) => {
        const nodos = [...raiz.querySelectorAll<SVGElement>(que)];
        nodos.forEach((nodo, i) => {
          const propias = conOrigen(nodo, typeof pistas === 'function' ? pistas(i, nodos.length) : pistas);
          for (const [clave, pista] of Object.entries(propias)) {
            const { valores, tiempos, curvas } = fotogramas(pista, dura);
            // «damping: 0» no cambia la curva: obliga a Motion a mover también la opacidad por JavaScript. Si la
            // llevara el navegador, tendría otro reloj y en un equipo lento se separaría del resto de la escena.
            const opciones = { duration: dura, times: tiempos, ease: curvas, repeat: Infinity, damping: 0 };
            creadas.push(animate(nodo, { [clave]: valores }, opciones));
          }
        });
      });
      vivas.current = creadas;
    } else {
      vivas.current.forEach((una) => {
        una.time = 0;
        una.play();
      });
    }
    return () => vivas.current?.forEach((una) => una.pause());
  }, [svg, dura, escribir, activa, ronda]);

  // Con StrictMode este efecto se desmonta y se vuelve a montar: al volver se crean animaciones nuevas, nunca dos.
  useEffect(
    () => () => {
      vivas.current?.forEach((una) => una.stop());
      vivas.current = null;
    },
    [],
  );

  return vivas;
}

// Clases de la lámina. La ancha está en el marco, apilada con las otras; la estrecha va dentro de su fase y solo
// existe con JavaScript (sin él el marco se oculta en móvil y no se ve ninguna, como en la web estática).
const ANCHA =
  'lamina w-full [font:700_14px_var(--font-sans)] tracking-[-0.01em] select-none block overflow-visible [grid-area:1/1] max-h-[max(16rem,calc(100svh-21.5rem))] opacity-0 invisible [transform:translateY(1.25rem)_scale(0.97)] [transition:opacity_0.3s,visibility_0s_0.3s,transform_0.7s_var(--ease-salida)] data-actual:opacity-100 data-actual:visible data-actual:[transform:none] data-actual:[transition-delay:0.12s,0s,0.12s]';
const ESTRECHA =
  'lamina w-full [font:700_14px_var(--font-sans)] tracking-[-0.01em] select-none hidden js:max-[960px]:block overflow-hidden max-w-[30rem] mt-6 mx-0 mb-1 rounded-marca bg-[radial-gradient(#b4c7e4_1px,transparent_1.4px)] bg-center bg-size-[20px_20px]';

/**
 * Una lámina de Proceso. El dibujo (children) es la escena terminada; solo se mueve si se ve en pantalla (20 %),
 * si es la de la fase activa (o, en pantallas estrechas, la de su fase) y sin movimiento reducido. Si alguien activa
 * el movimiento reducido con la escena en marcha, el SVG se vuelve a montar y queda el dibujo original.
 */
export function Lamina({ indice, estrecha = false, children }: { indice: number; estrecha?: boolean; children: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);
  const { fase } = useContext(Fase);
  const estrecho = useConsulta(ESTRECHO);
  const reducido = useConsulta(REDUCIDO);
  const [visible, ponerVisible] = useState(false);
  const [ronda, ponerRonda] = useState(0);

  const activa = visible && !reducido && estrecha === estrecho && (estrecho || fase === indice);
  const vivas = useEscena(svg, GUIONES[indice], activa, ronda);

  useEffect(() => {
    const nodo = svg.current;
    if (!nodo) return;
    const observador = new IntersectionObserver(([entrada]) => ponerVisible(entrada.isIntersecting), { threshold: 0.2 });
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [ronda]);

  useEffect(() => {
    const consulta = matchMedia(REDUCIDO);
    const alCambiar = () => {
      if (!consulta.matches || !vivas.current) return;
      vivas.current.forEach((una) => una.stop());
      vivas.current = null;
      ponerRonda((r) => r + 1);
    };
    consulta.addEventListener('change', alCambiar);
    return () => consulta.removeEventListener('change', alCambiar);
  }, [vivas]);

  return (
    <svg
      key={ronda}
      ref={svg}
      className={estrecha ? ESTRECHA : ANCHA}
      viewBox="0 0 480 390"
      aria-hidden="true"
      data-actual={!estrecha && fase === indice ? '' : undefined}
      data-corre={activa ? '' : undefined}
    >
      {children}
    </svg>
  );
}
