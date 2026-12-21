import { Correo } from '@/content/legal/comunes';
import type { PaginaLegal } from '@/content/legal/tipos';
import { MIDE } from '@/lib/analitica';
import { type Bilingue, ruta } from '@/lib/rutas';

export const cookies: Bilingue<PaginaLegal> = {
  es: {
    titulo: 'Política de cookies',
    descripcion: 'La web de Almates no usa cookies. Explicamos qué significa, cómo lo comprobamos y qué pasaría si eso cambiara.',
    resumen: [
      'Esta web no usa cookies, ni propias ni de terceros.',
      'Por eso no ves un aviso que tengas que aceptar.',
      'Si algún día las usáramos, te pediríamos permiso antes.',
    ],
    secciones: [
      {
        id: 'what-are-cookies',
        titulo: 'Qué es una cookie',
        contenido: (
          <>
            <p>Es un archivo pequeño que una web guarda en tu navegador para reconocerlo después. Algunas son necesarias, como la que recuerda un carrito de compra. Otras sirven para medir visitas o mostrar publicidad.</p>
          </>
        ),
      },
      {
        id: 'what-we-use',
        titulo: 'Qué usa esta web',
        contenido: (
          <>
            <div className="tabla">
              <table>
                <thead><tr><th>Tipo</th><th>¿Lo usamos?</th><th>Detalle</th></tr></thead>
                <tbody>
                  <tr><td>Cookies necesarias</td><td>No</td><td>La web funciona sin ellas.</td></tr>
                  <tr><td>Cookies de analítica</td><td>No</td><td>{MIDE ? 'Medimos las visitas con Umami, que no guarda cookies.' : 'No medimos las visitas.'}</td></tr>
                  <tr><td>Cookies de publicidad</td><td>No</td><td>No hay anuncios ni píxeles de redes sociales.</td></tr>
                  <tr><td>Almacenamiento del navegador</td><td>No</td><td>{MIDE ? 'Umami solo comprueba si pediste no ser contado. No escribe nada.' : 'No guardamos nada en tu dispositivo.'}</td></tr>
                </tbody>
              </table>
            </div>
            <p>{MIDE ? 'Las tipografías y las imágenes están en nuestra propia web. El único archivo que se pide a otro servicio es el de Umami.' : 'Las tipografías, las imágenes y los programas que usa la página están en nuestra propia web. No se piden a otros servicios.'}</p>
            <p>La demo tampoco guarda nada. Al recargar la página vuelve a empezar.</p>
          </>
        ),
      },
      {
        id: 'how-to-check',
        titulo: 'Cómo comprobarlo o borrarlas',
        contenido: (
          <>
            <p>En la configuración de tu navegador puedes ver, borrar y bloquear las cookies de cualquier web. Busca el apartado de privacidad. Si las bloqueas todas, esta web seguirá funcionando igual.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'Si esto cambia',
        contenido: (
          <>
            <p>Antes de usar una cookie que no sea necesaria, te pediremos permiso con un aviso en el que rechazar sea tan fácil como aceptar. También actualizaremos esta página y su fecha.</p>
            <p>Para cualquier duda, escribe a <Correo />. Lo que hacemos con los datos del formulario está en la <a href={ruta('privacidad', 'es')}>política de privacidad</a>.</p>
          </>
        ),
      },
    ],
  },
  en: {
    titulo: 'Cookie policy',
    descripcion: 'The Almates website doesn’t use cookies. We explain what that means, how to check it and what would happen if that changed.',
    resumen: [
      'This website doesn’t use cookies, either its own or from third parties.',
      'That’s why you don’t see a banner you have to accept.',
      'If we ever used them, we would ask for your permission first.',
    ],
    secciones: [
      {
        id: 'what-are-cookies',
        titulo: 'What a cookie is',
        contenido: (
          <>
            <p>It’s a small file that a website stores in your browser to recognize it later. Some are necessary, like the one that remembers a shopping cart. Others are used to measure visits or show advertising.</p>
          </>
        ),
      },
      {
        id: 'what-we-use',
        titulo: 'What this website uses',
        contenido: (
          <>
            <div className="tabla">
              <table>
                <thead><tr><th>Type</th><th>Do we use it?</th><th>Details</th></tr></thead>
                <tbody>
                  <tr><td>Necessary cookies</td><td>No</td><td>The website works without them.</td></tr>
                  <tr><td>Analytics cookies</td><td>No</td><td>{MIDE ? 'We measure visits with Umami, which doesn’t store cookies.' : 'We don’t measure visits.'}</td></tr>
                  <tr><td>Advertising cookies</td><td>No</td><td>There are no ads or social media pixels.</td></tr>
                  <tr><td>Browser storage</td><td>No</td><td>{MIDE ? 'Umami only checks whether you asked not to be counted. It doesn’t write anything.' : 'We don’t store anything on your device.'}</td></tr>
                </tbody>
              </table>
            </div>
            <p>{MIDE ? 'The fonts and images are on our own website. The only file requested from another service is Umami’s.' : 'The fonts, images and scripts the page uses are on our own website. Nothing is requested from other services.'}</p>
            <p>The demo doesn’t store anything either. It starts over when you reload the page.</p>
          </>
        ),
      },
      {
        id: 'how-to-check',
        titulo: 'How to check or delete them',
        contenido: (
          <>
            <p>In your browser settings you can view, delete and block cookies from any website. Look for the privacy section. If you block them all, this website will keep working the same way.</p>
          </>
        ),
      },
      {
        id: 'changes',
        titulo: 'If this changes',
        contenido: (
          <>
            <p>Before using a cookie that isn’t necessary, we will ask for your permission with a notice where rejecting is as easy as accepting. We will also update this page and its date.</p>
            <p>For any question, write to <Correo />. What we do with the form data is explained in the <a href={ruta('privacidad', 'en')}>privacy policy</a>.</p>
          </>
        ),
      },
    ],
  },
};
