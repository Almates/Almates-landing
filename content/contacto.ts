import type { Bilingue } from '@/lib/rutas';

/** Los valores enviados por el formulario se conservan en español en ambos idiomas. */
export type TipoContacto =
  | 'una aplicación a medida'
  | 'una integración entre sistemas'
  | 'una automatización con IA'
  | 'soporte para un sistema'
  | 'otro tipo de proyecto';

export type ProgramaContacto = 'correo' | 'Excel' | 'WhatsApp' | 'una tienda online' | 'un ERP' | 'un programa propio';

export interface ContactoTextos {
  cabeza: { titulo: string; texto: string };
  tipos: { valor: TipoContacto; etiqueta: string }[];
  leyendaTipos: string;
  etiquetaResumen: string;
  resumenPlaceholders: Record<TipoContacto, string>;
  programas: { valor: ProgramaContacto; etiqueta: string }[];
  leyendaProgramas: string;
  datos: {
    etiquetaGrupo: string;
    nombre: string;
    correo: string;
    empresa: string;
    telefono: string;
    opcional: string;
  };
  permiso: { antes: string; enlace: string; despues: string };
  nota: string;
  enviar: string;
  enviando: string;
  /** Los marcadores {0} se rellenan con formatear() de lib/formato.ts. */
  recibido: { titulo: string; texto: string; otro: string };
  ejemplos: {
    titulo: string;
    botones: string[];
    datos: { tipo: TipoContacto; tarea: string; programas: ProgramaContacto[] }[];
  };
  correo: {
    antes: string;
    direccion: string;
    asunto: string;
    copiar: string;
    copiado: string;
    seleccionada: string;
  };
  mensajes: {
    cuentaTarea: string;
    nombre: string;
    correoFalta: string;
    correoRevisa: string;
    privacidad: string;
    sinEnvio: string;
    limite: string;
    datos: string;
    version: string;
    enviandoMensaje: string;
    falloEnvio: string;
    cambialo: string;
  };
}

export const contacto: Bilingue<ContactoTextos> = {
  es: {
    cabeza: {
      titulo: '¿Qué tarea te quita más tiempo?',
      texto: 'Cuéntala como se la contarías a un compañero. Con eso empezamos a hablar.',
    },
    tipos: [
      { valor: 'una aplicación a medida', etiqueta: 'Aplicación a medida' },
      { valor: 'una integración entre sistemas', etiqueta: 'Integración' },
      { valor: 'una automatización con IA', etiqueta: 'Automatización con IA' },
      { valor: 'soporte para un sistema', etiqueta: 'Soporte' },
      { valor: 'otro tipo de proyecto', etiqueta: 'Otro' },
    ],
    leyendaTipos: 'Qué quieres construir',
    etiquetaResumen: 'Cómo se hace hoy esa tarea',
    resumenPlaceholders: {
      'una aplicación a medida': 'Los pedidos llegan por correo y los copiamos a mano en…',
      'una integración entre sistemas': 'Los datos del CRM no llegan a facturación, así que cada viernes…',
      'una automatización con IA': 'Cada mañana alguien lee los correos, los clasifica y contesta…',
      'soporte para un sistema': 'Tenemos una aplicación hecha hace unos años y necesitamos…',
      'otro tipo de proyecto': 'Cuéntanos qué tienes hoy y qué te gustaría que pasara…',
    },
    programas: [
      { valor: 'correo', etiqueta: 'Correo' },
      { valor: 'Excel', etiqueta: 'Excel' },
      { valor: 'WhatsApp', etiqueta: 'WhatsApp' },
      { valor: 'una tienda online', etiqueta: 'Tienda online' },
      { valor: 'un ERP', etiqueta: 'ERP' },
      { valor: 'un programa propio', etiqueta: 'Programa propio' },
    ],
    leyendaProgramas: 'Hoy usamos',
    datos: {
      etiquetaGrupo: 'Tus datos',
      nombre: 'Nombre',
      correo: 'Correo',
      empresa: 'Empresa',
      telefono: 'Teléfono o WhatsApp',
      opcional: 'Opcional',
    },
    permiso: {
      antes: 'He leído la ',
      enlace: 'política de privacidad',
      despues: ' y autorizo a AlmaTech a usar mis datos para responderme.',
    },
    nota: 'Usamos tus datos solo para responderte.',
    enviar: 'Enviar a AlmaTech',
    enviando: 'Enviando…',
    recibido: {
      titulo: 'Recibido, {0}.',
      texto: 'Lo leemos y te respondemos a {0}.',
      otro: 'Enviar otro mensaje',
    },
    ejemplos: {
      titulo: '¿No sabes por dónde empezar? Prueba con un ejemplo',
      botones: ['Copiamos pedidos a mano', 'Contestamos reservas una a una', 'La tienda y el almacén no cuadran'],
      datos: [
        {
          tipo: 'una automatización con IA',
          tarea:
            'Los pedidos llegan por correo en PDF y los copiamos a mano en el ERP. Cada uno nos lleva unos minutos y a veces se cuela un error.',
          programas: ['correo', 'un ERP'],
        },
        {
          tipo: 'una automatización con IA',
          tarea: 'Las reservas entran por WhatsApp y por correo. Las apuntamos en una hoja y contestamos una a una.',
          programas: ['correo', 'Excel', 'WhatsApp'],
        },
        {
          tipo: 'una integración entre sistemas',
          tarea: 'La tienda online y el almacén no comparten existencias. Las cuadramos cada día en una hoja.',
          programas: ['Excel', 'una tienda online'],
        },
      ],
    },
    correo: {
      antes: 'O escríbenos directamente a',
      direccion: 'almatech@tecalmates.com',
      asunto: 'Proyecto con AlmaTech',
      copiar: 'Copiar correo',
      copiado: 'Correo copiado',
      seleccionada: 'Dirección seleccionada. Usa la opción Copiar.',
    },
    mensajes: {
      cuentaTarea: 'Cuéntanos la tarea, aunque sea en una frase.',
      nombre: 'Dinos cómo te llamas.',
      correoFalta: 'Necesitamos un correo para responderte.',
      correoRevisa: 'Revisa el correo: parece que falta algo.',
      privacidad: 'Marca la casilla de privacidad para poder responderte.',
      sinEnvio: 'El envío por la web aún no está activo. Escríbenos a {0}.',
      limite: 'Hay demasiados envíos. Espera unos minutos o escríbenos a {0}.',
      datos: 'Revisa tu nombre, el correo y la descripción. También puedes escribirnos a {0}.',
      version: 'La política de privacidad cambió. Copia tu mensaje y recarga la página para revisar la nueva versión.',
      enviandoMensaje: 'Enviando tu mensaje…',
      falloEnvio: 'No pudimos confirmar la recepción. Vuelve a intentarlo o escríbenos a {0}.',
      cambialo: 'Cámbialo con tus palabras antes de enviarlo.',
    },
  },
  en: {
    cabeza: {
      titulo: 'Which task takes up the most time?',
      texto: 'Describe it the way you would to a coworker. That’s enough to start talking.',
    },
    tipos: [
      { valor: 'una aplicación a medida', etiqueta: 'Custom application' },
      { valor: 'una integración entre sistemas', etiqueta: 'Integration' },
      { valor: 'una automatización con IA', etiqueta: 'AI automation' },
      { valor: 'soporte para un sistema', etiqueta: 'Support' },
      { valor: 'otro tipo de proyecto', etiqueta: 'Other' },
    ],
    leyendaTipos: 'What you want to build',
    etiquetaResumen: 'How that task is done today',
    resumenPlaceholders: {
      'una aplicación a medida': 'Orders arrive by email and we copy them by hand into…',
      'una integración entre sistemas': 'CRM data doesn’t reach billing, so every Friday…',
      'una automatización con IA': 'Every morning someone reads the emails, sorts them and replies…',
      'soporte para un sistema': 'We have an application built a few years ago and we need…',
      'otro tipo de proyecto': 'Tell us what you have today and what you’d like to happen…',
    },
    programas: [
      { valor: 'correo', etiqueta: 'Email' },
      { valor: 'Excel', etiqueta: 'Excel' },
      { valor: 'WhatsApp', etiqueta: 'WhatsApp' },
      { valor: 'una tienda online', etiqueta: 'Online store' },
      { valor: 'un ERP', etiqueta: 'ERP' },
      { valor: 'un programa propio', etiqueta: 'In-house software' },
    ],
    leyendaProgramas: 'Today we use',
    datos: {
      etiquetaGrupo: 'Your details',
      nombre: 'Name',
      correo: 'Email',
      empresa: 'Company',
      telefono: 'Phone or WhatsApp',
      opcional: 'Optional',
    },
    permiso: {
      antes: 'I have read the ',
      enlace: 'privacy policy',
      despues: ' and authorize AlmaTech to use my data to reply to me.',
    },
    nota: 'We only use your data to reply to you.',
    enviar: 'Send to AlmaTech',
    enviando: 'Sending…',
    recibido: {
      titulo: 'Got it, {0}.',
      texto: 'We’ll read it and reply to {0}.',
      otro: 'Send another message',
    },
    ejemplos: {
      titulo: 'Not sure where to start? Try an example',
      botones: ['We copy orders by hand', 'We answer reservations one by one', 'Store and warehouse don’t match'],
      datos: [
        {
          tipo: 'una automatización con IA',
          tarea:
            'Orders arrive by email as PDFs and we copy them into the ERP by hand. Each one takes a few minutes and sometimes a mistake slips through.',
          programas: ['correo', 'un ERP'],
        },
        {
          tipo: 'una automatización con IA',
          tarea: 'Reservations come in through WhatsApp and email. We write them down in a spreadsheet and reply one by one.',
          programas: ['correo', 'Excel', 'WhatsApp'],
        },
        {
          tipo: 'una integración entre sistemas',
          tarea: 'The online store and the warehouse don’t share stock. We reconcile it every day in a spreadsheet.',
          programas: ['Excel', 'una tienda online'],
        },
      ],
    },
    correo: {
      antes: 'Or write to us directly at',
      direccion: 'almatech@tecalmates.com',
      asunto: 'Project with AlmaTech',
      copiar: 'Copy email',
      copiado: 'Email copied',
      seleccionada: 'Address selected. Use the Copy option.',
    },
    mensajes: {
      cuentaTarea: 'Tell us about the task, even in one sentence.',
      nombre: 'Tell us your name.',
      correoFalta: 'We need an email address to reply to you.',
      correoRevisa: 'Check the email address: something seems to be missing.',
      privacidad: 'Check the privacy box so we can reply to you.',
      sinEnvio: 'The form isn’t active yet. Write to us at {0}.',
      limite: 'Too many requests. Wait a few minutes or email us at {0}.',
      datos: 'Check your name, email and description. You can also email us at {0}.',
      version: 'The privacy policy has changed. Copy your message and reload this page to review the new version.',
      enviandoMensaje: 'Sending your message…',
      falloEnvio: 'We couldn’t confirm receipt. Try again or email us at {0}.',
      cambialo: 'Put it in your own words before sending it.',
    },
  },
};
