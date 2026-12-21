import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

function prepararVentana() {
  const eventos = new Map<string, () => void>();
  const cuadros = new Map<number, FrameRequestCallback>();
  const cuerpo = {};
  let siguiente = 0;
  let cambioTamano = () => {};
  const agregar = vi.fn((evento: string, lector: () => void) => eventos.set(evento, lector));
  const quitar = vi.fn((evento: string, lector: () => void) => {
    if (eventos.get(evento) === lector) eventos.delete(evento);
  });
  const solicitar = vi.fn((cuadro: FrameRequestCallback) => {
    cuadros.set(++siguiente, cuadro);
    return siguiente;
  });
  const cancelar = vi.fn((id: number) => cuadros.delete(id));
  const observar = vi.fn();
  const desconectar = vi.fn();
  const Tamano = vi.fn(class {
    constructor(avisar: () => void) {
      cambioTamano = avisar;
    }

    observe = observar;
    disconnect = desconectar;
  });

  vi.stubGlobal('window', { addEventListener: agregar, removeEventListener: quitar });
  vi.stubGlobal('addEventListener', agregar);
  vi.stubGlobal('removeEventListener', quitar);
  vi.stubGlobal('requestAnimationFrame', solicitar);
  vi.stubGlobal('cancelAnimationFrame', cancelar);
  vi.stubGlobal('ResizeObserver', Tamano);
  vi.stubGlobal('document', { body: cuerpo });

  return {
    eventos, cuadros, cuerpo, agregar, quitar, solicitar, cancelar, observar, desconectar, Tamano,
    cambiarTamano: () => cambioTamano(),
    pintar: () => {
      const pendientes = [...cuadros.values()];
      cuadros.clear();
      pendientes.forEach((cuadro) => cuadro(0));
    },
  };
}

describe('cuadros ligados al scroll', () => {
  let ventana: ReturnType<typeof prepararVentana>;

  beforeEach(() => {
    vi.resetModules();
    ventana = prepararVentana();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('comparte las escuchas y el observador hasta la baja del último lector', async () => {
    const { alCuadro } = await import('./cuadro-scroll');
    const bajaPrimero = alCuadro(() => {});
    const bajaSegundo = alCuadro(() => {});

    expect(ventana.agregar.mock.calls).toEqual([
      ['scroll', expect.any(Function), { passive: true }],
      ['resize', expect.any(Function)],
      ['pageshow', expect.any(Function)],
    ]);
    expect(ventana.Tamano).toHaveBeenCalledTimes(1);
    expect(ventana.observar).toHaveBeenCalledExactlyOnceWith(ventana.cuerpo);
    expect(ventana.cuadros.size).toBe(1);

    bajaPrimero();
    bajaPrimero();
    expect(ventana.quitar).not.toHaveBeenCalled();
    expect(ventana.desconectar).not.toHaveBeenCalled();
    expect(ventana.cuadros.size).toBe(1);

    bajaSegundo();
    expect(ventana.quitar.mock.calls).toEqual(
      ventana.agregar.mock.calls.map(([evento, lector]) => [evento, lector]),
    );
    expect(ventana.eventos.size).toBe(0);
    expect(ventana.desconectar).toHaveBeenCalledTimes(1);
  });

  it('agrupa varios eventos seguidos en un solo cuadro', async () => {
    const { alCuadro } = await import('./cuadro-scroll');
    const lector = vi.fn();
    alCuadro(lector);
    ventana.pintar();

    ventana.eventos.get('scroll')!();
    ventana.eventos.get('resize')!();
    ventana.eventos.get('pageshow')!();
    ventana.cambiarTamano();
    ventana.eventos.get('scroll')!();

    expect(ventana.solicitar).toHaveBeenCalledTimes(2);
    expect(ventana.cuadros.size).toBe(1);
    ventana.pintar();
    expect(lector).toHaveBeenCalledTimes(2);
    expect(ventana.cuadros.size).toBe(0);
  });

  it.each(['scroll', 'resize', 'pageshow', 'tamaño del cuerpo'])(
    'pide un cuadro al cambiar %s',
    async (evento) => {
      const { alCuadro } = await import('./cuadro-scroll');
      const lector = vi.fn();
      alCuadro(lector);
      ventana.pintar();

      if (evento === 'tamaño del cuerpo') ventana.cambiarTamano();
      else ventana.eventos.get(evento)!();

      expect(ventana.cuadros.size).toBe(1);
      ventana.pintar();
      expect(lector).toHaveBeenCalledTimes(2);
    },
  );

  it('ejecuta todos los lectores antes de cualquier escritura e ignora los retornos vacíos', async () => {
    const { alCuadro } = await import('./cuadro-scroll');
    const orden: string[] = [];
    alCuadro(() => {
      orden.push('leer primero');
      return () => { orden.push('escribir primero'); };
    });
    alCuadro(() => { orden.push('leer sin escritura'); });
    alCuadro(() => {
      orden.push('leer segundo');
      return () => { orden.push('escribir segundo'); };
    });

    ventana.pintar();

    expect(orden).toEqual([
      'leer primero', 'leer sin escritura', 'leer segundo', 'escribir primero', 'escribir segundo',
    ]);
  });

  it('permite que un lector se dé de baja sin saltarse al siguiente del cuadro', async () => {
    const { alCuadro, pedirCuadro } = await import('./cuadro-scroll');
    const orden: string[] = [];
    const baja = alCuadro(() => {
      orden.push('leer primero');
      baja();
      return () => { orden.push('escribir primero'); };
    });
    alCuadro(() => { orden.push('leer segundo'); });

    ventana.pintar();
    expect(orden).toEqual(['leer primero', 'leer segundo', 'escribir primero']);

    orden.length = 0;
    pedirCuadro();
    ventana.pintar();
    expect(orden).toEqual(['leer segundo']);
  });

  it('permite pedir un cuadro sin scroll y agrupa las peticiones repetidas', async () => {
    const { alCuadro, pedirCuadro } = await import('./cuadro-scroll');
    const lector = vi.fn();
    alCuadro(lector);
    ventana.pintar();

    pedirCuadro();
    pedirCuadro();

    expect(ventana.cuadros.size).toBe(1);
    ventana.pintar();
    expect(lector).toHaveBeenCalledTimes(2);
  });

  it('cancela el cuadro pendiente al darse de baja el último y permite volver a registrarse', async () => {
    const { alCuadro } = await import('./cuadro-scroll');
    const lector = vi.fn();
    const baja = alCuadro(lector);
    const [pendiente] = ventana.cuadros.keys();

    baja();

    expect(ventana.cancelar).toHaveBeenCalledExactlyOnceWith(pendiente);
    expect(ventana.cuadros.size).toBe(0);
    ventana.pintar();
    expect(lector).not.toHaveBeenCalled();

    const segundaBaja = alCuadro(lector);
    expect(ventana.agregar).toHaveBeenCalledTimes(6);
    expect(ventana.Tamano).toHaveBeenCalledTimes(2);
    expect(ventana.cuadros.size).toBe(1);
    ventana.pintar();
    expect(lector).toHaveBeenCalledTimes(1);
    segundaBaja();
    expect(ventana.cuadros.size).toBe(0);
  });
});
