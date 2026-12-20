import { VIEWPORT_OSCURO } from '@/lib/metadatos';
import type { ReactNode } from 'react';
import { Documento } from '@/components/documento';

export const viewport = VIEWPORT_OSCURO;

export default function Layout({ children }: { children: ReactNode }) {
  return <Documento idioma="es">{children}</Documento>;
}
