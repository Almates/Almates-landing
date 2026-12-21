'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { animate } from 'motion';

const limitar = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Contenedor del sistema por capas (dist/portada.js). La escena gira un poco con el puntero, las capas se juntan
 * cuando sale por arriba, los hilos se paran fuera de pantalla y, salvo con movimiento reducido, entra subiendo
 * en una sola pieza y se abre en tres. Las clases `lista` y `viva` las lee el CSS (globals.css y los hilos).
 */
export function CapasVivas({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const capas = raiz.current;
    if (!capas) return;
    const hero = capas.closest('section') ?? capas;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

    // La escena gira un poco con el puntero y las capas se juntan cuando sale por arriba.
    const giro = { x: 0, y: 0, s: 0, tx: 0, ty: 0 };
    let apertura = 1;
    let pendiente = 0;
    function cierre() {
      const { bottom } = capas!.getBoundingClientRect();
      return limitar((innerHeight * 0.82 - bottom) / (innerHeight * 0.5));
    }
    function girar() {
      pendiente = 0;
      const baja = cierre();
      giro.x += (giro.tx - giro.x) * 0.08;
      giro.y += (giro.ty - giro.y) * 0.08;
      giro.s += (baja - giro.s) * 0.16;
      capas!.style.setProperty('--px', giro.x.toFixed(4));
      capas!.style.setProperty('--py', giro.y.toFixed(4));
      capas!.style.setProperty('--g', (apertura * (1 - giro.s * 0.78)).toFixed(4));
      if (Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) + Math.abs(baja - giro.s) > 0.002) pedir();
    }
    function pedir() {
      if (!pendiente && !reduceMotion.matches) pendiente = requestAnimationFrame(girar);
    }
    const alDesplazar = () => scrollY < (hero as HTMLElement).offsetHeight && pedir();
    const alMover = (evento: Event) => {
      const e = evento as PointerEvent;
      if (e.pointerType === 'touch') return;
      giro.tx = e.clientX / innerWidth - 0.5;
      giro.ty = e.clientY / innerHeight - 0.5;
      pedir();
    };
    const alCambiar = () => capas.removeAttribute('style');

    const pantalla = new IntersectionObserver(([e]) => capas.classList.toggle('viva', e.isIntersecting));
    pantalla.observe(capas);
    addEventListener('scroll', alDesplazar, { passive: true });
    hero.addEventListener('pointermove', alMover, { passive: true });
    reduceMotion.addEventListener('change', alCambiar);

    capas.classList.add('lista');
    const animaciones: { stop: () => void }[] = [];
    if (!reduceMotion.matches) {
      // Entrada: sube una sola pieza y después se abre en tres.
      apertura = 0.08;
      capas.style.setProperty('--g', String(apertura));
      animaciones.push(
        animate(capas, { opacity: [0, 1], y: [120, 0] }, { duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }),
        animate(0.08, 1, {
          type: 'spring',
          stiffness: 46,
          damping: 13,
          delay: 0.85,
          onUpdate: (valor) => {
            apertura = valor;
            pedir();
          },
        }),
      );
    }

    return () => {
      for (const animacion of animaciones) animacion.stop();
      cancelAnimationFrame(pendiente);
      pantalla.disconnect();
      removeEventListener('scroll', alDesplazar);
      hero.removeEventListener('pointermove', alMover, { passive: true } as EventListenerOptions);
      reduceMotion.removeEventListener('change', alCambiar);
    };
  }, []);

  return (
    <div
      ref={raiz}
      className={
        'capas pointer-events-none relative mt-[1.4rem] h-[calc(810px*var(--e))] text-marino select-none ' +
        '[perspective-origin:50%_30%] [perspective:2600px] ' +
        'max-[1000px]:mt-8 max-[720px]:mt-3 max-[720px]:h-[calc(790px*var(--e))] max-[720px]:[perspective:1800px] ' +
        // Los hilos se paran cuando la escena no está en pantalla.
        '[&:not(.viva)_.pulso]:[animation-play-state:paused]'
      }
      aria-hidden="true"
      inert
    >
      {children}
    </div>
  );
}
