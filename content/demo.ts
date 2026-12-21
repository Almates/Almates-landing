import type { Bilingue } from '@/lib/rutas';

/** Una línea del pedido: lo que escribe el cliente (`pide`) y el artículo que queda en el sistema (`nombre`). */
export interface LineaPedido {
  pide: string;
  nombre: string;
  cantidad: number;
  precio: number;
  stock: number;
}

/** Una salida de una duda: lo que cambia en la línea si la persona la elige. */
export interface OpcionDemo {
  titulo: string;
  detalle: string;
  cambia: Partial<Pick<LineaPedido, 'nombre' | 'precio' | 'stock'>> & { espera?: number };
  registro: string;
  /** Frase que se añade a la respuesta al cliente. */
  correo?: string;
}

/** Duda de lectura o incidencia de comprobación sobre una línea. */
export interface CasoDemo {
  linea: number;
  titulo: string;
  opciones: [OpcionDemo, OpcionDemo];
}

/** Pedido de ejemplo. Cada uno tiene como mucho una duda de lectura y una incidencia de comprobación. */
export interface PedidoDemo {
  id: number;
  cliente: string;
  contacto: string;
  entrega: string;
  lineas: LineaPedido[];
  lectura?: CasoDemo;
  control?: CasoDemo & { tipo: 'precios' | 'existencias' };
}

export interface DemoTextos {
  titulo: string;
  intro: string;
  nota: { texto: string; enlace: string };
  /** Controles del recorrido automático. */
  mando: { grupo: string; auto: string; manual: string; pausar: string; seguir: string; otraVez: string };
  pasos: { grupo: string; nombres: [string, string, string, string] };
  app: { grupo: string; ejemplo: string; cola: string; vista: string; visor: string; ficha: string };
  vistas: { documento: string; pedido: string; historial: string; resultado: string };
  /** Etiqueta de cada pedido en la cola. */
  estados: { aprobado: string; porRevisar: string; sinDudas: string; nuevo: string };
  /** Las plantillas llevan huecos {0}, {1} que rellena `formatear` (lib/formato.ts). */
  documento: { correo: string; descripcion: string; articulo: string; unidades: string };
  registro: { titulo: string; tu: string; ia: string; lee: string; sistema: string; comprueba: string; apruebas: string };
  tabla: {
    descripcion: string;
    articulo: string;
    uds: string;
    quedan: string;
    importe: string;
    noAlcanza: string;
    suficiente: string;
  };
  controles: { cliente: string; precios: string; existencias: string; correcto: string; porRevisar: string };
  resultado: {
    titulo: string;
    ventas: string;
    almacen: string;
    unidad: string;
    unidades: string;
    cliente: string;
    lista: string;
    respuesta: string;
  };
  ficha: { vacia: string; enSistema: string; leido: string; cuadra: string };
  pie: {
    titulo: string;
    total: string;
    /** Texto del botón principal en cada etapa; en la lectura, `confirmar` si hay duda y `comprobar` si no. */
    leer: string;
    confirmar: string;
    comprobar: string;
    aprobar: string;
    otro: string;
    atras: string;
    repetir: string;
  };
  aviso: string;
  /** Subtítulos y etiqueta del puntero del recorrido automático (components/portada/recorrido.tsx). */
  recorrido: {
    puntero: string;
    entra: string;
    aMano: string;
    unClic: string;
    lee: string;
    pregunta: string;
    decide: string;
    comprueba: string;
    faltan: string;
    elige: string;
    total: string;
    registrada: string;
    respuesta: string;
    historial: string;
    pruebalo: string;
  };
  pedidos: PedidoDemo[];
}

export const demo: Bilingue<DemoTextos> = {
  es: {
    titulo: 'Llega un PDF. Sale un pedido listo.',
    intro: 'Un ejemplo de lo que construimos.',
    nota: { texto: 'Simulación con datos preparados.', enlace: 'Cuéntanos tu caso' },
    mando: {
      grupo: 'Cómo ver la demo',
      auto: 'Ver el recorrido',
      manual: 'Probarlo tú',
      pausar: 'Pausar',
      seguir: 'Seguir',
      otraVez: 'Ver otra vez',
    },
    pasos: {
      grupo: 'Recorrido del pedido',
      nombres: ['1. Llega el pedido', '2. La IA lo lee', '3. El sistema comprueba', '4. Tu equipo aprueba'],
    },
    app: {
      grupo: 'Aplicación de pedidos de ejemplo',
      ejemplo: 'Datos de ejemplo',
      cola: 'Pedidos',
      vista: 'Vista',
      visor: 'Documento original',
      ficha: 'Pedido en el sistema',
    },
    vistas: { documento: 'Documento', pedido: 'Pedido', historial: 'Historial', resultado: 'Resultado' },
    estados: { aprobado: 'Aprobado', porRevisar: 'Por revisar', sinDudas: 'Sin dudas', nuevo: 'Nuevo' },
    documento: {
      correo: 'Correo de {0}',
      descripcion: 'Documento enviado por el cliente',
      articulo: 'Artículo',
      unidades: 'Unidades',
    },
    registro: {
      titulo: 'Quién hizo qué',
      tu: 'Tú',
      ia: 'IA',
      lee: 'Lee el PDF',
      sistema: 'Sistema',
      comprueba: 'Comprueba el pedido',
      apruebas: 'Apruebas',
    },
    tabla: {
      descripcion: 'Artículos del pedido {0}',
      articulo: 'Artículo',
      uds: 'Uds.',
      quedan: 'Quedan',
      importe: 'Importe',
      noAlcanza: ', no alcanza',
      suficiente: ', suficiente',
    },
    controles: {
      cliente: 'Cliente',
      precios: 'Precios',
      existencias: 'Existencias',
      correcto: ', correcto',
      porRevisar: ', por revisar',
    },
    resultado: {
      titulo: 'Pedido aprobado',
      ventas: 'Ventas',
      almacen: 'Almacén',
      unidad: '{0} unidad reservada',
      unidades: '{0} unidades reservadas',
      cliente: 'Cliente',
      lista: 'Respuesta lista',
      respuesta: 'Hola, {0}: tu pedido está confirmado y llega {1}.',
    },
    ficha: {
      vacia: 'Aún no está en tu sistema',
      enSistema: 'En tu sistema',
      leido: 'Leído sin dudas',
      cuadra: 'Todo cuadra',
    },
    pie: {
      titulo: 'Pedido {0}',
      total: 'Total',
      leer: 'Leer con IA',
      confirmar: 'Confirmar',
      comprobar: 'Comprobar',
      aprobar: 'Aprobar',
      otro: 'Ver otro pedido',
      atras: 'Atrás',
      repetir: 'Repetir',
    },
    aviso: 'Paso {0} de 4.',
    recorrido: {
      puntero: 'Tu equipo',
      entra: 'Entra un pedido por correo',
      aMano: 'Hoy, alguien lo copia a mano',
      unClic: 'Con el sistema, un clic',
      lee: 'La IA lee el documento',
      pregunta: 'Si algo no está claro, pregunta',
      decide: 'Una persona decide',
      comprueba: 'El sistema comprueba el pedido',
      faltan: 'Faltan dos ratones',
      elige: 'Tu equipo elige la salida',
      total: 'El total se actualiza solo',
      registrada: 'Venta registrada y almacén avisado',
      respuesta: 'La respuesta ya está escrita',
      historial: 'Y queda el historial',
      pruebalo: 'Ahora pruébalo tú',
    },
    pedidos: [
      {
        id: 1052,
        cliente: 'Estudio Arce',
        contacto: 'Marta',
        entrega: 'el jueves por la mañana',
        lineas: [
          { pide: 'Monitor de 27"', nombre: 'Monitor de 27"', cantidad: 3, precio: 189, stock: 6 },
          { pide: 'Ratón ergonómico', nombre: 'Ratón ergonómico', cantidad: 14, precio: 28.5, stock: 12 },
          { pide: 'Auriculares, los de siempre', nombre: 'Auriculares con micrófono', cantidad: 4, precio: 64, stock: 7 },
        ],
        lectura: {
          linea: 2,
          titulo: '¿Cuáles son «los de siempre»?',
          opciones: [
            { titulo: 'Con micrófono', detalle: 'Los compró 2 veces', cambia: {}, registro: 'Confirmas los auriculares' },
            {
              titulo: 'Con cable USB',
              detalle: 'Nunca los compró',
              cambia: { nombre: 'Auriculares con cable USB', precio: 52, stock: 18 },
              registro: 'Cambias los auriculares',
            },
          ],
        },
        control: {
          tipo: 'existencias',
          linea: 1,
          titulo: 'Piden 14 ratones y quedan 12',
          opciones: [
            {
              titulo: 'Enviar 12 ahora',
              detalle: 'Y 2 en 5 días',
              cambia: { espera: 2 },
              registro: 'Divides la entrega',
              correo: 'Los 2 ratones que faltan saldrán 5 días después.',
            },
            {
              titulo: 'Cambiar de modelo',
              detalle: 'Quedan 30, a 31,00 €',
              cambia: { nombre: 'Ratón ergonómico Plus', precio: 31, stock: 30 },
              registro: 'Cambias el modelo de ratón',
              correo: 'Hemos cambiado los ratones por el modelo Plus, que tenemos en almacén.',
            },
          ],
        },
      },
      {
        id: 1053,
        cliente: 'Librería Central',
        contacto: 'Andrés',
        entrega: 'el viernes',
        lineas: [
          { pide: 'Lector de códigos', nombre: 'Lector de códigos', cantidad: 2, precio: 78, stock: 9 },
          { pide: 'Impresora de tickets', nombre: 'Impresora de tickets', cantidad: 1, precio: 146, stock: 4 },
          { pide: 'Rollos térmicos, caja', nombre: 'Caja de rollos térmicos', cantidad: 6, precio: 23.5, stock: 40 },
        ],
      },
      {
        id: 1054,
        cliente: 'Academia Puente',
        contacto: 'Lucía',
        entrega: 'el lunes',
        lineas: [
          { pide: 'Cámara web, a 72 €', nombre: 'Cámara web', cantidad: 6, precio: 72, stock: 14 },
          { pide: 'Micrófono de mesa', nombre: 'Micrófono de mesa', cantidad: 6, precio: 54, stock: 8 },
          { pide: 'Soporte para portátil', nombre: 'Soporte para portátil', cantidad: 12, precio: 26, stock: 25 },
        ],
        control: {
          tipo: 'precios',
          linea: 0,
          titulo: 'La cámara cuesta 79 €, no 72 €',
          opciones: [
            {
              titulo: 'Cobrar 79 €',
              detalle: 'Su tarifa actual',
              cambia: { precio: 79 },
              registro: 'Aplicas la tarifa actual',
              correo: 'La cámara web cuesta ahora 79 €.',
            },
            {
              titulo: 'Respetar 72 €',
              detalle: 'Solo esta vez',
              cambia: {},
              registro: 'Autorizas el precio anterior',
              correo: 'Mantenemos el precio de 72 € de la cámara web en este pedido.',
            },
          ],
        },
      },
    ],
  },
  en: {
    titulo: 'A PDF comes in. A finished order comes out.',
    intro: 'An example of what we build.',
    nota: { texto: 'A simulation with prepared data.', enlace: 'Tell us about your case' },
    mando: {
      grupo: 'How to view the demo',
      auto: 'Watch the tour',
      manual: 'Try it yourself',
      pausar: 'Pause',
      seguir: 'Resume',
      otraVez: 'Watch again',
    },
    pasos: {
      grupo: 'Order steps',
      nombres: ['1. The order arrives', '2. AI reads it', '3. The system checks it', '4. Your team approves'],
    },
    app: {
      grupo: 'Sample order application',
      ejemplo: 'Sample data',
      cola: 'Orders',
      vista: 'View',
      visor: 'Original document',
      ficha: 'Order in the system',
    },
    vistas: { documento: 'Document', pedido: 'Order', historial: 'History', resultado: 'Result' },
    estados: { aprobado: 'Approved', porRevisar: 'To review', sinDudas: 'No questions', nuevo: 'New' },
    documento: {
      correo: 'Email from {0}',
      descripcion: 'Document sent by the customer',
      articulo: 'Item',
      unidades: 'Units',
    },
    registro: {
      titulo: 'Who did what',
      tu: 'You',
      ia: 'AI',
      lee: 'Reads the PDF',
      sistema: 'System',
      comprueba: 'Checks the order',
      apruebas: 'You approve',
    },
    tabla: {
      descripcion: 'Items in order {0}',
      articulo: 'Item',
      uds: 'Qty',
      quedan: 'Stock',
      importe: 'Amount',
      noAlcanza: ', not enough',
      suficiente: ', enough',
    },
    controles: {
      cliente: 'Customer',
      precios: 'Prices',
      existencias: 'Stock',
      correcto: ', correct',
      porRevisar: ', needs review',
    },
    resultado: {
      titulo: 'Order approved',
      ventas: 'Sales',
      almacen: 'Warehouse',
      unidad: '{0} unit reserved',
      unidades: '{0} units reserved',
      cliente: 'Customer',
      lista: 'Reply ready',
      respuesta: 'Hi {0}, your order is confirmed and arrives {1}.',
    },
    ficha: {
      vacia: 'Not in your system yet',
      enSistema: 'In your system',
      leido: 'Read with no questions',
      cuadra: 'Everything matches',
    },
    pie: {
      titulo: 'Order {0}',
      total: 'Total',
      leer: 'Read with AI',
      confirmar: 'Confirm',
      comprobar: 'Check',
      aprobar: 'Approve',
      otro: 'See another order',
      atras: 'Back',
      repetir: 'Start over',
    },
    aviso: 'Step {0} of 4.',
    recorrido: {
      puntero: 'Your team',
      entra: 'An order comes in by email',
      aMano: 'Today, someone copies it by hand',
      unClic: 'With the system, one click',
      lee: 'AI reads the document',
      pregunta: 'If something isn’t clear, it asks',
      decide: 'A person decides',
      comprueba: 'The system checks the order',
      faltan: 'Two mice short',
      elige: 'Your team picks the solution',
      total: 'The total updates itself',
      registrada: 'Sale recorded, warehouse notified',
      respuesta: 'The reply is already written',
      historial: 'And there’s a full history',
      pruebalo: 'Now try it yourself',
    },
    pedidos: [
      {
        id: 1052,
        cliente: 'Arce Studio',
        contacto: 'Marta',
        entrega: 'Thursday morning',
        lineas: [
          { pide: '27" monitor', nombre: '27" monitor', cantidad: 3, precio: 189, stock: 6 },
          { pide: 'Ergonomic mouse', nombre: 'Ergonomic mouse', cantidad: 14, precio: 28.5, stock: 12 },
          { pide: 'Headsets, the usual ones', nombre: 'Headset with microphone', cantidad: 4, precio: 64, stock: 7 },
        ],
        lectura: {
          linea: 2,
          titulo: 'Which are “the usual ones”?',
          opciones: [
            { titulo: 'With microphone', detalle: 'Bought twice before', cambia: {}, registro: 'You confirm the headsets' },
            {
              titulo: 'With USB cable',
              detalle: 'Never bought',
              cambia: { nombre: 'Headset with USB cable', precio: 52, stock: 18 },
              registro: 'You change the headsets',
            },
          ],
        },
        control: {
          tipo: 'existencias',
          linea: 1,
          titulo: 'They want 14 mice and 12 are left',
          opciones: [
            {
              titulo: 'Ship 12 now',
              detalle: 'And 2 in 5 days',
              cambia: { espera: 2 },
              registro: 'You split the delivery',
              correo: 'The 2 remaining mice will ship 5 days later.',
            },
            {
              titulo: 'Switch models',
              detalle: '30 in stock, $31.00',
              cambia: { nombre: 'Ergonomic mouse Plus', precio: 31, stock: 30 },
              registro: 'You switch the mouse model',
              correo: 'We switched the mice to the Plus model, which we have in stock.',
            },
          ],
        },
      },
      {
        id: 1053,
        cliente: 'Central Books',
        contacto: 'Andrés',
        entrega: 'Friday',
        lineas: [
          { pide: 'Barcode scanner', nombre: 'Barcode scanner', cantidad: 2, precio: 78, stock: 9 },
          { pide: 'Receipt printer', nombre: 'Receipt printer', cantidad: 1, precio: 146, stock: 4 },
          { pide: 'Thermal rolls, box', nombre: 'Box of thermal rolls', cantidad: 6, precio: 23.5, stock: 40 },
        ],
      },
      {
        id: 1054,
        cliente: 'Bridge Academy',
        contacto: 'Lucía',
        entrega: 'Monday',
        lineas: [
          { pide: 'Webcam, at $72', nombre: 'Webcam', cantidad: 6, precio: 72, stock: 14 },
          { pide: 'Desk microphone', nombre: 'Desk microphone', cantidad: 6, precio: 54, stock: 8 },
          { pide: 'Laptop stand', nombre: 'Laptop stand', cantidad: 12, precio: 26, stock: 25 },
        ],
        control: {
          tipo: 'precios',
          linea: 0,
          titulo: 'The webcam costs $79, not $72',
          opciones: [
            {
              titulo: 'Charge $79',
              detalle: 'Their current rate',
              cambia: { precio: 79 },
              registro: 'You apply the current rate',
              correo: 'The webcam now costs $79.',
            },
            {
              titulo: 'Honor $72',
              detalle: 'Just this once',
              cambia: {},
              registro: 'You approve the previous price',
              correo: 'We’re keeping the $72 webcam price for this order.',
            },
          ],
        },
      },
    ],
  },
};
