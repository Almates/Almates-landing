import type { NextConfig } from 'next';

const desarrollo = process.env.NODE_ENV === 'development';

const config: NextConfig = {
  output: 'export',
  agentRules: false,
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true, agentUpgrade: false },
  // La web publica archivos .html, pero next dev sirve las rutas sin extensión.
  // En desarrollo se reescriben para que los mismos enlaces funcionen en los dos casos.
  ...(desarrollo && {
    async rewrites() {
      return [
        { source: '/index.html', destination: '/' },
        { source: '/es/index.html', destination: '/es' },
        { source: '/es/:pagina([\\w-]+)\\.html', destination: '/es/:pagina' },
        { source: '/:pagina([\\w-]+)\\.html', destination: '/:pagina' },
      ];
    },
  }),
};

export default config;
