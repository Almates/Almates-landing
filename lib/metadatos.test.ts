import { describe, expect, it } from 'vitest';
import { metadatos } from './metadatos';

const base = { titulo: 'T | AlmaTech', descripcion: 'D', ogTitulo: 'OG', ogDescripcion: 'OGD' };

describe('metadatos', () => {
  it('una página indexable lleva canonical y hreflang absolutos', () => {
    const m = metadatos({ ...base, pagina: 'software', idioma: 'es' });
    expect(m.alternates?.canonical).toBe('https://tecalmates.com/es/software-a-medida.html');
    expect(m.alternates?.languages).toEqual({
      en: 'https://tecalmates.com/custom-software.html',
      es: 'https://tecalmates.com/es/software-a-medida.html',
      'x-default': 'https://tecalmates.com/custom-software.html',
    });
    expect(m.robots).toBeUndefined();
  });

  it('una página no indexable lleva noindex y ni canonical ni hreflang', () => {
    const m = metadatos({ ...base, pagina: 'privacidad', idioma: 'en', indexable: false });
    expect(m.robots).toEqual({ index: false });
    expect(m.alternates).toBeUndefined();
    expect(m.openGraph).toBeUndefined();
    expect(m.twitter).toBeUndefined();
  });

  it('la tarjeta social española es la de español', () => {
    const m = metadatos({ ...base, pagina: 'inicio', idioma: 'es' });
    expect(JSON.stringify(m.openGraph)).toContain('/assets/almatech-social-es.png');
    expect(JSON.stringify(m.openGraph)).toContain('es_LA');
  });
});
