// Utilidades compartidas por los scripts de paridad.

export const RUTAS = ['/', '/custom-software.html', '/system-integration.html', '/ai-automation.html', '/privacy.html',
  '/terms.html', '/cookies.html', '/404.html', '/es/', '/es/software-a-medida.html', '/es/integracion-de-sistemas.html',
  '/es/automatizacion-con-ia.html', '/es/privacidad.html', '/es/terminos.html', '/es/cookies.html'];

/** Pareja inglesa de cada ruta en español. */
export const PARES = {
  '/es/': '/', '/es/software-a-medida.html': '/custom-software.html',
  '/es/integracion-de-sistemas.html': '/system-integration.html', '/es/automatizacion-con-ia.html': '/ai-automation.html',
  '/es/privacidad.html': '/privacy.html', '/es/terminos.html': '/terms.html', '/es/cookies.html': '/cookies.html',
};

export function fallar(mensaje) {
  console.error(mensaje);
  process.exit(2);
}

/**
 * Normaliza un argumento de ruta: acepta `inicio`, formas sin barra inicial y deshace la conversión
 * de rutas de Git Bash (`/` llega como `C:/Program Files/Git/`). Sale con código 2 si no es una ruta conocida.
 */
export function rutaPublicada(valor) {
  let ruta = String(valor ?? '').trim();
  const git = ruta.match(/^(?:[A-Za-z]:)?[\\/]?(?:.*[\\/])?Program Files[\\/]Git(?:[\\/](.*))?$/);
  if (git) ruta = git[1] ?? '';
  else if (/^[A-Za-z]:[\\/]/.test(ruta)) ruta = ruta.replace(/^[A-Za-z]:[\\/]/, '');
  ruta = ruta.replace(/\\/g, '/');
  if (ruta === '' || ruta === 'inicio') ruta = '/';
  if (!ruta.startsWith('/')) ruta = `/${ruta}`;
  if (!RUTAS.includes(ruta)) fallar(`Ruta desconocida: "${valor}". Rutas válidas: ${RUTAS.join(' ')}`);
  return ruta;
}
