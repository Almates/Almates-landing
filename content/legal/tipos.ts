import type { ReactNode } from 'react';

/** Una página legal: la portada del texto, el resumen y los apartados. El `id` de cada apartado es el mismo en los dos idiomas. */
export interface PaginaLegal {
  titulo: string;
  descripcion: string;
  resumen: ReactNode[];
  secciones: { id: string; titulo: string; contenido: ReactNode }[];
}
