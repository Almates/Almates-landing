import { describe, expect, it } from 'vitest';
import { alternativas, otroIdioma, PAGINAS, ruta, url } from './rutas';

describe('rutas', () => {
  it('da la ruta publicada de cada página en cada idioma', () => {
    expect(ruta('inicio', 'en')).toBe('/');
    expect(ruta('inicio', 'es')).toBe('/es/');
    expect(ruta('software', 'en')).toBe('/custom-software.html');
    expect(ruta('software', 'es')).toBe('/es/software-a-medida.html');
    expect(ruta('integracion', 'es')).toBe('/es/integracion-de-sistemas.html');
    expect(ruta('automatizacion', 'en')).toBe('/ai-automation.html');
    expect(ruta('privacidad', 'es')).toBe('/es/privacidad.html');
    expect(ruta('terminos', 'en')).toBe('/terms.html');
    expect(ruta('cookies', 'es')).toBe('/es/cookies.html');
  });

  it('cubre las 14 páginas traducidas', () => {
    expect(Object.keys(PAGINAS)).toHaveLength(7);
  });

  it('construye URLs absolutas del dominio', () => {
    expect(url('software', 'es')).toBe('https://tecalmates.com/es/software-a-medida.html');
  });

  it('da las alternativas hreflang con x-default en inglés', () => {
    expect(alternativas('software')).toEqual({
      en: 'https://tecalmates.com/custom-software.html',
      es: 'https://tecalmates.com/es/software-a-medida.html',
      'x-default': 'https://tecalmates.com/custom-software.html',
    });
  });

  it('cambia de idioma', () => {
    expect(otroIdioma('en')).toBe('es');
    expect(otroIdioma('es')).toBe('en');
  });
});
