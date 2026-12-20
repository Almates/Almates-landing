export const IDIOMAS = ['en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const WEB = 'https://tecalmates.com';

/** Ruta publicada de cada página. El inglés ocupa la raíz y el español /es/. */
export const PAGINAS = {
  inicio: { en: '/', es: '/es/' },
  software: { en: '/custom-software.html', es: '/es/software-a-medida.html' },
  integracion: { en: '/system-integration.html', es: '/es/integracion-de-sistemas.html' },
  automatizacion: { en: '/ai-automation.html', es: '/es/automatizacion-con-ia.html' },
  privacidad: { en: '/privacy.html', es: '/es/privacidad.html' },
  terminos: { en: '/terms.html', es: '/es/terminos.html' },
  cookies: { en: '/cookies.html', es: '/es/cookies.html' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type Pagina = keyof typeof PAGINAS;

export function ruta(pagina: Pagina, idioma: Idioma): string {
  return PAGINAS[pagina][idioma];
}

export function url(pagina: Pagina, idioma: Idioma): string {
  return WEB + ruta(pagina, idioma);
}

export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'en' ? 'es' : 'en';
}

export function alternativas(pagina: Pagina): Record<Idioma | 'x-default', string> {
  return { en: url(pagina, 'en'), es: url(pagina, 'es'), 'x-default': url(pagina, 'en') };
}

/** Textos con los dos idiomas. Obliga a que inglés y español tengan la misma forma. */
export type Bilingue<T> = Record<Idioma, T>;
