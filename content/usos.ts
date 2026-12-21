import type { Bilingue } from '@/lib/rutas';

/** Una tarea: su nombre, cómo queda con el sistema y cómo se hacía a mano. */
interface FilaUso {
  tarea: string;
  sistema: string;
  manual: string;
}

export interface UsosTextos {
  titulo: string;
  lead: string;
  /** Etiqueta de la línea de cómo se hacía antes. */
  manual: string;
  /** Las seis tarjetas, en el orden de la rejilla: reservas, pedidos, facturas, solicitudes, tienda y control. */
  filas: [FilaUso, FilaUso, FilaUso, FilaUso, FilaUso, FilaUso];
  /** Textos de las mini interfaces de cada tarjeta. Son decorativas y van con datos de ejemplo. */
  pantallas: {
    reservas: { correo: string; reserva: string; estado: string; respuesta: string };
    pedidos: {
      archivo: string;
      estado: string;
      lineas: { pide: string; cantidad: number; codigo: string }[];
      revisar: string;
      boton: string;
      hecho: string;
    };
    /** El importe va con su separador de miles; `simboloDelante` pone el € antes de la cifra. */
    facturas: { importe: string; simboloDelante: boolean; detalle: string; campos: string[] };
    solicitudes: { bandeja: string; clasificando: string; lista: { asunto: string; equipo: string }[] };
    tienda: { venta: string; tienda: string; almacen: string; stock: string };
    control: { hojas: [string, string]; panel: string; nota: string; dato: string; cifra: string; areas: [string, string, string] };
  };
  cierre: { pregunta: string; enlace: string };
}

export const usos: Bilingue<UsosTextos> = {
  es: {
    titulo: 'Tareas que podemos quitarte de encima.',
    lead: 'Seis trabajos que hoy se hacen a mano y que un sistema resuelve por tu equipo. Tú solo revisas lo que importa.',
    manual: 'A mano',
    filas: [
      {
        tarea: 'Reservas',
        sistema: 'La reserva se registra desde el propio correo y el cliente recibe respuesta.',
        manual: 'Alguien deja la sala para leer el correo, apuntar la mesa y contestar.',
      },
      {
        tarea: 'Pedidos',
        sistema: 'La IA propone códigos y cantidades. Tu equipo los revisa y reserva las unidades.',
        manual: 'Alguien copia cada línea del PDF y consulta el stock aparte.',
      },
      {
        tarea: 'Facturas',
        sistema: 'Los datos llegan extraídos y una persona los comprueba antes de aprobar el pago.',
        manual: 'Se transcriben importes y fechas antes de pedir la aprobación.',
      },
      {
        tarea: 'Solicitudes',
        sistema: 'Cada solicitud se clasifica al entrar y llega al equipo que debe atenderla.',
        manual: 'Una persona lee cada correo y decide a quién reenviarlo.',
      },
      {
        tarea: 'Tienda y almacén',
        sistema: 'Al confirmar una venta, el stock cambia en la tienda y en el almacén.',
        manual: 'Las existencias se actualizan en dos sitios y dejan de coincidir.',
      },
      {
        tarea: 'Control interno',
        sistema: 'Todas las áreas trabajan en la misma aplicación y ven el mismo dato.',
        manual: 'Cada área mantiene su propia versión de la hoja de cálculo.',
      },
    ],
    pantallas: {
      reservas: {
        correo: 'Laura: ¿mesa para 4 el sábado a las 21:00?',
        reserva: 'Mesa 6 · sáb. 21:00 · 4 personas',
        estado: 'Reservada',
        respuesta: 'Confirmación enviada a Laura',
      },
      pedidos: {
        archivo: 'Pedido_1052.pdf',
        estado: 'Leído por IA',
        lineas: [
          { pide: 'Monitor de 27"', cantidad: 3, codigo: 'MON-27' },
          { pide: 'Ratón ergonómico', cantidad: 14, codigo: 'RAT-ERG' },
          { pide: 'Auriculares, los de siempre', cantidad: 4, codigo: 'AUR-MIC' },
        ],
        revisar: 'Revisar',
        boton: 'Reservar unidades',
        hecho: 'Unidades reservadas',
      },
      facturas: {
        importe: '1.936',
        simboloDelante: false,
        detalle: 'F-0318 · vence el 30/03',
        campos: ['Proveedor', 'IVA 21 %', 'Fecha', 'Importe', 'Pedido', 'Cuenta'],
      },
      solicitudes: {
        bandeja: 'Bandeja de entrada',
        clasificando: 'Clasificando…',
        lista: [
          { asunto: 'Mi pedido no ha llegado', equipo: 'Soporte' },
          { asunto: 'Presupuesto para 40 sillas', equipo: 'Ventas' },
          { asunto: 'Factura duplicada', equipo: 'Administración' },
        ],
      },
      tienda: { venta: 'Venta confirmada · Silla Oslo', tienda: 'Tienda online', almacen: 'Almacén', stock: 'Stock' },
      control: {
        hojas: ['ventas_v3.xlsx', 'compras_FINAL2.xlsx'],
        panel: 'Panel común',
        nota: 'Actualizado ahora',
        dato: 'Stock de sillas',
        cifra: '1.240',
        areas: ['Ventas', 'Compras', 'Administración'],
      },
    },
    cierre: { pregunta: '¿Tu caso es otro?', enlace: 'Cuéntanos cómo lo resuelves hoy' },
  },
  en: {
    titulo: 'Tasks we can take off your hands.',
    lead: 'Six jobs done by hand today that a system can handle for your team. You only review what matters.',
    manual: 'By hand',
    filas: [
      {
        tarea: 'Reservations',
        sistema: 'The reservation is recorded straight from the email and the customer gets a reply.',
        manual: 'Someone leaves the floor to read the email, write down the table and reply.',
      },
      {
        tarea: 'Orders',
        sistema: 'AI suggests codes and quantities. Your team reviews them and reserves the units.',
        manual: 'Someone copies every line of the PDF and checks stock separately.',
      },
      {
        tarea: 'Invoices',
        sistema: 'The data arrives already extracted and a person checks it before approving the payment.',
        manual: 'Amounts and dates are retyped before asking for approval.',
      },
      {
        tarea: 'Requests',
        sistema: 'Each request is sorted as it comes in and reaches the right team.',
        manual: 'A person reads each email and decides who to forward it to.',
      },
      {
        tarea: 'Store and warehouse',
        sistema: 'When a sale is confirmed, stock changes in the store and in the warehouse.',
        manual: 'Stock is updated in two places and stops matching.',
      },
      {
        tarea: 'Internal control',
        sistema: 'Every department works in the same application and sees the same data.',
        manual: 'Each department keeps its own version of the spreadsheet.',
      },
    ],
    pantallas: {
      reservas: {
        correo: 'Laura: table for 4 on Saturday at 9 pm?',
        reserva: 'Table 6 · Sat 9:00 pm · 4 guests',
        estado: 'Booked',
        respuesta: 'Confirmation sent to Laura',
      },
      pedidos: {
        archivo: 'Order_1052.pdf',
        estado: 'Read by AI',
        lineas: [
          { pide: '27" monitor', cantidad: 3, codigo: 'MON-27' },
          { pide: 'Ergonomic mouse', cantidad: 14, codigo: 'RAT-ERG' },
          { pide: 'Headsets, the usual ones', cantidad: 4, codigo: 'AUR-MIC' },
        ],
        revisar: 'Review',
        boton: 'Reserve units',
        hecho: 'Units reserved',
      },
      facturas: {
        importe: '1,936',
        simboloDelante: true,
        detalle: 'F-0318 · due Mar 30',
        campos: ['Supplier', 'VAT 21%', 'Date', 'Amount', 'Order', 'Account'],
      },
      solicitudes: {
        bandeja: 'Inbox',
        clasificando: 'Sorting…',
        lista: [
          { asunto: 'My order hasn’t arrived', equipo: 'Support' },
          { asunto: 'Quote for 40 chairs', equipo: 'Sales' },
          { asunto: 'Duplicate invoice', equipo: 'Back office' },
        ],
      },
      tienda: { venta: 'Sale confirmed · Oslo chair', tienda: 'Online store', almacen: 'Warehouse', stock: 'Stock' },
      control: {
        hojas: ['sales_v3.xlsx', 'purchasing_FINAL2.xlsx'],
        panel: 'Shared dashboard',
        nota: 'Updated just now',
        dato: 'Chairs in stock',
        cifra: '1,240',
        areas: ['Sales', 'Purchasing', 'Back office'],
      },
    },
    cierre: { pregunta: 'Is your case different?', enlace: 'Tell us how you handle it today' },
  },
};
