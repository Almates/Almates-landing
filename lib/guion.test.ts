import { describe, expect, it } from 'vitest';
import { brotar, fotogramas, recorrer, SALIDA, SUAVE, tocar, ver } from './guion';

describe('fotogramas', () => {
  it('mantiene el valor entre cambios y normaliza los tiempos a la duración', () => {
    expect(fotogramas([0, [1, 2, 1, 'linear'], [3, 4, 0]], 10)).toEqual({
      valores: [0, 0, 1, 1, 0, 0],
      tiempos: [0, 0.1, 0.2, 0.3, 0.4, 1],
      curvas: ['linear', 'linear', 'linear', SUAVE, 'linear'],
    });
  });

  it('una pista sin cambios se queda quieta todo el bucle', () => {
    expect(fotogramas([0.6], 12)).toEqual({ valores: [0.6, 0.6], tiempos: [0, 1], curvas: ['linear'] });
  });
});

describe('atajos', () => {
  it('ver aparece y desaparece en t segundos', () => {
    expect(ver(2, 5)).toEqual([0, [2, 2.25, 1, 'linear'], [5, 5.25, 0, 'linear']]);
  });

  it('brotar crece con rebote y vuelve a 0.6', () => {
    const b = brotar(1, 3);
    expect(b.opacity).toEqual(ver(1, 3));
    expect(b.scale[0]).toBe(0.6);
  });

  it('recorrer anima el trazo de 0 a -100', () => {
    expect(recorrer(5).strokeDashoffset[1]).toEqual([5, 5.9, -100, SUAVE]);
  });

  it('tocar usa la curva de salida', () => {
    expect(tocar(8.8).scale[1]).toEqual([8.8, 9.3, 1.2, SALIDA]);
  });
});
