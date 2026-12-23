import { test, expect } from './base';
import { DATOS_LEGALES } from '../../lib/legal';
import { contacto } from '../../content/contacto';
import { IDIOMAS, ruta } from '../../lib/rutas';

for (const idioma of IDIOMAS) {
  const t = contacto[idioma];
  const inicio = ruta('inicio', idioma);
  test('contacto en ' + idioma + ' con recibo, reintento y datos conservados', async ({ page }) => {
    await page.setViewportSize({ width: idioma === 'es' ? 375 : 1280, height: 840 });
    const recibidos: Array<Record<string, unknown>> = [];
    let responder!: () => void;
    const enCurso = new Promise<void>(resolve => { responder = resolve; });
    // Nunca se envían consultas de prueba a la cuenta de la empresa.
    await page.route('https://script.google.com/**', async route => {
      const peticion = route.request();
      const contenido = JSON.parse(peticion.postData()!);
      recibidos.push(contenido);
      const headers = { 'Access-Control-Allow-Origin': '*' };
      if (recibidos.length === 1) {
        await enCurso;
        return route.fulfill({ status: 200, headers, contentType: 'text/html', body: 'Login' });
      }
      return route.fulfill({ headers, json: { ok: true, id: contenido.id } });
    });
    await page.goto(inicio + '?type=integration#contact');
    const form = page.locator('#contact form');
    await expect(form).toBeVisible();
    const boton = form.locator('button[type="submit"]');
    const nota = form.locator('[role=status]');
    if (!process.env.NEXT_PUBLIC_CONTACTO_URL && await boton.isDisabled()) {
      await expect(nota).toContainText(t.correo.direccion);
      await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
      return;
    }
    await boton.click();
    await expect(nota).toHaveText(t.mensajes.cuentaTarea);
    await form.locator('#summary').fill('Procesar pedidos de la tienda');
    await form.locator('#nombre').fill(' Ana ');
    await form.locator('#correo').fill('ana@example.com');
    await form.locator('input[value="Excel"]').check();
    await boton.click();
    await expect(nota).toHaveText(t.mensajes.privacidad);
    expect(recibidos).toHaveLength(0);
    await form.locator('#acepta').check();
    await boton.click();
    await expect(nota).toHaveText(t.mensajes.enviandoMensaje);
    await expect(boton).toBeDisabled();
    await expect(form.locator('#summary')).not.toBeEditable();
    await expect(form.locator('#correo')).not.toBeEditable();
    await expect(form.locator('#acepta')).toBeDisabled();
    responder();
    await expect(nota).toHaveText(t.mensajes.falloEnvio.replace('{0}', t.correo.direccion));
    await expect(form.locator('#summary')).toBeEditable();
    await expect(form.locator('#summary')).toHaveValue('Procesar pedidos de la tienda');
    await boton.click();
    await expect(page.locator('#contact h3')).toHaveText(t.recibido.titulo.replace('{0}', 'Ana'));
    expect(recibidos).toHaveLength(2);
    expect(recibidos[0]).toMatchObject({
      idioma, tipo: 'una integración entre sistemas', programas: ['Excel'], nombre: 'Ana',
      correo: 'ana@example.com', privacidad: DATOS_LEGALES.fecha, acepta: true, web: '',
      id: expect.stringMatching(/^[a-f0-9-]{36}$/),
    });
    expect(recibidos[1]).toEqual(recibidos[0]);
    await page.getByRole('button', { name: t.recibido.otro }).click();
    await expect(form.locator('#summary')).toHaveValue('');
    await expect(form.locator('#correo')).toHaveValue('ana@example.com');
    await form.locator('#summary').fill('Otra consulta');
    await boton.click();
    await expect(form).toBeHidden();
    expect(recibidos[2].id).not.toBe(recibidos[0].id);
  });
}
