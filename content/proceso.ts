import type { Bilingue } from '@/lib/rutas';

export interface Fase {
  titulo: string;
  texto: string;
  recibes: string;
  necesitamos: string;
}

export interface TextosAnalisis {
  /** Tarea manual que atasca el proceso. */
  cuelloDeBotella: string;
  /** Punto por el que comienza la mejora. */
  inicio: string;
  correo: string;
  mensajes: string;
  archivos: string;
  /** Herramienta de hojas de cálculo. */
  hojas: string;
  agenda: string;
}

export interface TextosPrototipo {
  hoy: string;
  tareas: string;
  solicitudes: string;
  agenda: string;
  /** Cambio que pide el equipo al revisar la pantalla. */
  peticionCambio: string;
  /** Estado de aprobación del prototipo. */
  acuerdo: string;
  /** Nombre junto al puntero de Almates. */
  almates: string;
  /** Etiqueta junto al puntero del equipo cliente. */
  tuEquipo: string;
}

export interface TextosDesarrollo {
  pruebas: string;
  hoy: string;
  correo: string;
  datos: string;
  agenda: string;
}

export interface TextosLanzamiento {
  hoy: string;
  publicar: string;
  enMarcha: string;
  tareas: string;
  confirmarCita: string;
  archivarContrato: string;
  enviarRespuesta: string;
  prepararReunion: string;
  resueltas: string;
  /** Saludo a Marta en la pantalla móvil. */
  saludo: string;
  /** Hora de la cita que aparece en el móvil. */
  hora: string;
  /** Acción para entrar en la cita desde el móvil. */
  entrar: string;
  /** Confirmación de que el equipo ya usa la aplicación. */
  avisoEquipo: string;
  /** Nombre junto al puntero de Almates. */
  almates: string;
  /** Nombre junto al puntero de Lucía. */
  lucia: string;
  /** Nombre junto al puntero de Iván. */
  ivan: string;
}

export interface ProcesoTextos {
  titulo: string;
  etiquetas: {
    recibes: string;
    necesitamos: string;
  };
  fases: readonly [Fase, Fase, Fase, Fase];
  escenas: {
    analisis: TextosAnalisis;
    prototipo: TextosPrototipo;
    desarrollo: TextosDesarrollo;
    lanzamiento: TextosLanzamiento;
  };
}

export const proceso: Bilingue<ProcesoTextos> = {
  es: {
    titulo: 'De la primera reunión al sistema en marcha.',
    etiquetas: {
      recibes: 'Recibes',
      necesitamos: 'Necesitamos',
    },
    fases: [
      {
        titulo: 'Análisis',
        texto:
          'Vemos cómo trabaja tu equipo y dónde se atasca. Si los pedidos llegan por correo, medimos cuánto tarda cada uno en pasar al almacén.',
        recibes: 'Mapa del proceso, alcance, presupuesto y plazos',
        necesitamos: 'Ejemplos reales y alguien que conozca la tarea',
      },
      {
        titulo: 'Prototipo',
        texto:
          'Diseñamos una primera versión navegable. Tu equipo revisa las pantallas y decide qué hacer si falta stock o llega un pedido incompleto.',
        recibes: 'Prototipo interactivo con las pantallas acordadas',
        necesitamos: 'Que lo prueben quienes harán el trabajo',
      },
      {
        titulo: 'Desarrollo',
        texto:
          'Conectamos la aplicación a tus sistemas y probamos cada regla con casos reales. Puedes revisar los avances y pedir ajustes en cada entrega.',
        recibes: 'Versiones funcionales y pruebas',
        necesitamos: 'Acceso a los sistemas y tu opinión en cada entrega',
      },
      {
        titulo: 'Lanzamiento',
        texto:
          'Publicamos la aplicación, formamos a las personas que van a usarla y revisamos que los primeros pedidos se registren correctamente.',
        recibes: 'Aplicación, documentación y formación',
        necesitamos: 'Un rato de tu equipo para la formación',
      },
    ],
    escenas: {
      analisis: {
        cuelloDeBotella: 'Copiar a mano',
        inicio: 'Empezamos aquí',
        correo: 'Correo',
        mensajes: 'Mensajes',
        archivos: 'Archivos',
        hojas: 'Hojas',
        agenda: 'Agenda',
      },
      prototipo: {
        hoy: 'Hoy',
        tareas: 'Tareas',
        solicitudes: 'Solicitudes',
        agenda: 'Agenda',
        peticionCambio: 'La agenda, arriba',
        acuerdo: 'Acordado',
        almates: 'Almates',
        tuEquipo: 'Tu equipo',
      },
      desarrollo: {
        pruebas: 'Pruebas',
        hoy: 'Hoy',
        correo: 'Correo',
        datos: 'Datos',
        agenda: 'Agenda',
      },
      lanzamiento: {
        hoy: 'Hoy',
        publicar: 'Publicar',
        enMarcha: 'En marcha',
        tareas: 'Tareas',
        confirmarCita: 'Confirmar la cita',
        archivarContrato: 'Archivar contrato',
        enviarRespuesta: 'Enviar respuesta',
        prepararReunion: 'Preparar reunión',
        resueltas: 'Resueltas',
        saludo: 'Hola, Marta',
        hora: '11:00',
        entrar: 'Entrar',
        avisoEquipo: 'Tu equipo ya lo usa',
        almates: 'Almates',
        lucia: 'Lucía',
        ivan: 'Iván',
      },
    },
  },
  en: {
    titulo: 'From the first meeting to a working system.',
    etiquetas: {
      recibes: 'You get',
      necesitamos: 'We need',
    },
    fases: [
      {
        titulo: 'Analysis',
        texto:
          'We look at how your team works and where it gets stuck. If orders arrive by email, we measure how long each one takes to reach the warehouse.',
        recibes: 'Process map, scope, quote and timeline',
        necesitamos: 'Real examples and someone who knows the task',
      },
      {
        titulo: 'Prototype',
        texto:
          'We design a first clickable version. Your team reviews the screens and decides what to do when stock runs out or an order arrives incomplete.',
        recibes: 'Interactive prototype with the agreed screens',
        necesitamos: 'The people who do the work to try it',
      },
      {
        titulo: 'Development',
        texto:
          'We connect the application to your systems and test every rule with real cases. You can review progress and ask for changes at every delivery.',
        recibes: 'Working versions and tests',
        necesitamos: 'Access to your systems and your feedback at every delivery',
      },
      {
        titulo: 'Launch',
        texto:
          'We release the application, train the people who will use it and check that the first orders are recorded correctly.',
        recibes: 'Application, documentation and training',
        necesitamos: 'Some of your team’s time for training',
      },
    ],
    escenas: {
      analisis: {
        cuelloDeBotella: 'Copy by hand',
        inicio: 'We start here',
        correo: 'Email',
        mensajes: 'Messages',
        archivos: 'Files',
        hojas: 'Sheets',
        agenda: 'Schedule',
      },
      prototipo: {
        hoy: 'Today',
        tareas: 'Tasks',
        solicitudes: 'Requests',
        agenda: 'Schedule',
        peticionCambio: 'Schedule on top',
        acuerdo: 'Approved',
        almates: 'Almates',
        tuEquipo: 'Your team',
      },
      desarrollo: {
        pruebas: 'Tests',
        hoy: 'Today',
        correo: 'Email',
        datos: 'Data',
        agenda: 'Schedule',
      },
      lanzamiento: {
        hoy: 'Today',
        publicar: 'Publish',
        enMarcha: 'Now live',
        tareas: 'Tasks',
        confirmarCita: 'Confirm the visit',
        archivarContrato: 'File the contract',
        enviarRespuesta: 'Send the reply',
        prepararReunion: 'Plan the meeting',
        resueltas: 'Resolved',
        saludo: 'Hi, Marta',
        hora: '11:00',
        entrar: 'Join',
        avisoEquipo: 'Your team is using it',
        almates: 'Almates',
        lucia: 'Lucía',
        ivan: 'Iván',
      },
    },
  },
};
