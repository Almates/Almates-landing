import { useEffect, type RefObject } from 'react';
import { alCuadro, pedirCuadro, type Escritura } from '@/lib/cuadro-scroll';
import { REDUCIDO } from './proceso/consulta';

/**
 * Movimiento ligado al desplazamiento (la parte de dist/motion.js que escribe variables CSS en un elemento).
 * `calcular` lee posiciones y devuelve la escritura de las variables `propiedades`; corre en el cuadro compartido de
 * lib/cuadro-scroll.ts. Con movimiento reducido no se calcula nada y las variables se quitan (al activarlo también).
 */
export function useLigadoAlScroll(
  ref: RefObject<HTMLElement | null>,
  propiedades: string[],
  calcular: (nodo: HTMLElement) => Escritura,
) {
  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;
    const reducido = matchMedia(REDUCIDO);
    const limpiar = () => {
      propiedades.forEach((propiedad) => nodo.style.removeProperty(propiedad));
      if (!nodo.style.length) nodo.removeAttribute('style');
    };
    const reiniciar = () => {
      limpiar();
      pedirCuadro();
    };
    const baja = alCuadro(() => (reducido.matches ? undefined : calcular(nodo)));
    reducido.addEventListener('change', reiniciar);
    return () => {
      baja();
      reducido.removeEventListener('change', reiniciar);
      limpiar();
    };
  }, [ref, propiedades, calcular]);
}
