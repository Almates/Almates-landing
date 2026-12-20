import type { NextConfig } from 'next';

const desarrollo = process.env.NODE_ENV === 'development';

const config: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  // La web publica archivos .html, pero next dev sirve las rutas sin extensión.
  // En desarrollo se reescriben para que los mismos enlaces funcionen en los dos casos.
  ...(desarrollo && {
    async rewrites() {
      return [
        { source: '/es/:pagina([\\w-]+)\\.html', destination: '/es/:pagina' },
        { source: '/:pagina([\\w-]+)\\.html', destination: '/:pagina' },
      ];
    },
  }),
};

export default config;
