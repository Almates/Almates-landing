import { Fragment } from 'react';
import { FichaTitular } from '@/components/legal/ficha-titular';
import { Correo, Dato } from '@/content/legal/comunes';
import type { PaginaLegal } from '@/content/legal/tipos';
import { MIDE } from '@/lib/analitica';
import { DATOS_LEGALES } from '@/lib/legal';
import type { Bilingue } from '@/lib/rutas';

export const privacidad: Bilingue<PaginaLegal> = {
  es: {
    titulo: 'Política de privacidad',
    descripcion: 'Qué datos recoge la web de AlmaTech, para qué se usan, cuánto tiempo se guardan y cómo pedir que se corrijan o se borren.',
    resumen: [
      'Recogemos lo que nos escribes para contactarnos y el registro técnico básico de visitas del servidor.',
      'Usamos tus datos para responderte. No los vendemos ni te enviamos publicidad.',
      <Fragment key="correo">Puedes verlos, corregirlos o borrarlos con un correo a <Correo />.</Fragment>,
    ],
    secciones: [
      {
        id: 'controller',
        titulo: 'Quién es responsable de tus datos',
        contenido: (
          <>
            <p><Dato valor={DATOS_LEGALES.titular} pendiente="Pendiente: nombre legal" /> es responsable del tratamiento de los datos que nos facilitas en esta web.</p>
            <FichaTitular idioma="es" />
          </>
        ),
      },
      {
        id: 'data',
        titulo: 'Qué datos recogemos',
        contenido: (
          <>
            <p><strong>Los que escribes en el formulario.</strong> Son obligatorios tu nombre, tu correo y la descripción de la tarea. Son opcionales la empresa, el teléfono o WhatsApp y los programas que usas.</p>
            <p><strong>Los que nos envías por correo.</strong> Tu dirección y lo que cuentes en el mensaje.</p>
            <p><strong>Datos técnicos.</strong> El servidor que aloja la web registra cada visita por seguridad: dirección IP, fecha, página pedida y navegador.</p>
            {MIDE ? (
              <p><strong>Estadísticas de visitas.</strong> Usamos Umami para saber qué páginas se visitan. Registra la página, el sitio desde el que llegas, el navegador, el sistema, el tipo de dispositivo y la ubicación aproximada. No usa cookies y no guarda tu dirección IP en las estadísticas. Si tu navegador envía la señal «No rastrear», no se registra tu visita.</p>
            ) : (
              <p>No medimos las visitas ni usamos herramientas de analítica.</p>
            )}
            <p>No nos envíes contraseñas, datos bancarios, datos de salud ni información de tus clientes. Para el primer contacto no hacen falta.</p>
          </>
        ),
      },
      {
        id: 'purposes',
        titulo: 'Para qué los usamos',
        contenido: (
          <>
            <ul>
              <li>Responder a tu mensaje y entender lo que necesitas.</li>
              <li>Preparar una propuesta si nos la pides.</li>
              <li>Mantener la web segura y evitar abusos.</li>
              {MIDE && <li>Saber qué partes de la web resultan útiles.</li>}
            </ul>
            <p>No vendemos tus datos, no los usamos para publicidad y no tomamos decisiones automáticas sobre ti. Tampoco los usamos para entrenar modelos de inteligencia artificial.</p>
          </>
        ),
      },
      {
        id: 'consent',
        titulo: 'Con qué permiso los usamos',
        contenido: (
          <>
            <p>Con tu autorización. La das al marcar la casilla del formulario o al escribirnos por correo, y guardamos qué versión de esta política aceptaste. Puedes retirarla cuando quieras escribiendo a <Correo />. Eso no afecta a lo que hicimos antes de que la retiraras.</p>
            <p>Si llegamos a trabajar juntos, usaremos también los datos necesarios para cumplir el contrato y las obligaciones legales, como la facturación.</p>
          </>
        ),
      },
      {
        id: 'sharing',
        titulo: 'Con quién los compartimos',
        contenido: (
          <>
            <p>Solo con las empresas que nos prestan un servicio necesario: el alojamiento de la web, el correo y el sistema donde gestionamos las solicitudes{MIDE ? ', además de Umami para las estadísticas' : ''}. Pueden usarlos solo para prestarnos ese servicio.</p>
            <p>También los entregaremos si una autoridad nos lo exige conforme a la ley.</p>
            <p>Esos servicios pueden guardar los datos en un país distinto del tuyo, como Estados Unidos. Cuando la ley de tu país pida garantías para ese traslado, las aplicaremos.</p>
          </>
        ),
      },
      {
        id: 'retention',
        titulo: 'Cuánto tiempo los guardamos',
        contenido: (
          <>
            <p>Mientras dure la conversación y hasta <Dato valor={DATOS_LEGALES.conservacion.es} /> después del último mensaje. Luego los borramos.</p>
            <p>Si hay un contrato, los guardamos mientras esté vigente y durante el plazo que obligue la ley.</p>
          </>
        ),
      },
      {
        id: 'your-rights',
        titulo: 'Qué puedes pedirnos',
        contenido: (
          <>
            <p>Vivas donde vivas, puedes pedirnos:</p>
            <ul>
              <li>Saber qué datos tuyos tenemos y recibir una copia.</li>
              <li>Corregirlos o actualizarlos.</li>
              <li>Borrarlos.</li>
              <li>Oponerte a que los usemos o limitar para qué.</li>
              <li>Retirar tu autorización y pedir una prueba de ella.</li>
            </ul>
            <p>Escribe a <Correo /> y cuéntanos qué necesitas. Es gratis. Te responderemos en un máximo de <Dato valor={DATOS_LEGALES.plazo.es} />. Podemos pedirte un dato más para confirmar que eres tú.</p>
            <p>Si no quedas conforme con la respuesta, puedes reclamar ante la autoridad de protección de datos de tu país.</p>
          </>
        ),
      },
      {
        id: 'united-states',
        titulo: 'Si vives en Estados Unidos',
        contenido: (
          <>
            <p>Las categorías de datos que recoge esta web son identificadores (nombre, correo, teléfono e IP), información profesional (empresa y programas que usas) y lo que escribas en el mensaje{MIDE ? ', además de actividad en la web' : ''}.</p>
            <p>No vendemos esos datos ni los compartimos para mostrarte publicidad en otros sitios. Ejercer tus derechos no cambia el trato que recibes. Puedes hacerlo a través de otra persona si la autorizas por escrito.</p>
            <p>No te seguimos en otras webs, así que la señal «No rastrear» del navegador {MIDE ? 'solo hace que tu visita no entre en las estadísticas' : 'no cambia nada aquí'}.</p>
          </>
        ),
      },
      {
        id: 'minors',
        titulo: 'Menores de edad',
        contenido: (
          <>
            <p>Nuestros servicios son para empresas y profesionales. No recogemos a sabiendas datos de menores de 18 años. Si crees que tenemos alguno, escríbenos a <Correo /> y lo borraremos.</p>
          </>
        ),
      },
      {
        id: 'security',
        titulo: 'Cómo los protegemos',
        contenido: (
          <>
            <p>Limitamos el acceso a las personas que tienen que responderte. Ningún sistema es infalible: si un fallo de seguridad afectara a tus datos, te avisaríamos como exija la ley.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'Cambios en esta política',
        contenido: (
          <>
            <p>Si cambiamos algo, actualizaremos la fecha del principio. Si el cambio afecta a datos que ya nos diste, te lo diremos por correo antes de aplicarlo.</p>
          </>
        ),
      },
    ],
  },
  en: {
    titulo: 'Privacy policy',
    descripcion: 'What data the AlmaTech website collects, what it is used for, how long it is kept and how to ask for it to be corrected or deleted.',
    resumen: [
      'We collect what you write to contact us and the server’s basic technical log of visits.',
      'We use your data to reply to you. We don’t sell it or send you advertising.',
      <Fragment key="correo">You can see, correct or delete it by writing to <Correo />.</Fragment>,
    ],
    secciones: [
      {
        id: 'controller',
        titulo: 'Who is responsible for your data',
        contenido: (
          <>
            <p><Dato valor={DATOS_LEGALES.titular} pendiente="Pending: legal name" /> is responsible for processing the personal data you provide on this website.</p>
            <FichaTitular idioma="en" />
          </>
        ),
      },
      {
        id: 'data',
        titulo: 'What data we collect',
        contenido: (
          <>
            <p><strong>What you write in the form.</strong> Your name, your email address and the description of the task are required. Your company, phone or WhatsApp number and the software you use are optional.</p>
            <p><strong>What you send us by email.</strong> Your address and whatever you include in the message.</p>
            <p><strong>Technical data.</strong> The server that hosts the website logs every visit for security: IP address, date, page requested and browser.</p>
            {MIDE ? (
              <p><strong>Visit statistics.</strong> We use Umami to see which pages are visited. It records the page, the site you came from, the browser, the operating system, the type of device and the approximate location. It doesn’t use cookies and doesn’t store your IP address in the statistics. If your browser sends the “Do Not Track” signal, your visit is not recorded.</p>
            ) : (
              <p>We don’t measure visits or use analytics tools.</p>
            )}
            <p>Please don’t send us passwords, bank details, health data or information about your customers. None of it is needed for a first contact.</p>
          </>
        ),
      },
      {
        id: 'purposes',
        titulo: 'What we use it for',
        contenido: (
          <>
            <ul>
              <li>To reply to your message and understand what you need.</li>
              <li>To prepare a proposal if you ask for one.</li>
              <li>To keep the website secure and prevent abuse.</li>
              {MIDE && <li>To find out which parts of the website are useful.</li>}
            </ul>
            <p>We don’t sell your data, use it for advertising or make automated decisions about you. We don’t use it to train artificial intelligence models either.</p>
          </>
        ),
      },
      {
        id: 'consent',
        titulo: 'Our permission to use it',
        contenido: (
          <>
            <p>With your consent. You give it by checking the box on the form or by emailing us, and we record which version of this policy you accepted. You can withdraw it at any time by writing to <Correo />. That doesn’t affect what we did before you withdrew it.</p>
            <p>If we end up working together, we will also use the data needed to fulfill the contract and meet legal obligations, such as invoicing.</p>
          </>
        ),
      },
      {
        id: 'sharing',
        titulo: 'Who we share it with',
        contenido: (
          <>
            <p>Only with the companies that provide a service we need: website hosting, email and the system where we manage requests{MIDE ? ', as well as Umami for statistics' : ''}. They may use it only to provide that service to us.</p>
            <p>We will also hand it over if an authority requires us to under the law.</p>
            <p>Those services may store the data in a country other than yours, such as the United States. Where the law of your country requires safeguards for that transfer, we will apply them.</p>
          </>
        ),
      },
      {
        id: 'retention',
        titulo: 'How long we keep it',
        contenido: (
          <>
            <p>For as long as the conversation lasts and up to <Dato valor={DATOS_LEGALES.conservacion.en} /> after the last message. Then we delete it.</p>
            <p>If there is a contract, we keep it while the contract is in force and for the period the law requires.</p>
          </>
        ),
      },
      {
        id: 'your-rights',
        titulo: 'What you can ask of us',
        contenido: (
          <>
            <p>Wherever you live, you can ask us to:</p>
            <ul>
              <li>Tell you what data we hold about you and give you a copy.</li>
              <li>Correct or update it.</li>
              <li>Delete it.</li>
              <li>Stop using it, or limit what we use it for.</li>
              <li>Withdraw your consent and send you proof of it.</li>
            </ul>
            <p>Write to <Correo /> and tell us what you need. It’s free. We will reply within <Dato valor={DATOS_LEGALES.plazo.en} />. We may ask for one more detail to confirm it’s you.</p>
            <p>If you aren’t satisfied with the reply, you can complain to the data protection authority in your country.</p>
          </>
        ),
      },
      {
        id: 'united-states',
        titulo: 'If you live in the United States',
        contenido: (
          <>
            <p>The categories of data this website collects are identifiers (name, email, phone and IP address), professional information (company and software you use) and whatever you write in the message{MIDE ? ', as well as activity on the website' : ''}.</p>
            <p>We don’t sell that data or share it to show you advertising on other sites. Exercising your rights doesn’t change how we treat you. You can do it through another person if you authorize them in writing.</p>
            <p>We don’t track you on other websites, so your browser’s “Do Not Track” signal {MIDE ? 'only keeps your visit out of the statistics' : 'changes nothing here'}.</p>
          </>
        ),
      },
      {
        id: 'minors',
        titulo: 'Minors',
        contenido: (
          <>
            <p>Our services are for businesses and professionals. We don’t knowingly collect data from anyone under 18. If you think we have some, write to us at <Correo /> and we will delete it.</p>
          </>
        ),
      },
      {
        id: 'security',
        titulo: 'How we protect it',
        contenido: (
          <>
            <p>We limit access to the people who need to reply to you. No system is infallible: if a security breach affected your data, we would notify you as the law requires.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'Changes to this policy',
        contenido: (
          <>
            <p>If we change something, we will update the date at the top. If the change affects data you already gave us, we will tell you by email before applying it.</p>
          </>
        ),
      },
    ],
  },
};
