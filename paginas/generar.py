"""Genera todas las páginas de la web dentro de dist/, en inglés y en español, además de robots.txt y sitemap.xml.

Uso: python paginas/generar.py

No edites a mano las páginas de dist: se sobrescriben. Los textos se escriben en español en estos archivos:
  portada.html    la portada
  servicios.py    las páginas de servicio
  sistemas.html   los sistemas que enseñan esas páginas
  generar.py      los textos legales, el menú y el pie
Su traducción está en ingles.txt. Si falta alguna, este programa se para y la pide.
Lo que esté vacío en DATOS sale resaltado como pendiente, y esa página pide a los buscadores que no la indexen.
"""
from datetime import date
from html import escape
from pathlib import Path
import json
import re

from idiomas import FALTAN, INGLES, WEB, direccion, textos_de_scripts, version
from servicios import SERVICIOS

DATOS = {
    'titular': '',          # Nombre legal de la empresa o de la persona responsable
    'identificacion': '',   # Número fiscal o de registro
    'domicilio': '',        # Dirección completa
    'ley': '',              # País o estado cuyas leyes se aplican, por ejemplo: «las leyes de México»
    'ley_en': '',           # Lo mismo en inglés: «the laws of Mexico»
    'correo': 'almatech@tecalmates.com',
    'conservacion': '12 meses',       # Cuánto se guardan los mensajes que no acaban en proyecto
    'plazo': '10 días hábiles',       # En cuánto se responde a quien ejerce sus derechos
    'conservacion_en': '12 months',
    'plazo_en': '10 business days',
    'fecha': date(2026, 12, 20),      # Fecha de la versión. Cámbiala cuando cambie un texto
}
# Analítica sin cookies (Umami Cloud). Vacío = no se carga nada y las páginas dicen que no se miden visitas.
# Al poner el identificador de la web se añade el script y cambian solos los textos de privacidad y cookies.
ANALITICA_ID = ''

AQUI = Path(__file__).resolve().parent
DIST = AQUI.parent / 'dist'
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
FECHA = DATOS['fecha']
FECHA_TEXTO = f'{FECHA.day} de {MESES[FECHA.month - 1]} de {FECHA.year}'
MESES_EN = 'January February March April May June July August September October November December'.split()
CORREO = f'<a href="mailto:{DATOS["correo"]}">{DATOS["correo"]}</a>'
MIDE = bool(ANALITICA_ID)
ETIQUETA = (
    f'<script defer src="https://cloud.umami.is/script.js" data-website-id="{escape(ANALITICA_ID)}" '
    'data-domains="tecalmates.com,www.tecalmates.com" data-do-not-track="true" data-exclude-search="true"></script>'
) if MIDE else ''


# Los datos legales no están en ingles.txt: los nombres propios quedan igual y el resto tiene su versión arriba.
INGLES[FECHA_TEXTO] = f'{MESES_EN[FECHA.month - 1]} {FECHA.day}, {FECHA.year}'
INGLES[DATOS['correo']] = DATOS['correo']
for clave in ('titular', 'identificacion', 'domicilio', 'ley', 'conservacion', 'plazo'):
    if DATOS[clave]:
        INGLES[' '.join(escape(DATOS[clave]).split())] = escape(DATOS.get(f'{clave}_en', DATOS[clave]))
assert bool(DATOS['ley']) == bool(DATOS['ley_en']), 'La ley aplicable va en los dos idiomas: ley y ley_en'


def dato(clave, nombre=''):
    return f'<span>{escape(DATOS[clave])}</span>' if DATOS[clave] else f'<mark class="pendiente">Pendiente: {nombre}</mark>'


TITULAR = f'''
<dl class="ficha">
  <div><dt>Nombre comercial</dt><dd>Almates</dd></div>
  <div><dt>Titular</dt><dd>{dato('titular', 'nombre legal')}</dd></div>
  <div><dt>Identificación</dt><dd>{dato('identificacion', 'número fiscal o de registro')}</dd></div>
  <div><dt>Dirección</dt><dd>{dato('domicilio', 'dirección')}</dd></div>
  <div><dt>Correo</dt><dd>{CORREO}</dd></div>
</dl>'''

# ---------------------------------------------------------------- Privacidad
PRIVACIDAD = dict(
    archivo='privacidad.html',
    titulo='Política de privacidad',
    descripcion='Qué datos recoge la web de Almates, para qué se usan, cuánto tiempo se guardan y cómo pedir que se corrijan o se borren.',
    resumen=[
        'Recogemos lo que nos escribes para contactarnos y el registro técnico básico de visitas del servidor.',
        'Usamos tus datos para responderte. No los vendemos ni te enviamos publicidad.',
        f'Puedes verlos, corregirlos o borrarlos con un correo a {CORREO}.',
    ],
    secciones=[
        ('responsable', 'Quién es responsable de tus datos', f'''
<p>El responsable de los datos que nos das en esta web es:</p>{TITULAR}'''),
        ('datos', 'Qué datos recogemos', f'''
<p><strong>Los que escribes en el formulario.</strong> Son obligatorios tu nombre, tu correo y la descripción de la tarea. Son opcionales la empresa, el teléfono o WhatsApp y los programas que usas.</p>
<p><strong>Los que nos envías por correo.</strong> Tu dirección y lo que cuentes en el mensaje.</p>
<p><strong>Datos técnicos.</strong> El servidor que aloja la web registra cada visita por seguridad: dirección IP, fecha, página pedida y navegador.</p>
''' + ('''<p><strong>Estadísticas de visitas.</strong> Usamos Umami para saber qué páginas se visitan. Registra la página, el sitio desde el que llegas, el navegador, el sistema, el tipo de dispositivo y la ubicación aproximada. No usa cookies y no guarda tu dirección IP en las estadísticas. Si tu navegador envía la señal «No rastrear», no se registra tu visita.</p>
''' if MIDE else '''<p>No medimos las visitas ni usamos herramientas de analítica.</p>
''') + '''<p>No nos envíes contraseñas, datos bancarios, datos de salud ni información de tus clientes. Para el primer contacto no hacen falta.</p>'''),
        ('usos', 'Para qué los usamos', '''
<ul>
  <li>Responder a tu mensaje y entender lo que necesitas.</li>
  <li>Preparar una propuesta si nos la pides.</li>
  <li>Mantener la web segura y evitar abusos.</li>
''' + ('''  <li>Saber qué partes de la web resultan útiles.</li>
''' if MIDE else '') + '''</ul>
<p>No vendemos tus datos, no los usamos para publicidad y no tomamos decisiones automáticas sobre ti. Tampoco los usamos para entrenar modelos de inteligencia artificial.</p>'''),
        ('permiso', 'Con qué permiso los usamos', f'''
<p>Con tu autorización. La das al marcar la casilla del formulario o al escribirnos por correo, y guardamos qué versión de esta política aceptaste. Puedes retirarla cuando quieras escribiendo a {CORREO}. Eso no afecta a lo que hicimos antes de que la retiraras.</p>
<p>Si llegamos a trabajar juntos, usaremos también los datos necesarios para cumplir el contrato y las obligaciones legales, como la facturación.</p>'''),
        ('terceros', 'Con quién los compartimos', '''
<p>Solo con las empresas que nos prestan un servicio necesario: el alojamiento de la web, el correo y el sistema donde gestionamos las solicitudes''' + (', además de Umami para las estadísticas' if MIDE else '') + '''. Pueden usarlos solo para prestarnos ese servicio.</p>
<p>También los entregaremos si una autoridad nos lo exige conforme a la ley.</p>
<p>Esos servicios pueden guardar los datos en un país distinto del tuyo, como Estados Unidos. Cuando la ley de tu país pida garantías para ese traslado, las aplicaremos.</p>'''),
        ('tiempo', 'Cuánto tiempo los guardamos', f'''
<p>Mientras dure la conversación y hasta {dato('conservacion')} después del último mensaje. Luego los borramos.</p>
<p>Si hay un contrato, los guardamos mientras esté vigente y durante el plazo que obligue la ley.</p>'''),
        ('derechos', 'Qué puedes pedirnos', f'''
<p>Vivas donde vivas, puedes pedirnos:</p>
<ul>
  <li>Saber qué datos tuyos tenemos y recibir una copia.</li>
  <li>Corregirlos o actualizarlos.</li>
  <li>Borrarlos.</li>
  <li>Oponerte a que los usemos o limitar para qué.</li>
  <li>Retirar tu autorización y pedir una prueba de ella.</li>
</ul>
<p>Escribe a {CORREO} y cuéntanos qué necesitas. Es gratis. Te responderemos en un máximo de {dato('plazo')}. Podemos pedirte un dato más para confirmar que eres tú.</p>
<p>Si no quedas conforme con la respuesta, puedes reclamar ante la autoridad de protección de datos de tu país.</p>'''),
        ('estados-unidos', 'Si vives en Estados Unidos', '''
<p>Las categorías de datos que recoge esta web son identificadores (nombre, correo, teléfono e IP), información profesional (empresa y programas que usas) y lo que escribas en el mensaje''' + (', además de actividad en la web' if MIDE else '') + '''.</p>
<p>No vendemos esos datos ni los compartimos para mostrarte publicidad en otros sitios. Ejercer tus derechos no cambia el trato que recibes. Puedes hacerlo a través de otra persona si la autorizas por escrito.</p>
<p>No te seguimos en otras webs, así que la señal «No rastrear» del navegador ''' + ('solo hace que tu visita no entre en las estadísticas' if MIDE else 'no cambia nada aquí') + '''.</p>'''),
        ('menores', 'Menores de edad', f'''
<p>Nuestros servicios son para empresas y profesionales. No recogemos a sabiendas datos de menores de 18 años. Si crees que tenemos alguno, escríbenos a {CORREO} y lo borraremos.</p>'''),
        ('seguridad', 'Cómo los protegemos', '''
<p>Limitamos el acceso a las personas que tienen que responderte. Ningún sistema es infalible: si un fallo de seguridad afectara a tus datos, te avisaríamos como exija la ley.</p>'''),
        ('cambios', 'Cambios en esta política', '''
<p>Si cambiamos algo, actualizaremos la fecha del principio. Si el cambio afecta a datos que ya nos diste, te lo diremos por correo antes de aplicarlo.</p>'''),
    ],
)

# ---------------------------------------------------------------- Cookies
COOKIES = dict(
    archivo='cookies.html',
    titulo='Política de cookies',
    descripcion='La web de Almates no usa cookies. Explicamos qué significa, cómo lo comprobamos y qué pasaría si eso cambiara.',
    resumen=[
        'Esta web no usa cookies, ni propias ni de terceros.',
        'Por eso no ves un aviso que tengas que aceptar.',
        'Si algún día las usáramos, te pediríamos permiso antes.',
    ],
    secciones=[
        ('que-son', 'Qué es una cookie', '''
<p>Es un archivo pequeño que una web guarda en tu navegador para reconocerlo después. Algunas son necesarias, como la que recuerda un carrito de compra. Otras sirven para medir visitas o mostrar publicidad.</p>'''),
        ('usamos', 'Qué usa esta web', '''
<div class="tabla"><table>
  <thead><tr><th>Tipo</th><th>¿Lo usamos?</th><th>Detalle</th></tr></thead>
  <tbody>
    <tr><td>Cookies necesarias</td><td>No</td><td>La web funciona sin ellas.</td></tr>
    <tr><td>Cookies de analítica</td><td>No</td><td>''' + ('Medimos las visitas con Umami, que no guarda cookies.' if MIDE else 'No medimos las visitas.') + '''</td></tr>
    <tr><td>Cookies de publicidad</td><td>No</td><td>No hay anuncios ni píxeles de redes sociales.</td></tr>
    <tr><td>Almacenamiento del navegador</td><td>No</td><td>''' + ('Umami solo comprueba si pediste no ser contado. No escribe nada.' if MIDE else 'No guardamos nada en tu dispositivo.') + '''</td></tr>
  </tbody>
</table></div>
<p>''' + ('Las tipografías y las imágenes están en nuestra propia web. El único archivo que se pide a otro servicio es el de Umami.' if MIDE else 'Las tipografías, las imágenes y los programas que usa la página están en nuestra propia web. No se piden a otros servicios.') + '''</p>
<p>La demo tampoco guarda nada. Al recargar la página vuelve a empezar.</p>'''),
        ('comprobar', 'Cómo comprobarlo o borrarlas', '''
<p>En la configuración de tu navegador puedes ver, borrar y bloquear las cookies de cualquier web. Busca el apartado de privacidad. Si las bloqueas todas, esta web seguirá funcionando igual.</p>'''),
        ('cambios', 'Si esto cambia', f'''
<p>Antes de usar una cookie que no sea necesaria, te pediremos permiso con un aviso en el que rechazar sea tan fácil como aceptar. También actualizaremos esta página y su fecha.</p>
<p>Para cualquier duda, escribe a {CORREO}. Lo que hacemos con los datos del formulario está en la <a href="privacidad.html">política de privacidad</a>.</p>'''),
    ],
)

# ---------------------------------------------------------------- Términos
TERMINOS = dict(
    archivo='terminos.html',
    titulo='Términos de uso',
    descripcion='Condiciones de uso de la web de Almates: qué es la demo, qué valor tiene la información y qué puedes hacer con el contenido.',
    resumen=[
        'La web informa sobre nuestros servicios. No es un contrato ni una oferta cerrada.',
        'La demo usa datos inventados.',
        'Cada proyecto se acuerda aparte, por escrito.',
    ],
    secciones=[
        ('titular', 'Quién está detrás de esta web', f'''
<p>Estos términos regulan el uso de tecalmates.com. Al usar la web, los aceptas.</p>{TITULAR}'''),
        ('informacion', 'Qué valor tiene la información', '''
<p>Explicamos qué hacemos y cómo trabajamos. Procuramos que todo sea correcto y esté al día, pero nada de lo que aparece aquí es una oferta cerrada ni asesoramiento para tu caso concreto.</p>
<p>El alcance, el precio, los plazos, la propiedad del código y el soporte de cada proyecto se acuerdan en un contrato aparte. Si ese contrato y esta página dicen cosas distintas, vale el contrato.</p>'''),
        ('demo', 'La demo y los proyectos', '''
<p>La demo es una simulación. Las empresas, personas, pedidos y precios que aparecen son inventados, y no se envía ningún correo ni se usa un modelo de inteligencia artificial real.</p>
<p>Los proyectos se describen por tipo de sistema y sin nombrar a los clientes, por confidencialidad. Sus pantallas están recreadas con datos de ejemplo. Lo que conseguimos en un proyecto no garantiza el mismo resultado en otro.</p>'''),
        ('uso', 'Qué puedes hacer', '''
<p>Puedes visitar la web, probar la demo, enlazarla y compartirla. No puedes:</p>
<ul>
  <li>Intentar entrar en zonas o sistemas sin permiso, o hacer que la web deje de funcionar.</li>
  <li>Usar el formulario para enviar publicidad, contenido ilegal o datos de otra persona sin su permiso.</li>
  <li>Hacerte pasar por Almates o dar a entender que trabajas con nosotros si no es así.</li>
</ul>'''),
        ('propiedad', 'De quién es el contenido', '''
<p>Los textos, el diseño, el logotipo y el código propio de esta web pertenecen a Almates. Puedes citar fragmentos con un enlace a la página. Para cualquier otro uso, pídenos permiso.</p>
<p>Los nombres y logotipos de tecnologías, como React, Python o Gmail, son marcas de sus propietarios. Los mostramos para indicar con qué trabajamos. No significa que esas empresas nos patrocinen o avalen. Las tipografías, los iconos y la librería de animación de terceros conservan sus propias licencias.</p>'''),
        ('mensajes', 'Lo que nos envías', '''
<p>Lo que nos cuentas sigue siendo tuyo. Lo usamos para responderte, como explica la <a href="privacidad.html">política de privacidad</a>.</p>
<p>Enviar el formulario no crea un contrato ni un acuerdo de confidencialidad. Si necesitas contarnos algo reservado, dínoslo antes y firmamos uno.</p>'''),
        ('responsabilidad', 'Hasta dónde respondemos', '''
<p>Cuidamos la web, pero no podemos garantizar que esté siempre disponible ni libre de errores. En la medida en que lo permita la ley, no respondemos de los daños causados por usar esta web o por decisiones tomadas solo con la información que contiene.</p>
<p>Nada de esto limita los derechos que la ley te da y a los que no se puede renunciar.</p>'''),
        ('ley', 'Qué ley se aplica', f'''
<p>Estos términos se rigen por {dato('ley', 'ley aplicable')}. Si surge un problema, escríbenos primero a {CORREO}: lo normal es que podamos resolverlo hablando. Si la ley de tu país te permite reclamar allí, conservas ese derecho.</p>'''),
        ('cambios', 'Cambios en estos términos', '''
<p>Podemos actualizarlos. La fecha del principio indica la versión vigente.</p>'''),
    ],
)

PAGINAS = [PRIVACIDAD, COOKIES, TERMINOS]


def cabeza(titulo, descripcion, ruta, indexable, raiz='', estilo='legal.css', mas=''):
    extra = f'<link rel="canonical" href="{WEB}/{ruta}" />' if indexable else '<meta name="robots" content="noindex" />'
    analitica = f'\n    {ETIQUETA}' if MIDE else ''
    return f'''<!doctype html>
<!-- Generado con paginas/generar.py. No editar a mano. -->
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>{titulo} | Almates</title>
    <meta name="description" content="{descripcion}" />
    {extra}
    <meta name="theme-color" content="#0b1d39" />
    <link rel="icon" type="image/svg+xml" href="{raiz}assets/favicon.svg" />
    <link rel="icon" href="{raiz}assets/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="{raiz}assets/icono-180.png" />
    <link rel="preload" as="font" type="font/woff2" href="{raiz}tipografias/Manrope.woff2" crossorigin />
    <link rel="stylesheet" href="{raiz}assets/almates.css" />
    <link rel="stylesheet" href="{raiz}styles.css" />
    <link rel="stylesheet" href="{raiz}{estilo}" />
    <script src="{raiz}menu.js" defer></script>{mas}{analitica}
  </head>
  <body class="pagina">
    <a class="skip" href="#contenido">Saltar al contenido</a>
    <header class="mast">
      <div class="frame mast-inner">
        <a class="brand" href="{raiz or './'}" aria-label="Almates, inicio"><img src="{raiz}assets/almates.svg" width="162" height="30" alt="" /></a>
        {menu(ruta, raiz)}
        <a class="nav-contact" href="{raiz or './'}#contact">Contacto</a>
      </div>
    </header>
'''


def servicios(actual='', raiz=''):
    return ''.join(
        f'<a href="{raiz}{x["archivo"]}"' + (' aria-current="page"' if x['archivo'] == actual else '') + f'>{x["enlace"]}</a>'
        for x in SERVICIOS)


def sistemas(raiz=''):
    """Enlaces a cada sistema, dentro de la página de servicio que lo explica."""
    return ''.join(
        f'<a href="{raiz}{next(x["archivo"] for x in SERVICIOS if ide in x["casos"])}#{ide}">{nombre}</a>'
        for ide, nombre in re.findall(r'<article id="([^"]+)">\s*<h3>(.*?)</h3>', SISTEMAS))


def menu(actual='', raiz=''):
    """Botón del móvil y navegación. En la portada, «raiz» es «#» y los apartados van sin ruta."""
    portada = raiz == '#'
    inicio = '' if portada else (raiz or './')
    ruta = '' if portada else raiz
    columnas = (
        ('Servicios', servicios(actual, ruta) + f'<a href="{inicio}#support">Soporte y mantenimiento</a>'),
        ('Sistemas', sistemas(ruta)),
        ('Conócenos', f'<a href="{inicio}#process">Cómo trabajamos</a><a href="{inicio}#technologies">Tecnologías</a>'
                      f'<a href="{inicio}#faq">Preguntas frecuentes</a>'),
    )
    panel = ''.join(
        f'\n                <div role="group" aria-labelledby="menu-{n}"><p id="menu-{n}">{titulo}</p>{enlaces}</div>'
        for n, (titulo, enlaces) in enumerate(columnas, 1))
    dentro = any(x['archivo'] == actual for x in SERVICIOS)
    return f'''<button class="menu-button" type="button" aria-label="Abrir menú" aria-controls="navigation" aria-expanded="false" hidden><span></span><span></span></button>
        <nav aria-label="Principal" id="navigation">
          <a href="{inicio}#demo"{' class="nav-demo" hidden' if portada else ''}>Demo</a>
          <div class="nav-grupo">
            <button class="nav-boton" type="button" data-seccion="#services" aria-expanded="false" aria-controls="menu-servicios"{' aria-current="true"' if dentro else ''}>Servicios<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg></button>
            <div class="desplegable" id="menu-servicios">
              <div class="frame desplegable-columnas">{panel}
              </div>
            </div>
          </div>
          <a href="{inicio}#use-cases">Usos</a>
          <a href="{inicio}#projects">Proyectos</a>
          <a href="{inicio}#process">Proceso</a>
          {{{{idioma-menu}}}}
        </nav>'''


def legales(actual='', raiz=''):
    return ''.join(
        f'<a href="{raiz}{p["archivo"]}"' + (' aria-current="page"' if p['archivo'] == actual else '') + f'>{p["titulo"]}</a>'
        for p in PAGINAS)


def pie(actual='', raiz=''):
    """Pie de todas las páginas. En la portada, «raiz» es «#» y los apartados van sin ruta."""
    portada = raiz == '#'
    inicio = '' if portada else (raiz or './')
    ruta = '' if portada else raiz
    tipo = next((f'?type={x["tipo"]}' for x in SERVICIOS if x['archivo'] == actual), '')
    columnas = (
        ('Servicios', servicios(actual, ruta) + f'<a href="{inicio}#support">Soporte y mantenimiento</a>'),
        ('Sistemas', sistemas(ruta)),
        ('Empresa', ''.join(f'<a href="{inicio}#{ide}">{texto}</a>' for ide, texto in (
            ('process', 'Cómo trabajamos'), ('use-cases', 'Casos de uso'), ('projects', 'Proyectos'),
            ('technologies', 'Tecnologías'), ('faq', 'Preguntas frecuentes')))),
        ('Legal', legales(actual, ruta)),
    )
    grupos = ''.join(
        f'\n          <div role="group" aria-labelledby="pie-{n}"><p id="pie-{n}">{titulo}</p>{enlaces}</div>'
        for n, (titulo, enlaces) in enumerate(columnas, 1))
    return f'''<footer>
      <div class="frame foot">
        <div class="foot-marca">
          <a class="foot-logo" href="{inicio or '#home'}" aria-label="Almates, volver al inicio"><img src="{ruta}assets/almates.svg" width="152" height="28" alt="" /></a>
          <p>Un solo equipo, de la interfaz a los datos.</p>
          <a class="foot-boton" href="{inicio}{tipo}#contact">Cuéntanos tu proyecto</a>
          <a class="foot-correo" href="mailto:{DATOS['correo']}">{DATOS['correo']}</a>
        </div>
        <nav class="foot-columnas" aria-label="Pie de página">{grupos}
        </nav>
        <div class="foot-final">
          <span>© {FECHA.year} Almates</span>
          <span>Trabajamos en remoto con Latinoamérica y Estados Unidos</span>
          {{{{idioma-pie}}}}
        </div>
      </div>
    </footer>'''


FIN = '\n  </body>\n</html>\n'


def escribir(nombre, texto):
    (DIST / nombre).write_text(texto, 'utf8', newline='\n')


PUBLICAR = {}


def publicar(archivo, html):
    """Guarda una página en español. Al final se escriben todas en los dos idiomas."""
    PUBLICAR[archivo] = html


# ---------------------------------------------------------------- Servicios
INDICE = (AQUI / 'portada.html').read_text('utf8')
SISTEMAS = (AQUI / 'sistemas.html').read_text('utf8')
SIMBOLOS = re.search(r'<svg width="0" height="0" class="sprite".*?</svg>\s*(?=\n)', INDICE, re.S)[0]
FLECHA = '<svg class="i" aria-hidden="true"><use href="#i-derecha" /></svg>'


def caso(ide):
    """Las piezas de un sistema, tal como están en sistemas.html."""
    trozo = re.search(rf'<article id="{ide}">(.*?)</article>', SISTEMAS, re.S)[1]
    return dict(
        id=ide,
        titulo=re.search(r'<h3>(.*?)</h3>', trozo, re.S)[1],
        resumen=re.search(r'<p>(.*?)</p>', trozo, re.S)[1],
        plano=trozo[trozo.index('<div class="caso-plano'):trozo.index('<ol class="caso-flujo">')].strip(),
        flujo=re.search(r'<ol class="caso-flujo">.*?</ol>', trozo, re.S)[0],
        claves=re.search(r'<dl class="caso-claves">.*?</dl>', trozo, re.S)[0],
        tecnologias=re.search(r'<ul aria-label="Tecnologías">.*?</ul>', trozo, re.S)[0],
    )


def tarjetas():
    """Tarjetas de la portada: un trozo de pantalla y el enlace a la página del servicio."""
    return ''.join(f'''
            <a class="sistema sistema-{x['tipo']}" href="{x['archivo']}">
              <h3>{x['enlace']}</h3>
              <p>{x['tarjeta']}</p>
              {FLECHA}
              <div class="sistema-pantalla" aria-hidden="true">{re.sub(r'^<div[^>]*>|</div>$', '', caso(x['pantalla'])['plano'])}</div>
            </a>''' for x in SERVICIOS) + '\n          '


def pagina_servicio(x):
    contacto = f'./?type={x["tipo"]}#contact'
    url = f'{WEB}/{x["archivo"]}'
    datos = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'Service', '@id': url + '#servicio', 'name': x['enlace'], 'serviceType': x['servicio'],
         'description': x['descripcion'], 'url': url, 'areaServed': ['Latinoamérica', 'Estados Unidos'],
         'provider': {'@type': 'Organization', '@id': WEB + '/#empresa', 'name': 'Almates', 'url': WEB + '/'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': WEB + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': x['enlace'], 'item': url}]},
    ]}
    mas = f'''
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Almates" />
    <meta property="og:locale" content="es_LA" />
    <meta property="og:title" content="{x['titulo']}" />
    <meta property="og:description" content="{x['descripcion']}" />
    <meta property="og:url" content="{url}" />
    <meta property="og:image" content="{WEB}/assets/tarjeta-social.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{json.dumps(datos, ensure_ascii=False)}</script>
    <script src="servicio.js" defer></script>
    <script src="aurora.js" defer></script>'''
    titulos, *filas = x['tabla']
    senales = ''.join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in x['senales'])
    ofrece = ''.join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in x['ofrece'])
    primera = f'<th scope="col">{titulos[0]}</th>' if titulos[0] else '<td></td>'
    tabla = (f'<thead><tr>{primera}' + ''.join(f'<th scope="col">{t}</th>' for t in titulos[1:]) + '</tr></thead><tbody>'
             + ''.join(f'<tr><th scope="row">{f[0]}</th>'
                       + ''.join(f'<td data-titulo="{titulos[i]}">{c}</td>' for i, c in enumerate(f[1:], 1)) + '</tr>' for f in filas)
             + '</tbody>')
    casos = ''.join(f'''<article id="{c['id']}">
              <div class="relacionado-texto"><h3>{c['titulo']}</h3><p>{c['resumen']}</p></div>
              {c['flujo']}
              <details><summary>Cómo lo resolvimos</summary>{c['claves']}{c['tecnologias']}</details>
            </article>''' for c in map(caso, x['casos']))
    preguntas = ''.join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><p>{a}</p></details>'
                        for i, (q, a) in enumerate(x['preguntas']))
    otros = ''.join(f'<a href="{o["archivo"]}">{o["enlace"]} {FLECHA}</a>' for o in SERVICIOS if o is not x)
    return cabeza(x['titulo'], x['descripcion'], x['archivo'], True, estilo='servicio.css', mas=mas) + f'''
    {SIMBOLOS}
    <main id="contenido">
      <section class="entrada">
        <div class="aurora" aria-hidden="true"><canvas></canvas></div>
        <div class="frame">
          <nav class="migas" aria-label="Ruta"><a href="./">Inicio</a><span aria-hidden="true">/</span><span aria-current="page">{x['enlace']}</span></nav>
          <div class="entrada-texto">
            <h1>{x['h1']}</h1>
            <div><p>{x['lead']}</p>
              <a class="at-button" href="{contacto}">Cuéntanos tu proyecto {FLECHA}</a></div>
          </div>
          {caso(x['pantalla'])['plano']}
        </div>
      </section>

      <section class="senales">
        <div class="frame senales-rejilla">
          <h2>{x['senales_titulo']}</h2>
          <ul>{senales}</ul>
        </div>
      </section>

      <section class="ofrece">
        <div class="frame">
          <h2>{x['ofrece_titulo']}</h2>
          <ul>{ofrece}</ul>
        </div>
      </section>

      <section class="comparar">
        <div class="frame">
          <div class="comparar-cabeza"><h2>{x['tabla_titulo']}</h2><p>{x['tabla_texto']}</p></div>
          <table>{tabla}</table>
        </div>
      </section>

      <section class="relacionados">
        <div class="frame">
          <h2>Proyectos en los que ya lo hemos hecho.</h2>
          <div>{casos}</div>
        </div>
      </section>

      <section class="preguntas">
        <div class="frame preguntas-rejilla">
          <h2>Preguntas frecuentes.</h2>
          <div>{preguntas}</div>
        </div>
      </section>

      <section class="cierre">
        <div class="frame">
          <h2>{x['cierre']}</h2>
          <a class="at-button" href="{contacto}">Cuéntanos tu proyecto {FLECHA}</a>
          <p>También puede interesarte</p>
          <div>{otros}</div>
        </div>
      </section>
    </main>
    ''' + pie(x['archivo']) + FIN


indexables = ['index.html'] + [x['archivo'] for x in SERVICIOS]
for x in SERVICIOS:
    publicar(x['archivo'], pagina_servicio(x))
for p in PAGINAS:
    cuerpo = ''.join(f'<section id="{i}"><h2>{t}</h2>{c}\n</section>\n' for i, t, c in p['secciones'])
    completa = 'class="pendiente"' not in cuerpo
    if completa:
        indexables.append(p['archivo'])
    indice = ''.join(f'<li><a href="#{i}">{t}</a></li>' for i, t, _ in p['secciones'])
    resumen = ''.join(f'<li>{x}</li>' for x in p['resumen'])
    publicar(p['archivo'], cabeza(p['titulo'], p['descripcion'], p['archivo'], completa) + f'''
    <main id="contenido" class="frame legal">
      <header class="legal-cabeza">
        <h1>{p['titulo']}</h1>
        <p>Versión del <time datetime="{FECHA.isoformat()}">{FECHA_TEXTO}</time></p>
      </header>
      <nav class="legal-indice" aria-label="En esta página"><ol>{indice}</ol></nav>
      <div class="legal-texto">
        <aside class="legal-resumen" aria-labelledby="resumen"><h2 id="resumen">En resumen</h2><ul>{resumen}</ul></aside>
{cuerpo}      </div>
    </main>
    ''' + pie(p['archivo']) + FIN)

publicar('404.html', cabeza('Página no encontrada', 'Esta página no existe en la web de Almates.', '404.html', False, '/') + '''
    <main id="contenido" class="frame perdida">
      <h1>Esta página no existe.</h1>
      <p>Puede que el enlace esté mal escrito o que la hayamos movido.</p>
      <a class="at-button" href="/">Volver al inicio</a>
    </main>
    ''' + pie(raiz='/') + FIN)

# Portada: los huecos {{…}} se rellenan con lo que comparten todas las páginas.
portada = INDICE
for hueco, valor in (('analitica', ETIQUETA), ('menu', menu(raiz='#')), ('tarjetas', tarjetas()), ('pie', pie(raiz='#')), ('fecha', FECHA.isoformat())):
    assert portada.count(f'{{{{{hueco}}}}}') == 1, hueco
    portada = portada.replace(f'{{{{{hueco}}}}}', valor)
publicar('index.html', portada)

# Los dos idiomas. La 404 va solo en inglés, porque el alojamiento enseña una sola.
salida = {}
for archivo, html in PUBLICAR.items():
    salida[direccion(archivo, 'en') or 'index.html'] = version(html, archivo, 'en')
    if archivo != '404.html':
        salida[f'es/{archivo}'] = version(html, archivo, 'es')
salida['en.js'] = textos_de_scripts(DIST)
if FALTAN:
    raise SystemExit('No se ha generado nada. Faltan estas traducciones en paginas/ingles.txt:\n\n'
                     + '\n'.join(f'{texto}\n    ({donde})' for texto, donde in FALTAN.items()))

(DIST / 'es').mkdir(exist_ok=True)
for nombre, texto in salida.items():
    escribir(nombre, texto)
escribir('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {WEB}/sitemap.xml\n')
escribir('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
         'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
         + ''.join(f'  <url><loc>{WEB}/{direccion(r, idioma)}</loc><lastmod>{FECHA.isoformat()}</lastmod>'
                   + ''.join(f'<xhtml:link rel="alternate" hreflang="{codigo}" href="{WEB}/{direccion(r, cual)}"/>'
                             for codigo, cual in (('en', 'en'), ('es', 'es'), ('x-default', 'en')))
                   + '</url>\n' for r in indexables for idioma in ('en', 'es')) + '</urlset>\n')

faltan = [k for k in ('titular', 'identificacion', 'domicilio', 'ley') if not DATOS[k]]
print(f'{len(salida) - 1} páginas generadas en inglés y español.', 'Analítica activa.' if MIDE else 'Analítica apagada.')
print('FALTA ANTES DE PUBLICAR: ' + ', '.join(faltan) if faltan else 'Datos legales completos.')
