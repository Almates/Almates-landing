import { FichaTitular } from '@/components/legal/ficha-titular';
import { Correo, Dato } from '@/content/legal/comunes';
import type { PaginaLegal } from '@/content/legal/tipos';
import { DATOS_LEGALES } from '@/lib/legal';
import { type Bilingue, ruta } from '@/lib/rutas';

export const terminos: Bilingue<PaginaLegal> = {
  es: {
    titulo: 'Términos de uso',
    descripcion: 'Condiciones de uso de la web de AlmaTech: qué son las pantallas de ejemplo, qué valor tiene la información y qué puedes hacer con el contenido.',
    resumen: [
      'La web informa sobre nuestros servicios. No es un contrato ni una oferta cerrada.',
      'Las pantallas de ejemplo usan datos inventados.',
      'Cada proyecto se acuerda aparte, por escrito.',
    ],
    secciones: [
      {
        id: 'about',
        titulo: 'Quién está detrás de esta web',
        contenido: (
          <>
            <p>Estos términos regulan el uso de tecalmates.com. Al usar la web, los aceptas.</p>
            <FichaTitular idioma="es" />
          </>
        ),
      },
      {
        id: 'information',
        titulo: 'Qué valor tiene la información',
        contenido: (
          <>
            <p>Explicamos qué hacemos y cómo trabajamos. Procuramos que todo sea correcto y esté al día, pero nada de lo que aparece aquí es una oferta cerrada ni asesoramiento para tu caso concreto.</p>
            <p>El alcance, el precio, los plazos, la propiedad del código y el soporte de cada proyecto se acuerdan en un contrato aparte. Si ese contrato y esta página dicen cosas distintas, vale el contrato.</p>
          </>
        ),
      },
      {
        id: 'demo',
        titulo: 'Los ejemplos y los proyectos',
        contenido: (
          <>
            <p>Las pantallas que muestran cómo trabaja un sistema son simulaciones. Las empresas, personas, pedidos, facturas y precios que aparecen son inventados, y no se envía ningún correo ni se usa un modelo de inteligencia artificial real.</p>
            <p>Los proyectos se describen por tipo de sistema y sin nombrar a los clientes, por confidencialidad. Sus pantallas están recreadas con datos de ejemplo. Lo que conseguimos en un proyecto no garantiza el mismo resultado en otro.</p>
          </>
        ),
      },
      {
        id: 'acceptable-use',
        titulo: 'Qué puedes hacer',
        contenido: (
          <>
            <p>Puedes visitar la web, enlazarla y compartirla. No puedes:</p>
            <ul>
              <li>Intentar entrar en zonas o sistemas sin permiso, o hacer que la web deje de funcionar.</li>
              <li>Usar el formulario para enviar publicidad, contenido ilegal o datos de otra persona sin su permiso.</li>
              <li>Hacerte pasar por AlmaTech o dar a entender que trabajas con nosotros si no es así.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'ownership',
        titulo: 'De quién es el contenido',
        contenido: (
          <>
            <p>Los textos, el diseño, el logotipo y el código propio de esta web pertenecen a AlmaTech. Puedes citar fragmentos con un enlace a la página. Para cualquier otro uso, pídenos permiso.</p>
            <p>Los nombres y logotipos de tecnologías, como React, Python o Gmail, son marcas de sus propietarios. Los mostramos para indicar con qué trabajamos. No significa que esas empresas nos patrocinen o avalen. Las tipografías, los iconos y la librería de animación de terceros conservan sus propias licencias.</p>
          </>
        ),
      },
      {
        id: 'messages',
        titulo: 'Lo que nos envías',
        contenido: (
          <>
            <p>Lo que nos cuentas sigue siendo tuyo. Lo usamos para responderte, como explica la <a href={ruta('privacidad', 'es')}>política de privacidad</a>.</p>
            <p>Enviar el formulario no crea un contrato ni un acuerdo de confidencialidad. Si necesitas contarnos algo reservado, dínoslo antes y firmamos uno.</p>
          </>
        ),
      },
      {
        id: 'liability',
        titulo: 'Hasta dónde respondemos',
        contenido: (
          <>
            <p>Cuidamos la web, pero no podemos garantizar que esté siempre disponible ni libre de errores. En la medida en que lo permita la ley, no respondemos de los daños causados por usar esta web o por decisiones tomadas solo con la información que contiene.</p>
            <p>Nada de esto limita los derechos que la ley te da y a los que no se puede renunciar.</p>
          </>
        ),
      },
      {
        id: 'governing-law',
        titulo: 'Qué ley se aplica',
        contenido: (
          <>
            <p>Estos términos se rigen por <Dato valor={DATOS_LEGALES.ley.es} pendiente="Pendiente: ley aplicable" />. Conservas los derechos irrenunciables que te reconozca la legislación aplicable, incluido el derecho a reclamar en tu país cuando corresponda.</p>
            <p>Si surge algún problema, puedes escribirnos a <Correo /> para que intentemos resolverlo contigo.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'Cambios en estos términos',
        contenido: (
          <>
            <p>Podemos actualizarlos. La fecha del principio indica la versión vigente.</p>
          </>
        ),
      },
    ],
  },
  en: {
    titulo: 'Terms of use',
    descripcion: 'Terms for using the AlmaTech website: what the sample screens are, how far you can rely on the information and what you can do with the content.',
    resumen: [
      'The website provides information about our services. It is not a contract or a binding offer.',
      'The sample screens use made-up data.',
      'Each project is agreed separately, in writing.',
    ],
    secciones: [
      {
        id: 'about',
        titulo: 'Who is behind this website',
        contenido: (
          <>
            <p>These terms govern the use of tecalmates.com. By using the website, you accept them.</p>
            <FichaTitular idioma="en" />
          </>
        ),
      },
      {
        id: 'information',
        titulo: 'How far you can rely on the information',
        contenido: (
          <>
            <p>We explain what we do and how we work. We try to keep everything correct and up to date, but nothing here is a binding offer or advice for your specific case.</p>
            <p>The scope, price, timeline, code ownership and support for each project are agreed in a separate contract. If that contract and this page say different things, the contract prevails.</p>
          </>
        ),
      },
      {
        id: 'demo',
        titulo: 'The examples and the projects',
        contenido: (
          <>
            <p>The screens that show how a system works are simulations. The companies, people, orders, invoices and prices shown are made up, no email is sent and no real artificial intelligence model is used.</p>
            <p>Projects are described by type of system and without naming the clients, for confidentiality. Their screens are recreated with sample data. What we achieve in one project does not guarantee the same result in another.</p>
          </>
        ),
      },
      {
        id: 'acceptable-use',
        titulo: 'What you can do',
        contenido: (
          <>
            <p>You can visit the website, link to it and share it. You may not:</p>
            <ul>
              <li>Try to access areas or systems without permission, or make the website stop working.</li>
              <li>Use the form to send advertising, illegal content or someone else’s data without their permission.</li>
              <li>Impersonate AlmaTech or suggest that you work with us if you don’t.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'ownership',
        titulo: 'Who owns the content',
        contenido: (
          <>
            <p>The text, design, logo and original code of this website belong to AlmaTech. You can quote excerpts with a link to the page. For any other use, ask us for permission.</p>
            <p>Technology names and logos, such as React, Python or Gmail, are trademarks of their owners. We show them to indicate what we work with. It doesn’t mean those companies sponsor or endorse us. Third-party fonts, icons and the animation library keep their own licenses.</p>
          </>
        ),
      },
      {
        id: 'messages',
        titulo: 'What you send us',
        contenido: (
          <>
            <p>What you tell us remains yours. We use it to reply to you, as explained in the <a href={ruta('privacidad', 'en')}>privacy policy</a>.</p>
            <p>Sending the form does not create a contract or a confidentiality agreement. If you need to tell us something confidential, let us know first and we will sign one.</p>
          </>
        ),
      },
      {
        id: 'liability',
        titulo: 'Limits of our liability',
        contenido: (
          <>
            <p>We take care of the website, but we can’t guarantee that it will always be available or free of errors. To the extent the law allows, we are not liable for damages caused by using this website or by decisions made solely on the information it contains.</p>
            <p>None of this limits the rights the law gives you and that cannot be waived.</p>
          </>
        ),
      },
      {
        id: 'governing-law',
        titulo: 'Which law applies',
        contenido: (
          <>
            <p>These terms are governed by <Dato valor={DATOS_LEGALES.ley.en} pendiente="Pending: governing law" />. You keep all rights that cannot be waived under applicable law, including the right to bring a claim in your country where that right applies.</p>
            <p>If a problem arises, you can email us at <Correo /> so we can try to resolve it with you.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'Changes to these terms',
        contenido: (
          <>
            <p>We may update them. The date at the top shows the current version.</p>
          </>
        ),
      },
    ],
  },
};
