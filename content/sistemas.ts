import type { Bilingue } from '@/lib/rutas';

export type IdCaso =
  | 'email-support'
  | 'document-assistant'
  | 'financial-platform'
  | 'billing'
  | 'marketplace'
  | 'clinic'
  | 'art-gallery';

export interface PlanoCorreoTextos {
  titulo: string;
  subtitulo: string;
  correos: { asunto: string; categoria: string; estado: string }[];
  borrador: { titulo: string; saludo: string; mensaje: string; enviar: string; editar: string };
}

export interface PlanoDocumentalTextos {
  tituloDocumentos: string;
  documentos: string[];
  documentosListos: string;
  pregunta: string;
  respuesta: string;
  citas: string[];
  campo: string;
  fuente: {
    titulo: string;
    documento: string;
    introduccion: string;
    plazo: string;
    solicitud: string;
    adjuntos: string;
    cierre: string;
  };
}

export interface PlanoFinanzasTextos {
  tituloOrganizaciones: string;
  organizaciones: string[];
  notaOrganizaciones: string;
  titulo: string;
  organizacionActual: string;
  columnas: { concepto: string; estado: string; importe: string };
  movimientos: { concepto: string; estado: string; importe: string }[];
}

export interface PlanoFacturacionTextos {
  titulo: string;
  subtitulo: string;
  columnas: { numero: string; estado: string; importe: string };
  facturas: { numero: string; estado: string; importe: string }[];
  tituloEventos: string;
  eventos: { codigo: string; detalle: string }[];
}

export interface PlanoMarketplaceTextos {
  campo: string;
  productos: { nombre: string; precio: string }[];
  tituloEventos: string;
  eventos: string[];
  nota: string;
}

export interface PlanoClinicaTextos {
  titulo: string;
  paciente: string;
  constantes: { etiqueta: string; valor: string }[];
  errorTemperatura: string;
  tituloPermisos: string;
  permisos: string[];
}

export interface PlanoGaleriaTextos {
  titulo: string;
  categorias: string;
  obras: { titulo: string; detalle: string }[];
}

interface PlanosPorCaso {
  'email-support': PlanoCorreoTextos;
  'document-assistant': PlanoDocumentalTextos;
  'financial-platform': PlanoFinanzasTextos;
  billing: PlanoFacturacionTextos;
  marketplace: PlanoMarketplaceTextos;
  clinic: PlanoClinicaTextos;
  'art-gallery': PlanoGaleriaTextos;
}

export interface CasoTextos<Id extends IdCaso = IdCaso> {
  titulo: string;
  resumen: string;
  flujo: { etapa: string; detalle: string }[];
  claves: { termino: string; definicion: string }[];
  tecnologias: string[];
  etiquetaTecnologias: string;
  plano: PlanosPorCaso[Id];
}

export const sistemas: Bilingue<
  Record<IdCaso, CasoTextos> & { [Id in IdCaso]: CasoTextos<Id> }
> = {
  es: {
    'email-support': {
      titulo: 'Atención al cliente por correo',
      resumen: 'Para restaurantes, bares y cafeterías. Las reservas, las preguntas y las quejas llegan al mismo buzón mientras el equipo atiende la sala. El sistema ordena los correos, resuelve lo habitual y deja preparado lo que necesita una persona.',
      flujo: [
        { etapa: 'Buzón', detalle: 'Gmail u Outlook' },
        { etapa: 'Clasificación', detalle: 'Modelo de IA' },
        { etapa: 'Reglas del local', detalle: 'Flujos y código propio' },
        { etapa: 'Acción', detalle: 'Reserva, respuesta o aviso' },
      ],
      claves: [
        {
          termino: 'Lo habitual se responde solo',
          definicion: 'Las preguntas de siempre reciben respuesta en el momento, también con el local lleno o cerrado.',
        },
        {
          termino: 'La reserva sale del propio correo',
          definicion: 'El sistema toma la fecha, la hora y los comensales, y la registra sin que nadie copie los datos.',
        },
        {
          termino: 'Lo delicado pasa por una persona',
          definicion: 'Una queja llega con el borrador escrito. Alguien del equipo lo revisa y decide si se envía.',
        },
      ],
      tecnologias: ['Automatización por flujos', 'Código propio', 'Modelos de IA', 'Gmail', 'Outlook'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        titulo: 'Correos de hoy',
        subtitulo: 'Clasificados al llegar',
        correos: [
          { asunto: 'Mesa para 6 el sábado a las 21:00', categoria: 'Reserva', estado: 'Confirmada' },
          { asunto: '¿Abren los lunes?', categoria: 'Consulta', estado: 'Respondida' },
          { asunto: 'La cena de ayer llegó fría', categoria: 'Queja', estado: 'Por revisar' },
          { asunto: 'Nuevos precios de bebidas', categoria: 'Proveedor', estado: 'Clasificado' },
        ],
        borrador: {
          titulo: 'Borrador para revisar',
          saludo: 'Hola, Laura:',
          mensaje: 'Sentimos que la cena llegara fría. Queremos compensarte en tu próxima visita. ¿Qué día te vendría bien?',
          enviar: 'Enviar',
          editar: 'Editar',
        },
      },
    },
    'document-assistant': {
      titulo: 'Asistente documental con IA',
      resumen: 'La información de una organización suele estar repartida en PDF, documentos de Office y tablas. El asistente la reúne y responde preguntas escritas con palabras normales, siempre con la fuente a la vista.',
      flujo: [
        { etapa: 'Documentos', detalle: 'PDF, Office y tablas' },
        { etapa: 'Lectura', detalle: 'Docling + Celery' },
        { etapa: 'Índice', detalle: 'PostgreSQL + pgvector' },
        { etapa: 'Agente', detalle: 'Pydantic AI' },
        { etapa: 'Respuesta', detalle: 'Con cita de la fuente' },
      ],
      claves: [
        {
          termino: 'Cada respuesta cita su fuente',
          definicion: 'Quien pregunta abre el documento original y comprueba el dato antes de usarlo.',
        },
        {
          termino: 'El modelo de IA se puede cambiar',
          definicion: 'LiteLLM conecta varios proveedores. No dependes de uno solo, y los documentos sensibles pueden procesarse con modelos locales.',
        },
        {
          termino: 'Cada consulta deja rastro',
          definicion: 'OpenTelemetry registra el tiempo, el consumo y los errores, así que se puede auditar por qué respondió lo que respondió.',
        },
      ],
      tecnologias: [
        'Python',
        'FastAPI',
        'Pydantic AI',
        'LiteLLM',
        'Gemini',
        'PostgreSQL',
        'pgvector',
        'Docling',
        'Celery',
        'Redis',
        'OpenTelemetry',
        'React',
      ],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        tituloDocumentos: 'Documentos',
        documentos: ['Devoluciones.pdf', 'Manual de atención.docx', 'Tarifas.xlsx', 'Garantías.pdf'],
        documentosListos: '4 documentos listos',
        pregunta: '¿Cuántos días tiene un cliente para devolver un equipo defectuoso?',
        respuesta: 'Tiene 30 días desde la entrega. Debe adjuntar la factura y una foto del defecto.',
        citas: ['1 · Devoluciones.pdf, pág. 4', '2 · Manual de atención, pág. 11'],
        campo: 'Pregunta sobre tus documentos',
        fuente: {
          titulo: 'Fuente 1',
          documento: 'Devoluciones.pdf, página 4',
          introduccion: 'El plazo de devolución por defecto es de ',
          plazo: '30 días naturales desde la entrega',
          solicitud: '. La solicitud incluirá ',
          adjuntos: 'factura y fotografía',
          cierre: ' del equipo.',
        },
      },
    },
    'financial-platform': {
      titulo: 'Plataforma financiera multiempresa',
      resumen: 'Varias organizaciones gestionan sus finanzas en la misma plataforma. Cada una entra en su propio espacio y trabaja solo con su información.',
      flujo: [
        { etapa: 'Organizaciones', detalle: 'Un acceso para cada una' },
        { etapa: 'Una aplicación', detalle: 'Python + Django' },
        { etapa: 'Reglas de negocio', detalle: 'Comunes para todas' },
        { etapa: 'Datos', detalle: 'Separados por organización' },
      ],
      claves: [
        {
          termino: 'Una sola plataforma que mantener',
          definicion: 'Cada mejora se desarrolla y se publica una vez, y llega a todas las organizaciones.',
        },
        {
          termino: 'Datos separados desde el diseño',
          definicion: 'La separación forma parte de la arquitectura multi-tenant. No se añadió después.',
        },
        {
          termino: 'Preparada para crecer',
          definicion: 'Sumar una organización no obliga a instalar y cuidar otra copia del sistema.',
        },
      ],
      tecnologias: ['Python', 'Django', 'Multi-tenant'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        tituloOrganizaciones: 'Organización',
        organizaciones: ['Organización A', 'Organización B', 'Organización C'],
        notaOrganizaciones: 'Cada una ve solo sus datos',
        titulo: 'Movimientos',
        organizacionActual: 'Organización A',
        columnas: { concepto: 'Concepto', estado: 'Estado', importe: 'Importe' },
        movimientos: [
          { concepto: 'Cobro de servicios', estado: 'Conciliado', importe: '4.280,00' },
          { concepto: 'Pago a proveedor', estado: 'Conciliado', importe: '−1.150,00' },
          { concepto: 'Cuota mensual', estado: 'Pendiente', importe: '620,00' },
          { concepto: 'Traspaso entre cuentas', estado: 'Conciliado', importe: '2.000,00' },
        ],
      },
    },
    billing: {
      titulo: 'Facturación y pagos',
      resumen: 'Clientes, productos, facturas y pagos en un mismo sistema, con un registro de cada operación. Cuando algo cambia en un módulo, los demás se enteran sin que nadie los avise.',
      flujo: [
        { etapa: 'Operación', detalle: 'Factura, pago o alta' },
        { etapa: 'API', detalle: 'Node.js + Express' },
        { etapa: 'Registro', detalle: 'PostgreSQL' },
        { etapa: 'Evento', detalle: 'Kafka' },
        { etapa: 'Otros procesos', detalle: 'Se actualizan solos' },
      ],
      claves: [
        {
          termino: 'Trazabilidad de cada operación',
          definicion: 'Ante una duda sobre un pago, el historial muestra qué ocurrió y en qué orden.',
        },
        {
          termino: 'Módulos conectados por eventos',
          definicion: 'Kafka comunica los procesos administrativos sin bloquearlos. Si uno va lento, los demás siguen trabajando.',
        },
        {
          termino: 'Pruebas sobre la API y los datos',
          definicion: 'Las pruebas de integración comprueban que lo que se factura es lo que se guarda, también después de cada cambio.',
        },
      ],
      tecnologias: ['Node.js', 'Express', 'PostgreSQL', 'Firebase', 'Kafka'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        titulo: 'Facturas',
        subtitulo: 'Clientes · Productos · Pagos',
        columnas: { numero: 'Número', estado: 'Estado', importe: 'Importe' },
        facturas: [
          { numero: 'F-0318', estado: 'Pagada', importe: '1.936,00 €' },
          { numero: 'F-0317', estado: 'Pendiente', importe: '484,00 €' },
          { numero: 'F-0316', estado: 'Pagada', importe: '2.420,00 €' },
          { numero: 'F-0315', estado: 'Pagada', importe: '726,00 €' },
        ],
        tituloEventos: 'Factura F-0318',
        eventos: [
          { codigo: 'factura.emitida', detalle: 'Se registra la venta' },
          { codigo: 'pago.recibido', detalle: 'Se marca como pagada' },
          { codigo: 'cliente.actualizado', detalle: 'Cambia su saldo' },
        ],
      },
    },
    marketplace: {
      titulo: 'Marketplace',
      resumen: 'Catálogo, cuentas de usuario, compras y panel de administración en una plataforma. La tienda y la gestión trabajan con los mismos datos.',
      flujo: [
        { etapa: 'Catálogo', detalle: 'React + GraphQL' },
        { etapa: 'Consultas frecuentes', detalle: 'Caché en Redis' },
        { etapa: 'Compra', detalle: 'API REST en Express' },
        { etapa: 'Tareas', detalle: 'Cola en RabbitMQ' },
      ],
      claves: [
        {
          termino: 'Un catálogo que pide solo lo que muestra',
          definicion: 'Con GraphQL cada pantalla recibe los datos justos, y Redis guarda las consultas que más se repiten.',
        },
        {
          termino: 'La compra no espera a lo secundario',
          definicion: 'RabbitMQ deja en cola las tareas asociadas para que el comprador termine sin esperarlas.',
        },
        {
          termino: 'El recorrido de compra, probado entero',
          definicion: 'Las pruebas automáticas hacen el camino de un cliente, desde el acceso hasta la compra.',
        },
      ],
      tecnologias: ['React', 'Node.js', 'Express', 'GraphQL', 'Redis', 'RabbitMQ', 'Firebase'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        campo: 'Buscar en el catálogo',
        productos: [
          { nombre: 'Caja de archivo', precio: '12,50 €' },
          { nombre: 'Altavoz portátil', precio: '39,00 €' },
          { nombre: 'Lámpara de mesa', precio: '46,00 €' },
          { nombre: 'Portátil 14"', precio: '689,00 €' },
          { nombre: 'Taza térmica', precio: '14,90 €' },
          { nombre: 'Cuaderno A5', precio: '7,20 €' },
        ],
        tituloEventos: 'Compra confirmada',
        eventos: ['Pedido guardado', 'Aviso al vendedor en cola', 'Correo al comprador en cola'],
        nota: 'El comprador ya puede seguir navegando.',
      },
    },
    clinic: {
      titulo: 'Gestión clínica',
      resumen: 'Registro de información clínica para personas sin perfil técnico. Los formularios avisan de los errores en el momento y cada usuario llega hasta donde su permiso le deja.',
      flujo: [
        { etapa: 'Formulario', detalle: 'React' },
        { etapa: 'Validación', detalle: 'Antes de guardar' },
        { etapa: 'Permisos', detalle: 'API en Node.js' },
        { etapa: 'Historial', detalle: 'SQL + Firebase' },
      ],
      claves: [
        {
          termino: 'El error se corrige al escribirlo',
          definicion: 'Las validaciones detienen un dato incoherente antes de que llegue al historial.',
        },
        {
          termino: 'Permisos comprobados con pruebas',
          definicion: 'Las pruebas de integración verifican quién puede ver y modificar cada información.',
        },
        {
          termino: 'Pensado para quien lo usa a diario',
          definicion: 'Flujos cortos y mensajes claros para personal que no tiene por qué saber de informática.',
        },
      ],
      tecnologias: ['React', 'Node.js', 'Firebase', 'SQL'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        titulo: 'Registro de constantes',
        paciente: 'Paciente de ejemplo',
        constantes: [
          { etiqueta: 'Frecuencia cardiaca', valor: '78 lpm' },
          { etiqueta: 'Tensión arterial', valor: '118 / 76' },
          { etiqueta: 'Temperatura', valor: '365 °C' },
          { etiqueta: 'Saturación de oxígeno', valor: '98 %' },
        ],
        errorTemperatura: 'Revisa el valor. ¿Querías escribir 36,5?',
        tituloPermisos: 'Permisos de enfermería',
        permisos: ['Registrar constantes', 'Consultar el historial', 'Cambiar el tratamiento'],
      },
    },
    'art-gallery': {
      titulo: 'Galería de arte online',
      resumen: 'Toda la parte visible de una plataforma concebida como galería de arte. Construimos la capa con la que el visitante recorre la colección.',
      flujo: [
        { etapa: 'Plataforma', detalle: 'Datos de la colección' },
        { etapa: 'Componentes', detalle: 'Angular + TypeScript' },
        { etapa: 'Galería', detalle: 'En el navegador' },
      ],
      claves: [
        {
          termino: 'Interfaz separada de los datos',
          definicion: 'El diseño puede evolucionar sin tocar la gestión de la colección.',
        },
        {
          termino: 'Construida por componentes',
          definicion: 'Cada pieza se reutiliza, así que una sección nueva mantiene el mismo aspecto.',
        },
        { termino: 'Código tipado', definicion: 'TypeScript detecta muchos errores antes de publicar un cambio.' },
      ],
      tecnologias: ['Angular', 'TypeScript', 'HTML5', 'CSS3'],
      etiquetaTecnologias: 'Tecnologías',
      plano: {
        titulo: 'Obras disponibles',
        categorias: 'Pintura · Obra gráfica · Escultura',
        obras: [
          { titulo: 'Diagonal I', detalle: 'Acrílico, 100 × 80 cm' },
          { titulo: 'Nocturno', detalle: 'Óleo, 120 × 96 cm' },
          { titulo: 'Horizonte', detalle: 'Serigrafía, 50 × 40 cm' },
        ],
      },
    },
  },
  en: {
    'email-support': {
      titulo: 'Customer service by email',
      resumen: 'For restaurants, bars and cafés. Reservations, questions and complaints land in the same inbox while the team is serving tables. The system sorts the emails, handles the routine ones and prepares what needs a person.',
      flujo: [
        { etapa: 'Inbox', detalle: 'Gmail or Outlook' },
        { etapa: 'Sorting', detalle: 'AI model' },
        { etapa: 'House rules', detalle: 'Workflows and custom code' },
        { etapa: 'Action', detalle: 'Reservation, reply or alert' },
      ],
      claves: [
        {
          termino: 'Routine questions answer themselves',
          definicion: 'Common questions get an immediate answer, even when the place is full or closed.',
        },
        {
          termino: 'Reservations come straight from the email',
          definicion: 'The system takes the date, time and party size and records them without anyone copying the details.',
        },
        {
          termino: 'Sensitive cases go to a person',
          definicion: 'A complaint arrives with a draft reply ready. Someone on the team reviews it and decides whether to send it.',
        },
      ],
      tecnologias: ['Workflow automation', 'Custom code', 'AI models', 'Gmail', 'Outlook'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        titulo: 'Today’s emails',
        subtitulo: 'Sorted on arrival',
        correos: [
          { asunto: 'Table for 6 on Saturday at 9 pm', categoria: 'Reservation', estado: 'Confirmed' },
          { asunto: 'Are you open on Mondays?', categoria: 'Question', estado: 'Answered' },
          { asunto: 'Last night’s dinner was cold', categoria: 'Complaint', estado: 'To review' },
          { asunto: 'New beverage prices', categoria: 'Supplier', estado: 'Sorted' },
        ],
        borrador: {
          titulo: 'Draft to review',
          saludo: 'Hi Laura,',
          mensaje: 'We’re sorry your dinner was cold. We’d like to make it up to you on your next visit. What day works for you?',
          enviar: 'Send',
          editar: 'Edit',
        },
      },
    },
    'document-assistant': {
      titulo: 'AI document assistant',
      resumen: 'An organization’s information is usually scattered across PDFs, Office documents and tables. The assistant brings it together and answers questions written in plain words, always showing the source.',
      flujo: [
        { etapa: 'Documents', detalle: 'PDFs, Office files and tables' },
        { etapa: 'Reading', detalle: 'Docling + Celery' },
        { etapa: 'Index', detalle: 'PostgreSQL + pgvector' },
        { etapa: 'Agent', detalle: 'Pydantic AI' },
        { etapa: 'Answer', detalle: 'With its source cited' },
      ],
      claves: [
        {
          termino: 'Every answer cites its source',
          definicion: 'Whoever asks can open the original document and check the fact before using it.',
        },
        {
          termino: 'The AI model can be swapped',
          definicion: 'LiteLLM connects several providers. You don’t depend on just one, and sensitive documents can be processed with local models.',
        },
        {
          termino: 'Every query leaves a trail',
          definicion: 'OpenTelemetry records time, usage and errors, so you can audit why it answered the way it did.',
        },
      ],
      tecnologias: [
        'Python',
        'FastAPI',
        'Pydantic AI',
        'LiteLLM',
        'Gemini',
        'PostgreSQL',
        'pgvector',
        'Docling',
        'Celery',
        'Redis',
        'OpenTelemetry',
        'React',
      ],
      etiquetaTecnologias: 'Technologies',
      plano: {
        tituloDocumentos: 'Documents',
        documentos: ['Returns.pdf', 'Customer service manual.docx', 'Rates.xlsx', 'Warranties.pdf'],
        documentosListos: '4 documents ready',
        pregunta: 'How many days does a customer have to return defective equipment?',
        respuesta: 'They have 30 days from delivery. They must attach the invoice and a photo of the defect.',
        citas: ['1 · Returns.pdf, p. 4', '2 · Customer service manual, p. 11'],
        campo: 'Ask about your documents',
        fuente: {
          titulo: 'Source 1',
          documento: 'Returns.pdf, page 4',
          introduccion: 'The return period for defective equipment is ',
          plazo: '30 calendar days from delivery',
          solicitud: '. The request must include ',
          adjuntos: 'the invoice and a photograph',
          cierre: ' of the equipment.',
        },
      },
    },
    'financial-platform': {
      titulo: 'Multi-company financial platform',
      resumen: 'Several organizations manage their finances on the same platform. Each one signs in to its own space and works only with its own information.',
      flujo: [
        { etapa: 'Organizations', detalle: 'Separate access for each' },
        { etapa: 'One application', detalle: 'Python + Django' },
        { etapa: 'Business rules', detalle: 'Shared by all' },
        { etapa: 'Data', detalle: 'Separated by organization' },
      ],
      claves: [
        {
          termino: 'A single platform to maintain',
          definicion: 'Each improvement is built and released once, and reaches every organization.',
        },
        {
          termino: 'Data separated by design',
          definicion: 'The separation is part of the multi-tenant architecture. It wasn’t added later.',
        },
        {
          termino: 'Ready to grow',
          definicion: 'Adding an organization doesn’t mean installing and looking after another copy of the system.',
        },
      ],
      tecnologias: ['Python', 'Django', 'Multi-tenancy'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        tituloOrganizaciones: 'Organization',
        organizaciones: ['Organization A', 'Organization B', 'Organization C'],
        notaOrganizaciones: 'Each one sees only its own data',
        titulo: 'Transactions',
        organizacionActual: 'Organization A',
        columnas: { concepto: 'Description', estado: 'Status', importe: 'Amount' },
        movimientos: [
          { concepto: 'Payment for services', estado: 'Reconciled', importe: '4,280.00' },
          { concepto: 'Supplier payment', estado: 'Reconciled', importe: '−1,150.00' },
          { concepto: 'Monthly fee', estado: 'Pending', importe: '620.00' },
          { concepto: 'Transfer between accounts', estado: 'Reconciled', importe: '2,000.00' },
        ],
      },
    },
    billing: {
      titulo: 'Billing and payments',
      resumen: 'Customers, products, invoices and payments in one system, with a record of every transaction. When something changes in one module, the others know without anyone telling them.',
      flujo: [
        { etapa: 'Transaction', detalle: 'Invoices and payments' },
        { etapa: 'API', detalle: 'Node.js + Express' },
        { etapa: 'Record', detalle: 'PostgreSQL' },
        { etapa: 'Event', detalle: 'Kafka' },
        { etapa: 'Other processes', detalle: 'Update on their own' },
      ],
      claves: [
        {
          termino: 'Every transaction is traceable',
          definicion: 'If there’s a question about a payment, the history shows what happened and in what order.',
        },
        {
          termino: 'Modules connected by events',
          definicion: 'Kafka links the administrative processes without blocking them. If one is slow, the others keep working.',
        },
        {
          termino: 'Tests on the API and the data',
          definicion: 'Integration tests check that what is billed is what is saved, including after every change.',
        },
      ],
      tecnologias: ['Node.js', 'Express', 'PostgreSQL', 'Firebase', 'Kafka'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        titulo: 'Invoices',
        subtitulo: 'Customers · Products · Payments',
        columnas: { numero: 'Number', estado: 'Status', importe: 'Amount' },
        facturas: [
          { numero: 'F-0318', estado: 'Paid', importe: '$1,936.00' },
          { numero: 'F-0317', estado: 'Pending', importe: '$484.00' },
          { numero: 'F-0316', estado: 'Paid', importe: '$2,420.00' },
          { numero: 'F-0315', estado: 'Paid', importe: '$726.00' },
        ],
        tituloEventos: 'Invoice F-0318',
        eventos: [
          { codigo: 'invoice.issued', detalle: 'Sale is recorded' },
          { codigo: 'payment.received', detalle: 'Marked as paid' },
          { codigo: 'customer.updated', detalle: 'Balance changes' },
        ],
      },
    },
    marketplace: {
      titulo: 'Marketplace',
      resumen: 'Catalog, user accounts, purchases and an admin panel in one platform. The store and the back office work with the same data.',
      flujo: [
        { etapa: 'Catalog', detalle: 'React + GraphQL' },
        { etapa: 'Frequent queries', detalle: 'Redis cache' },
        { etapa: 'Purchase', detalle: 'REST API in Express' },
        { etapa: 'Tasks', detalle: 'RabbitMQ queue' },
      ],
      claves: [
        {
          termino: 'A catalog that requests only what it shows',
          definicion: 'With GraphQL each screen gets just the data it needs, and Redis stores the most repeated queries.',
        },
        {
          termino: 'Checkout doesn’t wait for side tasks',
          definicion: 'RabbitMQ queues the related tasks so the buyer can finish without waiting for them.',
        },
        {
          termino: 'The whole purchase flow, tested',
          definicion: 'Automated tests follow a customer’s path, from sign-in to purchase.',
        },
      ],
      tecnologias: ['React', 'Node.js', 'Express', 'GraphQL', 'Redis', 'RabbitMQ', 'Firebase'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        campo: 'Search the catalog',
        productos: [
          { nombre: 'Archive box', precio: '$12.50' },
          { nombre: 'Portable speaker', precio: '$39.00' },
          { nombre: 'Desk lamp', precio: '$46.00' },
          { nombre: '14" laptop', precio: '$689.00' },
          { nombre: 'Travel mug', precio: '$14.90' },
          { nombre: 'Notebook', precio: '$7.20' },
        ],
        tituloEventos: 'Purchase confirmed',
        eventos: ['Order saved', 'Seller alert queued', 'Buyer email queued'],
        nota: 'The buyer can keep browsing.',
      },
    },
    clinic: {
      titulo: 'Clinic management',
      resumen: 'Clinical records for people without a technical background. Forms flag errors right away and each user sees only what their permissions allow.',
      flujo: [
        { etapa: 'Form', detalle: 'React' },
        { etapa: 'Validation', detalle: 'Before saving' },
        { etapa: 'Permissions', detalle: 'Node.js API' },
        { etapa: 'History', detalle: 'SQL + Firebase' },
      ],
      claves: [
        {
          termino: 'Errors are fixed as you type',
          definicion: 'Validation stops an inconsistent value before it reaches the record.',
        },
        {
          termino: 'Permissions verified by tests',
          definicion: 'Integration tests verify who can view and change each piece of information.',
        },
        {
          termino: 'Designed for the people who use it daily',
          definicion: 'Short flows and clear messages for staff who shouldn’t need to be computer experts.',
        },
      ],
      tecnologias: ['React', 'Node.js', 'Firebase', 'SQL'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        titulo: 'Vital signs record',
        paciente: 'Sample patient',
        constantes: [
          { etiqueta: 'Heart rate', valor: '78 bpm' },
          { etiqueta: 'Blood pressure', valor: '118 / 76' },
          { etiqueta: 'Temperature', valor: '365 °C' },
          { etiqueta: 'Oxygen saturation', valor: '98 %' },
        ],
        errorTemperatura: 'Check the value. Did you mean 36.5?',
        tituloPermisos: 'Nursing permissions',
        permisos: ['Record vital signs', 'View the medical history', 'Change the treatment'],
      },
    },
    'art-gallery': {
      titulo: 'Online art gallery',
      resumen: 'The entire front end of a platform designed as an art gallery. We built the layer visitors use to explore the collection.',
      flujo: [
        { etapa: 'Platform', detalle: 'Collection data' },
        { etapa: 'Components', detalle: 'Angular + TypeScript' },
        { etapa: 'Gallery', detalle: 'In the browser' },
      ],
      claves: [
        {
          termino: 'Interface separate from the data',
          definicion: 'The design can evolve without touching how the collection is managed.',
        },
        {
          termino: 'Built from components',
          definicion: 'Every piece is reused, so a new section keeps the same look.',
        },
        { termino: 'Typed code', definicion: 'TypeScript catches many errors before a change goes live.' },
      ],
      tecnologias: ['Angular', 'TypeScript', 'HTML5', 'CSS3'],
      etiquetaTecnologias: 'Technologies',
      plano: {
        titulo: 'Available works',
        categorias: 'Painting · Prints · Sculpture',
        obras: [
          { titulo: 'Diagonal I', detalle: 'Acrylic, 100 × 80 cm' },
          { titulo: 'Nocturno', detalle: 'Oil, 120 × 96 cm' },
          { titulo: 'Horizonte', detalle: 'Screen print, 50 × 40 cm' },
        ],
      },
    },
  },
};
