import { test as base, expect } from '@playwright/test';

/** Falla la prueba si la página lanza una excepción o escribe un error en la consola. */
export const test = base.extend<{ sinErrores: void }>({
  sinErrores: [
    async ({ page }, usar) => {
      const errores: string[] = [];
      page.on('pageerror', (error) => errores.push(`pageerror: ${error.message}`));
      page.on('console', (mensaje) => {
        if (mensaje.type() !== 'error') return;
        // La prueba de la ruta inexistente provoca este aviso a propósito.
        if (mensaje.text().includes('Failed to load resource')) return;
        errores.push(`console: ${mensaje.text()}`);
      });
      await usar();
      expect(errores).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
