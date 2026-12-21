import { useSyncExternalStore } from 'react';

// Aviso de que la demo de la portada ya funciona. Hasta entonces la sección y sus dos enlaces (el del menú y el del hero)
// siguen con `hidden`, como hacía dist/demo.js al terminar de montarse.
let lista = false;
const avisos = new Set<() => void>();

export function marcarDemoLista() {
  if (lista) return;
  lista = true;
  avisos.forEach((aviso) => aviso());
}

function suscribir(aviso: () => void) {
  avisos.add(aviso);
  return () => {
    avisos.delete(aviso);
  };
}

/** Verdadero cuando la demo está montada. En el servidor y en la hidratación es falso. */
export function useDemoLista(): boolean {
  return useSyncExternalStore(
    suscribir,
    () => lista,
    () => false,
  );
}
