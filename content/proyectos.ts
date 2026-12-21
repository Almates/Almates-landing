import type { Bilingue } from '@/lib/rutas';

export interface ProyectosTextos {
  titulo: string;
  /** Lo que dice cada tarjeta, en el orden de las tarjetas (software, integración, IA). El título sale de `enlaces.ts`. */
  tarjetas: [string, string, string];
  nota: string;
}

export const proyectos: Bilingue<ProyectosTextos> = {
  es: {
    titulo: 'Sistemas que ya hemos construido.',
    tarjetas: [
      'Marketplace, finanzas, salud y galería de arte',
      'Facturación, pagos y tiendas conectadas',
      'Correos que se ordenan solos y documentos que responden',
    ],
    nota: 'Pantallas recreadas con datos de ejemplo.',
  },
  en: {
    titulo: 'Systems we’ve already built.',
    tarjetas: [
      'Marketplace, finance, healthcare and art gallery',
      'Billing, payments and connected stores',
      'Emails that sort themselves and documents that answer',
    ],
    nota: 'Screens recreated with sample data.',
  },
};
