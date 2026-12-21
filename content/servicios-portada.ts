import type { Bilingue, Pagina } from '@/lib/rutas';

export interface FilaMuestra {
  nombre: string;
  valor: string;
}

export interface PisoTextos {
  titulo: string;
  texto: string;
  puntos: [string, string, string];
  /** Texto del enlace al final del piso. */
  mas: string;
}

export interface ServiciosPortadaTextos {
  titular: string;
  /** Los cuatro pisos, en el orden en que se apilan. */
  pisos: [PisoTextos, PisoTextos, PisoTextos, PisoTextos];
  muestras: {
    pedidos: { titulo: string; filas: FilaMuestra[] };
    /** Respuesta de la API de ejemplo: `valor` lleva las comillas si es texto. */
    api: { titulo: string; metodo: string; ruta: string; estado: string; campos: FilaMuestra[] };
    extraccion: {
      titulo: string;
      archivo: string;
      frase: { antes: string; primero: string; medio: string; segundo: string; despues: string };
      filas: FilaMuestra[];
    };
    soporte: { titulo: string; filas: FilaMuestra[] };
  };
}

/** A qué página lleva el enlace de cada piso. El último abre el formulario de contacto. */
export const ENLACES_PISOS: (Pagina | null)[] = ['software', 'integracion', 'automatizacion', null];

/** Valor de `data-tipo` del enlace de soporte: lo lee el formulario para marcar el tipo de proyecto. Es igual en los dos idiomas. */
export const TIPO_SOPORTE = 'soporte para un sistema';

export const serviciosPortada: Bilingue<ServiciosPortadaTextos> = {
  es: {
    titular: 'Crea, conecta o automatiza lo que tu empresa necesita.',
    pisos: [
      {
        titulo: 'Desarrollo full-stack',
        texto:
          'Tu equipo trabaja entre hojas y correos. Construimos la aplicación que reúne esa tarea, desde las pantallas hasta los datos.',
        puntos: [
          'Portales para clientes y proveedores',
          'Tiendas online y sistemas internos de gestión',
          'Paneles de control e informes automáticos',
        ],
        mas: 'Más sobre software a medida',
      },
      {
        titulo: 'Desarrollo backend',
        texto:
          'Tus programas no se comunican entre sí. Creamos las API y las bases de datos que llevan cada dato a donde hace falta.',
        puntos: [
          'Conexión entre CRM, ERP, tienda y almacén',
          'Bases de datos y reglas de negocio',
          'API documentadas para otros equipos',
        ],
        mas: 'Más sobre integración de sistemas',
      },
      {
        titulo: 'Integración de IA',
        texto:
          'Alguien lee documentos y copia sus datos. Usamos IA para extraerlos y definimos qué debe revisar una persona.',
        puntos: [
          'Lectura de pedidos y facturas en PDF',
          'Clasificación de correos y solicitudes',
          'Revisión humana antes de guardar',
        ],
        mas: 'Más sobre automatización con IA',
      },
      {
        titulo: 'Soporte y mantenimiento',
        texto:
          'Damos soporte a todo lo que construimos. También a los sistemas que ya tienes, aunque los haya hecho otro equipo.',
        puntos: [
          'Corrección de errores y ayuda a tu equipo',
          'Actualizaciones, seguridad y copias',
          'Mejoras y funciones nuevas',
        ],
        mas: 'Pedir soporte para un sistema',
      },
    ],
    muestras: {
      pedidos: {
        titulo: 'Portal de pedidos',
        filas: [
          { nombre: 'Pedido 1048', valor: 'Recibido' },
          { nombre: 'Pedido 1047', valor: 'Confirmado' },
          { nombre: 'Pedido 1046', valor: 'Confirmado' },
          { nombre: 'Pedido 1045', valor: 'Entregado' },
        ],
      },
      api: {
        titulo: 'API de inventario',
        metodo: 'GET',
        ruta: '/inventario/TEC-04',
        estado: '200 OK',
        campos: [
          { nombre: 'articulo', valor: '"Teclado"' },
          { nombre: 'disponibles', valor: '10' },
          { nombre: 'reservados', valor: '0' },
        ],
      },
      extraccion: {
        titulo: 'Extracción de datos',
        archivo: 'Pedido-1048.pdf',
        frase: { antes: 'Necesitamos ', primero: '8 teclados', medio: ' y ', segundo: '3 monitores', despues: ' para la oficina.' },
        filas: [
          { nombre: 'TEC-04', valor: '8 unidades' },
          { nombre: 'MON-27', valor: '3 unidades' },
        ],
      },
      soporte: {
        titulo: 'Sistemas con soporte',
        filas: [
          { nombre: 'Portal de clientes', valor: 'Al día' },
          { nombre: 'Tienda online', valor: 'Actualizada' },
          { nombre: 'Programa de almacén', valor: 'Mejora en curso' },
        ],
      },
    },
  },
  en: {
    titular: 'Build, connect or automate what your business needs.',
    pisos: [
      {
        titulo: 'Full-stack development',
        texto:
          'Your team works across spreadsheets and emails. We build the application that brings that work together, from the screens to the data.',
        puntos: [
          'Customer and supplier portals',
          'Online stores and internal management systems',
          'Dashboards and automatic reports',
        ],
        mas: 'More about custom software',
      },
      {
        titulo: 'Backend development',
        texto:
          'Your programs don’t talk to each other. We build the APIs and databases that take data where it’s needed.',
        puntos: [
          'Connections between CRM, ERP, store and warehouse',
          'Databases and business rules',
          'Documented APIs for other teams',
        ],
        mas: 'More about system integration',
      },
      {
        titulo: 'AI integration',
        texto:
          'Someone reads documents and copies the data. We use AI to extract it and define what a person should review.',
        puntos: ['Reading PDF orders and invoices', 'Sorting emails and requests', 'Human review before saving'],
        mas: 'More about AI automation',
      },
      {
        titulo: 'Support and maintenance',
        texto:
          'We support everything we build. We also support the systems you already have, even if another team built them.',
        puntos: ['Bug fixes and help for your team', 'Updates, security and backups', 'Improvements and new features'],
        mas: 'Request support for a system',
      },
    ],
    muestras: {
      pedidos: {
        titulo: 'Order portal',
        filas: [
          { nombre: 'Order 1048', valor: 'Received' },
          { nombre: 'Order 1047', valor: 'Confirmed' },
          { nombre: 'Order 1046', valor: 'Confirmed' },
          { nombre: 'Order 1045', valor: 'Delivered' },
        ],
      },
      api: {
        titulo: 'Inventory API',
        metodo: 'GET',
        ruta: '/inventory/KEY-04',
        estado: '200 OK',
        campos: [
          { nombre: 'item', valor: '"Keyboard"' },
          { nombre: 'available', valor: '10' },
          { nombre: 'reserved', valor: '0' },
        ],
      },
      extraccion: {
        titulo: 'Data extraction',
        archivo: 'Order-1048.pdf',
        frase: { antes: 'We need ', primero: '8 keyboards', medio: ' and ', segundo: '3 monitors', despues: ' for the office.' },
        filas: [
          { nombre: 'KEY-04', valor: '8 units' },
          { nombre: 'MON-27', valor: '3 units' },
        ],
      },
      soporte: {
        titulo: 'Supported systems',
        filas: [
          { nombre: 'Customer portal', valor: 'Up to date' },
          { nombre: 'Online store', valor: 'Updated' },
          { nombre: 'Warehouse software', valor: 'Upgrade in progress' },
        ],
      },
    },
  },
};
