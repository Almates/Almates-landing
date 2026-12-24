# Formulario de contacto de AlmaTech

## Configurar la cuenta de Google Workspace

1. En la raíz de la web, ejecuta `node integraciones/google/preparar.mjs`. En la primera instalación, crea un proyecto independiente en [Apps Script](https://script.google.com/home) desde `almatech@tecalmates.com`. Pega el contenido completo de `integraciones/google/generado/AlmaTech.txt` en el editor, guarda y ejecuta `instalar`. El instalador comprueba el correo principal del usuario que lo ejecuta.
2. Autoriza el acceso que solicita Google para identificar la cuenta, gestionar la hoja, enviar correos y programar reintentos. El código usa MailApp y no lee el buzón. La ejecución inicial crea la hoja **AlmaTech - Oportunidades comerciales** y muestra su enlace en el registro. Confirma en Compartir que el acceso general sea **Restringido** y que solo el equipo autorizado tenga acceso. El instalador guarda el ID en las propiedades del script. Volver a ejecutarlo en el mismo proyecto reutiliza la hoja y el activador.
3. En **Implementar > Nueva implementación > Aplicación web**, elige ejecutar como propietario y permitir el acceso a **Cualquier persona**, incluidos los visitantes sin cuenta de Google. Solo se expone el receptor de consultas. La hoja y el editor del script siguen privados. Si el administrador del dominio bloquea las aplicaciones anónimas, la página pública no podrá enviar consultas por este medio.
4. La compilación de Amplify usa la dirección pública `/exec` de `NEXT_PUBLIC_CONTACTO_URL` en `.env.production`. Si creas una implementación distinta, actualiza la dirección y vuelve a compilar. Una variable de entorno de la rama de Amplify tiene prioridad sobre el archivo. Para probar con `npm run dev`, usa `.env.local`. Nunca incluyas credenciales, tokens ni el enlace privado a Sheets en esta variable.
5. Comprueba en una ventana sin sesión que el formulario funciona en ambos idiomas con direcciones de prueba controladas. Revisa la fila, el aviso al equipo, su campo de respuesta y la confirmación en el buzón de prueba. Si cambias el código del receptor, publica una versión nueva de la misma implementación para conservar la URL.

## Actualizar los correos

El archivo [Contacto.gs](Contacto.gs) gestiona los registros y el envío. [Correo.gs](Correo.gs) define las plantillas HTML y de texto simple. El aviso interno incluye los datos recibidos y un enlace a la hoja privada. La confirmación solo muestra una referencia, la fecha de recepción en horario de Texas central y las instrucciones de contacto en el idioma de la consulta. [La cabecera](cabecera.jpg) se incorpora al propio mensaje. No hace falta subirla a un servidor ni compartir la hoja.

1. Genera el paquete con `node integraciones/google/preparar.mjs`. Puedes abrir `es.html`, `en.html` y `equipo.html` en la carpeta `generado` para revisar las vistas previas con datos de ejemplo. El enlace a Sheets de la vista previa es genérico.
2. En el proyecto de Apps Script que ya atiende la web, sustituye el contenido de `Código.gs` por el de `generado/AlmaTech.txt` y guarda. El archivo incluye la imagen incrustada y ambos módulos. No hace falta ejecutar `instalar` de nuevo.
3. Para una prueba real autorizada, ejecuta una vez `probarCorreos` desde el editor. Envía tres mensajes con el prefijo `[Prueba]` solo a la cuenta corporativa, sin crear filas. Las pruebas automatizadas no envían correos.
4. Tras comprobar el resultado, usa **Implementar → Gestionar implementaciones → Editar → Nueva versión** y conserva la URL actual. Para volver atrás, selecciona la versión anterior y restaura también el código del editor que usa el activador de reintentos.

## Recepción y seguimiento

- El navegador envía JSON como `text/plain;charset=UTF-8` sin cookies. [Apps Script](https://developers.google.com/apps-script/guides/web) lo recibe en `e.postData.contents`. Google puede redirigir la [respuesta JSON](https://developers.google.com/apps-script/guides/content). Se exige `{ "ok": true, "id": "…" }` con el mismo ID que el envío. Un HTTP 200 con HTML se considera un fallo.
- Cada solicitud lleva un UUID, idioma, tipo, tarea, programas, nombre, correo, empresa, teléfono, aceptación, versión de privacidad y el campo trampa `web`. Empresa y teléfono son opcionales. La tarea admite 1000 caracteres y los datos de contacto 120 por campo. Tipo y programas usan los mismos valores en ambos idiomas. Las pruebas verifican que los catálogos, el correo y la versión de privacidad coincidan con la web.
- La hoja contiene la fecha en que se recibió la solicitud, los datos de contacto, la etapa, la descripción, la versión aceptada y los estados de envío. Actualiza **Etapa**, **Último contacto**, **Próxima acción** y **Responsable**. Conserva el orden de las columnas. La última columna, oculta, sirve para reconocer reintentos idénticos.
- Se aceptan como máximo 3 consultas por dirección por hora, 6 por minuto y 40 por hora en total, con un máximo diario de 200 en 24 horas. Los límites cuentan filas y se aplican bajo bloqueo. El receptor rechaza el campo trampa relleno, destinatarios múltiples y datos inválidos. La confirmación nunca reproduce el texto aportado por el visitante. Este control básico no sustituye un filtro contra ataques distribuidos.
- El aviso llega a `almatech@tecalmates.com` y se puede responder directamente al interesado. La confirmación llega al correo indicado en el formulario. **Enviado** significa que Google aceptó el mensaje. Comprueba la carpeta de spam y los avisos de devolución si no llega.
- El activador revisa hasta cinco filas pendientes cada 15 minutos. Si falta [cuota de envío](https://developers.google.com/apps-script/guides/services/quotas), espera al siguiente ciclo. Tras tres fallos aparece **Revisar**. Si persiste **Enviando**, verifica primero los mensajes enviados. Para reintentar un aviso concreto cambia solo esa celda a **Pendiente**.
- La eliminación de datos requiere revisión del equipo. Comprueba la fecha de último contacto, atiende las solicitudes de privacidad y elimina las consultas de la hoja y del correo según la política publicada, que contempla hasta 12 meses tras el último contacto y excepciones para contratos y obligaciones legales. Evita copiar la información en otros sistemas sin control.

## Pruebas locales sin correo real

Desde la raíz del proyecto, ejecuta estos comandos en PowerShell. Playwright intercepta las solicitudes a Google. La URL de prueba evita envíos si abres esa compilación a mano. La última compilación restablece la URL real.

```powershell
npm test
$env:NEXT_PUBLIC_CONTACTO_URL = 'https://script.google.com/macros/s/almatech-pruebas/exec'
npm run build
npm run e2e -- contacto.spec.ts
Remove-Item Env:NEXT_PUBLIC_CONTACTO_URL
npm run build
```

Antes de publicar, activa la implementación real y comprueba la entrega de los dos mensajes. No publiques los directorios que se generaron con la URL de prueba.
