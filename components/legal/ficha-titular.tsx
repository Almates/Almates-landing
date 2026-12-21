import { Correo, Dato } from '@/content/legal/comunes';
import { DATOS_LEGALES } from '@/lib/legal';
import type { Bilingue, Idioma } from '@/lib/rutas';
import type { ReactNode } from 'react';

interface Textos {
  nombreComercial: string;
  titular: string;
  identificacion: string;
  direccion: string;
  correo: string;
  pendienteTitular: string;
  pendienteIdentificacion: string;
  pendienteDireccion: string;
}

const textos: Bilingue<Textos> = {
  es: {
    nombreComercial: 'Nombre comercial',
    titular: 'Titular',
    identificacion: 'Identificación',
    direccion: 'Dirección',
    correo: 'Correo',
    pendienteTitular: 'Pendiente: nombre legal',
    pendienteIdentificacion: 'Pendiente: número fiscal o de registro',
    pendienteDireccion: 'Pendiente: dirección',
  },
  en: {
    nombreComercial: 'Trade name',
    titular: 'Legal owner',
    identificacion: 'Registration',
    direccion: 'Address',
    correo: 'Email',
    pendienteTitular: 'Pending: legal name',
    pendienteIdentificacion: 'Pending: tax or registration number',
    pendienteDireccion: 'Pending: address',
  },
};

const FILA = 'grid grid-cols-[11rem_1fr] gap-x-4 gap-y-[0.1rem] border-b border-linea py-[0.7rem] max-[560px]:grid-cols-[minmax(0,1fr)]';

/** Quién está detrás de la web (`TITULAR` de paginas/generar.py). Un dato vacío sale como «Pendiente: …». */
export function FichaTitular({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const filas: { etiqueta: string; valor: ReactNode }[] = [
    { etiqueta: t.nombreComercial, valor: 'Almates' },
    { etiqueta: t.titular, valor: <Dato valor={DATOS_LEGALES.titular} pendiente={t.pendienteTitular} /> },
    { etiqueta: t.identificacion, valor: <Dato valor={DATOS_LEGALES.identificacion} pendiente={t.pendienteIdentificacion} /> },
    { etiqueta: t.direccion, valor: <Dato valor={DATOS_LEGALES.domicilio} pendiente={t.pendienteDireccion} /> },
    { etiqueta: t.correo, valor: <Correo /> },
  ];
  return (
    <dl className="ficha mt-[0.9rem]">
      {filas.map((fila) => (
        <div key={fila.etiqueta} className={FILA}>
          <dt className="text-pizarra">{fila.etiqueta}</dt>
          <dd className="font-semibold">{fila.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
