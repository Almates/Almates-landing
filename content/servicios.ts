import type { IdCaso } from '@/content/sistemas';
import type { TipoServicio } from '@/lib/navegacion';
import type { Bilingue } from '@/lib/rutas';

/** Fila de la tabla comparativa: etiqueta y dos columnas. */
type Fila = [string, string, string];

/** Las tres páginas de servicio. */
export type IdServicio = 'software' | 'integracion' | 'automatizacion';

/** Textos de una página de servicio (los dict de paginas/servicios.py). */
export interface Servicio {
  /** Nombre del servicio: miga de pan, JSON-LD y enlaces cruzados. */
  enlace: string;
  /** Valor de `?type=` del formulario de contacto. */
  tipo: TipoServicio;
  titulo: string;
  descripcion: string;
  /** `serviceType` del JSON-LD. */
  servicio: string;
  h1: string;
  lead: string;
  senalesTitulo: string;
  senales: { titulo: string; texto: string }[];
  ofreceTitulo: string;
  ofrece: { titulo: string; texto: string }[];
  tablaTitulo: string;
  tablaTexto: string;
  /** Primera fila = cabecera. La primera celda de la cabecera puede ir vacía. */
  tabla: [Fila, ...Fila[]];
  casos: IdCaso[];
  /** Texto de la tarjeta de la portada. */
  tarjeta: string;
  preguntas: { pregunta: string; respuesta: string }[];
  cierre: string;
}

/** Pantalla de cada servicio: la de su entrada y la de su tarjeta en Proyectos de la portada. */
export const PANTALLAS: Record<IdServicio, IdCaso> = {
  software: 'marketplace',
  integracion: 'billing',
  automatizacion: 'email-support',
};

/** Textos que comparten las tres páginas. */
export interface ServicioComunes {
  cuentanos: string;
  proyectos: string;
  preguntas: string;
  tambien: string;
  inicio: string;
  comoResolvimos: string;
  /** `aria-label` de las migas de pan. */
  ruta: string;
  /** `areaServed` del JSON-LD. */
  zonas: string[];
}

export const serviciosComunes: Bilingue<ServicioComunes> = {
  es: {
    cuentanos: 'Cuéntanos tu proyecto',
    proyectos: 'Proyectos en los que ya lo hemos hecho.',
    preguntas: 'Preguntas frecuentes.',
    tambien: 'También puede interesarte',
    inicio: 'Inicio',
    comoResolvimos: 'Cómo lo resolvimos',
    ruta: 'Ruta',
    zonas: ['Latinoamérica', 'Estados Unidos'],
  },
  en: {
    cuentanos: 'Tell us about your project',
    proyectos: 'Projects where we’ve already done it.',
    preguntas: 'Frequently asked questions.',
    tambien: 'You may also be interested in',
    inicio: 'Home',
    comoResolvimos: 'How we solved it',
    ruta: 'Breadcrumb',
    zonas: ['Latin America', 'United States'],
  },
};

export const servicios: Bilingue<Record<IdServicio, Servicio>> = {
  es: {
    software: {
      enlace: 'Software a medida',
      tipo: 'software',
      titulo: 'Desarrollo de software a medida para empresas',
      descripcion: 'Creamos aplicaciones web a medida: portales, tiendas online, sistemas de gestión y paneles. Tú pones la forma de trabajar y el programa se adapta.',
      servicio: 'Desarrollo de software a medida',
      h1: 'Software a medida para tu forma de trabajar.',
      lead: 'Reunimos en una sola aplicación la tarea que hoy vive entre hojas de cálculo, correos y programas sueltos. La construimos entera, desde las pantallas hasta los datos.',
      senalesTitulo: 'Sabrás que te hace falta cuando pase esto.',
      senales: [
        {
          titulo: 'La hoja de cálculo ya no da más.',
          texto: 'Hay varias versiones, se rompe alguna fórmula y nadie sabe cuál es la buena.',
        },
        {
          titulo: 'El programa manda más que tú.',
          texto: 'Tu equipo cambia su forma de trabajar para encajar en lo que la herramienta permite.',
        },
        {
          titulo: 'Tus clientes preguntan lo que podrían ver solos.',
          texto: 'Cada consulta sobre un pedido o una factura acaba en un correo o una llamada.',
        },
        {
          titulo: 'Los informes empiezan copiando datos.',
          texto: 'Alguien dedica parte de la semana a juntar cifras de sitios distintos.',
        },
      ],
      ofreceTitulo: 'Qué construimos.',
      ofrece: [
        {
          titulo: 'Portales para clientes y proveedores',
          texto: 'Cada uno entra con su cuenta, consulta lo suyo y hace gestiones sin escribirte.',
        },
        {
          titulo: 'Tiendas online y marketplaces',
          texto: 'Catálogo, compras y administración trabajan con los mismos datos.',
        },
        {
          titulo: 'Sistemas internos de gestión',
          texto: 'Clientes, productos, facturas o expedientes en un solo lugar, con permisos para cada persona.',
        },
        {
          titulo: 'Paneles e informes automáticos',
          texto: 'Las cifras salen de los datos reales y están al día cuando las necesitas.',
        },
      ],
      tablaTitulo: 'No siempre hace falta un programa a medida.',
      tablaTexto: 'Si ya existe uno que resuelve tu caso, te lo diremos en el análisis. Esta es la diferencia.',
      tabla: [
        ['', 'Programa ya hecho', 'Software a medida'],
        ['Conviene si', 'Tu proceso es parecido al de cualquier empresa.', 'Tu forma de trabajar es lo que te distingue.'],
        ['Para empezar', 'Está listo, pero hay que adaptarse a él.', 'Requiere análisis y desarrollo.'],
        ['Cambios', 'Los decide el fabricante.', 'Los decides tú.'],
        ['Coste', 'Suele ser una cuota por usuario.', 'Es una inversión inicial, más el soporte que acordemos.'],
      ],
      casos: ['marketplace', 'financial-platform', 'clinic', 'art-gallery'],
      tarjeta: 'Marketplace, finanzas, salud y galería de arte',
      preguntas: [
        {
          pregunta: '¿Cuánto cuesta desarrollar software a medida?',
          respuesta: 'Depende de las pantallas, los sistemas que haya que conectar y las reglas de cada tarea. Te damos un presupuesto después del análisis, cuando el alcance está claro.',
        },
        {
          pregunta: '¿Puedo empezar por una parte?',
          respuesta: 'Sí, y es lo que recomendamos. Se empieza por una sola tarea, se pone en marcha y se amplía a partir de ahí.',
        },
        {
          pregunta: '¿Funcionará en el móvil?',
          respuesta: 'Sí. Son aplicaciones web y se abren en el navegador del ordenador, la tableta o el teléfono.',
        },
        {
          pregunta: '¿Qué pasa con los datos que ya tengo?',
          respuesta: 'Se pueden traer desde tus hojas de cálculo o desde tu programa actual, si permite exportarlos. En el análisis vemos en qué estado están.',
        },
        {
          pregunta: '¿De quién es el código?',
          respuesta: 'Queda escrito en el contrato antes de empezar. Pregúntanoslo en la primera conversación.',
        },
      ],
      cierre: '¿Qué tarea meterías en tu programa?',
    },
    integracion: {
      enlace: 'Integración de sistemas',
      tipo: 'integration',
      titulo: 'Integración de sistemas: ERP, CRM y tienda online',
      descripcion: 'Conectamos tu ERP, tu CRM, tu tienda online y tu almacén para que cada dato se escriba una sola vez y llegue a donde hace falta.',
      servicio: 'Integración de sistemas',
      h1: 'Integración de sistemas para escribir cada dato una sola vez.',
      lead: 'Conectamos los programas que ya usas. Cuando algo cambia en uno, los demás se enteran sin que nadie lo copie a mano.',
      senalesTitulo: 'El problema se nota en el día a día.',
      senales: [
        {
          titulo: 'La tienda vende algo que no queda.',
          texto: 'Las existencias se actualizan en dos sitios y dejan de coincidir.',
        },
        {
          titulo: 'Cada pedido se escribe dos veces.',
          texto: 'Llega por un programa y alguien lo vuelve a teclear en otro.',
        },
        {
          titulo: 'Facturación espera a que alguien avise.',
          texto: 'Los departamentos dependen de un correo o de un mensaje para seguir.',
        },
        {
          titulo: 'Cada programa dice una cosa.',
          texto: 'El mismo cliente tiene dos direcciones y nadie sabe cuál es la correcta.',
        },
      ],
      ofreceTitulo: 'Qué conectamos.',
      ofrece: [
        {
          titulo: 'Tienda online y almacén',
          texto: 'Al confirmar una venta, el stock cambia en los dos sitios.',
        },
        {
          titulo: 'CRM y ERP',
          texto: 'Los datos del cliente pasan de ventas a administración sin volver a escribirlos.',
        },
        {
          titulo: 'Facturas y pagos',
          texto: 'Cada operación queda registrada y avisa a los procesos que dependen de ella.',
        },
        {
          titulo: 'API para otros equipos',
          texto: 'Documentamos la conexión para que tus proveedores u otros desarrolladores puedan usarla.',
        },
      ],
      tablaTitulo: 'La conexión depende de lo que permita cada programa.',
      tablaTexto: 'Es lo primero que comprobamos, antes de prometer nada.',
      tabla: [
        ['Tu programa', 'Cómo lo conectamos', 'Qué consigues'],
        ['Tiene API', 'Los dos sistemas se hablan directamente.', 'El cambio llega en el momento o casi.'],
        ['Importa y exporta archivos', 'Un proceso recoge el archivo, lo revisa y lo carga en el otro.', 'Los datos pasan cada cierto tiempo, sin copiarlos a mano.'],
        ['No permite ninguna de las dos', 'Te explicamos las opciones antes de proponer un cambio.', 'Decides con la información completa.'],
      ],
      casos: ['billing', 'marketplace'],
      tarjeta: 'Facturación, pagos y tiendas conectadas',
      preguntas: [
        {
          pregunta: '¿Tengo que cambiar los programas que ya uso?',
          respuesta: 'De entrada, no. Primero comprobamos si tienen una API o una forma de importar y exportar datos.',
        },
        {
          pregunta: '¿Qué ocurre si un programa deja de responder?',
          respuesta: 'Se diseña contando con ello. Los datos esperan en una cola y los demás procesos siguen trabajando. Después queda un registro de lo que pasó y en qué orden.',
        },
        {
          pregunta: '¿Se pueden conectar solo dos programas?',
          respuesta: 'Sí. Es una buena forma de empezar: se resuelve la conexión que más tiempo quita y se amplía después.',
        },
        {
          pregunta: '¿Qué hace falta para empezar?',
          respuesta: 'Saber qué programas usas, un ejemplo real de los datos que pasan de uno a otro y alguien que conozca la tarea. Los accesos llegan más tarde, al empezar el desarrollo.',
        },
        {
          pregunta: '¿Cuánto cuesta una integración?',
          respuesta: 'Depende de las pantallas, los sistemas que haya que conectar y las reglas de cada tarea. Te damos un presupuesto después del análisis, cuando el alcance está claro.',
        },
      ],
      cierre: '¿Qué dos programas deberían hablarse?',
    },
    automatizacion: {
      enlace: 'Automatización con IA',
      tipo: 'ai',
      titulo: 'Automatización con IA para empresas',
      descripcion: 'Automatizamos la lectura de pedidos y facturas, la respuesta a correos y las consultas sobre documentos. Tu equipo revisa lo importante.',
      servicio: 'Automatización con inteligencia artificial',
      h1: 'Automatización con IA, con tu equipo al mando.',
      lead: 'La IA lee correos y documentos, extrae los datos y prepara la respuesta. Una persona confirma lo que importa antes de que se guarde o se envíe.',
      senalesTitulo: 'Tareas que hoy hace una persona y no deberían ocuparle el día.',
      senales: [
        {
          titulo: 'Copiar un PDF línea por línea.',
          texto: 'Los pedidos y las facturas llegan en documentos que alguien transcribe.',
        },
        {
          titulo: 'Contestar siempre lo mismo.',
          texto: 'Las preguntas habituales llenan el buzón mientras el equipo atiende a los clientes.',
        },
        {
          titulo: 'Decidir a quién reenviar cada correo.',
          texto: 'Alguien lee todos los mensajes para repartirlos.',
        },
        {
          titulo: 'Buscar una respuesta entre documentos.',
          texto: 'La información existe, pero está repartida en manuales, tablas y archivos.',
        },
      ],
      ofreceTitulo: 'Qué automatizamos.',
      ofrece: [
        {
          titulo: 'Pedidos y facturas en PDF',
          texto: 'La IA propone códigos, cantidades, importes y fechas. Tu equipo los comprueba.',
        },
        {
          titulo: 'Correos y reservas',
          texto: 'El sistema ordena el buzón, registra la reserva y responde lo habitual.',
        },
        {
          titulo: 'Reparto de solicitudes',
          texto: 'Cada mensaje se clasifica al entrar y llega a quien debe atenderlo.',
        },
        {
          titulo: 'Preguntas sobre tus documentos',
          texto: 'Preguntas con palabras normales y recibes la respuesta con su fuente.',
        },
      ],
      tablaTitulo: 'La IA propone. Tu equipo decide.',
      tablaTexto: 'Acordamos contigo qué puede hacer sola y qué debe revisar siempre una persona.',
      tabla: [
        ['Tarea', 'Qué hace la IA', 'Qué decide una persona'],
        ['Pedido en PDF', 'Lee cada línea y busca el artículo.', 'Confirma los datos antes de guardarlos.'],
        ['Queja de un cliente', 'Escribe un borrador.', 'Lo corrige y decide si se envía.'],
        ['Pregunta habitual', 'Responde con las reglas que marcaste.', 'Define esas reglas y puede cambiarlas.'],
        ['Consulta interna', 'Responde y cita el documento.', 'Abre la fuente y comprueba el dato.'],
      ],
      casos: ['email-support', 'document-assistant'],
      tarjeta: 'Correos que se ordenan solos y documentos que responden',
      preguntas: [
        {
          pregunta: '¿Qué ocurre si la IA se equivoca?',
          respuesta: 'Diseñamos el sistema contando con ello. Los datos que deban revisarse no se guardan hasta que una persona los confirma.',
        },
        {
          pregunta: '¿Qué pasa con los datos de mis clientes?',
          respuesta: 'Depende del modelo que se use, y lo decidimos contigo. Revisamos las condiciones de cada proveedor. Si los documentos son sensibles, hay modelos que funcionan en servidores propios.',
        },
        {
          pregunta: '¿Dependeré de un solo proveedor de IA?',
          respuesta: 'No tiene por qué. Podemos preparar el sistema para cambiar de modelo sin rehacerlo.',
        },
        {
          pregunta: '¿Necesito tener los datos ordenados?',
          respuesta: 'No para empezar. Hacen falta ejemplos reales de los correos o documentos que recibes, también de los raros.',
        },
        {
          pregunta: '¿Cuánto cuesta automatizar una tarea con IA?',
          respuesta: 'Depende de las pantallas, los sistemas que haya que conectar y las reglas de cada tarea. Te damos un presupuesto después del análisis, cuando el alcance está claro. Los modelos en la nube cobran además por uso, y ese gasto lo estimamos antes de empezar.',
        },
      ],
      cierre: '¿Qué tarea te gustaría dejar de hacer a mano?',
    },
  },
  en: {
    software: {
      enlace: 'Custom software',
      tipo: 'software',
      titulo: 'Custom software development for businesses',
      descripcion: 'We build custom web applications: portals, online stores, management systems and dashboards. You bring the way you work and the software adapts to it.',
      servicio: 'Custom software development',
      h1: 'Custom software for the way you work.',
      lead: 'We bring together in one application the work that now lives in spreadsheets, emails and separate programs. We build all of it, from the screens to the data.',
      senalesTitulo: 'You’ll know you need it when this happens.',
      senales: [
        {
          titulo: 'The spreadsheet has hit its limit.',
          texto: 'There are several versions, formulas break and nobody knows which one is right.',
        },
        {
          titulo: 'The software is in charge, not you.',
          texto: 'Your team changes how it works to fit what the tool allows.',
        },
        {
          titulo: 'Customers ask for things they could look up themselves.',
          texto: 'Every question about an order or an invoice ends in an email or a call.',
        },
        {
          titulo: 'Every report starts with copying data.',
          texto: 'Someone spends part of the week gathering figures from different places.',
        },
      ],
      ofreceTitulo: 'What we build.',
      ofrece: [
        {
          titulo: 'Customer and supplier portals',
          texto: 'Each person signs in, checks their own information and gets things done without writing to you.',
        },
        {
          titulo: 'Online stores and marketplaces',
          texto: 'Catalog, purchases and administration all work with the same data.',
        },
        {
          titulo: 'Internal management systems',
          texto: 'Customers, products, invoices or case files in one place, with permissions for each person.',
        },
        {
          titulo: 'Dashboards and automatic reports',
          texto: 'Figures come from real data and are up to date when you need them.',
        },
      ],
      tablaTitulo: 'You don’t always need custom software.',
      tablaTexto: 'If a product already solves your problem, we’ll tell you during the analysis. Here is the difference.',
      tabla: [
        ['', 'Off-the-shelf software', 'Custom software'],
        ['A good fit if', 'Your process is similar to any other company’s.', 'The way you work is what sets you apart.'],
        ['Getting started', 'It’s ready, but you have to adapt to it.', 'It takes analysis and development.'],
        ['Changes', 'The vendor decides.', 'You decide.'],
        ['Cost', 'Usually a fee per user.', 'An upfront investment, plus the support we agree on.'],
      ],
      casos: ['marketplace', 'financial-platform', 'clinic', 'art-gallery'],
      tarjeta: 'Marketplace, finance, healthcare and art gallery',
      preguntas: [
        {
          pregunta: 'How much does custom software cost?',
          respuesta: 'It depends on the screens, the systems to connect and the rules of each task. We give you a quote after the analysis, once the scope is clear.',
        },
        {
          pregunta: 'Can I start with just one part?',
          respuesta: 'Yes, and that’s what we recommend. Start with a single task, get it running and grow from there.',
        },
        {
          pregunta: 'Will it work on a phone?',
          respuesta: 'Yes. They are web applications and open in the browser on a computer, tablet or phone.',
        },
        {
          pregunta: 'What happens to the data I already have?',
          respuesta: 'It can be brought over from your spreadsheets or from your current software, if it allows exports. During the analysis we check what state it’s in.',
        },
        {
          pregunta: 'Who owns the code?',
          respuesta: 'It’s set out in the contract before we start. Ask us in the first conversation.',
        },
      ],
      cierre: 'Which task would you put in your own software?',
    },
    integracion: {
      enlace: 'System integration',
      tipo: 'integration',
      titulo: 'System integration: ERP, CRM and online store',
      descripcion: 'We connect your ERP, CRM, online store and warehouse so that data is entered once and reaches everywhere it’s needed.',
      servicio: 'System integration',
      h1: 'System integration, so you enter data only once.',
      lead: 'We connect the software you already use. When something changes in one system, the others know about it without anyone copying it by hand.',
      senalesTitulo: 'You feel the problem every day.',
      senales: [
        {
          titulo: 'The store sells something that’s out of stock.',
          texto: 'Stock is updated in two places and stops matching.',
        },
        {
          titulo: 'Every order is typed twice.',
          texto: 'It arrives in one program and someone types it again in another.',
        },
        {
          titulo: 'Billing waits for someone to let them know.',
          texto: 'Departments depend on an email or a message to move forward.',
        },
        {
          titulo: 'Each program says something different.',
          texto: 'The same customer has two addresses and nobody knows which one is right.',
        },
      ],
      ofreceTitulo: 'What we connect.',
      ofrece: [
        {
          titulo: 'Online store and warehouse',
          texto: 'When a sale is confirmed, stock changes in both places.',
        },
        {
          titulo: 'CRM and ERP',
          texto: 'Customer details go from sales to administration without being typed again.',
        },
        {
          titulo: 'Invoices and payments',
          texto: 'Every transaction is recorded and notifies the processes that depend on it.',
        },
        {
          titulo: 'APIs for other teams',
          texto: 'We document the connection so your suppliers or other developers can use it.',
        },
      ],
      tablaTitulo: 'The connection depends on what each program allows.',
      tablaTexto: 'It’s the first thing we check, before promising anything.',
      tabla: [
        ['Your software', 'How we connect it', 'What you get'],
        ['Has an API', 'The two systems talk to each other directly.', 'Changes arrive right away, or nearly.'],
        ['Imports and exports files', 'A process picks up the file, checks it and loads it into the other system.', 'Data moves at set intervals, with no manual copying.'],
        ['Allows neither', 'We explain the options before suggesting a change.', 'You decide with all the information.'],
      ],
      casos: ['billing', 'marketplace'],
      tarjeta: 'Billing, payments and connected stores',
      preguntas: [
        {
          pregunta: 'Do I have to replace the software I already use?',
          respuesta: 'Usually not. First we check whether it has an API or a way to import and export data.',
        },
        {
          pregunta: 'What happens if a program stops responding?',
          respuesta: 'We design for it. Data waits in a queue and the other processes keep working. Afterwards there is a record of what happened and in what order.',
        },
        {
          pregunta: 'Can you connect just two programs?',
          respuesta: 'Yes. It’s a good way to start: solve the connection that takes up the most time and expand later.',
        },
        {
          pregunta: 'What do you need to get started?',
          respuesta: 'The names of the programs you use, a real example of the data that moves between them and someone who knows the task. Access comes later, when development starts.',
        },
        {
          pregunta: 'How much does an integration cost?',
          respuesta: 'It depends on the screens, the systems to connect and the rules of each task. We give you a quote after the analysis, once the scope is clear.',
        },
      ],
      cierre: 'Which two programs should be talking to each other?',
    },
    automatizacion: {
      enlace: 'AI automation',
      tipo: 'ai',
      titulo: 'AI automation for businesses',
      descripcion: 'We automate reading orders and invoices, answering emails and finding answers in documents. Your team reviews what matters.',
      servicio: 'Automation with artificial intelligence',
      h1: 'AI automation, with your team in charge.',
      lead: 'AI reads emails and documents, extracts the data and drafts the reply. A person confirms what matters before anything is saved or sent.',
      senalesTitulo: 'Tasks people do today that shouldn’t take up their day.',
      senales: [
        {
          titulo: 'Copying a PDF line by line.',
          texto: 'Orders and invoices arrive in documents that someone retypes.',
        },
        {
          titulo: 'Giving the same answers over and over.',
          texto: 'Common questions fill the inbox while the team is busy with customers.',
        },
        {
          titulo: 'Deciding who should get each email.',
          texto: 'Someone reads every message just to pass it on.',
        },
        {
          titulo: 'Searching for an answer across documents.',
          texto: 'The information exists, but it’s scattered across manuals, tables and files.',
        },
      ],
      ofreceTitulo: 'What we automate.',
      ofrece: [
        {
          titulo: 'PDF orders and invoices',
          texto: 'AI suggests codes, quantities, amounts and dates. Your team checks them.',
        },
        {
          titulo: 'Emails and reservations',
          texto: 'The system sorts the inbox, records the reservation and answers common questions.',
        },
        {
          titulo: 'Request routing',
          texto: 'Each message is sorted as it comes in and reaches the right person.',
        },
        {
          titulo: 'Questions about your documents',
          texto: 'Ask in plain words and get the answer with its source.',
        },
      ],
      tablaTitulo: 'AI suggests. Your team decides.',
      tablaTexto: 'We agree with you on what it can do alone and what a person must always review.',
      tabla: [
        ['Task', 'What AI does', 'What a person decides'],
        ['PDF order', 'Reads each line and finds the item.', 'Confirms the data before it’s saved.'],
        ['Customer complaint', 'Writes a draft.', 'Edits it and decides whether to send it.'],
        ['Common question', 'Answers using the rules you set.', 'Sets those rules and can change them.'],
        ['Internal question', 'Answers and cites the document.', 'Opens the source and checks the fact.'],
      ],
      casos: ['email-support', 'document-assistant'],
      tarjeta: 'Emails that sort themselves and documents that answer',
      preguntas: [
        {
          pregunta: 'What happens if the AI gets it wrong?',
          respuesta: 'We design the system expecting it. Data that needs review isn’t saved until a person confirms it.',
        },
        {
          pregunta: 'What happens to my customers’ data?',
          respuesta: 'It depends on the model used, and we decide that with you. We review each provider’s terms. If the documents are sensitive, some models can run on your own servers.',
        },
        {
          pregunta: 'Will I depend on a single AI provider?',
          respuesta: 'Not necessarily. We can set up the system so you can switch models without rebuilding it.',
        },
        {
          pregunta: 'Does my data need to be organized first?',
          respuesta: 'Not to get started. We need real examples of the emails or documents you receive, including the unusual ones.',
        },
        {
          pregunta: 'How much does it cost to automate a task with AI?',
          respuesta: 'It depends on the screens, the systems to connect and the rules of each task. We give you a quote after the analysis, once the scope is clear. Cloud models also charge for usage, and we estimate that cost before starting.',
        },
      ],
      cierre: 'Which task would you like to stop doing by hand?',
    },
  },
};
