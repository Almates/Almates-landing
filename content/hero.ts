import type { Bilingue } from '@/lib/rutas';

export interface TablaTextos {
  titulo: string;
  /** Cada fila: nombre y estado. */
  filas: [string, string][];
}

interface NodoTextos {
  nombre: string;
  estado: string;
}

export interface HeroTextos {
  titulo: { linea1: string; linea2: string; resalte: string };
  lead: string;
  cta: string;
  demo: string;
  /** Sistema abierto por capas: datos, conexiones e IA, e interfaz. Es decorativo. */
  capas: {
    datos: TablaTextos[];
    conexiones: { correo: NodoTextos; calendario: NodoTextos; ia: NodoTextos; documentos: NodoTextos; api: NodoTextos };
    interfaz: {
      barra: { hoy: string; agenda: string; clientes: string; mensajes: string; ejemplo: string };
      tareas: { titulo: string; lista: { titulo: string; detalle: string; hecha: boolean }[] };
      agenda: { titulo: string; citas: { nombre: string; detalle: string }[] };
      lado: { titulo: string; dias: string[]; aviso: { titulo: string; detalle: string } };
      movil: { saludo: string; siguiente: string; nombre: string; detalle: string; entrar: string; tareas: string[] };
    };
  };
}

export const hero: Bilingue<HeroTextos> = {
  es: {
    titulo: { linea1: 'Un solo equipo,', linea2: 'de la interfaz', resalte: 'a los datos.' },
    lead: 'Creamos aplicaciones a medida, conectamos tus sistemas e integramos IA para que tu equipo deje de copiar datos a mano.',
    cta: 'Cuéntanos tu proyecto',
    demo: 'Probar la demo',
    capas: {
      datos: [
        { titulo: 'Clientes', filas: [['Estudio Arce', 'Activo'], ['Librería Central', 'Activo'], ['Academia Puente', 'Nuevo']] },
        { titulo: 'Citas', filas: [['Marta Gil', '09:30'], ['Iván Soler', '11:00'], ['Lucía Ramos', '12:15']] },
        { titulo: 'Documentos', filas: [['Contrato.pdf', 'Leído'], ['Informe.pdf', 'Leído'], ['Solicitud.pdf', 'Leído']] },
        { titulo: 'Mensajes', filas: [['Cambio de cita', 'Hecho'], ['Alta de cliente', 'Hecho'], ['Consulta', 'Nuevo']] },
      ],
      conexiones: {
        correo: { nombre: 'Correo', estado: 'Clasificado' },
        calendario: { nombre: 'Calendario', estado: 'Al día' },
        ia: { nombre: 'Borrador listo', estado: 'Pendiente de revisión' },
        documentos: { nombre: 'Documentos', estado: 'Leídos' },
        api: { nombre: 'API', estado: 'Conectada' },
      },
      interfaz: {
        barra: { hoy: 'Hoy', agenda: 'Agenda', clientes: 'Clientes', mensajes: 'Mensajes', ejemplo: 'Datos de ejemplo' },
        tareas: {
          titulo: 'Tareas',
          lista: [
            { titulo: 'Confirmar la cita de Marta', detalle: 'Hecho a las 09:12', hecha: true },
            { titulo: 'Archivar el contrato firmado', detalle: 'Hecho a las 09:40', hecha: true },
            { titulo: 'Revisar la respuesta a Iván', detalle: 'Borrador preparado con IA', hecha: false },
            { titulo: 'Preparar la reunión del equipo', detalle: 'Antes de las 12:00', hecha: false },
          ],
        },
        agenda: {
          titulo: 'Agenda',
          citas: [
            { nombre: 'Marta Gil', detalle: '09:30, primera visita' },
            { nombre: 'Iván Soler', detalle: '11:00, videollamada' },
            { nombre: 'Reunión del equipo', detalle: '12:15, sala grande' },
          ],
        },
        lado: {
          titulo: 'Solicitudes resueltas',
          dias: ['L', 'M', 'X', 'J', 'V'],
          aviso: { titulo: '3 mensajes nuevos', detalle: 'Ya clasificados' },
        },
        movil: {
          saludo: 'Hola, Lucía',
          siguiente: 'Siguiente cita',
          nombre: 'Iván Soler',
          detalle: '11:00, videollamada',
          entrar: 'Entrar',
          tareas: ['Cita confirmada', 'Contrato archivado', 'Revisar respuesta'],
        },
      },
    },
  },
  en: {
    titulo: { linea1: 'One team,', linea2: 'from interface', resalte: 'to data.' },
    lead: 'We build custom applications, connect your systems and integrate AI so your team can stop copying data by hand.',
    cta: 'Tell us about your project',
    demo: 'Try the demo',
    capas: {
      datos: [
        { titulo: 'Customers', filas: [['Arce Studio', 'Active'], ['Central Books', 'Active'], ['Bridge Academy', 'New']] },
        { titulo: 'Appointments', filas: [['Marta Gil', '09:30'], ['Iván Soler', '11:00'], ['Lucía Ramos', '12:15']] },
        { titulo: 'Documents', filas: [['Contract.pdf', 'Read'], ['Report.pdf', 'Read'], ['Request.pdf', 'Read']] },
        { titulo: 'Messages', filas: [['Reschedule', 'Done'], ['New customer', 'Done'], ['Question', 'New']] },
      ],
      conexiones: {
        correo: { nombre: 'Email', estado: 'Sorted' },
        calendario: { nombre: 'Calendar', estado: 'Up to date' },
        ia: { nombre: 'Draft ready', estado: 'Awaiting review' },
        documentos: { nombre: 'Documents', estado: 'Read' },
        api: { nombre: 'API', estado: 'Connected' },
      },
      interfaz: {
        barra: { hoy: 'Today', agenda: 'Schedule', clientes: 'Customers', mensajes: 'Messages', ejemplo: 'Sample data' },
        tareas: {
          titulo: 'Tasks',
          lista: [
            { titulo: 'Confirm Marta’s appointment', detalle: 'Done at 9:12', hecha: true },
            { titulo: 'File the signed contract', detalle: 'Done at 9:40', hecha: true },
            { titulo: 'Review the reply to Iván', detalle: 'Draft prepared with AI', hecha: false },
            { titulo: 'Prepare the team meeting', detalle: 'Before 12:00', hecha: false },
          ],
        },
        agenda: {
          titulo: 'Schedule',
          citas: [
            { nombre: 'Marta Gil', detalle: '9:30, first visit' },
            { nombre: 'Iván Soler', detalle: '11:00, video call' },
            { nombre: 'Team meeting', detalle: '12:15, main room' },
          ],
        },
        lado: {
          titulo: 'Requests resolved',
          dias: ['M', 'T', 'W', 'T', 'F'],
          aviso: { titulo: '3 new messages', detalle: 'Already sorted' },
        },
        movil: {
          saludo: 'Hi, Lucía',
          siguiente: 'Next appointment',
          nombre: 'Iván Soler',
          detalle: '11:00, video call',
          entrar: 'Join',
          tareas: ['Visit confirmed', 'Contract filed', 'Review reply'],
        },
      },
    },
  },
};
