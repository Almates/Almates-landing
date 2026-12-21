/**
 * Tailwind 4 escribe `max-[820px]` como `not all and (min-width:820px)`, que deja fuera el ancho justo (820 px).
 * La web vieja usaba `(max-width: 820px)`, que sí lo incluye. Se devuelve a esa forma tras Tailwind.
 */
const maxInclusivo = {
  postcssPlugin: 'max-inclusivo',
  AtRule: {
    media(regla) {
      regla.params = regla.params.replace(/^not all and \(min-width:\s*([\d.]+px)\)$/, '(max-width:$1)');
    },
  },
};

const config = { plugins: ['@tailwindcss/postcss', maxInclusivo] };
export default config;
