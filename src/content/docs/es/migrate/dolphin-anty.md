---
title: 'Pasarse de Dolphin Anty a PassKeel'
nav: 'Desde Dolphin Anty'
slug: migrate/dolphin-anty
description: 'Cómo migrar de Dolphin Anty a PassKeel: exporte las cookies en bloque, traiga sus perfiles y proxies e impórtelos en PassKeel.'
keywords: 'migrate from dolphin anty dolphin anty alternative switch export cookies profiles proxies mass import template migrar desde dolphin anty alternativa a dolphin anty exportar cookies perfiles importar plantilla'
---

Dolphin Anty exporta las cookies en bloque, y sus perfiles pueden trasladarse como una hoja (la plantilla de Mass import que quizá ya haya rellenado) o, si usa la API de Dolphin, como su lista de perfiles. Las huellas digitales no se trasladan: cada perfil recibe una identidad de PassKeel nueva y coherente (consulte [por qué](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Exportar desde Dolphin Anty

### Cookies

En la lista de perfiles, marque los perfiles y elija **Export cookies**. Los archivos se guardan en su carpeta Descargas como JSON. Consulte la [guía de gestión de perfiles](https://dolphin-anty.com/blog/en/profile-management-in-dolphin-anty/) de Dolphin.

### Perfiles

Dolphin Anty no ofrece una exportación de la lista de perfiles como hoja de cálculo. Tiene tres opciones:

- **La plantilla de Mass import que ya usó.** Si creó perfiles en Dolphin a partir de su plantilla de Excel (**Profiles › + › Mass import › Download the template**), importe ese mismo archivo en PassKeel. Sus columnas (nombre, cookies, tipo de proxy, proxy, user agent, notas) se reconocen por su nombre.
- **La lista de perfiles de la API de Dolphin** (para usuarios técnicos, en planes que incluyen la API): guarde la respuesta de `GET https://dolphin-anty-api.com/browser_profiles` como archivo `.json`. PassKeel 2.1.3 y posteriores leen sus campos `name`, `tags`, `notes` y `proxy` (tipo, host, puerto, usuario, contraseña).
- **Una hoja sencilla** que cree usted mismo con columnas como `Name`, `Group`, `Notes`, `Tags`, `Proxy`.

### Proxies

Copie sus proxies en un archivo de texto, uno por línea, en cualquier formato habitual: `host:port`, `host:port:login:password`, `login:password@host:port`, con o sin un tipo como `socks5://`.

## 2. Importar en PassKeel

1. En **Browser profiles** (perfiles de navegador), elija **Import**, luego **From a file** (desde un archivo), y seleccione la hoja, el JSON o el archivo de proxies.
2. Elija **Preview**. Revise cómo se importa cada columna (**Imported as**, importado como); elija un campo para cualquier columna que no se haya reconocido.
3. Elija sus opciones de **Groups** (grupos) y **Proxies** y, opcionalmente, **Add a tag to every profile** (añadir una etiqueta a cada perfil; por ejemplo `from-dolphin`).
4. Elija **Import**.
5. Para las cookies exportadas por separado, importe el archivo de cookies de cada perfil en la pestaña **Cookies** de ese perfil (**Import…**), o importe el archivo de cookies desde **Browser profiles › Import** para crear con él un perfil nuevo. Consulte [Cookies](/docs/profiles/cookies).

## Qué se traslada

| Desde Dolphin Anty | En PassKeel |
|---|---|
| Nombre, notas, etiquetas | Nombre, notas, etiquetas |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, añadido una vez a su biblioteca |
| Cookies (JSON) | Cookies |
| User agent y otros ajustes de la huella digital | No se copian: PassKeel los genera de nuevo |
| Proxies SSH | No compatibles: la fila muestra un error; impórtela con otra opción de proxy |
| Enlaces de cambio de IP de Dolphin, nombres de proxy, almacenamiento local, extensiones | No se trasladan |

## 3. Revisar el resultado

Abra algunos perfiles y compruebe cada proxy en la lista (allí aparece su país) y que sus sitios le siguen reconociendo. Revise la huella digital de sus perfiles en un sitio de pruebas de huellas: el user agent debe indicar la versión de Chromium de Keel y la zona horaria debe coincidir con el proxy. Después elimine los archivos de exportación: contienen cookies y contraseñas de proxies en texto plano.

[Descargar PassKeel](/download) · [Precios](/pricing) · [Todas las guías de migración](/docs/migrate)
