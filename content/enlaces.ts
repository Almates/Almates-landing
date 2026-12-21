import type { Bilingue } from '@/lib/rutas';

/** Nombres de las páginas de servicio y de los sistemas. Los comparten el menú y el pie. */
export interface EnlacesTextos {
  servicios: { titulo: string; software: string; integracion: string; automatizacion: string; soporte: string };
  sistemas: {
    titulo: string;
    atencionCorreo: string;
    asistenteDocumental: string;
    plataformaFinanciera: string;
    facturacion: string;
    marketplace: string;
    clinica: string;
    galeria: string;
  };
  comoTrabajamos: string;
  tecnologias: string;
  preguntas: string;
}

export const enlaces: Bilingue<EnlacesTextos> = {
  es: {
    servicios: {
      titulo: 'Servicios',
      software: 'Software a medida',
      integracion: 'Integración de sistemas',
      automatizacion: 'Automatización con IA',
      soporte: 'Soporte y mantenimiento',
    },
    sistemas: {
      titulo: 'Sistemas',
      atencionCorreo: 'Atención al cliente por correo',
      asistenteDocumental: 'Asistente documental con IA',
      plataformaFinanciera: 'Plataforma financiera multiempresa',
      facturacion: 'Facturación y pagos',
      marketplace: 'Marketplace',
      clinica: 'Gestión clínica',
      galeria: 'Galería de arte online',
    },
    comoTrabajamos: 'Cómo trabajamos',
    tecnologias: 'Tecnologías',
    preguntas: 'Preguntas frecuentes',
  },
  en: {
    servicios: {
      titulo: 'Services',
      software: 'Custom software',
      integracion: 'System integration',
      automatizacion: 'AI automation',
      soporte: 'Support and maintenance',
    },
    sistemas: {
      titulo: 'Systems',
      atencionCorreo: 'Customer service by email',
      asistenteDocumental: 'AI document assistant',
      plataformaFinanciera: 'Multi-company financial platform',
      facturacion: 'Billing and payments',
      marketplace: 'Marketplace',
      clinica: 'Clinic management',
      galeria: 'Online art gallery',
    },
    comoTrabajamos: 'How we work',
    tecnologias: 'Technologies',
    preguntas: 'FAQ',
  },
};
