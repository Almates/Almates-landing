import type { Bilingue } from '@/lib/rutas';

export interface UsosTextos {
  titulo: string;
  cabeceras: { tarea: string; manual: string; sistema: string };
  /** Etiquetas de las dos columnas cuando la tabla se apila en pantallas estrechas. */
  etiquetas: { manual: string; sistema: string };
  filas: { tarea: string; manual: string; sistema: string }[];
  cierre: { pregunta: string; enlace: string };
}

export const usos: Bilingue<UsosTextos> = {
  es: {
    titulo: 'Tareas que podemos quitarte de encima.',
    cabeceras: { tarea: 'Tarea', manual: 'Cómo se hace a mano', sistema: 'Cómo queda con el sistema' },
    etiquetas: { manual: 'A mano', sistema: 'Con el sistema' },
    filas: [
      {
        tarea: 'Reservas',
        manual: 'Alguien deja la sala para leer el correo, apuntar la mesa y contestar.',
        sistema: 'La reserva se registra desde el propio correo y el cliente recibe respuesta.',
      },
      {
        tarea: 'Pedidos',
        manual: 'Alguien copia cada línea del PDF y consulta el stock aparte.',
        sistema: 'La IA propone códigos y cantidades. Tu equipo los revisa y reserva las unidades.',
      },
      {
        tarea: 'Facturas',
        manual: 'Se transcriben importes y fechas antes de pedir la aprobación.',
        sistema: 'Los datos llegan extraídos y una persona los comprueba antes de aprobar el pago.',
      },
      {
        tarea: 'Solicitudes',
        manual: 'Una persona lee cada correo y decide a quién reenviarlo.',
        sistema: 'Cada solicitud se clasifica al entrar y llega al equipo que debe atenderla.',
      },
      {
        tarea: 'Tienda y almacén',
        manual: 'Las existencias se actualizan en dos sitios y dejan de coincidir.',
        sistema: 'Al confirmar una venta, el stock cambia en la tienda y en el almacén.',
      },
      {
        tarea: 'Control interno',
        manual: 'Cada área mantiene su propia versión de la hoja de cálculo.',
        sistema: 'Todas trabajan en la misma aplicación y ven el mismo dato.',
      },
    ],
    cierre: { pregunta: '¿Tu caso es otro?', enlace: 'Cuéntanos cómo lo resuelves hoy' },
  },
  en: {
    titulo: 'Tasks we can take off your hands.',
    cabeceras: { tarea: 'Task', manual: 'How it’s done by hand', sistema: 'How it works with the system' },
    etiquetas: { manual: 'By hand', sistema: 'With the system' },
    filas: [
      {
        tarea: 'Reservations',
        manual: 'Someone leaves the floor to read the email, write down the table and reply.',
        sistema: 'The reservation is recorded straight from the email and the customer gets a reply.',
      },
      {
        tarea: 'Orders',
        manual: 'Someone copies every line of the PDF and checks stock separately.',
        sistema: 'AI suggests codes and quantities. Your team reviews them and reserves the units.',
      },
      {
        tarea: 'Invoices',
        manual: 'Amounts and dates are retyped before asking for approval.',
        sistema: 'The data arrives already extracted and a person checks it before approving the payment.',
      },
      {
        tarea: 'Requests',
        manual: 'A person reads each email and decides who to forward it to.',
        sistema: 'Each request is sorted as it comes in and reaches the right team.',
      },
      {
        tarea: 'Store and warehouse',
        manual: 'Stock is updated in two places and stops matching.',
        sistema: 'When a sale is confirmed, stock changes in the store and in the warehouse.',
      },
      {
        tarea: 'Internal control',
        manual: 'Each department keeps its own version of the spreadsheet.',
        sistema: 'Everyone works in the same application and sees the same data.',
      },
    ],
    cierre: { pregunta: 'Is your case different?', enlace: 'Tell us how you handle it today' },
  },
};
