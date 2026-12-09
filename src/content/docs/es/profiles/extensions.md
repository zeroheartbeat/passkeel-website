---
title: 'Extensiones'
slug: profiles/extensions
description: 'Añada extensiones a la biblioteca desde Chrome Web Store, un archivo .crx o una carpeta, asígnelas en bloque a perfiles, grupos y plantillas, y defina directivas del navegador.'
keywords: 'extensions chrome web store crx unpacked folder library assign bulk group template policies metamask extensiones carpeta descomprimida biblioteca asignar en bloque grupo plantilla directivas'
---

Puede instalar extensiones en la ventana de un perfil como en Chrome. Para gestionar extensiones en muchos perfiles, use en su lugar la biblioteca **Extensions** (extensiones): añada una extensión una vez y asígnela después a perfiles, grupos o plantillas.

## Añadir una extensión a la biblioteca

Abra **Extensions** (<kbd>Ctrl</kbd>+<kbd>3</kbd>) y elija **Add extension** (añadir extensión):

| Opción | Úsela para |
|---|---|
| **From Chrome Web Store…** (desde Chrome Web Store) | Pegue el enlace de la tienda o el ID de la extensión. Se instala desde la tienda al abrirse un perfil, así que necesita conexión a internet. |
| **From a file (.crx)…** (desde un archivo .crx) | Una extensión empaquetada que ha descargado o compilado. |
| **From a folder…** (desde una carpeta) | Una extensión descomprimida (una carpeta con `manifest.json`). |
| **From a path on this computer…** (desde una ruta de esta computadora) | Una extensión descomprimida que se queda donde está, por ejemplo una que está desarrollando. |

Las extensiones que piden leer todos los sitios se marcan con **Can read all sites** (puede leer todos los sitios), y PassKeel le pide confirmación.

Para las extensiones que añadió desde un archivo, puede añadir versiones más recientes con **Add a new version (.crx)…** (añadir una versión nueva) y elegir cuál cargan los perfiles con **Use this version** (usar esta versión). Las extensiones de Chrome Web Store siempre usan la versión actual de la tienda.

La biblioteca se guarda por computadora. En otra computadora, añada también allí las extensiones; los *datos* de las extensiones de un perfil sincronizado (por ejemplo, los ajustes de un monedero) viajan con el perfil.

## Asignar extensiones

- **Un perfil**: la pestaña **Extensions** del editor muestra «What this profile loads the next time it opens: its own extensions and its group's.» (lo que carga este perfil la próxima vez que se abra: sus propias extensiones y las de su grupo).
- **Muchos perfiles**: selecciónelos, elija **Extensions** en la barra de acciones en bloque y luego **Add to selected** (añadir a los seleccionados) o **Remove from selected** (quitar de los seleccionados).
- **Un grupo**: **Groups… > Extensions…** (grupos > extensiones). Todos los perfiles del grupo las cargan, incluidos los que se añadan al grupo más adelante.
- **Una plantilla**: **Templates… > Extensions and policies…** (plantillas > extensiones y directivas). Los perfiles creados a partir de la plantilla reciben copias.

Los cambios se aplican la próxima vez que se abre cada perfil. Un perfil puede cargar como máximo 100 extensiones.

<div class="pk-note pk-tip">

Ponga las extensiones que necesitan todos los perfiles de un cliente en el grupo de ese cliente. Los perfiles nuevos del grupo las reciben automáticamente, y al quitar una del grupo se quita de todas partes en la siguiente apertura.

</div>

## Directivas del navegador

La pestaña **Extensions** también tiene **Advanced: browser policies** (avanzado: directivas del navegador): directivas empresariales de Chrome para este perfil, como una página principal o funciones desactivadas. PassKeel las comprueba con las directivas que admite el navegador antes de guardar. Las plantillas también pueden llevar directivas.

## Conviene saber

- El código de las extensiones no se sincroniza; sus datos sí. Consulte [Qué se sincroniza](/docs/sync/how-it-works#what-is-synced).
- Las extensiones forman parte de lo que un sitio puede notar. Instale en cada perfil lo que necesite, no todo en todas partes.
- Desde scripts: `/v1/extensions`, `/v1/extensions/assign` y `/v1/{kind}/{id}/extensions`. Consulte la [referencia de endpoints](/docs/reference/api#extensions-and-policies).
