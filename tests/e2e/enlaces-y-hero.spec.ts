import { test, expect } from './base';

const ANCHOS = [
  { nombre: '1280', ancho: 1280, alto: 800 },
  { nombre: '375', ancho: 375, alto: 800 },
];
const DESTINOS = [
  { ruta: '/#services', destino: '#services' },
  { ruta: '/#faq', destino: '#faq' },
  { ruta: '/#contact', destino: '#contact' },
  { ruta: '/es/#contact', destino: '#contact' },
  { ruta: '/?type=software#contact', destino: '#contact' },
];

test.describe('Enlaces profundos', () => {
  // El fixture sinErrores falla si el efecto lanza (decodeURIComponent con un fragmento mal codificado).
  test('un fragmento mal codificado no rompe la portada', async ({ page }) => {
    await page.goto('/#%E0%A4%A');
    await expect(page.locator('h1')).toBeVisible();
  });

  for (const { nombre, ancho, alto } of ANCHOS) {
    for (const { ruta, destino } of DESTINOS) {
      test(`${ruta} deja ${destino} justo bajo la cabecera a ${nombre} px`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: alto });
        await page.goto(ruta);
        const objetivo = page.locator(destino);
        await expect(objetivo).toBeVisible();
        // El formulario nace oculto y empuja la página al aparecer: se espera a que el destino se asiente.
        await expect
          .poll(
            async () => {
              const arriba = await objetivo.evaluate((el) => el.getBoundingClientRect().top);
              const cabecera = await page.locator('header').first().evaluate((el) => el.getBoundingClientRect().height);
              return arriba >= -1 && arriba <= cabecera + 8;
            },
            { timeout: 8000, message: `${destino} no queda bajo la cabecera` },
          )
          .toBe(true);
      });
    }
  }

  test('?type=software deja marcado «aplicación a medida» en el formulario', async ({ page }) => {
    await page.goto('/?type=software#contact');
    const radio = page.locator('#contact input[type="radio"][name="tipo"][value="una aplicación a medida"]');
    await expect(radio).toBeChecked();
    await page.goto('/es/?type=ai#contact');
    await expect(page.locator('#contact input[name="tipo"][value="una automatización con IA"]')).toBeChecked();
  });
});

test.describe('Hero con la cascada de luz', () => {
  for (const [ruta, ancho, alto] of [
    ['/', 320, 568],
    ['/es/', 347, 533],
    ['/es/', 390, 844],
    ['/', 768, 1024],
  ] as const) {
    test(`en móvil ${ruta} separa el texto del haz y muestra la ventana completa a ${ancho} px`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: alto });
      await page.goto(ruta);
      await page.evaluate(() => document.fonts.ready);
      const hero = page.locator('#home');
      const lienzo = hero.locator('.hx-cascada');
      await expect
        .poll(async () => (await lienzo.isHidden()) || (await hero.evaluate((el) => el.style.getPropertyValue('--haz-x'))))
        .toBeTruthy();
      if (await lienzo.isVisible()) {
        const hueco = await hero.evaluate((el) => {
          const haz = parseFloat(el.style.getPropertyValue('--haz-x'));
          const bloques = el.querySelectorAll('h1, .lead, .hero-actions a');
          const derecha = Math.max(...Array.from(bloques, (bloque) => bloque.getBoundingClientRect().right));
          return el.getBoundingClientRect().left + haz - derecha;
        });
        expect(hueco).toBeGreaterThanOrEqual(ancho * 0.08);
      }
      await expect(hero.locator('.hx-app')).toBeInViewport({ ratio: 1 });
      // Al escalar la interfaz, IntersectionObserver redondea las fracciones de píxel de los elementos interiores.
      for (const selector of ['.hx-riel', '.hx-lado', '.hx-col h5', '.hx-bandeja']) {
        await expect(hero.locator(selector).last()).toBeInViewport({ ratio: 0.9999 });
      }
    });
  }

  test('con WebGL el lienzo existe y la página no da errores', async ({ page }) => {
    await page.goto('/');
    const lienzo = page.locator('#home canvas.hx-cascada');
    await expect(lienzo).toHaveCount(1);
    const sinWebgl = await lienzo.evaluate((c) => getComputedStyle(c).display === 'none');
    test.info().annotations.push({ type: 'webgl', description: sinWebgl ? 'sin WebGL: lienzo oculto' : 'con WebGL' });
    if (!sinWebgl) {
      await expect(lienzo).toBeVisible();
      const medida = await lienzo.evaluate((c: HTMLCanvasElement) => [c.width, c.height]);
      expect(medida[0]).toBeGreaterThan(0);
      expect(medida[1]).toBeGreaterThan(0);
    }
    await expect(page.locator('#home h1')).toBeVisible();
  });

  test.describe('con movimiento reducido', () => {
    test.use({ reducedMotion: 'reduce' });

    test('el lienzo no se anima: dos capturas separadas 500 ms son iguales', async ({ page }) => {
      await page.goto('/');
      const lienzo = page.locator('#home canvas.hx-cascada');
      await expect(lienzo).toHaveCount(1);
      if (await lienzo.evaluate((c) => getComputedStyle(c).display === 'none')) {
        // Entorno sin WebGL: no hay nada que animar y la página debe seguir sin errores (lo vigila el fixture).
        await expect(page.locator('#home h1')).toBeVisible();
        return;
      }
      await page.mouse.move(0, 0);
      await page.waitForTimeout(600);
      const primera = await lienzo.screenshot();
      await page.waitForTimeout(500);
      const segunda = await lienzo.screenshot();
      expect(segunda.equals(primera)).toBe(true);
    });
  });
});
