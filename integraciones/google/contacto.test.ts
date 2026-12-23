import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';
import { contacto } from '../../content/contacto';
import { DATOS_LEGALES } from '../../lib/legal';

const codigo = readFileSync(new URL('./Contacto.gs', import.meta.url), 'utf8');
const consulta = {
  id: randomUUID(), nombre: 'María', correo: 'Persona@Example.com', idioma: 'es',
  empresa: 'Ejemplo', telefono: '+1 000', tipo: 'una aplicación a medida',
  tarea: 'Integrar mi tienda\ncon el sistema', programas: ['Excel', 'correo'],
  acepta: true, privacidad: DATOS_LEGALES.fecha, web: '',
};

type Mensaje = { to: string; replyTo: string; subject: string; body: string };

// Ejecutamos el .gs que se despliega con sustitutos locales de las APIs de Google.
function entorno() {
  const filas: unknown[][] = [];
  const enviar = vi.fn<(m: Mensaje) => void>();
  const bloqueo = { tryLock: vi.fn(() => true), releaseLock: vi.fn() };
  const hoja = {
    getMaxRows: () => 1000, getLastRow: () => filas.length,
    getRange(f: number, c: number, n = 1, m = 1) {
      return {
        getValues: () => filas.slice(f - 1, f - 1 + n).map(row => row.slice(c - 1, c - 1 + m)),
        getValue: () => filas[f - 1][c - 1],
        setValues: (v: unknown[][]) => { filas[f - 1] = Array.from(v[0]); },
        setValue: (v: unknown) => { filas[f - 1][c - 1] = v; },
      };
    },
  };
  const ss = { openById: () => ({ getSheetByName: () => hoja }), flush: vi.fn() };
  const quota = vi.fn(() => 200);
  const api = runInNewContext(codigo + '\n;({doPost, procesarPendientes, CABECERA, TIPOS, PROGRAMAS, BUZON, PRIVACIDAD})', {
    MailApp: { sendEmail: enviar, getRemainingDailyQuota: quota },
    SpreadsheetApp: ss, LockService: { getScriptLock: () => bloqueo },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'hoja' }) },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'SHA-256' }, Charset: { UTF_8: 'UTF-8' },
      computeDigest: (_: string, value: string) => createHash('sha256').update(value).digest(),
      base64EncodeWebSafe: (b: Buffer) => b.toString('base64url'),
    },
    ContentService: { MimeType: { JSON: 'application/json' },
      createTextOutput: (s: string) => ({ setMimeType: () => JSON.parse(s) }) },
  });
  filas.push(Array.from(api.CABECERA));
  const post = (cambios: Record<string, unknown> = {}) => {
    const contents = JSON.stringify({ ...consulta, ...cambios });
    return api.doPost({ contentLength: Buffer.byteLength(contents), postData: { type: 'text/plain', contents } });
  };
  return { filas, post, enviar, api, bloqueo, quota, ss };
}

describe('Google Workspace', () => {
  it('mantiene el mismo catálogo, correo y política que la web', () => {
    const { api } = entorno();
    expect(api.BUZON).toBe(DATOS_LEGALES.correo);
    expect(api.PRIVACIDAD).toBe(DATOS_LEGALES.fecha);
    for (const t of Object.values(contacto)) {
      expect(api.TIPOS).toEqual(t.tipos.map(o => o.valor));
      expect(api.PROGRAMAS).toEqual(t.programas.map(o => o.valor));
      expect(t.correo.direccion).toBe(api.BUZON);
    }
  });

  it.each(['es', 'en'])('registra la oportunidad antes de enviar el aviso y la confirmación en %s', idioma => {
    const { filas, enviar, post, ss } = entorno();
    enviar.mockImplementation(() => { expect(filas).toHaveLength(2); expect(ss.flush).toHaveBeenCalled(); });
    const recibo = post({ idioma });
    expect(recibo).toEqual({ ok: true, id: consulta.id });
    expect(filas[1].slice(0, 5)).toEqual([consulta.id, expect.anything(), 'persona@example.com', 'Nueva', 'María']);
    expect(filas[1].slice(10, 12)).toEqual([idioma, consulta.privacidad]);
    expect(enviar).toHaveBeenCalledTimes(2);
    const [equipo, cliente] = enviar.mock.calls.map(([m]) => m);
    expect(equipo.to).toBe(DATOS_LEGALES.correo);
    expect(equipo.replyTo).toBe('persona@example.com');
    expect(equipo.body).toContain(consulta.tarea);
    expect(cliente.to).toBe(equipo.replyTo);
    expect(cliente.replyTo).toBe(equipo.to);
    expect(cliente.body).toContain(idioma === 'es' ? 'Recibimos tu consulta' : 'We received your request');
    expect(cliente.body).not.toContain(consulta.tarea);
    expect(cliente.body).not.toContain(consulta.nombre);
    expect(filas[1].slice(15, 17)).toEqual(['Enviado', 'Enviado']);
  });

  it.each([{ web: 'robot' }, { acepta: false }, { privacidad: '2021-01-01' }, { nombre: '' },
    { correo: 'a@b.co,b@b.com' }, { correo: 'a@b.co\nBcc:spam@b.co' }, { id: '' }, { idioma: 'zz' },
    { tipo: 'otra cosa' }, { tarea: '  ' }, { tarea: 'x'.repeat(1001) }, { empresa: 'a'.repeat(121) },
    { programas: ['Excel', 'Excel'] }, { programas: ['abc'] }, { telefono: {} },
  ])('rechaza la entrada inválida %# sin tocar la hoja ni el correo', cambios => {
    const { post, filas, enviar, bloqueo } = entorno();
    expect(post(cambios).ok).toBe(false);
    expect(bloqueo.tryLock).not.toHaveBeenCalled();
    expect(filas).toHaveLength(1);
    expect(enviar).not.toHaveBeenCalled();
  });

  it('trata fórmulas y teléfonos como texto', () => {
    const { post, filas } = entorno();
    expect(post({ nombre: '  =1+1', tarea: '@ejemplo', empresa: '-2+3' }).ok).toBe(true);
    expect(filas[1].slice(4, 7)).toEqual(["'=1+1", "'-2+3", "'+1 000"]);
    expect(filas[1][8]).toBe("'@ejemplo");
  });

  it('permite recuperar el recibo sin reenviar ni reutilizar el ID para otro contenido', () => {
    const { post, enviar, filas } = entorno();
    const primera = post();
    expect(post()).toEqual(primera);
    expect(post({ nombre: 'Otra' }).ok).toBe(false);
    expect(filas).toHaveLength(2);
    expect(enviar).toHaveBeenCalledTimes(2);
  });

  it('descarta peticiones mal formadas antes de abrir la hoja', () => {
    const { api, bloqueo, enviar } = entorno();
    const contents = JSON.stringify(consulta);
    const postData = { type: 'text/plain;charset=UTF-8', contents };
    const contentLength = Buffer.byteLength(contents);
    for (const evento of [undefined, {}, { postData, contentLength: 16385 },
      { postData: { ...postData, contents: '{' }, contentLength },
      { postData: { ...postData, type: 'application/x-www-form-urlencoded' }, contentLength }]) {
      expect(api.doPost(evento)).toEqual({ ok: false, error: 'datos' });
    }
    expect(bloqueo.tryLock).not.toHaveBeenCalled();
    expect(enviar).not.toHaveBeenCalled();
    expect(api.doPost({ postData, contentLength })).toEqual({ ok: true, id: consulta.id });
  });

  it.each([[40, 10], [200, 120]])('limita las consultas cuando ya hay %i en el intervalo', (cantidad, minutos) => {
    const { filas, post, enviar } = entorno();
    const fecha = new Date(Date.now() - minutos * 60000);
    for (let i = 0; i < cantidad; i++) filas.push([randomUUID(), fecha, 'prueba@example.com']);
    expect(post()).toEqual({ ok: false, error: 'limite' });
    expect(enviar).not.toHaveBeenCalled();
    filas[1][1] = new Date(Date.now() - 25 * 3600000);
    expect(post()).toEqual({ ok: true, id: consulta.id });
    expect(enviar).toHaveBeenCalledTimes(2);
  });

  it('limita por correo y en conjunto, sin bloquear un reintento idéntico', () => {
    const { post, enviar } = entorno();
    const limite = { ok: false, error: 'limite' };
    const enviarNueva = (correo: string) => post({ correo, id: randomUUID() });
    for (let i = 0; i < 3; i++) expect(enviarNueva(consulta.correo).ok).toBe(true);
    expect(enviarNueva(consulta.correo.toLowerCase())).toEqual(limite);
    for (let i = 0; i < 3; i++) expect(enviarNueva('b@example.com').ok).toBe(true);
    expect(enviarNueva('c@example.com')).toEqual(limite);
    expect(enviar).toHaveBeenCalledTimes(12);
  });

  it('reintenta solo el aviso que falló y respeta el límite de intentos', () => {
    const { post, enviar, api, filas } = entorno();
    enviar.mockImplementation(m => { if (m.to === DATOS_LEGALES.correo) throw new Error('Temporal'); });
    expect(post().ok).toBe(true);
    expect(filas[1].slice(15, 17)).toEqual(['Reintentar 1', 'Enviado']);
    for (let i = 0; i < 4; i++) api.procesarPendientes();
    expect(filas[1].slice(15, 17)).toEqual(['Revisar', 'Enviado']);
    expect(enviar).toHaveBeenCalledTimes(4);
  });

  it('conserva ambos avisos al agotar la cuota y luego los envía una vez', () => {
    const { post, enviar, api, filas, quota } = entorno();
    quota.mockReturnValue(0);
    expect(post().ok).toBe(true);
    expect(enviar).not.toHaveBeenCalled();
    quota.mockReturnValue(10);
    api.procesarPendientes();
    api.procesarPendientes();
    expect(filas[1].slice(15, 17)).toEqual(['Enviado', 'Enviado']);
    expect(enviar).toHaveBeenCalledTimes(2);
  });

  it('no confirma si no pudo bloquear o guardar la fila', () => {
    const { post, enviar, bloqueo, ss } = entorno();
    bloqueo.tryLock.mockReturnValueOnce(false);
    expect(post().ok).toBe(false);
    ss.flush.mockImplementationOnce(() => { throw new Error('Sin acceso'); });
    expect(post().ok).toBe(false);
    expect(enviar).not.toHaveBeenCalled();
    expect(bloqueo.releaseLock).toHaveBeenCalledTimes(1);
  });
});
