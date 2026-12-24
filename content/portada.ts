import type { Bilingue } from '@/lib/rutas';

/** Textos de la portada que no se ven en la página: etiquetas de `head` y datos estructurados. */
interface TextosPortada {
  titulo: string;
  descripcion: string;
  ogTitulo: string;
  ogDescripcion: string;
  ogAlt: string;
  empresa: { descripcion: string; zonas: string[] };
  servicios: { nombre: string; tipo: string; descripcion: string }[];
}

export const portada: Bilingue<TextosPortada> = {
  en: {
    titulo: 'Custom software and AI integration for businesses | AlmaTech',
    descripcion:
      'We build custom web applications, connect your systems and integrate AI to handle orders, invoices and requests without copying data by hand.',
    ogTitulo: 'AlmaTech: custom software and AI integration for businesses',
    ogDescripcion:
      'We build custom applications, connect your systems and integrate AI so your team can stop copying data by hand.',
    ogAlt: 'AlmaTech, one team, from interface to data',
    empresa: {
      descripcion: 'Custom software development, system integration and artificial intelligence for businesses.',
      zonas: ['Latin America', 'United States'],
    },
    servicios: [
      {
        nombre: 'Full-stack development',
        tipo: 'Custom software development',
        descripcion: 'Customer and supplier portals, online stores, internal management systems, dashboards and automatic reports.',
      },
      {
        nombre: 'Backend development',
        tipo: 'System integration',
        descripcion: 'Connections between CRM, ERP, store and warehouse, databases, business rules and documented APIs.',
      },
      {
        nombre: 'AI integration',
        tipo: 'Automation with artificial intelligence',
        descripcion: 'Reading PDF orders and invoices, sorting emails and requests, with human review before saving.',
      },
      {
        nombre: 'Support and maintenance',
        tipo: 'Software maintenance',
        descripcion: 'Bug fixes, updates, security, backups and improvements, including on systems built by other teams.',
      },
    ],
  },
  es: {
    titulo: 'Software a medida e integración de IA para empresas | AlmaTech',
    descripcion:
      'Creamos aplicaciones web a medida, conectamos tus sistemas e integramos IA para gestionar pedidos, facturas y solicitudes sin copiar datos a mano.',
    ogTitulo: 'AlmaTech: software a medida e integración de IA para empresas',
    ogDescripcion:
      'Creamos aplicaciones a medida, conectamos tus sistemas e integramos IA para que tu equipo deje de copiar datos a mano.',
    ogAlt: 'AlmaTech, un solo equipo, de la interfaz a los datos',
    empresa: {
      descripcion: 'Desarrollo de software a medida, integración de sistemas e inteligencia artificial para empresas.',
      zonas: ['Latinoamérica', 'Estados Unidos'],
    },
    servicios: [
      {
        nombre: 'Desarrollo full-stack',
        tipo: 'Desarrollo de software a medida',
        descripcion:
          'Portales para clientes y proveedores, tiendas online, sistemas internos de gestión, paneles de control e informes automáticos.',
      },
      {
        nombre: 'Desarrollo backend',
        tipo: 'Integración de sistemas',
        descripcion: 'Conexión entre CRM, ERP, tienda y almacén, bases de datos, reglas de negocio y API documentadas.',
      },
      {
        nombre: 'Integración de IA',
        tipo: 'Automatización con inteligencia artificial',
        descripcion:
          'Lectura de pedidos y facturas en PDF, clasificación de correos y solicitudes, con revisión humana antes de guardar.',
      },
      {
        nombre: 'Soporte y mantenimiento',
        tipo: 'Mantenimiento de software',
        descripcion:
          'Corrección de errores, actualizaciones, seguridad, copias y mejoras, también en sistemas creados por otros equipos.',
      },
    ],
  },
};
