import type { RefObject } from 'react';
import { useLigadoAlScroll } from './ligado';

const PROPIEDADES = ['--tilt', '--scale'];
const limitar = (n: number) => Math.min(1, Math.max(0, n));

function calcular(panel: HTMLElement) {
  // El hueco es el marco que contiene al panel (`.demo-hueco`): su posición manda, no la del panel inclinado.
  const hueco = panel.parentElement!.getBoundingClientRect().top;
  const h = innerHeight;
  if (hueco >= h || hueco <= -h) return;
  const t = limitar((h - hueco) / (h * 0.75));
  return () => {
    panel.style.setProperty('--tilt', ((1 - t) * 13).toFixed(2) + 'deg');
    panel.style.setProperty('--scale', (0.93 + t * 0.07).toFixed(4));
  };
}

/**
 * El panel de la demo (`#ejemplo`) llega inclinado y algo pequeño y se endereza al subir por la pantalla (antes
 * dist/motion.js): `--tilt` va de 13deg a 0 y `--scale` de 0.93 a 1 cuando el hueco ha subido tres cuartos de pantalla.
 * `.app` los lee en su transform.
 */
export function useInclinacion(panel: RefObject<HTMLElement | null>) {
  useLigadoAlScroll(panel, PROPIEDADES, calcular);
}
