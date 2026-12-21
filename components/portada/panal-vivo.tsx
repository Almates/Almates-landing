'use client';

import { animate, type AnimationPlaybackControls } from 'motion';
import { useEffect, useRef, type ReactNode } from 'react';
import { REDUCIDO } from './proceso/consulta';

/**
 * Lista del panal de Tecnologías (`<ul>`). La primera vez que se ve al 30 %, los logos se montan del centro hacia
 * fuera con un muelle (antes dist/motion.js). Hasta entonces quedan transparentes; sin JavaScript o con movimiento
 * reducido se ven siempre. Las celdas (`<li>`) llegan ya pintadas desde el servidor.
 */
export function PanalVivo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const panal = lista.current;
    if (!panal) return;
    const celdas = [...panal.children] as HTMLElement[];
    const reducido = matchMedia(REDUCIDO);
    const animaciones: AnimationPlaybackControls[] = [];
    const mostrar = () => celdas.forEach((celda) => celda.removeAttribute('style'));
    if (!reducido.matches) celdas.forEach((celda) => (celda.style.opacity = '0'));
    reducido.addEventListener('change', mostrar);

    const observador = new IntersectionObserver(
      ([entrada], este) => {
        if (!entrada.isIntersecting) return;
        este.disconnect();
        if (reducido.matches) return;
        const caja = panal.getBoundingClientRect();
        const sitios = celdas.map((celda) => {
          const { left, top, width, height } = celda.getBoundingClientRect();
          return { x: left + width / 2 - caja.left - caja.width / 2, y: top + height / 2 - caja.top - caja.height / 2 };
        });
        celdas.forEach((celda, i) => {
          const { x, y } = sitios[i];
          animaciones.push(
            animate(
              celda,
              { opacity: [0, 1], x: [x * 0.22, 0], y: [y * 0.22, 0], scale: [0.6, 1] },
              { type: 'spring', stiffness: 130, damping: 17, delay: (Math.hypot(x, y) / caja.width) * 0.9 },
            ),
          );
        });
      },
      { threshold: 0.3 },
    );
    observador.observe(panal);

    return () => {
      observador.disconnect();
      reducido.removeEventListener('change', mostrar);
      animaciones.forEach((animacion) => animacion.stop());
      mostrar();
    };
  }, []);

  return (
    <ul ref={lista} aria-label={etiqueta}>
      {children}
    </ul>
  );
}
