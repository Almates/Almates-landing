import { DATOS_LEGALES } from '../../lib/legal';
import { IDIOMAS, ruta, url } from '../../lib/rutas';
import { expect, test } from './base';

for (const idioma of IDIOMAS) {
  for (const pagina of ['privacidad', 'terminos'] as const) {
    test(`${ruta(pagina, idioma)} identifica al titular y permite la indexación`, async ({ page, request }) => {
      await page.goto(ruta(pagina, idioma));
      const ficha = page.locator('main .ficha');
      await expect(ficha).toContainText(DATOS_LEGALES.titular);
      await expect(ficha).toContainText('AlmaTech');
      await expect(ficha).toContainText(DATOS_LEGALES.identificacion);
      await expect(ficha).toContainText(DATOS_LEGALES.domicilio);
      await expect(ficha.getByRole('link')).toHaveAttribute('href', `mailto:${DATOS_LEGALES.correo}`);
      await expect(page.locator('main .pendiente')).toHaveCount(0);
      await expect(page.locator('main time')).toHaveAttribute('datetime', DATOS_LEGALES.fecha);
      if (pagina === 'terminos') {
        await expect(page.locator('#governing-law')).toContainText(DATOS_LEGALES.ley[idioma]);
      }
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url(pagina, idioma));
      const sitemap = await request.get('/sitemap.xml');
      expect(await sitemap.text()).toContain(`<loc>${url(pagina, idioma)}</loc>`);
    });
  }
}
