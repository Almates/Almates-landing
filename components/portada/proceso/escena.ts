import { animate, type AnimationPlaybackControls } from 'motion';
import { useEffect, useRef, useState } from 'react';
import { fotogramas, type Pistas } from '@/lib/guion';
import { REDUCIDO } from './consulta';
import type { Guion } from './guiones';

// Solo importan las que giran o escalan: un desplazamiento (x, y) no depende del origen.
const GIROS_Y_ESCALAS = ['rotate', 'scale', 'scaleX', 'scaleY'];

/**
 * La web estática usa Motion 14, que en SVG no tocaba `transform-origin`: giros y escalas partían de la esquina de
 * cada pieza (el 0 0 del navegador) salvo donde el CSS pone `center`. Motion 15 pone siempre 50 % 50 %. Para que el
 * dibujo se mueva igual, a las piezas que giran o escalan sin origen propio y sin origen en el CSS se les fija 0 0.
 */
function conOrigen(nodo: SVGElement, pistas: Pistas): Pistas {
  if ('originX' in pistas || 'originY' in pistas) return pistas;
  if (!GIROS_Y_ESCALAS.some((clave) => clave in pistas)) return pistas;
  if (getComputedStyle(nodo).transformOrigin !== '0px 0px') return pistas;
  return { ...pistas, originX: [0], originY: [0] };
}

/**
 * Reproduce el guion sobre el SVG mientras `activa` sea true (dist/proceso.js). La primera vez crea las animaciones;
 * al pararse las pausa y al volver empiezan desde 0. Al desmontar las detiene.
 */
export function useEscena(svg: React.RefObject<SVGSVGElement | null>, guion: Guion, activa: boolean): number {
  const [dura, escribir] = guion;
  const vivas = useRef<AnimationPlaybackControls[] | null>(null);
  const [ronda, ponerRonda] = useState(0);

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

  return ronda;
}
