import localFont from 'next/font/local';

export const manrope = localFont({
  src: './tipografias/Manrope.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--fuente-manrope',
});

export const plexMono = localFont({
  src: './tipografias/IBMPlexMono-Medium.woff2',
  weight: '500',
  style: 'normal',
  display: 'swap',
  variable: '--fuente-mono',
});
