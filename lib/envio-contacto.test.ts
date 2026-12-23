import { afterEach, describe, expect, it, vi } from 'vitest';
import { enviarConsulta, urlContacto } from './envio-contacto';

const url = 'https://script.google.com/macros/s/ejemplo/exec';
const id = 'abce1234-ef01-4723-b432-9876affedcba';
const datos = {
  id, idioma: 'es', nombre: 'Ana', correo: 'ana@example.com', tarea: 'Recibir solicitudes',
  tipo: 'una aplicación a medida', programas: ['Excel'], empresa: '', telefono: '',
  privacidad: '2026-12-22', acepta: true, web: '',
} as const;

afterEach(() => vi.unstubAllGlobals());

describe('envío de consultas', () => {
  it('solo admite la URL de una implementación pública de Apps Script', () => {
    expect(urlContacto(' ')).toBe('');
    expect(urlContacto('  ' + url)).toBe(url);
    expect(() => urlContacto(url.replace('exec', 'dev'))).toThrow();
    expect(() => urlContacto('https://otro.example/macros/s/x/exec')).toThrow();
  });

  it('hace un POST simple y exige la confirmación del registro', async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ ok: true, id }));
    vi.stubGlobal('fetch', fetch);
    await expect(enviarConsulta(url, datos)).resolves.toBe('recibida');
    expect(fetch).toHaveBeenCalledWith(url, expect.objectContaining({
      method: 'POST', credentials: 'omit', body: JSON.stringify(datos),
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    }));
  });

  it.each([
    [new Response('<html>Inicia sesión</html>'), 'error'],
    [Response.json({ ok: true, id: 'otra' }), 'error'],
    [Response.json({ ok: false, error: 'limite' }), 'limite'],
    [Response.json({ ok: false, error: 'version' }), 'version'],
    [Response.json({ ok: false, error: 'datos' }), 'datos'],
    [Response.json({ ok: true, id }, { status: 500 }), 'error'],
  ])('evita falsos positivos al recibir una respuesta inesperada (%#)', async (respuesta, resultado) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta));
    expect(await enviarConsulta(url, datos)).toBe(resultado);
  });
});
