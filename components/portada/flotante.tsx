'use client';

import { useCallback, useRef, type ReactNode } from 'react';
import { useLigadoAlScroll } from './ligado';

const PROPIEDADES = ['--y'];

/**
 * Ventana de Servicios que se desplaza un poco respecto al marco al hacer scroll (`data-velocidad`, antes
 * dist/motion.js): `--y` vale la distancia del centro del marco al centro de la ventana por la velocidad. La clase
 * usa `translate3d(0,var(--y,0),0)`.
 */
export function Flotante({ velocidad, className, children }: { velocidad: number; className: string; children: ReactNode }) {
  const nodo = useRef<HTMLDivElement>(null);
  const calcular = useCallback(
    (el: HTMLElement) => {
    const caja = el.parentElement!.getBoundingClientRect();
    const h = innerHeight;
    if (caja.bottom < -h * 0.5 || caja.top > h * 1.5) return;
    const desplazamiento = (caja.top + caja.height / 2 - h / 2) * velocidad;
    return () => el.style.setProperty('--y', desplazamiento.toFixed(1) + 'px');
    },
    [velocidad],
  );
  useLigadoAlScroll(nodo, PROPIEDADES, calcular);
  return (
    <div ref={nodo} className={className} data-velocidad={velocidad}>
      {children}
    </div>
  );
}
