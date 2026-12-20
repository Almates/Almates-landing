import { describe, expect, it } from 'vitest';
import { DATOS_LEGALES, faltan, legalesCompletos } from './legal';

const completos = {
  ...DATOS_LEGALES,
  titular: 'Almates LLC',
  identificacion: '12-3456789',
  domicilio: 'Calle 1, Ciudad',
  ley: { es: 'las leyes de Florida', en: 'the laws of Florida' },
};

describe('datos legales', () => {
  it('lista los obligatorios que faltan, en orden', () => {
    expect(faltan(DATOS_LEGALES)).toEqual(['titular', 'identificacion', 'domicilio', 'ley']);
  });

  it('no falta nada cuando están todos', () => {
    expect(faltan(completos)).toEqual([]);
    expect(legalesCompletos(completos)).toBe(true);
  });

  it('la ley cuenta como pendiente si falta en uno de los dos idiomas', () => {
    expect(faltan({ ...completos, ley: { es: 'las leyes de Florida', en: '' } })).toEqual(['ley']);
  });
});
