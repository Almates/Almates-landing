'use client';

import { useCallback, useRef } from 'react';
import { useLigadoAlScroll } from './ligado';

const PROPIEDADES = ['--y'];

/**
 * Franja inclinada de la trama de Garantías (`<i data-velocidad>` en dist/): se desplaza un poco respecto al marco al
 * hacer scroll, con la misma fórmula que Flotante (el marco es el padre). La clase usa `translate3d(var(--y,0),0,0)`.
 */
export function Franja({ velocidad, className }: { velocidad: number; className: string }) {
  const nodo = useRef<HTMLElement>(null);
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
  return <i ref={nodo} className={className} data-velocidad={velocidad} />;
}
