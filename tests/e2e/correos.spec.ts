import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect } from './base';

const google = new URL('../../integraciones/google/', import.meta.url);

test.beforeAll(() => {
  execFileSync(process.execPath, [fileURLToPath(new URL('preparar.mjs', google))]);
});

for (const plantilla of ['es', 'en', 'equipo']) {
  test('correo adaptable de AlmaTech · ' + plantilla, async ({ page }, info) => {
    const html = readFileSync(new URL('generado/' + plantilla + '.html', google), 'utf8');
    await page.setContent(html);
    const logo = page.getByRole('img', { name: 'AlmaTech' });
    await expect(logo).toBeVisible();
    expect(await logo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(600);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1);
    for (const width of [760, 375, 320]) {
      await page.setViewportSize({ width, height: 650 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const accion = await page.locator('a[href^="mailto:"]').boundingBox();
      expect(accion!.height).toBeGreaterThanOrEqual(44);
      if (width !== 320) await page.screenshot({ path: info.outputPath(plantilla + '-' + width + '.png'), fullPage: true });
    }
  });
}
