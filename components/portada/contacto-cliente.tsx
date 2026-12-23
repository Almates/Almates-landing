'use client';

import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { Icono } from '@/components/ui/icono';
import type { ContactoTextos, ProgramaContacto, TipoContacto } from '@/content/contacto';
import { formatear } from '@/lib/formato';
import { enviarConsulta, urlContacto } from '@/lib/envio-contacto';
import type { Idioma } from '@/lib/rutas';

const ENVIO = urlContacto(process.env.NEXT_PUBLIC_CONTACTO_URL);

// Las páginas de servicio enlazan con ?type=… y el formulario se abre con ese tipo marcado.
const TIPOS_DE_LA_URL: Record<string, TipoContacto> = {
  software: 'una aplicación a medida',
  integration: 'una integración entre sistemas',
  ai: 'una automatización con IA',
  support: 'soporte para un sistema',
};

interface Recibido {
  nombre: string;
  correo: string;
  tarea: string;
}

// El cliente conoce la query de la URL; el servidor no (el cuadro nace `hidden`, hasta que carga el script).
const sinSuscripcion = () => () => {};
const leerBusqueda = () => location.search;
const busquedaDelServidor = (): string | null => null;

// Clases de los tres bloques con la misma sangría lateral del cuadro.
const SANGRIA = 'px-[clamp(1.2rem,3vw,1.9rem)]';
// Los marcadores de las opciones (radio y casilla) son un <input> transparente sobre una <span> que se pinta según su estado.
const ENTRADA = 'peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0';
const FOCO_ENTRADA =
  'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalto';

export function ContactoCliente({
  idioma,
  textos,
  hrefPrivacidad,
  fecha,
}: {
  idioma: Idioma;
  textos: ContactoTextos;
  hrefPrivacidad: string;
  fecha: string;
}) {
  const busqueda = useSyncExternalStore(sinSuscripcion, leerBusqueda, busquedaDelServidor);
  const listo = busqueda !== null;
  const pedido = busqueda ? TIPOS_DE_LA_URL[new URLSearchParams(busqueda).get('type') ?? ''] : undefined;

  const [tipoElegido, setTipoElegido] = useState<TipoContacto | null>(null);
  const [tarea, setTarea] = useState('');
  const [programas, setProgramas] = useState<ProgramaContacto[]>([]);
  const notaInicial = ENVIO ? textos.nota : formatear(textos.mensajes.sinEnvio, textos.correo.direccion);
  const [nota, setNota] = useState({ texto: notaInicial, falta: false });
  const [invalido, setInvalido] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [recibido, setRecibido] = useState<Recibido | null>(null);
  const [estadoCopia, setEstadoCopia] = useState('');

  const resumen = useRef<HTMLTextAreaElement>(null);
  const nombre = useRef<HTMLInputElement>(null);
  const correo = useRef<HTMLInputElement>(null);
  const acepta = useRef<HTMLInputElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const enlaceCorreo = useRef<HTMLAnchorElement>(null);
  const formulario = useRef<HTMLFormElement>(null);
  const intento = useRef<{ id: string; contenido: string } | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);

  const tipo = tipoElegido ?? pedido ?? textos.tipos[0].valor;
  const direccion = textos.correo.direccion;
  const ejemploActual = textos.ejemplos.datos.findIndex((ejemplo) => ejemplo.tarea === tarea);
  // Los ejemplos se apartan en cuanto alguien escribe lo suyo, para no borrárselo.
  const ocultarEjemplos = ejemploActual < 0 && tarea.trim() !== '';

  // El cuadro crece con el texto también donde no existe field-sizing.
  useLayoutEffect(() => {
    const cuadro = resumen.current;
    if (!cuadro || CSS.supports('field-sizing', 'content')) return;
    cuadro.style.height = 'auto';
    cuadro.style.height = cuadro.scrollHeight + 'px';
  }, [tarea]);

  // Al recibir la respuesta el foco pasa al aviso y, si la cabecera lo tapa, se vuelve al inicio de la sección.
  useEffect(() => {
    const aviso = caja.current;
    if (!recibido || !aviso) return;
    aviso.focus({ preventScroll: true });
    const altoCabecera = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    if (aviso.getBoundingClientRect().top < altoCabecera) document.getElementById('contact')?.scrollIntoView();
  }, [recibido]);

  // Si el componente se desmonta mientras el portapapeles responde, el resultado ya no toca el estado.
  const montado = useRef(true);
  useEffect(() => {
    montado.current = true;
    return () => {
      montado.current = false;
      clearTimeout(temporizador.current);
    };
  }, []);

  function mostrarNota(texto: string, falta = false) {
    setNota({ texto, falta });
  }

  // Vacía la tarea y conserva los datos de contacto.
  function enviarOtro() {
    flushSync(() => {
      setTarea('');
      setProgramas([]);
      setRecibido(null);
    });
    resumen.current?.focus();
  }

  // Los enlaces con data-tipo (el de soporte de Servicios) dejan marcado el tipo de proyecto en el formulario.
  const alPulsarTipo = useEffectEvent((valor: string) => {
    if (enviando) return;
    if (recibido) enviarOtro();
    const elegido = textos.tipos.find((opcion) => opcion.valor === valor);
    if (elegido) setTipoElegido(elegido.valor);
  });
  useEffect(() => {
    const enlaces = [...document.querySelectorAll<HTMLElement>('[data-tipo]')];
    const escuchas = enlaces.map((enlace) => {
      const alPulsar = () => alPulsarTipo(enlace.dataset.tipo ?? '');
      enlace.addEventListener('click', alPulsar);
      return () => enlace.removeEventListener('click', alPulsar);
    });
    return () => escuchas.forEach((quitar) => quitar());
  }, []);

  async function copiar() {
    clearTimeout(temporizador.current);
    try {
      await navigator.clipboard.writeText(enlaceCorreo.current?.textContent ?? direccion);
      if (!montado.current) return;
      setEstadoCopia(textos.correo.copiado);
    } catch {
      if (!montado.current) return;
      const seleccion = window.getSelection();
      seleccion?.removeAllRanges();
      if (enlaceCorreo.current) seleccion?.selectAllChildren(enlaceCorreo.current);
      setEstadoCopia(textos.correo.seleccionada);
    }
    temporizador.current = setTimeout(() => setEstadoCopia(''), 3500);
  }

  // Devuelve lo primero que falta, en el orden en que se lee el cuadro.
  function problema(): [HTMLElement, string, string] | null {
    const m = textos.mensajes;
    if (!resumen.current?.value.trim()) return [resumen.current!, 'summary', m.cuentaTarea];
    if (!nombre.current?.value.trim()) return [nombre.current!, 'nombre', m.nombre];
    if (!correo.current?.value.trim()) return [correo.current!, 'correo', m.correoFalta];
    if (!correo.current.checkValidity() || !/\.[^.]+$/.test(correo.current.value.split('@')[1] ?? '')) {
      return [correo.current, 'correo', m.correoRevisa];
    }
    if (!acepta.current?.checked) return [acepta.current!, 'acepta', m.privacidad];
    return null;
  }

  function respuestas() {
    const campo = (nombreCampo: string) =>
      (formulario.current!.elements.namedItem(nombreCampo) as HTMLInputElement).value.trim();
    return {
      idioma,
      tipo,
      tarea: tarea.trim(),
      programas,
      nombre: campo('nombre'),
      correo: campo('correo'),
      empresa: campo('empresa'),
      telefono: campo('telefono'),
      privacidad: acepta.current!.value,
      acepta: acepta.current!.checked,
      web: campo('web'),
    };
  }

  async function alEnviar(evento: FormEvent) {
    evento.preventDefault();
    if (enviando) return;
    setInvalido(null);
    const falta = problema();
    if (falta) {
      setInvalido(falta[1]);
      falta[0].focus();
      mostrarNota(falta[2], true);
      return;
    }
    if (!ENVIO) {
      mostrarNota(formatear(textos.mensajes.sinEnvio, direccion), true);
      return;
    }
    const campos = respuestas();
    const contenido = JSON.stringify(campos);
    if (intento.current?.contenido !== contenido) {
      intento.current = { id: crypto.randomUUID(), contenido };
    }
    const datos = { ...campos, id: intento.current.id };
    setEnviando(true);
    mostrarNota(textos.mensajes.enviandoMensaje);
    try {
      const resultado = await enviarConsulta(ENVIO, datos);
      if (resultado !== 'recibida') {
        const mensaje = resultado === 'error' ? textos.mensajes.falloEnvio : textos.mensajes[resultado];
        mostrarNota(formatear(mensaje, direccion), true);
        return;
      }
      intento.current = null;
      setRecibido({ nombre: datos.nombre, correo: datos.correo, tarea: datos.tarea });
      mostrarNota(textos.nota);
    } finally {
      setEnviando(false);
    }
  }

  function usarEjemplo(i: number) {
    const ejemplo = textos.ejemplos.datos[i];
    setTarea(ejemplo.tarea);
    setProgramas(ejemplo.programas);
    setInvalido((actual) => (actual === 'summary' ? null : actual));
    setTipoElegido(ejemplo.tipo);
    mostrarNota(ENVIO ? textos.mensajes.cambialo : notaInicial);
  }

  function alEscribir(evento: FormEvent) {
    const objetivo = evento.target as HTMLElement;
    if (objetivo.id === invalido) setInvalido(null);
    mostrarNota(notaInicial);
  }

  // Todo el cuadro se comporta como una hoja: un clic en un hueco lleva al texto.
  function alPulsarHueco(evento: MouseEvent) {
    if (evento.target === evento.currentTarget) resumen.current?.focus();
  }

  return (
    <>
      <form
        ref={formulario}
        className="mx-auto mt-[clamp(2.2rem,4vw,3.4rem)] flow-root w-[min(100%,54rem)] rounded-[1.1rem] bajo:mt-5 bajo:w-[min(100%,50rem)] bg-white shadow-[0_0_0_1px_#0b1d391f,0_2px_4px_#0b1d390a,0_24px_40px_-20px_#17367a33,0_70px_110px_-40px_#17367a4d] transition-shadow duration-300 focus-within:shadow-[0_0_0_1.5px_var(--color-cobalto),0_0_0_6px_#174edd1f,0_24px_40px_-20px_#17367a33,0_70px_110px_-40px_#17367a4d]"
        noValidate
        hidden={!listo || recibido !== null}
        onSubmit={alEnviar}
        onInput={alEscribir}
        onClick={alPulsarHueco}
        aria-busy={enviando}
      >
        <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
          <input type="text" name="web" autoComplete="off" tabIndex={-1} aria-label="Website" />
        </div>
        <fieldset className="m-3 grid min-w-0 grid-cols-[repeat(5,auto)] gap-1 rounded-[0.7rem] bg-nube p-[0.3rem] bajo:m-2 bajo:p-[0.25rem] max-[720px]:grid-cols-[repeat(2,minmax(0,1fr))]">
          <legend className="oculto">{textos.leyendaTipos}</legend>
          {textos.tipos.map((opcion) => (
            <label className="relative block cursor-pointer max-[720px]:last:col-span-full" key={opcion.valor}>
              <input
                className={ENTRADA}
                type="radio"
                disabled={enviando}
                name="tipo"
                value={opcion.valor}
                checked={tipo === opcion.valor}
                onChange={() => setTipoElegido(opcion.valor)}
              />
              <span
                className={`flex min-h-[2.75rem] items-center justify-center rounded-[0.5rem] px-[0.8rem] py-[0.4rem] text-center [font-size:0.98rem] leading-[1.25] font-semibold text-pizarra transition-[background-color,box-shadow,color] duration-200 peer-[:hover]:text-marino peer-checked:bg-white peer-checked:text-marino peer-checked:shadow-[0_0_0_1px_#0b1d3914,0_4px_10px_-3px_#0b1d3933] max-[720px]:px-[0.3rem] bajo:min-h-[2.3rem] bajo:text-[0.9rem] ${FOCO_ENTRADA}`}
              >
                {opcion.etiqueta}
              </span>
            </label>
          ))}
        </fieldset>
        <label className="oculto" htmlFor="summary">
          {textos.etiquetaResumen}
        </label>
        <textarea
          ref={resumen}
          id="summary"
          readOnly={enviando}
          className={`block max-h-96 min-h-[9.5rem] w-full resize-none border-0 bg-transparent pt-[1.1rem] pb-[1.4rem] tracking-[-0.02em] text-marino outline-0 [field-sizing:content] [font:500_clamp(1.2rem,1.9vw,1.5rem)/1.5_var(--font-sans)] placeholder:text-[#66788f] placeholder:opacity-100 bajo:max-h-52 bajo:min-h-[5.6rem] bajo:pt-3 bajo:pb-3 bajo:[font:500_1.15rem/1.45_var(--font-sans)] ${SANGRIA}`}
          rows={4}
          maxLength={1000}
          placeholder={textos.resumenPlaceholders[tipo]}
          aria-describedby="brief-nota"
          aria-invalid={invalido === 'summary' ? 'true' : undefined}
          value={tarea}
          onChange={(evento) => setTarea(evento.target.value)}
          required
        />
        <fieldset className={`m-0 min-w-0 border-0 py-0 ${SANGRIA}`}>
          <legend className="float-left py-[0.45rem] pr-[0.9rem] pl-0 [font-size:0.95rem] leading-[1.5] text-pizarra max-[720px]:float-none bajo:py-[0.3rem] bajo:text-[0.9rem]">
            {textos.leyendaProgramas}
          </legend>
          <div className="flex flex-wrap gap-[0.45rem]">
            {textos.programas.map((programa) => (
              <label className="relative block cursor-pointer" key={programa.valor}>
                <input
                  className={ENTRADA}
                  type="checkbox"
                  disabled={enviando}
                  name="programa"
                  value={programa.valor}
                  checked={programas.includes(programa.valor)}
                  onChange={(evento) =>
                    setProgramas((actuales) =>
                      evento.target.checked
                        ? [...actuales, programa.valor]
                        : actuales.filter((valor) => valor !== programa.valor),
                    )
                  }
                />
                <span
                  className={`flex min-h-[2.35rem] items-center justify-center rounded-[2rem] px-[0.9rem] py-[0.3rem] [font-size:0.92rem] bajo:min-h-[2rem] bajo:px-[0.75rem] bajo:[font-size:0.86rem] font-semibold shadow-[inset_0_0_0_1px_#b4c2d5] transition-[background-color,box-shadow,color] duration-200 peer-[:hover:not(:checked)]:shadow-[inset_0_0_0_1px_var(--color-cobalto)] peer-checked:bg-[#e6eeff] peer-checked:text-cobalto peer-checked:shadow-[inset_0_0_0_1.5px_var(--color-cobalto)] ${FOCO_ENTRADA}`}
                >
                  {programa.etiqueta}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div
          className="mt-[1.6rem] grid grid-cols-2 gap-px border-y border-linea bg-linea max-[560px]:grid-cols-[minmax(0,1fr)] bajo:mt-4 bajo:grid-cols-[1fr_1.15fr_1fr_1.3fr]"
          role="group"
          aria-label={textos.datos.etiquetaGrupo}
        >
          <Dato id="nombre" etiqueta={textos.datos.nombre}>
            <input
              ref={nombre}
              id="nombre"
              readOnly={enviando}
              className={ENTRADA_DATO}
              name="nombre"
              type="text"
              autoComplete="name"
              maxLength={120}
              aria-describedby="brief-nota"
              aria-invalid={invalido === 'nombre' ? 'true' : undefined}
              required
            />
          </Dato>
          <Dato id="correo" etiqueta={textos.datos.correo}>
            <input
              ref={correo}
              id="correo"
              readOnly={enviando}
              className={ENTRADA_DATO}
              name="correo"
              type="email"
              autoComplete="email"
              maxLength={120}
              aria-describedby="brief-nota"
              aria-invalid={invalido === 'correo' ? 'true' : undefined}
              required
            />
          </Dato>
          <Dato id="empresa" etiqueta={textos.datos.empresa} opcional={textos.datos.opcional}>
            <input
              id="empresa"
              readOnly={enviando}
              className={ENTRADA_DATO}
              name="empresa"
              type="text"
              autoComplete="organization"
              maxLength={120}
              aria-describedby="brief-nota"
            />
          </Dato>
          <Dato id="telefono" etiqueta={textos.datos.telefono} opcional={textos.datos.opcional}>
            <input
              id="telefono"
              readOnly={enviando}
              className={ENTRADA_DATO}
              name="telefono"
              type="tel"
              autoComplete="tel"
              maxLength={120}
              aria-describedby="brief-nota"
            />
          </Dato>
        </div>
        <label
          className={`flex cursor-pointer gap-[0.8rem] pt-[1.1rem] [font-size:0.95rem] leading-[1.5] bajo:pt-3 bajo:text-[0.88rem] has-[[aria-invalid='true']]:text-[#a3261b] ${SANGRIA}`}
        >
          <input
            ref={acepta}
            id="acepta"
            disabled={enviando}
            className="mt-[0.1rem] mr-[3px] mb-[3px] ml-1 size-5 flex-none cursor-pointer accent-cobalto aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-[#a3261b]"
            name="acepta"
            type="checkbox"
            value={fecha}
            aria-describedby="brief-nota"
            aria-invalid={invalido === 'acepta' ? 'true' : undefined}
            required
          />
          <span>
            {textos.permiso.antes}
            <a className="text-cobalto underline underline-offset-[0.2em]" href={hrefPrivacidad} target="_blank">
              {textos.permiso.enlace}
            </a>
            {textos.permiso.despues}
          </span>
        </label>
        <div className="flex items-center gap-[1.2rem] py-[0.9rem] pr-[0.9rem] pl-[clamp(1.2rem,3vw,1.9rem)] max-[720px]:flex-wrap max-[720px]:pl-[0.9rem] bajo:py-[0.6rem] bajo:pr-[0.6rem]">
          <p
            className={`flex-1 [font-size:0.95rem] leading-[1.45] bajo:text-[0.88rem] max-[720px]:flex-[1_0_100%] max-[720px]:px-[0.3rem] max-[720px]:pt-0 max-[720px]:pb-[0.4rem] ${nota.falta ? 'font-semibold text-[#a3261b]' : 'text-pizarra'}`}
            id="brief-nota"
            role="status"
          >
            {nota.texto}
          </p>
          <button
            className="group inline-flex min-h-[3.1rem] items-center justify-center gap-[0.7rem] rounded-[0.5rem] bg-cobalto px-[1.45rem] py-[0.8rem] bajo:min-h-[2.75rem] bajo:py-[0.6rem] whitespace-nowrap text-white [font:var(--at-button)] transition-[background-color,color,border-color] duration-200 hover:bg-[#1440c4] disabled:bg-pizarra! max-[720px]:flex-[1_1_auto] forced-colors:border forced-colors:border-current"
            type="submit"
            disabled={enviando || !ENVIO}
          >
            <span>{enviando ? textos.enviando : textos.enviar}</span>{' '}
            <Icono id="i-derecha" className="transition-transform duration-300 ease-salida group-hover:translate-x-[3px]" />
          </button>
        </div>
      </form>
      <div
        ref={caja}
        className="mx-auto mt-[clamp(2.2rem,4vw,3.4rem)] w-[min(100%,54rem)] animate-[recibir_0.7s_var(--ease-salida)] rounded-[1.1rem] bg-white p-[clamp(2rem,5vw,3.6rem)] text-center shadow-[0_0_0_1px_#0b1d391f,0_24px_40px_-20px_#17367a33,0_70px_110px_-40px_#17367a4d] focus-visible:outline-0"
        tabIndex={-1}
        hidden={recibido === null}
      >
        <Icono id="i-hecho" className="mx-auto block size-[3.2rem] rounded-full bg-[#e2f5ee] p-3 text-verde" />
        <h3 className="mt-[1.2rem] [font-size:clamp(1.6rem,3vw,2.3rem)] leading-[1.15] [overflow-wrap:anywhere]">
          {recibido ? formatear(textos.recibido.titulo, recibido.nombre) : ''}
        </h3>
        <p className="mt-[0.7rem] text-pizarra [overflow-wrap:anywhere]">
          {recibido ? formatear(textos.recibido.texto, recibido.correo) : ''}
        </p>
        <blockquote className="mx-auto mt-[1.6rem] max-h-48 max-w-[36em] overflow-y-auto rounded-[0.7rem] bg-nube px-[1.3rem] py-4 text-left whitespace-pre-line [overflow-wrap:anywhere]">
          {recibido?.tarea}
        </blockquote>
        <button
          className="mt-[1.4rem] min-h-[2.75rem] font-bold text-cobalto hover:underline hover:underline-offset-[0.25em]"
          type="button"
          onClick={enviarOtro}
        >
          {textos.recibido.otro}
        </button>
      </div>
      <div
        className="mt-[2.4rem] text-center bajo:mt-5"
        role="group"
        aria-labelledby="ejemplos-titulo"
        hidden={!listo || recibido !== null || ocultarEjemplos}
      >
        <p className="text-pizarra [font-size:0.98rem]" id="ejemplos-titulo">
          {textos.ejemplos.titulo}
        </p>
        <div className="mt-[0.8rem] flex flex-wrap justify-center gap-[0.6rem] bajo:mt-2 bajo:gap-2">
          {textos.ejemplos.botones.map((etiqueta, i) => (
            <button
              className="min-h-[2.75rem] rounded-[2rem] bg-[#ffffffd9] px-[1.1rem] py-2 [font-size:0.96rem] bajo:min-h-[2.4rem] bajo:py-1 bajo:[font-size:0.9rem] font-semibold shadow-[inset_0_0_0_1px_#b4c2d5] transition-[box-shadow,color] duration-200 hover:text-cobalto hover:shadow-[inset_0_0_0_1px_var(--color-cobalto)] aria-pressed:bg-[#e6eeff] aria-pressed:text-cobalto aria-pressed:shadow-[inset_0_0_0_1.5px_var(--color-cobalto)]!"
              type="button"
              aria-pressed={i === ejemploActual}
              disabled={enviando}
              onClick={() => usarEjemplo(i)}
              key={etiqueta}
            >
              {etiqueta}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-[2.6rem] bajo:mt-3 flex flex-wrap items-center justify-center gap-x-[0.6rem] gap-y-[0.2rem]">
        <span className="text-pizarra">{textos.correo.antes}</span>
        <a
          ref={enlaceCorreo}
          className="font-bold underline decoration-cobalto decoration-2 underline-offset-[0.3em] hover:text-cobalto"
          href={`mailto:${direccion}?subject=${encodeURIComponent(textos.correo.asunto)}`}
        >
          {direccion}
        </a>
        <button
          className="grid size-[2.75rem] flex-none place-items-center rounded-[0.5rem] transition-colors duration-200 hover:bg-nube"
          type="button"
          aria-label={textos.correo.copiar}
          title={textos.correo.copiar}
          hidden={!listo}
          onClick={copiar}
        >
          <Icono id="i-copiar" />
        </button>
        <span className="absolute inset-x-0 top-full text-center [font-size:0.95rem] text-cobalto" role="status">
          {estadoCopia}
        </span>
      </div>
    </>
  );
}

const ENTRADA_DATO =
  'w-full rounded-none border-0 bg-transparent px-[clamp(1.2rem,3vw,1.9rem)] pt-[2.05rem] pb-[0.85rem] tracking-[-0.01em] text-marino outline-0 [font:600_1.1rem/1.4_var(--font-sans)] bajo:px-4 bajo:pt-[1.7rem] bajo:pb-[0.55rem] bajo:[font:600_1rem/1.4_var(--font-sans)]';

/** Casilla de datos: etiqueta flotante sobre el campo. Se pone roja si el campo lleva aria-invalid. */
function Dato({
  id,
  etiqueta,
  opcional,
  children,
}: {
  id: string;
  etiqueta: string;
  opcional?: string;
  children: ReactNode;
}) {
  return (
    <div className="group relative bg-white transition-colors duration-200 focus-within:bg-[#f3f7ff] focus-within:shadow-[inset_0_-2px_var(--color-cobalto)] has-[[aria-invalid='true']]:bg-[#fff5f3]! has-[[aria-invalid='true']]:shadow-[inset_0_-2px_#a3261b]!">
      <label
        className="pointer-events-none absolute inset-x-[clamp(1.2rem,3vw,1.9rem)] top-[0.8rem] [font-size:0.88rem] bajo:inset-x-4 bajo:top-[0.6rem] bajo:text-[0.8rem] bajo:whitespace-nowrap leading-[1.4] text-pizarra group-focus-within:text-cobalto group-has-[[aria-invalid='true']]:text-[#a3261b]!"
        htmlFor={id}
      >
        {etiqueta}
        {opcional && (
          <>
            {' '}
            <span className="float-right text-[#66788f]">{opcional}</span>
          </>
        )}
      </label>
      {children}
    </div>
  );
}
