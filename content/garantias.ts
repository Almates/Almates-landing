import type { Bilingue } from '@/lib/rutas';

export interface GarantiasTextos {
  titulo: { linea1: string; linea2: string };
  lista: { titulo: string; texto: string }[];
}

export const garantias: Bilingue<GarantiasTextos> = {
  es: {
    titulo: { linea1: 'La IA propone.', linea2: 'Tu equipo decide.' },
    lista: [
      {
        titulo: 'Revisión antes de guardar',
        texto: 'Una persona valida los datos que extrae la IA antes de que lleguen a tus sistemas.',
      },
      {
        titulo: 'Sobre lo que ya usas',
        texto: 'Conectamos tu tienda, tu almacén y tu correo para que sigan siendo tus herramientas.',
      },
      {
        titulo: 'Avances que puedes probar',
        texto: 'Cada entrega es una versión funcional que tu equipo usa con casos reales.',
      },
      {
        titulo: 'Un cierre ordenado',
        texto: 'Al terminar tienes la aplicación, su documentación y un equipo que sabe usarla.',
      },
    ],
  },
  en: {
    titulo: { linea1: 'AI suggests.', linea2: 'Your team decides.' },
    lista: [
      {
        titulo: 'Review before saving',
        texto: 'A person validates the data AI extracts before it reaches your systems.',
      },
      {
        titulo: 'Built on what you already use',
        texto: 'We connect your store, your warehouse and your email, so you keep the tools you have.',
      },
      {
        titulo: 'Progress you can try',
        texto: 'Every delivery is a working version that your team uses with real cases.',
      },
      {
        titulo: 'A clean handover',
        texto: 'At the end you have the application, its documentation and a team that knows how to use it.',
      },
    ],
  },
};
