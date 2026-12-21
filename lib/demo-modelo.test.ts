import { describe, expect, it } from 'vitest';
import { demo } from '@/content/demo';
import { calcular, copiar, modeloInicial, pendiente } from './demo-modelo';

const pedidos = demo.es.pedidos;
const indice1052 = pedidos.findIndex((pedido) => pedido.id === 1052);
const indice1053 = pedidos.findIndex((pedido) => pedido.id === 1053);

describe('modelo de la demo', () => {
  it('inicia tres estados a cero y selecciona el primer pedido', () => {
    expect(modeloInicial(3)).toEqual({
      estado: [
        { etapa: 0, lectura: 0, control: 0 },
        { etapa: 0, lectura: 0, control: 0 },
        { etapa: 0, lectura: 0, control: 0 },
      ],
      actual: 0,
    });
  });

  it('calcula el total y las unidades del pedido 1052 sin decisiones en la etapa inicial', () => {
    const modelo = modeloInicial(pedidos.length);
    const datos = calcular(pedidos, modelo, indice1052);

    expect(datos.total).toBe(1222);
    expect(datos.unidades).toBe(21);
    expect(datos.elegidas).toEqual([]);
  });

  it('cambia los auriculares al elegir la segunda lectura en la etapa uno', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052] = { etapa: 1, lectura: 1, control: 0 };

    const datos = calcular(pedidos, modelo, indice1052);

    expect(datos.lineas[2]).toMatchObject({ nombre: 'Auriculares con cable USB', precio: 52 });
    expect(datos.total).toBe(1174);
    expect(datos.elegidas).toHaveLength(1);
  });

  it('deja dos unidades en espera al elegir la primera opción del control en la etapa dos', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052] = { etapa: 2, lectura: 0, control: 0 };

    expect(calcular(pedidos, modelo, indice1052).espera).toBe(2);
  });

  it('cambia el precio de los ratones al elegir la segunda opción del control en la etapa dos', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052] = { etapa: 2, lectura: 0, control: 1 };

    const datos = calcular(pedidos, modelo, indice1052);

    expect(datos.lineas[1].precio).toBe(31);
    expect(datos.total).toBe(1257);
    expect(datos.espera).toBe(0);
  });

  it('no aplica la lectura antes de la etapa uno', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052].lectura = 1;

    const datos = calcular(pedidos, modelo, indice1052);

    expect(datos.total).toBe(1222);
    expect(datos.elegidas).toEqual([]);
  });

  it('no aplica el control antes de la etapa dos', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052] = { etapa: 1, lectura: 0, control: 1 };

    const datos = calcular(pedidos, modelo, indice1052);

    expect(datos.lineas[1].precio).toBe(28.5);
    expect(datos.total).toBe(1222);
    expect(datos.elegidas).toHaveLength(1);
  });

  it('devuelve la duda de lectura pendiente en la etapa uno', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052].etapa = 1;

    expect(pendiente(pedidos, modelo, indice1052)).toBe(pedidos[indice1052].lectura);
  });

  it('devuelve la incidencia de control pendiente en la etapa dos', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052].etapa = 2;

    expect(pendiente(pedidos, modelo, indice1052)).toBe(pedidos[indice1052].control);
  });

  it.each([0, 3])('no deja decisiones pendientes en la etapa %i', (etapa) => {
    const modelo = modeloInicial(pedidos.length);
    modelo.estado[indice1052].etapa = etapa;

    expect(pendiente(pedidos, modelo, indice1052)).toBeUndefined();
  });

  it('no deja una lectura pendiente para el pedido 1053 sin dudas', () => {
    const modelo = modeloInicial(pedidos.length);
    modelo.actual = indice1053;
    modelo.estado[indice1053].etapa = 1;

    expect(pendiente(pedidos, modelo)).toBeUndefined();
  });

  it('copia el modelo en profundidad sin cambiar el original al modificar la copia', () => {
    const original = modeloInicial(3);
    original.actual = 1;
    original.estado[1] = { etapa: 2, lectura: 1, control: 1 };

    const copia = copiar(original);
    expect(copia).toEqual(original);

    copia.actual = 2;
    copia.estado[1].etapa = 3;
    copia.estado[1].lectura = 0;
    copia.estado[1].control = 0;
    copia.estado.push({ etapa: 0, lectura: 0, control: 0 });

    expect(original).toEqual({
      estado: [
        { etapa: 0, lectura: 0, control: 0 },
        { etapa: 2, lectura: 1, control: 1 },
        { etapa: 0, lectura: 0, control: 0 },
      ],
      actual: 1,
    });
  });
});
