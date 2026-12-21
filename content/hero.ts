import type { Bilingue } from '@/lib/rutas';

interface TareaTextos {
  titulo: string;
  detalle: string;
  hecha: boolean;
  /** Etiqueta de la tarjeta: verde («Hecho»), violeta («IA») o neutra. */
  etiqueta: { tipo: 'ok' | 'ia' | 'neutra'; texto: string };
}

export interface HeroTextos {
  titulo: { linea1: string; linea2: string; resalte: string };
  lead: string;
  cta: string;
  /** Segundo botón: lleva a Usos (#use-cases). */
  usos: string;
  /** Ventana de la aplicación bajo los textos. Es decorativa: los colores de áreas y avisos van en el componente. */
  ventana: {
    app: string;
    nav: [string, string, string, string];
    equipo: string;
    areas: [string, string, string];
    ruta: [string, string];
    muestra: string;
    titulo: string;
    columnas: [string, string, string];
    tareas: TareaTextos[];
    citas: { nombre: string; detalle: string }[];
    dias: [string, string, string, string, string];
    aviso: { titulo: string; detalle: string };
    bandeja: string;
    todos: string;
    avisos: { nombre: string; estado: string }[];
  };
  /** Piezas de la capa del fondo que se revela alrededor del puntero, a los dos lados del haz de luz. */
  oculto: {
    buscar: string;
    sincronizado: string;
    borrador: string;
    revision: string;
    mencion: string;
    fecha: string;
    cita: string;
    pedido: string;
    etiquetas: [string, string];
    avance: string;
    lista: [string, string];
    documento: string;
    estado: string;
  };
  /** Frase de la franja inferior; la siguen los cuatro servicios (sus nombres salen de `enlaces.ts`). */
  pie: string;
}

export const hero: Bilingue<HeroTextos> = {
  es: {
    titulo: { linea1: 'Un solo equipo,', linea2: 'de la interfaz', resalte: 'a los datos.' },
    lead: 'Creamos aplicaciones a medida, conectamos tus sistemas e integramos IA para que tu equipo deje de copiar datos a mano.',
    cta: 'Cuéntanos tu proyecto',
    usos: 'Ver qué automatizamos',
    ventana: {
      app: 'Hoy',
      nav: ['Hoy', 'Agenda', 'Clientes', 'Mensajes'],
      equipo: 'Equipo',
      areas: ['Atención', 'Ventas', 'Administración'],
      ruta: ['Hoy', 'Tareas'],
      muestra: 'Datos de ejemplo',
      titulo: 'Tareas',
      columnas: ['Tareas', 'Agenda', 'Solicitudes resueltas'],
      tareas: [
        { titulo: 'Confirmar la cita de Marta', detalle: 'Hecho a las 09:12', hecha: true, etiqueta: { tipo: 'ok', texto: 'Hecho' } },
        { titulo: 'Archivar el contrato firmado', detalle: 'Hecho a las 09:40', hecha: true, etiqueta: { tipo: 'ok', texto: 'Hecho' } },
        { titulo: 'Revisar la respuesta a Iván', detalle: 'Borrador preparado con IA', hecha: false, etiqueta: { tipo: 'ia', texto: 'IA' } },
        { titulo: 'Preparar la reunión del equipo', detalle: 'Antes de las 12:00', hecha: false, etiqueta: { tipo: 'neutra', texto: 'Hoy' } },
      ],
      citas: [
        { nombre: 'Marta Gil', detalle: '09:30, primera visita' },
        { nombre: 'Iván Soler', detalle: '11:00, videollamada' },
        { nombre: 'Reunión del equipo', detalle: '12:15, sala grande' },
      ],
      dias: ['L', 'M', 'X', 'J', 'V'],
      aviso: { titulo: '3 mensajes nuevos', detalle: 'Ya clasificados' },
      bandeja: 'Mensajes',
      todos: 'Todo',
      avisos: [
        { nombre: 'Correo', estado: 'Clasificado' },
        { nombre: 'Calendario', estado: 'Al día' },
        { nombre: 'Borrador listo', estado: 'Pendiente de revisión' },
        { nombre: 'Documentos', estado: 'Leídos' },
        { nombre: 'API', estado: 'Conectada' },
      ],
    },
    oculto: {
      buscar: 'Buscar en todo…',
      sincronizado: 'Sincronizado',
      borrador: 'Borrador listo',
      revision: 'Revisión de pedidos',
      mencion: 'Marta te ha mencionado',
      fecha: '18 mar',
      cita: 'Llamada con Iván',
      pedido: 'Pedido 1052',
      etiquetas: ['Revisado', 'IA'],
      avance: '80 % listo',
      lista: ['Factura importada', 'Stock comprobado'],
      documento: 'Contrato.pdf',
      estado: 'Leído y archivado',
    },
    pie: 'Todo lo que tu empresa necesita para trabajar con sus datos:',
  },
  en: {
    titulo: { linea1: 'One team,', linea2: 'from interface', resalte: 'to data.' },
    lead: 'We build custom applications, connect your systems and integrate AI so your team can stop copying data by hand.',
    cta: 'Tell us about your project',
    usos: 'See what we automate',
    ventana: {
      app: 'Today',
      nav: ['Today', 'Schedule', 'Customers', 'Messages'],
      equipo: 'Team',
      areas: ['Support', 'Sales', 'Back office'],
      ruta: ['Today', 'Tasks'],
      muestra: 'Sample data',
      titulo: 'Tasks',
      columnas: ['Tasks', 'Schedule', 'Requests resolved'],
      tareas: [
        { titulo: 'Confirm Marta’s appointment', detalle: 'Done at 9:12', hecha: true, etiqueta: { tipo: 'ok', texto: 'Done' } },
        { titulo: 'File the signed contract', detalle: 'Done at 9:40', hecha: true, etiqueta: { tipo: 'ok', texto: 'Done' } },
        { titulo: 'Review the reply to Iván', detalle: 'Draft prepared with AI', hecha: false, etiqueta: { tipo: 'ia', texto: 'AI' } },
        { titulo: 'Prepare the team meeting', detalle: 'Before 12:00', hecha: false, etiqueta: { tipo: 'neutra', texto: 'Today' } },
      ],
      citas: [
        { nombre: 'Marta Gil', detalle: '9:30, first visit' },
        { nombre: 'Iván Soler', detalle: '11:00, video call' },
        { nombre: 'Team meeting', detalle: '12:15, main room' },
      ],
      dias: ['M', 'T', 'W', 'T', 'F'],
      aviso: { titulo: '3 new messages', detalle: 'Already sorted' },
      bandeja: 'Messages',
      todos: 'All',
      avisos: [
        { nombre: 'Email', estado: 'Sorted' },
        { nombre: 'Calendar', estado: 'Up to date' },
        { nombre: 'Draft ready', estado: 'Awaiting review' },
        { nombre: 'Documents', estado: 'Read' },
        { nombre: 'API', estado: 'Connected' },
      ],
    },
    oculto: {
      buscar: 'Search everything…',
      sincronizado: 'Synced',
      borrador: 'Draft ready',
      revision: 'Order review',
      mencion: 'Marta mentioned you',
      fecha: 'Mar 18',
      cita: 'Call with Iván',
      pedido: 'Order 1052',
      etiquetas: ['Reviewed', 'AI'],
      avance: '80% done',
      lista: ['Invoice imported', 'Stock checked'],
      documento: 'Contract.pdf',
      estado: 'Read and filed',
    },
    pie: 'Everything your business needs to work with its data:',
  },
};
