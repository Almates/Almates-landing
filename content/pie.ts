import type { Bilingue } from '@/lib/rutas';

export interface PieTextos {
  navegacion: string;
  inicio: string;
  lema: string;
  cta: string;
  empresa: string;
  casos: string;
  proyectos: string;
  legal: string;
  privacidad: string;
  cookies: string;
  terminos: string;
  derechos: (anio: number) => string;
  alcance: string;
}

export const pie: Bilingue<PieTextos> = {
  es: {
    navegacion: 'Pie de página',
    inicio: 'AlmaTech, volver al inicio',
    lema: 'Un solo equipo, de la interfaz a los datos.',
    cta: 'Cuéntanos tu proyecto',
    empresa: 'Empresa',
    casos: 'Casos de uso',
    proyectos: 'Proyectos',
    legal: 'Legal',
    privacidad: 'Política de privacidad',
    cookies: 'Política de cookies',
    terminos: 'Términos de uso',
    derechos: (anio) => `© ${anio} AlmaTech`,
    alcance: 'Trabajamos en remoto con Latinoamérica y Estados Unidos',
  },
  en: {
    navegacion: 'Footer',
    inicio: 'AlmaTech, back to home',
    lema: 'One team, from interface to data.',
    cta: 'Tell us about your project',
    empresa: 'Company',
    casos: 'Use cases',
    proyectos: 'Projects',
    legal: 'Legal',
    privacidad: 'Privacy policy',
    cookies: 'Cookie policy',
    terminos: 'Terms of use',
    derechos: (anio) => `© ${anio} AlmaTech`,
    alcance: 'We work remotely with Latin America and the United States',
  },
};
