import type { ComponentProps } from 'react';

const BASE =
  'inline-flex items-center justify-center gap-3 rounded-[0.375rem] border-0 bg-cobalto px-5 py-3.5 ' +
  '[font:var(--at-button)] text-white no-underline cursor-pointer ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3';
const CLARO = 'hover:bg-[#1440c4] active:bg-[#1440c4] focus-visible:outline-cobalto';
const OSCURO = 'hover:bg-white hover:text-marino active:bg-white active:text-marino focus-visible:outline-cielo';

export function Boton({ oscuro = false, className = '', ...props }: ComponentProps<'a'> & { oscuro?: boolean }) {
  return <a className={[BASE, oscuro ? OSCURO : CLARO, className].filter(Boolean).join(' ')} {...props} />;
}
