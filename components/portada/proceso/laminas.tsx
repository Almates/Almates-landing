'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ESTRECHO, REDUCIDO, useConsulta } from './consulta';
import { useEscena } from './escena';
import { useFase } from './fase';
import { GUIONES } from './guiones';

/** Lista de fases con su línea de avance (`--avance` la escribe ProcesoVivo). */
export function ListaFases({ className, children }: { className: string; children: ReactNode }) {
  const { ponerLista } = useFase();
  return (
    <ol ref={ponerLista} className={className}>
      {children}
    </ol>
  );
}

/** Marco de las láminas en pantallas anchas: se ve la de la fase activa. */
export function Lienzo({ className, children }: { className: string; children: ReactNode }) {
  const { fase } = useFase();
  return (
    <div className={className} data-fase={fase} aria-hidden="true">
      {children}
    </div>
  );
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
  const { fase } = useFase();
  const estrecho = useConsulta(ESTRECHO);
  const reducido = useConsulta(REDUCIDO);
  const [visible, ponerVisible] = useState(false);

  const activa = visible && !reducido && estrecha === estrecho && (estrecho || fase === indice);
  const ronda = useEscena(svg, GUIONES[indice], activa);

  useEffect(() => {
    const nodo = svg.current;
    if (!nodo) return;
    const observador = new IntersectionObserver(([entrada]) => ponerVisible(entrada.isIntersecting), { threshold: 0.2 });
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [ronda]);

  return (
    <svg
      key={ronda}
      ref={svg}
      className={estrecha ? ESTRECHA : ANCHA}
      viewBox="0 0 480 390"
      aria-hidden="true"
      data-actual={!estrecha && fase === indice ? '' : undefined}
      // data-corre se conserva por paridad con dist/proceso.js, que lo pone en la lámina que corre, y para las pruebas e2e.
      data-corre={activa ? '' : undefined}
    >
      {children}
    </svg>
  );
}
