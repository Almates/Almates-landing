import type { Bilingue } from '@/lib/rutas';

/** Etiquetas de las tarjetas del tablero: prioridad y área. Sus colores van en el componente. */
export type EtiquetaVentana = 'alta' | 'media' | 'baja' | 'ventas' | 'atencion' | 'admin' | 'almacen' | 'ia';
/** Iniciales de las personas inventadas de la ventana (sus colores van en el componente); 'IA' es el asistente. */
export type PersonaVentana = 'MG' | 'IS' | 'AL' | 'LP' | 'RV' | 'DC';

export interface TarjetaVentana {
  titulo: string;
  etiquetas: EtiquetaVentana[];
  /** Avance de 0 a 100; con 100 el círculo sale verde. */
  avance: number;
  /** De dónde llegó la solicitud. */
  origen?: { icono: 'correo' | 'documento' | 'chispa' | 'caja'; texto: string };
  /** Muestra arriba la vista previa de un documento. */
  documento?: boolean;
  personas: PersonaVentana[];
  adjuntos: number;
  comentarios: number;
}

export interface HeroTextos {
  titulo: { linea1: string; linea2: string; resalte: string };
  lead: string;
  cta: string;
  /** Segundo botón: lleva a Usos (#use-cases). */
  usos: string;
  /** Ventana de la aplicación bajo los textos: una app de operaciones con áreas, tablero de solicitudes y actividad.
      Es decorativa; los iconos y colores van en components/portada/ventana-hero.tsx. */
  ventana: {
    modulo: string;
    buscar: string;
    /** Rótulo del medidor de avance del riel. */
    progreso: string;
    menu: [string, string];
    todos: string;
    tus: string;
    /** Cuatro áreas; la primera va abierta con sus secciones y la primera sección marcada. */
    areas: { nombre: string; secciones: string[] }[];
    ruta: string[];
    titulo: string;
    muestra: string;
    vistas: [string, string, string];
    filtro: string;
    etiquetas: Record<EtiquetaVentana, string>;
    columnas: { nombre: string; total: number; tarjetas: TarjetaVentana[] }[];
    /** Tarjeta que alguien está arrastrando entre dos columnas. */
    arrastre: TarjetaVentana;
    actividad: string;
    pestanas: [string, string, string];
    avisos: { persona: PersonaVentana | 'IA'; texto: (string | { fuerte: string })[]; cuando: string; area: string; nuevo: boolean }[];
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
      modulo: 'Operaciones',
      buscar: 'Buscar…',
      progreso: 'HOY',
      menu: ['Mis tareas', 'Todas las solicitudes'],
      todos: 'Todos los procesos',
      tus: 'Tus áreas',
      areas: [
        { nombre: 'Ventas', secciones: ['Solicitudes', 'Pedidos', 'Facturas', 'Plantillas'] },
        { nombre: 'Atención', secciones: [] },
        { nombre: 'Administración', secciones: [] },
        { nombre: 'Almacén', secciones: [] },
      ],
      ruta: ['Tus áreas', 'Ventas', 'Solicitudes'],
      titulo: 'Solicitudes',
      muestra: 'Datos de ejemplo',
      vistas: ['Tablero', 'Lista', 'Calendario'],
      filtro: 'Filtro',
      etiquetas: { alta: 'Alta', media: 'Media', baja: 'Baja', ventas: 'Ventas', atencion: 'Atención', admin: 'Administración', almacen: 'Almacén', ia: 'IA' },
      columnas: [
        {
          nombre: 'Entrada',
          total: 8,
          tarjetas: [
            { titulo: 'Presupuesto para 40 sillas', etiquetas: ['media', 'ventas'], avance: 10, origen: { icono: 'correo', texto: 'Correo' }, personas: ['MG', 'IS'], adjuntos: 1, comentarios: 2 },
            { titulo: 'Reposición mensual de material', etiquetas: ['baja', 'almacen'], avance: 0, origen: { icono: 'documento', texto: 'Formulario' }, personas: ['AL'], adjuntos: 0, comentarios: 1 },
            { titulo: 'Pedido web 1061', etiquetas: ['media', 'ventas'], avance: 0, origen: { icono: 'caja', texto: 'Tienda online' }, personas: ['LP', 'RV'], adjuntos: 0, comentarios: 1 },
            { titulo: 'Consulta sobre plazos de entrega', etiquetas: ['baja', 'atencion'], avance: 20, origen: { icono: 'correo', texto: 'Correo' }, personas: ['DC'], adjuntos: 0, comentarios: 2 },
          ],
        },
        {
          nombre: 'En curso',
          total: 5,
          tarjetas: [
            { titulo: 'Pedido 1052: líneas del PDF', etiquetas: ['alta', 'ventas', 'ia'], avance: 60, origen: { icono: 'chispa', texto: 'Leído por IA' }, personas: ['LP', 'MG'], adjuntos: 1, comentarios: 4 },
            { titulo: 'Factura F-0318 de proveedor', etiquetas: ['media', 'admin'], avance: 35, documento: true, personas: ['RV'], adjuntos: 2, comentarios: 1 },
            { titulo: 'Conciliar los cobros de la semana', etiquetas: ['media', 'admin'], avance: 45, personas: ['AL', 'IS'], adjuntos: 1, comentarios: 0 },
          ],
        },
        {
          nombre: 'Revisión',
          total: 3,
          tarjetas: [
            { titulo: 'Respuesta a una reclamación', etiquetas: ['alta', 'atencion'], avance: 75, origen: { icono: 'chispa', texto: 'Borrador con IA' }, personas: ['DC', 'IS', 'AL'], adjuntos: 0, comentarios: 6 },
            { titulo: 'Alta de cliente: Talleres Norte', etiquetas: ['media', 'ventas'], avance: 90, personas: ['MG'], adjuntos: 1, comentarios: 3 },
            { titulo: 'Contrato de mantenimiento anual', etiquetas: ['baja', 'admin'], avance: 80, origen: { icono: 'documento', texto: 'Contrato.pdf' }, personas: ['RV', 'AL'], adjuntos: 3, comentarios: 2 },
            { titulo: 'Devolución del pedido 1038', etiquetas: ['media', 'almacen'], avance: 50, personas: ['LP'], adjuntos: 0, comentarios: 1 },
          ],
        },
        {
          nombre: 'Hecho',
          total: 12,
          tarjetas: [
            { titulo: 'Reserva mesa 6, sábado', etiquetas: ['baja', 'atencion'], avance: 100, personas: ['LP'], adjuntos: 0, comentarios: 2 },
            { titulo: 'Stock sincronizado: sillas Oslo', etiquetas: ['baja', 'almacen'], avance: 100, personas: ['AL'], adjuntos: 0, comentarios: 0 },
            { titulo: 'Factura F-0311 aprobada', etiquetas: ['media', 'admin'], avance: 100, personas: ['RV', 'IS'], adjuntos: 1, comentarios: 1 },
          ],
        },
      ],
      arrastre: { titulo: 'Clasificar los correos de soporte', etiquetas: ['baja', 'atencion', 'ia'], avance: 0, personas: ['DC', 'RV'], adjuntos: 0, comentarios: 3 },
      actividad: 'Actividad',
      pestanas: ['Todo', 'Tareas', 'Chat'],
      avisos: [
        { persona: 'MG', texto: [{ fuerte: 'Marta Gil' }, ' te ha mencionado en ', { fuerte: 'Pedido 1052' }], cuando: 'hace 10 min', area: 'Ventas', nuevo: true },
        { persona: 'IA', texto: [{ fuerte: 'La IA' }, ' clasificó 14 correos de ', { fuerte: 'Soporte' }], cuando: 'hace 16 min', area: 'Atención', nuevo: true },
        { persona: 'IS', texto: [{ fuerte: 'Iván Soler' }, ' movió ', { fuerte: 'Factura F-0318' }, ' a Revisión'], cuando: 'hace 1 h', area: 'Administración', nuevo: false },
        { persona: 'AL', texto: [{ fuerte: 'Ana López' }, ' aprobó el pago a ', { fuerte: 'Suministros Vela' }], cuando: 'hace 3 h', area: 'Administración', nuevo: false },
        { persona: 'LP', texto: [{ fuerte: 'Lucía Pardo' }, ' actualizó el stock en tienda y almacén'], cuando: 'hace 4 h', area: 'Almacén', nuevo: false },
        { persona: 'RV', texto: [{ fuerte: 'Raúl Vidal' }, ' creó la plantilla ', { fuerte: 'Presupuesto' }], cuando: 'hace 6 h', area: 'Ventas', nuevo: false },
        { persona: 'DC', texto: [{ fuerte: 'Diego Cano' }, ' respondió en ', { fuerte: 'Reclamación 233' }], cuando: 'ayer', area: 'Atención', nuevo: false },
        { persona: 'IA', texto: [{ fuerte: 'La IA' }, ' preparó 3 borradores de respuesta'], cuando: 'ayer', area: 'Atención', nuevo: false },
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
      modulo: 'Operations',
      buscar: 'Search…',
      progreso: 'TODAY',
      menu: ['My tasks', 'All requests'],
      todos: 'All processes',
      tus: 'Your departments',
      areas: [
        { nombre: 'Sales', secciones: ['Requests', 'Orders', 'Invoices', 'Templates'] },
        { nombre: 'Support', secciones: [] },
        { nombre: 'Back office', secciones: [] },
        { nombre: 'Warehouse', secciones: [] },
      ],
      ruta: ['Your departments', 'Sales', 'Requests'],
      titulo: 'Requests',
      muestra: 'Sample data',
      vistas: ['Board', 'List', 'Calendar'],
      filtro: 'Filter',
      etiquetas: { alta: 'High', media: 'Medium', baja: 'Low', ventas: 'Sales', atencion: 'Support', admin: 'Back office', almacen: 'Warehouse', ia: 'AI' },
      columnas: [
        {
          nombre: 'Inbox',
          total: 8,
          tarjetas: [
            { titulo: 'Quote for 40 chairs', etiquetas: ['media', 'ventas'], avance: 10, origen: { icono: 'correo', texto: 'Email' }, personas: ['MG', 'IS'], adjuntos: 1, comentarios: 2 },
            { titulo: 'Monthly supplies restock', etiquetas: ['baja', 'almacen'], avance: 0, origen: { icono: 'documento', texto: 'Form' }, personas: ['AL'], adjuntos: 0, comentarios: 1 },
            { titulo: 'Web order 1061', etiquetas: ['media', 'ventas'], avance: 0, origen: { icono: 'caja', texto: 'Online store' }, personas: ['LP', 'RV'], adjuntos: 0, comentarios: 1 },
            { titulo: 'Question about delivery times', etiquetas: ['baja', 'atencion'], avance: 20, origen: { icono: 'correo', texto: 'Email' }, personas: ['DC'], adjuntos: 0, comentarios: 2 },
          ],
        },
        {
          nombre: 'In progress',
          total: 5,
          tarjetas: [
            { titulo: 'Order 1052: lines from the PDF', etiquetas: ['alta', 'ventas', 'ia'], avance: 60, origen: { icono: 'chispa', texto: 'Read by AI' }, personas: ['LP', 'MG'], adjuntos: 1, comentarios: 4 },
            { titulo: 'Supplier invoice F-0318', etiquetas: ['media', 'admin'], avance: 35, documento: true, personas: ['RV'], adjuntos: 2, comentarios: 1 },
            { titulo: 'Reconcile this week’s payments', etiquetas: ['media', 'admin'], avance: 45, personas: ['AL', 'IS'], adjuntos: 1, comentarios: 0 },
          ],
        },
        {
          nombre: 'Review',
          total: 3,
          tarjetas: [
            { titulo: 'Reply to a complaint', etiquetas: ['alta', 'atencion'], avance: 75, origen: { icono: 'chispa', texto: 'AI draft' }, personas: ['DC', 'IS', 'AL'], adjuntos: 0, comentarios: 6 },
            { titulo: 'New customer: Talleres Norte', etiquetas: ['media', 'ventas'], avance: 90, personas: ['MG'], adjuntos: 1, comentarios: 3 },
            { titulo: 'Annual maintenance contract', etiquetas: ['baja', 'admin'], avance: 80, origen: { icono: 'documento', texto: 'Contract.pdf' }, personas: ['RV', 'AL'], adjuntos: 3, comentarios: 2 },
            { titulo: 'Return for order 1038', etiquetas: ['media', 'almacen'], avance: 50, personas: ['LP'], adjuntos: 0, comentarios: 1 },
          ],
        },
        {
          nombre: 'Done',
          total: 12,
          tarjetas: [
            { titulo: 'Table 6 booking, Saturday', etiquetas: ['baja', 'atencion'], avance: 100, personas: ['LP'], adjuntos: 0, comentarios: 2 },
            { titulo: 'Stock synced: Oslo chairs', etiquetas: ['baja', 'almacen'], avance: 100, personas: ['AL'], adjuntos: 0, comentarios: 0 },
            { titulo: 'Invoice F-0311 approved', etiquetas: ['media', 'admin'], avance: 100, personas: ['RV', 'IS'], adjuntos: 1, comentarios: 1 },
          ],
        },
      ],
      arrastre: { titulo: 'Sort the support emails', etiquetas: ['baja', 'atencion', 'ia'], avance: 0, personas: ['DC', 'RV'], adjuntos: 0, comentarios: 3 },
      actividad: 'Activity',
      pestanas: ['All', 'Tasks', 'Chat'],
      avisos: [
        { persona: 'MG', texto: [{ fuerte: 'Marta Gil' }, ' mentioned you in ', { fuerte: 'Order 1052' }], cuando: '10 min ago', area: 'Sales', nuevo: true },
        { persona: 'IA', texto: [{ fuerte: 'AI' }, ' sorted 14 ', { fuerte: 'Support' }, ' emails'], cuando: '16 min ago', area: 'Support', nuevo: true },
        { persona: 'IS', texto: [{ fuerte: 'Iván Soler' }, ' moved ', { fuerte: 'Invoice F-0318' }, ' to Review'], cuando: '1 hour ago', area: 'Back office', nuevo: false },
        { persona: 'AL', texto: [{ fuerte: 'Ana López' }, ' approved the payment to ', { fuerte: 'Suministros Vela' }], cuando: '3 hours ago', area: 'Back office', nuevo: false },
        { persona: 'LP', texto: [{ fuerte: 'Lucía Pardo' }, ' updated stock in store and warehouse'], cuando: '4 hours ago', area: 'Warehouse', nuevo: false },
        { persona: 'RV', texto: [{ fuerte: 'Raúl Vidal' }, ' created the ', { fuerte: 'Quote' }, ' template'], cuando: '6 hours ago', area: 'Sales', nuevo: false },
        { persona: 'DC', texto: [{ fuerte: 'Diego Cano' }, ' replied in ', { fuerte: 'Complaint 233' }], cuando: 'yesterday', area: 'Support', nuevo: false },
        { persona: 'IA', texto: [{ fuerte: 'AI' }, ' prepared 3 reply drafts'], cuando: 'yesterday', area: 'Support', nuevo: false },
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
