import { test, expect } from './base';

function leerMovimiento(proceso: Element) {
  return {
    animaciones: proceso.getAnimations({ subtree: true }).filter((animacion) => animacion.playState === 'running' || animacion.pending).length,
    estilos: Array.from(proceso.querySelectorAll<HTMLElement | SVGElement>('[style]'), (elemento) => ({
      transform: elemento.style.transform,
      opacity: elemento.style.opacity,
    })).filter((estilo) => estilo.transform || estilo.opacity),
  };
}

test('El selector de idioma cambia la página de servicio a español y vuelve a inglés', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/custom-software.html');
  const selector = page.locator('header a.nav-idioma[data-idioma]');

  await selector.click();
  await expect(page).toHaveURL(/\/es\/software-a-medida\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');

  await selector.click();
  await expect(page).toHaveURL(/\/custom-software\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

for (const [ruta, ancho, tarjeta] of [['/', 1280, 'almatech-social.png'], ['/es/', 375, 'almatech-social-es.png']] as const) {
  test('AlmaTech en portada, formulario y vista compartida de ' + ruta, async ({ page }, info) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto(ruta);
    await expect(page).toHaveTitle(/\| AlmaTech$/);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'AlmaTech');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://tecalmates.com/assets/' + tarjeta);
    const inicio = page.locator('header').first().getByRole('link', { name: /^AlmaTech,/ });
    await expect(inicio).toBeVisible();
    await expect(page.locator('footer')).toContainText('AlmaTech');
    await expect(page.locator('#contact button[type=submit]')).toContainText('AlmaTech');
    await expect(page.locator('#contact label[for=acepta], #contact label:has(#acepta)')).toContainText('AlmaTech');
    const logos = page.locator('header img[src*="almatech"], footer img[src*="almatech"]');
    await expect(logos).toHaveCount(3);
    await expect.poll(() => logos.evaluateAll(imgs => imgs.every(img => (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await page.screenshot({ path: info.outputPath('portada-' + ancho + '.png') });
  });
}

test('El botón del menú móvil abre y cierra la navegación', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const boton = page.locator('header button[aria-controls="navigation"]');
  const navegacion = page.locator('nav#navigation');

  await expect(boton).toBeVisible();
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
  await expect(navegacion).toBeHidden();

  await boton.click();
  await expect(boton).toHaveAttribute('aria-expanded', 'true');
  await expect(navegacion).toBeVisible();

  await boton.click();
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
  await expect(navegacion).toBeHidden();
});

test.describe('Escenas de Proceso', () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });

  // Motion anima los SVG por JavaScript y puede no aparecer en getAnimations(). Por eso también comparamos
  // transform y opacity en línea a intervalos de 700 ms, solo dentro de #process, sin contar el hero.
  test('Con movimiento normal las escenas de Proceso se animan', async ({ page }) => {
    await page.goto('/');
    const proceso = page.locator('#process');
    await proceso.scrollIntoViewIfNeeded();
    await expect(proceso.locator('svg[data-corre]').first()).toBeVisible();
    await page.waitForTimeout(1000);

    await expect
      .poll(
        async () => {
          const primera = await proceso.evaluate(leerMovimiento);
          await page.waitForTimeout(700);
          const segunda = await proceso.evaluate(leerMovimiento);
          return primera.animaciones > 0 || segunda.animaciones > 0 || JSON.stringify(primera.estilos) !== JSON.stringify(segunda.estilos);
        },
        { timeout: 8000, message: 'Las escenas deben tener animaciones activas o cambiar sus estilos en línea' },
      )
      .toBe(true);
  });

  test.describe('Con movimiento reducido desde un contexto nuevo', () => {
    // El fixture page crea un contexto independiente y conserva la vigilancia automática de consola de ./base.
    test.use({ reducedMotion: 'reduce' });

    test('Las escenas de Proceso no tienen animaciones activas y mantienen sus estilos', async ({ page }) => {
      await page.goto('/');
      // El botón pierde hidden al hidratar: evitamos aprobar por observar únicamente el HTML estático.
      await expect(page.locator('header button[aria-controls="navigation"]')).not.toHaveAttribute('hidden', '');
      const proceso = page.locator('#process');
      await proceso.scrollIntoViewIfNeeded();
      await expect(proceso.locator('svg.lamina[data-actual]')).toBeVisible();
      await page.waitForTimeout(1000);

      const primera = await proceso.evaluate(leerMovimiento);
      await page.waitForTimeout(700);
      const segunda = await proceso.evaluate(leerMovimiento);

      expect(primera.animaciones).toBe(0);
      expect(segunda.animaciones).toBe(0);
      expect(segunda.estilos).toEqual(primera.estilos);
    });
  });
});

for (const { ruta, idioma, asunto } of [
  { ruta: '/', idioma: 'inglés', asunto: 'subject=Project%20with%20AlmaTech' },
  { ruta: '/es/', idioma: 'español', asunto: 'subject=Proyecto%20con%20AlmaTech' },
]) {
  test(`El enlace de correo de contacto incluye el asunto en ${idioma}`, async ({ page }) => {
    await page.goto(ruta);
    const contacto = page.locator('#contact');
    await contacto.scrollIntoViewIfNeeded();
    const correo = contacto.locator('a[href^="mailto:"]');
    await correo.waitFor({ state: 'attached' });
    await expect(correo).toHaveAttribute('href', new RegExp(asunto));
  });
}

test('Una ruta inexistente devuelve 404 y muestra un título principal', async ({ page }) => {
  const respuesta = await page.goto('/no-existe-esta-ruta');
  expect(respuesta?.status()).toBe(404);
  await expect(page.locator('h1')).toBeVisible();
});
