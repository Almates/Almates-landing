"""Publica cada página en los dos idiomas. Lo usa generar.py.

Todo se escribe en español. La versión en inglés se obtiene cambiando cada texto por su pareja de ingles.txt.
Si falta alguna, generar.py se para y dice cuáles, así que las dos versiones siempre tienen el mismo contenido.

El inglés es el idioma principal y ocupa la raíz de la web. El español está en /es/.
"""
from pathlib import Path
import json
import re

AQUI = Path(__file__).resolve().parent
WEB = 'https://tecalmates.com'

# Nombre de cada página en español y en inglés. index.html y cookies.html se llaman igual.
ARCHIVOS = {
    'software-a-medida.html': 'custom-software.html',
    'integracion-de-sistemas.html': 'system-integration.html',
    'automatizacion-con-ia.html': 'ai-automation.html',
    'privacidad.html': 'privacy.html',
    'cookies.html': 'cookies.html',
    'terminos.html': 'terms.html',
}
# Apartados de los textos legales, que salen en la dirección al pulsar el índice.
APARTADOS = {
    'responsable': 'controller', 'datos': 'data', 'usos': 'purposes', 'permiso': 'consent', 'terceros': 'sharing',
    'tiempo': 'retention', 'derechos': 'your-rights', 'estados-unidos': 'united-states', 'menores': 'minors',
    'seguridad': 'security', 'cambios': 'changes', 'que-son': 'what-are-cookies', 'usamos': 'what-we-use',
    'comprobar': 'how-to-check', 'titular': 'about', 'informacion': 'information', 'demo': 'demo',
    'uso': 'acceptable-use', 'propiedad': 'ownership', 'mensajes': 'messages', 'responsabilidad': 'liability',
    'ley': 'governing-law', 'resumen': 'summary',
}


def cargar():
    """Lee ingles.txt: una línea en español, debajo la inglesa y una en blanco. «= texto» vale para los dos."""
    parejas, pendiente = {}, None
    for n, linea in enumerate((AQUI / 'ingles.txt').read_text('utf8').splitlines(), 1):
        linea = linea.strip()
        if linea.startswith('= '):
            parejas[linea[2:]] = linea[2:]
        elif not linea or linea.startswith('# '):
            assert pendiente is None, f'ingles.txt, línea {n}: «{pendiente}» no tiene su línea en inglés'
        elif pendiente is None:
            assert linea not in parejas, f'ingles.txt, línea {n}: «{linea}» está repetido'
            pendiente = linea
        else:
            parejas[pendiente], pendiente = linea, None
    return parejas


INGLES = cargar()
FALTAN = {}


def ingles(texto, donde):
    """Traduce un texto y conserva los espacios de los lados."""
    limpio = ' '.join(texto.split())
    importe = re.fullmatch(r'(−?)([\d.]+),(\d\d)( €)?', limpio)
    if importe:
        signo, entero, decimales, euros = importe.groups()
        return f'{signo}{"$" if euros else ""}{entero.replace(".", ",")}.{decimales}'
    if not re.search(r'[^\W\d_]', limpio) or limpio.startswith('{{'):
        return texto
    if limpio not in INGLES:
        FALTAN.setdefault(limpio, donde)
        return texto
    return re.match(r'\s*', texto)[0] + INGLES[limpio] + re.search(r'\s*$', texto)[0]


def datos_ingles(nodo, donde):
    """Datos estructurados: solo se traducen los campos que son texto."""
    if isinstance(nodo, list):
        return [datos_ingles(x, donde) for x in nodo]
    if not isinstance(nodo, dict):
        return nodo
    return {
        k: ingles(v, donde) if k in ('name', 'description', 'serviceType') else
        [ingles(x, donde) for x in v] if k == 'areaServed' else datos_ingles(v, donde)
        for k, v in nodo.items()}


def traducir(html, donde):
    partes = re.split(r'(<!--.*?-->|<script type="application/ld\+json">.*?</script>|<script.*?</script>|<pre>.*?</pre>|<[^>]+>)', html, flags=re.S)
    for i, parte in enumerate(partes):
        if i % 2 == 0:
            partes[i] = ingles(parte, donde)
        elif parte.startswith('<script type="application/ld'):
            datos = datos_ingles(json.loads(parte[parte.index('>') + 1:parte.rindex('<')]), donde)
            partes[i] = parte[:parte.index('>') + 1] + json.dumps(datos, ensure_ascii=False) + '</script>'
        elif parte.startswith('<pre>'):
            partes[i] = re.sub(r'"(\w+)"', lambda m: f'"{ingles(m[1], donde)}"', parte)
        elif not parte.startswith(('<!--', '<script')):
            partes[i] = re.sub(r'(?<= )(alt|aria-label|title|placeholder|data-titulo)="([^"]*)"',
                               lambda m: f'{m[1]}="{ingles(m[2], donde)}"', parte)
            if parte.startswith('<meta') and re.search(r'"(description|og:title|og:description|og:image:alt)"', parte):
                partes[i] = re.sub(r'(content=")([^"]*)', lambda m: m[1] + ingles(m[2], donde), partes[i])
    return ''.join(partes)


def direccion(archivo, idioma):
    """Ruta de una página desde la raíz de la web, sin la barra inicial."""
    nombre = '' if archivo == 'index.html' else archivo
    return f'es/{nombre}' if idioma == 'es' else ARCHIVOS.get(nombre, nombre)


def selector(archivo, idioma, clase):
    """Enlace a la misma página en el otro idioma."""
    otro, nombre = ('es', 'Español') if idioma == 'en' else ('en', 'English')
    ruta = direccion(archivo, otro)
    if archivo == '404.html':
        ruta = '/es/'
    elif idioma == 'es':
        ruta = f'../{ruta}'
    globo = ('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" />'
             '<path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" /></svg>')
    return f'<a class="{clase}" href="{ruta}" hreflang="{otro}" lang="{otro}" data-idioma>{globo}{nombre}</a>'


def version(html, archivo, idioma):
    """Convierte una página escrita en español en su versión definitiva, en inglés o en español."""
    if idioma == 'en':
        html = traducir(html, archivo)
        html = re.sub(r'\b(' + '|'.join(map(re.escape, ARCHIVOS)) + r')\b', lambda m: ARCHIVOS[m[1]], html)
        html = html.replace('<html lang="es">', '<html lang="en">').replace('Proyecto%20con%20Almates', 'Project%20with%20Almates')
        html = html.replace('<meta property="og:locale" content="es_LA" />',
                            '<meta property="og:locale" content="en_US" />\n    <meta property="og:locale:alternate" content="es_LA" />')
        html = re.sub(r'<script src="(/?)menu\.js"', r'<script src="\1en.js" defer></script>\n    <script src="\1menu.js"', html)
    else:
        # El español está una carpeta más adentro que los estilos, los scripts y las imágenes.
        html = re.sub(r'((?:src|href)=")(?=(?:assets|tipografias|librerias)/|[\w-]+\.(?:css|js)")', r'\1../', html)
        html = re.sub(re.escape(WEB) + r'/(?!assets/|#empresa|#web)', f'{WEB}/es/', html)
        html = html.replace('<meta property="og:locale" content="es_LA" />',
                            '<meta property="og:locale" content="es_LA" />\n    <meta property="og:locale:alternate" content="en_US" />')
        html = html.replace('tarjeta-social.png', 'tarjeta-social-es.png')
    # Los apartados se llaman igual en los dos idiomas, para no perder el sitio al cambiar de uno a otro.
    if 'class="frame legal"' in html:
        html = re.sub(r'((?:id|href|aria-labelledby)="#?)([\w-]+)(?=")', lambda m: m[1] + APARTADOS.get(m[2], m[2]), html)
    html = re.sub(r'("inLanguage": )"es"', rf'\1"{idioma}"', html)
    html = html.replace('{{idioma-menu}}', selector(archivo, idioma, 'nav-idioma')).replace('{{idioma-pie}}', selector(archivo, idioma, 'foot-idioma'))
    html = re.sub(r'(<link rel="canonical"[^>]*>)', lambda m: m[1] + ''.join(
        f'\n    <link rel="alternate" hreflang="{codigo}" href="{WEB}/{direccion(archivo, cual)}" />'
        for codigo, cual in (('en', 'en'), ('es', 'es'), ('x-default', 'en'))), html)
    assert '{{' not in html, (archivo, html[html.index('{{'):][:40])
    return html


def textos_de_scripts(carpeta):
    """Diccionario que cargan las páginas en inglés, con los textos marcados con t('…') en los scripts."""
    textos = {}
    for archivo in sorted(carpeta.glob('*.js')):
        for texto in re.findall(r"\bt\('((?:[^'\\]|\\.)*)'", archivo.read_text('utf8')):
            if texto != '…':
                textos[texto] = ingles(texto, archivo.name)
    return ('// Generado con paginas/generar.py a partir de paginas/ingles.txt. No editar a mano.\n'
            f'window.EN = {json.dumps(textos, ensure_ascii=False, indent=2)};\n')
