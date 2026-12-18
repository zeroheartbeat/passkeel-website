---
title: 'Crear, clonar, plantillas e importación'
nav: 'Crear e importar'
slug: profiles/create
description: 'Todas las formas de crear perfiles: de uno en uno, clonando, muchos a la vez a partir de una plantilla o importando desde una hoja de cálculo, otra app o una carpeta de Chrome.'
keywords: 'create profile clone duplicate template bulk create import csv excel xlsx adspower octo dolphin gologin multilogin morelogin chrome folder migrate export crear perfil clonar duplicar plantilla creación masiva importar carpeta migrar exportar'
---

## Un perfil

**New browser profile** (nuevo perfil de navegador), o <kbd>N</kbd>, crea un perfil. Solo el nombre es obligatorio; todo lo demás se puede definir más tarde. Consulte [Su primer perfil](/docs/getting-started/first-profile).

La primera vez que se abre un perfil nuevo, muestra la [comprobación de huella digital de PassKeel](/fingerprint-check) (salvo que le haya asignado páginas de inicio), para que pueda ver lo que ven los sitios web antes de iniciar sesión en ninguna parte. Consulte [La primera apertura de un perfil nuevo](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Clonar un perfil

Seleccione un perfil y elija **Clone** (clonar) en su menú de fila o en el menú **⋯** de acciones en bloque, o **Duplicate** (duplicar) en el menú **⋯** del editor. La copia se llama «*name* (copy)» (*nombre* (copia)).

| Se copia | No se copia |
|---|---|
| Los ajustes que cambió a mano, las notas, las etiquetas, el grupo, el proxy, las páginas de inicio, las advertencias que eligió conservar y las extensiones propias del perfil | Las cookies, el historial, los inicios de sesión guardados y demás datos de navegación |

El clon es un **dispositivo nuevo**: recibe su propia semilla (seed) de huella digital y su propia clave de almacenamiento, así que los sitios lo ven como una computadora distinta, no como una copia de la primera.

## Plantillas <span id="templates"></span>

Una plantilla es una configuración de perfil guardada que puede reproducir muchas veces.

### Guardar una plantilla

Seleccione un perfil y elija **Save as template** (guardar como plantilla) en su menú de fila o en el menú **⋯** de acciones en bloque. Dele un **Template name** (nombre de la plantilla) y elija **Save template** (guardar plantilla).

Una plantilla conserva el grupo, las etiquetas, las notas, el proxy, las páginas de inicio y los ajustes que cambió a mano del perfil. El diálogo los lista en «Settings kept» (ajustes conservados). Cada perfil creado a partir de una plantilla recibe igualmente **su propia huella digital**, así que los perfiles no comparten identidad del dispositivo.

Las plantillas también pueden llevar [extensiones y directivas del navegador](/docs/profiles/extensions) (**Extensions and policies…** en la lista de plantillas); los perfiles nuevos reciben copias de ellas.

### Crear perfiles a partir de una plantilla

1. Elija **New browser profile ▾ > From template…** (a partir de una plantilla), o **⋯ > Templates…** (plantillas).
2. Elija la plantilla.
3. Indique **How many** (cuántos: de 1 a 1000; 10 de forma predeterminada), con qué empiezan los nombres (**Names start with**; los perfiles se numeran: «Shop 1», «Shop 2»…) y un **Group** (grupo).
4. Elija **Create *n* profiles** (crear *n* perfiles).

Los perfiles cuentan para el límite de perfiles de su plan como siempre. Eliminar una plantilla no afecta a los perfiles creados a partir de ella. Las plantillas se guardan por computadora; no se sincronizan.

<div class="pk-note pk-tip">

Si la plantilla tiene un proxy, todos los perfiles creados a partir de ella comparten ese proxy. Para dar a cada perfil el suyo, seleccione después los perfiles nuevos y use **Proxy > One each from a list** (uno para cada uno a partir de una lista); consulte [Asignar proxies](/docs/proxies/add#assign-proxies-to-profiles).

</div>

## Importar perfiles <span id="import-profiles"></span>

**Import** en la pantalla Browser profiles abre el asistente **Import profiles** (importar perfiles). Lee lo que exportan otras herramientas y crea un perfil de PassKeel por fila.

### Orígenes

**From a file** (desde un archivo): CSV, TSV, XLSX, TXT de AdsPower, JSON, cookies (JSON o `cookies.txt` de Netscape) o una lista de proxies. Hasta 24 MB y 5000 filas por importación. Los archivos de Excel protegidos con contraseña no se pueden leer.

**From a Chrome or Chromium folder** (desde una carpeta de Chrome o Chromium): pegue la ruta de la carpeta `User Data` de Chrome o de una carpeta de perfil dentro de ella. **Cierre Chrome antes.** Opciones: **Copy bookmarks** (copiar marcadores; activado) y **Also copy browsing history** (copiar también el historial de navegación; desactivado). También se copian las cookies, excepto las cookies más recientes de Google Chrome vinculadas a la app (app-bound), que ningún otro programa puede leer; expórtelas como JSON con una extensión de cookies e importe ese archivo en su lugar.

### Otras apps

| App | Cómo se lee |
|---|---|
| AdsPower | Su formato masivo TXT y las hojas de cálculo que usan sus nombres de columna |
| Octo Browser | Exportación de hoja de cálculo: nombre del perfil, descripción, cookies, proxy, carpeta |
| Dolphin Anty, MoreLogin, GoLogin | Sus exportaciones CSV o Excel, mediante la asignación de columnas |
| Multilogin | Cookies (JSON o Netscape) por perfil; su propio archivo `.zip` no es compatible |

Paso a paso para cada app: [Pasarse a PassKeel](/docs/migrate).

### Qué se importa

| Se importa | Nunca se importa |
|---|---|
| Nombre, grupo, notas, etiquetas, proxy (una cadena, o columnas separadas de tipo, host, puerto, usuario y contraseña), cookies, páginas de inicio | Las columnas de huella digital de la otra herramienta (user agent, sistema operativo, pantalla, zona horaria, idioma, WebGL, canvas, CPU, memoria, ubicación), los nombres de cuenta de los sitios, las contraseñas y los secretos de 2FA, los ID y las fechas de la otra herramienta |

<div class="pk-note pk-info">

Las huellas digitales no se copian de la otra herramienta. Cada perfil importado recibe ajustes de PassKeel generados para esta computadora, coherentes con su proxy. Copiar los valores de otra herramienta produciría a menudo combinaciones que no coinciden con el navegador que PassKeel ejecuta realmente, que es justo lo que notan los sitios.

</div>

Los nombres de columna se reconocen de forma flexible, en inglés y en chino (por ejemplo `proxy`, `代理`, `proxy_host`, `proxy_port`). Las columnas que PassKeel no usa aparecen como «Not imported» (no importada) en la pantalla de revisión.

### Opciones del asistente

- **Groups** (grupos): From the file (del archivo; se crean los grupos que falten), All in one group (todos en un grupo) o No group (sin grupo).
- **Proxies**: From the file (del archivo; se añaden a la biblioteca de proxies), Proxies from the library, in turn (proxies de la biblioteca, por turnos) o No proxy (sin proxy). Un proxy que ya está en su biblioteca se reutiliza, y su contraseña guardada no se sustituye.
- **Add a tag to every profile** (añadir una etiqueta a cada perfil), útil para encontrar este lote más tarde (por ejemplo `import-2026-12`).

Una fila cuyo proxy no se puede usar (SOCKS4, SSH o Tor, un puerto incorrecto) es un error y no se importa, salvo que elija una opción de proxy que no use los proxies del archivo. Las URL «Change IP» de los archivos de AdsPower se ignoran.

### Revisión, espacio en el plan y ejecución

Con **Preview**, la pantalla de revisión muestra el formato detectado, las columnas y las filas con problemas, por ejemplo «no name: one is made up» (sin nombre: se inventa uno). No cambia nada hasta que inicie la importación.

Si su plan no tiene espacio para todas las filas, el asistente lo indica («Your plan has room for 2 of these 40 profiles…»: su plan tiene espacio para 2 de estos 40 perfiles) y ofrece **Import the first 2 only** (importar solo los 2 primeros). Solo se ejecuta una importación cada vez; el progreso y el resultado («38 imported, 2 failed»: 38 importados, 2 fallidos) aparecen al terminar.

## Exportar

- **La lista de perfiles**: **⋯ > Export the list as CSV** (exportar la lista como CSV): nombres, grupos, etiquetas, proxies, estado, dispositivo, notas y fechas. Sin cookies ni contraseñas.
- **Las cookies** de un perfil: la pestaña **Cookies** del perfil. Consulte [Cookies](/docs/profiles/cookies).
- Proxies: **Proxies > Export as CSV** (exportar como CSV; no se incluyen las contraseñas).

<div class="pk-note pk-planned">

Está prevista una exportación cifrada de un perfil completo (todos sus datos del navegador en un solo archivo). Hoy, use la [sincronización en la nube](/docs/sync/how-it-works) o una [transferencia](/docs/teams/sharing#transfer-a-profile) para trasladar un perfil con sus datos.

</div>

## Desde sus propios scripts

Todo lo de esta página también está en la [API local](/docs/local-api): `POST /v1/profiles`, `POST /v1/profiles/{id}/clone`, `POST /v1/templates/{id}/profiles` y `POST /v1/import`. Consulte la [referencia de endpoints](/docs/reference/api).
