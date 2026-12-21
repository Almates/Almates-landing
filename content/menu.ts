import type { Bilingue, Idioma } from '@/lib/rutas';

export interface MenuTextos {
  saltar: string;
  inicio: string;
  abrir: string;
  cerrar: string;
  navegacion: string;
  demo: string;
  servicios: string;
  usos: string;
  proyectos: string;
  proceso: string;
  conocenos: string;
  contacto: string;
}

export const menu: Bilingue<MenuTextos> = {
  es: {
    saltar: 'Saltar al contenido',
    inicio: 'Almates, inicio',
    abrir: 'Abrir menú',
    cerrar: 'Cerrar menú',
    navegacion: 'Principal',
    demo: 'Demo',
    servicios: 'Servicios',
    usos: 'Usos',
    proyectos: 'Proyectos',
    proceso: 'Proceso',
    conocenos: 'Conócenos',
    contacto: 'Contacto',
  },
  en: {
    saltar: 'Skip to content',
    inicio: 'Almates, home',
    abrir: 'Open menu',
    cerrar: 'Close menu',
    navegacion: 'Main',
    demo: 'Demo',
    servicios: 'Services',
    usos: 'Use cases',
    proyectos: 'Projects',
    proceso: 'Process',
    conocenos: 'About us',
    contacto: 'Contact',
  },
};

/** Cada idioma se nombra en su propio idioma. El selector enseña el nombre del otro. */
export const nombresIdioma: Record<Idioma, string> = { en: 'English', es: 'Español' };
