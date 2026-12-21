import type { Bilingue } from '@/lib/rutas';

export interface PreguntasTextos {
  titulo: string;
  preguntas: { pregunta: string; respuesta: string }[];
}

export const preguntas: Bilingue<PreguntasTextos> = {
  es: {
    titulo: 'Preguntas antes de empezar.',
    preguntas: [
      {
        pregunta: '¿Tengo que cambiar los programas que ya uso?',
        respuesta:
          'De entrada, no. Primero comprobamos si tienen una API o una forma de importar y exportar datos. Si alguno impide resolver la tarea, te lo explicamos antes de proponer un cambio.',
      },
      {
        pregunta: '¿Qué ocurre si la IA se equivoca?',
        respuesta:
          'Diseñamos el sistema contando con ello. Acordamos contigo qué datos debe revisar una persona, y esos datos no se guardan hasta que alguien los confirma.',
      },
      {
        pregunta: '¿Cuánto cuesta un proyecto?',
        respuesta:
          'Depende de las pantallas, los sistemas que haya que conectar y las reglas de cada tarea. Lo concretamos después del análisis, cuando el alcance está claro.',
      },
      {
        pregunta: '¿Cuánto tiempo lleva?',
        respuesta:
          'También depende del alcance. Recomendamos empezar por una sola tarea, ponerla en marcha y ampliar a partir de ahí.',
      },
      {
        pregunta: '¿Qué necesito para la primera conversación?',
        respuesta:
          'Un ejemplo real de la tarea, como un pedido o una factura, y alguien que pueda contarnos cómo se resuelve hoy.',
      },
      {
        pregunta: '¿Qué pasa después del lanzamiento?',
        respuesta:
          'Formamos a las personas que van a usar la aplicación y revisamos contigo los primeros casos reales. Después seguimos con el soporte que acordemos según lo que necesite tu equipo.',
      },
      {
        pregunta: '¿Y si el sistema lo hizo otro equipo?',
        respuesta:
          'También le damos soporte. Primero revisamos cómo está construido y en qué estado se encuentra. Con eso acordamos qué cubre el soporte.',
      },
    ],
  },
  en: {
    titulo: 'Questions before we start.',
    preguntas: [
      {
        pregunta: 'Do I have to replace the software I already use?',
        respuesta:
          'Usually not. First we check whether it has an API or a way to import and export data. If one of your programs gets in the way, we explain why before suggesting a change.',
      },
      {
        pregunta: 'What happens if the AI gets it wrong?',
        respuesta:
          'We design the system expecting it. We agree with you on which data a person must review, and that data isn’t saved until someone confirms it.',
      },
      {
        pregunta: 'How much does a project cost?',
        respuesta:
          'It depends on the screens, the systems to connect and the rules of each task. We give you a figure after the analysis, once the scope is clear.',
      },
      {
        pregunta: 'How long does it take?',
        respuesta:
          'That also depends on the scope. We recommend starting with a single task, getting it running and growing from there.',
      },
      {
        pregunta: 'What do I need for the first conversation?',
        respuesta:
          'A real example of the task, such as an order or an invoice, and someone who can tell us how it’s handled today.',
      },
      {
        pregunta: 'What happens after launch?',
        respuesta:
          'We train the people who will use the application and review the first real cases with you. After that, we continue with the support we agree on, based on what your team needs.',
      },
      {
        pregunta: 'What if another team built the system?',
        respuesta:
          'We support it too. First we review how it’s built and what condition it’s in. Then we agree on what the support covers.',
      },
    ],
  },
};
