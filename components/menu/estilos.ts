/**
 * Enlace de la navegación de la cabecera (regla `.mast nav a` de dist/styles.css): color suave, subrayado que crece
 * con `aria-current` y, en móvil (≤960px), letra grande sin subrayado.
 */
export const ENLACE_NAV =
  'py-[0.6rem] text-(color:--m-suave) [background:linear-gradient(var(--m-acento),var(--m-acento))_0_calc(100%-0.3rem)/0_2px_no-repeat] ' +
  '[transition:background-size_0.35s_var(--ease-salida)] hover:text-(color:--m-tinta) ' +
  'aria-[current]:text-(color:--m-tinta) aria-[current]:[background-size:100%_2px] ' +
  'max-[960px]:bg-none max-[960px]:py-[0.9rem] max-[960px]:text-[1.2rem]';
