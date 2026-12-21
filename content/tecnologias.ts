import type { Bilingue } from '@/lib/rutas';

export interface TecnologiasTextos {
  titulo: string;
  intro: string;
  /** Etiqueta de la lista de logos. */
  etiqueta: string;
}

export const tecnologias: Bilingue<TecnologiasTextos> = {
  es: {
    titulo: 'Tecnología elegida para tu proyecto.',
    intro:
      'No hace falta que sepas cuál necesitas. La decidimos contigo según los sistemas que ya usas y lo que tu equipo pueda mantener.',
    etiqueta: 'Tecnologías con las que trabajamos',
  },
  en: {
    titulo: 'Technology chosen for your project.',
    intro:
      'You don’t have to know which one you need. We decide with you, based on the systems you already use and what your team can maintain.',
    etiqueta: 'Technologies we work with',
  },
};

/** Cómo se pinta el logo: «silueta» lo deja en negro liso, «matices» conserva los grises y «apaisado» es más ancho. */
export type EstiloLogo = 'silueta' | 'matices' | 'apaisado silueta';

export interface Logo {
  /** Nombre de la tecnología. Son marcas: se escriben igual en los dos idiomas. */
  nombre: string;
  /** Archivo en `public/assets/tecnologias/` (sin extensión). */
  archivo: string;
  estilo?: EstiloLogo;
}

/** Los logos, en el orden de la rejilla. Sus licencias están en `public/assets/tecnologias/LICENCIAS.txt`. */
export const LOGOS: Logo[] = [
  { nombre: 'TypeScript', archivo: 'typescript' },
  { nombre: 'React', archivo: 'react', estilo: 'silueta' },
  { nombre: 'Next.js', archivo: 'nextjs' },
  { nombre: 'Angular', archivo: 'angular' },
  { nombre: 'Tailwind', archivo: 'tailwindcss', estilo: 'silueta' },
  { nombre: 'PHP', archivo: 'php', estilo: 'matices' },
  { nombre: 'Python', archivo: 'python' },
  { nombre: 'Node.js', archivo: 'nodejs' },
  { nombre: 'Django', archivo: 'django' },
  { nombre: 'FastAPI', archivo: 'fastapi' },
  { nombre: 'Symfony', archivo: 'symfony' },
  { nombre: 'Express', archivo: 'express' },
  { nombre: 'PostgreSQL', archivo: 'postgresql' },
  { nombre: 'Gemini', archivo: 'gemini', estilo: 'silueta' },
  { nombre: 'Redis', archivo: 'redis', estilo: 'matices' },
  { nombre: 'MySQL', archivo: 'mysql' },
  { nombre: 'GraphQL', archivo: 'graphql', estilo: 'silueta' },
  { nombre: 'Gmail', archivo: 'gmail' },
  { nombre: 'Firebase', archivo: 'firebase' },
  { nombre: 'RabbitMQ', archivo: 'rabbitmq', estilo: 'silueta' },
  { nombre: 'Outlook', archivo: 'outlook' },
  { nombre: 'Kafka', archivo: 'apachekafka' },
  { nombre: 'Nginx', archivo: 'nginx', estilo: 'apaisado silueta' },
  { nombre: 'Linux', archivo: 'linux', estilo: 'matices' },
  { nombre: 'DigitalOcean', archivo: 'digitalocean', estilo: 'silueta' },
  { nombre: 'Prometheus', archivo: 'prometheus' },
  { nombre: 'Grafana', archivo: 'grafana', estilo: 'silueta' },
];
