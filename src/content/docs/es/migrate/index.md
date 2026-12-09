---
title: 'Pasarse a PassKeel desde otro navegador antidetección'
nav: 'Resumen'
slug: migrate
description: 'Cambie a PassKeel desde AdsPower, GoLogin, Multilogin, Dolphin Anty u Octo Browser: qué exportar, cómo funciona la importación y qué se traslada con sus perfiles.'
keywords: 'migrate move switch import adspower alternative gologin alternative multilogin dolphin anty octo browser export profiles cookies proxies transfer migrar cambiar importar alternativa exportar perfiles navegador antidetección'
---

Pasarse desde otro navegador multiperfil lleva tres pasos: exportar desde la herramienta anterior, importar en PassKeel y revisar después algunos perfiles. Los nombres de sus perfiles, los grupos, las etiquetas, las notas, los proxies y las cookies le acompañan. Las huellas digitales no: cada perfil importado recibe una identidad de PassKeel nueva y coherente, creada para su computadora.

Elija su herramienta actual:

| Si viene de | Lo que puede traer |
|---|---|
| [AdsPower](/docs/migrate/adspower) | Perfiles de su exportación TXT o Excel, con grupos, notas, proxies y cookies |
| [GoLogin](/docs/migrate/gologin) | Su CSV de perfiles (columnas reconocidas por nombre), cookies por perfil, proxies |
| [Multilogin](/docs/migrate/multilogin) | Cookies por perfil (JSON o Netscape), proxies, nombres de perfil desde una hoja |
| [Dolphin Anty](/docs/migrate/dolphin-anty) | Su hoja de importación masiva (Mass import), cookies (JSON), proxies |
| [Octo Browser](/docs/migrate/octo-browser) | Su hoja de creación masiva (Bulk Create), cookies (JSON), proxies |


## La importación, en resumen

En la pantalla **Profiles** (perfiles), elija **Import**. Se abre el asistente **Import profiles** (importar perfiles) con dos orígenes:

- **From a file** (desde un archivo): CSV, TSV, XLSX, TXT de AdsPower, JSON, cookies (JSON o `cookies.txt` de Netscape) o una lista de proxies. Hasta 24 MB y 5000 filas cada vez.
- **From a Chrome or Chromium folder** (desde una carpeta de Chrome o Chromium): pegue la ruta de una carpeta `User Data` de Chrome o de una carpeta de perfil dentro de ella.

Elija **Preview**. Todavía no cambia nada: la pantalla de revisión muestra el formato detectado, cada columna y cómo se importa (**Imported as**, importado como), y cada fila con sus problemas. Si una columna no se reconoció, elija su campo en la lista **Imported as** y la revisión se actualiza. Después elija cómo tratar los **Groups** (grupos) y los **Proxies**, opcionalmente **Add a tag to every profile** (añadir una etiqueta a cada perfil; por ejemplo `from-adspower`), y elija **Import**.

La referencia completa está en [Crear, clonar, plantillas e importación](/docs/profiles/create#import-profiles).

## Qué se traslada y qué no

| Se traslada a PassKeel | Se queda atrás |
|---|---|
| Nombres de los perfiles | Los ajustes de huella digital de la otra herramienta (user agent, sistema operativo, pantalla, WebGL, canvas, fuentes, zona horaria, idioma, CPU, memoria) |
| Grupos o carpetas | Los inicios de sesión en sitios, las contraseñas y los secretos de 2FA introducidos en la otra herramienta |
| Etiquetas y notas | Los ID de perfil y las fechas de la otra herramienta |
| Proxies (HTTP, HTTPS, SOCKS5), añadidos una sola vez cada uno a su biblioteca de proxies | Proxies SOCKS4, SSH y Tor (no compatibles) |
| Cookies (JSON o Netscape), para que siga con la sesión iniciada donde las cookies lo permitan | Extensiones: vuelva a instalarlas en el perfil, consulte [Extensiones](/docs/profiles/extensions) |
| Páginas de inicio | El almacenamiento local, el historial y las contraseñas guardadas dentro de los perfiles de la otra herramienta |

### Por qué no se copian las huellas digitales <span id="why-fingerprints-arent-copied"></span>

Una huella digital solo funciona cuando todas sus partes concuerdan: la versión del navegador, el user agent, la tarjeta gráfica, la pantalla y la ubicación del proxy. Los valores creados para el motor de navegador de otra herramienta, en otra computadora, rara vez concuerdan con el navegador que PassKeel ejecuta realmente. Un sitio que compara unos con otros ve la discrepancia, y una discrepancia es más sospechosa que un dispositivo corriente.

Por eso cada perfil importado pasa por el mismo generador que un perfil nuevo: un dispositivo creíble, basado en la familia gráfica real de su computadora y en la versión real del navegador de Keel, con la zona horaria, el idioma y la ubicación tomados del propio proxy del perfil. Más información en [Ajustes de la huella digital](/docs/profiles/fingerprint) y en [Huellas digitales del navegador: por qué la coherencia gana a la aleatoriedad](/blog/fingerprint-consistency).

<div class="pk-note pk-info">

Los sitios pueden notar que una cuenta inicia sesión ahora desde otro dispositivo, igual que si se hubiera comprado un portátil nuevo. Las cookies ayudan a mantener la sesión iniciada; para las cuentas importantes, inicie sesión una vez a mano en el perfil nuevo y siga usándolo desde el mismo proxy.

</div>

## Espacio en el plan

Toda la importación tiene que caber en su plan. Si no cabe, el asistente indica cuántos perfiles caben y ofrece importar solo los primeros. Free admite 5 perfiles, Solo 50, Pro 200; consulte [Precios](/pricing). Todos los planes tienen todas las funciones, importación incluida.

## Después de importar

1. Abra dos o tres perfiles importados y compruebe que el proxy funciona (la lista de perfiles muestra el país del proxy) y que sigue con la sesión iniciada en sus sitios.
2. Revise la huella digital de sus perfiles en el sitio de pruebas de huellas que prefiera: el user agent debe indicar la versión de Chromium de Keel, y la zona horaria debe coincidir con el proxy.
3. Conserve el archivo de exportación de la herramienta anterior hasta haberlo revisado todo y luego elimínelo: contiene contraseñas de proxies y cookies en texto plano.

¿Es nuevo en PassKeel? Empiece por el [Inicio rápido](/docs/getting-started) y luego [descargue PassKeel](/download).
