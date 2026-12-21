import { useSyncExternalStore } from 'react';

export const ESTRECHO = '(max-width: 960px)';
export const REDUCIDO = '(prefers-reduced-motion: reduce)';

interface Fuente {
  suscribir: (avisar: () => void) => () => void;
  leer: () => boolean;
}

// Una sola MediaQueryList y unas funciones estables por consulta: así useSyncExternalStore no se desuscribe y vuelve
// a suscribir en cada render (las ocho láminas se vuelven a pintar en cada cambio de fase). Se crean en el cliente
// la primera vez que se piden.
const fuentes = new Map<string, Fuente>();

function fuente(consulta: string): Fuente {
  let f = fuentes.get(consulta);
  if (!f) {
    let lista: MediaQueryList | undefined;
    const obtener = () => (lista ??= matchMedia(consulta));
    f = {
      suscribir: (avisar) => {
        obtener().addEventListener('change', avisar);
        return () => obtener().removeEventListener('change', avisar);
      },
      leer: () => obtener().matches,
    };
    fuentes.set(consulta, f);
  }
  return f;
}

const enServidor = () => false;

/** Estado de una media query. En el servidor (y al hidratar) vale false: ancho y con movimiento. */
export function useConsulta(consulta: string): boolean {
  const { suscribir, leer } = fuente(consulta);
  return useSyncExternalStore(suscribir, leer, enServidor);
}
