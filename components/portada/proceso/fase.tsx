'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const limitar = (n: number) => Math.min(1, Math.max(0, n));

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

  const valor = useMemo(() => ({ fase, ponerLista }), [fase]);

  return <Fase.Provider value={valor}>{children}</Fase.Provider>;
}

export function useFase() {
  return useContext(Fase);
}
