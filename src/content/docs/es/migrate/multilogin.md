---
title: 'Pasarse de Multilogin a PassKeel'
nav: 'Desde Multilogin'
slug: migrate/multilogin
description: 'Cómo migrar de Multilogin X (y Multilogin 6) a PassKeel: exporte las cookies de cada perfil, traiga sus proxies e impórtelos en PassKeel.'
keywords: 'migrate from multilogin multilogin alternative multilogin x multilogin 6 export cookies profiles proxies import switch migrar desde multilogin alternativa a multilogin exportar cookies perfiles importar'
---

La exportación de perfiles propia de Multilogin es un archivo `.zip` cifrado que solo Multilogin puede abrir, y Multilogin no exporta la lista de perfiles como hoja de cálculo. Lo que puede traer a PassKeel son las **cookies** de cada perfil y sus **proxies**; los nombres de los perfiles salen de los nombres de los archivos de cookies o de una hoja sencilla. Las huellas digitales no se trasladan: cada perfil recibe una identidad de PassKeel nueva y coherente (consulte [por qué](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Exportar desde Multilogin

### Cookies (Multilogin X)

1. En Multilogin, abra **Profiles › Browser** y detenga los perfiles que quiere trasladar.
2. Selecciónelos, haga clic con el botón derecho, elija **Cookies**, luego **Export cookies**, y confirme con **Export**.

Multilogin guarda un archivo JSON por perfil. Consulte [Cookie export](https://multilogin.com/help/cookies/cookie-export) de Multilogin.

**Multilogin 6** o cualquier versión sin ese menú: abra cada perfil y exporte sus cookies con una extensión de cookies que guarde JSON o `cookies.txt` de Netscape (por ejemplo, EditThisCookie).

### Proxies

Multilogin no documenta una exportación de proxies. Copie el proxy de cada perfil en un archivo de texto, uno por línea, por ejemplo `203.0.113.7:8000:user:pass` o `socks5://user:pass@203.0.113.7:1080`.

### Nombres de los perfiles (opcional)

Para recrear de una vez muchos perfiles con nombres, grupos, notas y proxies, enumérelos en una hoja de cálculo con columnas como `Name`, `Group`, `Notes`, `Tags` y `Proxy`, guárdela como CSV o XLSX e impórtela. PassKeel reconoce esos nombres de columna.

<div class="pk-note pk-info">

No importe la exportación `.zip` de perfiles de Multilogin: está cifrada para Multilogin. PassKeel 2.1.3 y posteriores lo indican y sugieren en su lugar los archivos anteriores.

</div>

## 2. Importar en PassKeel

1. En **Browser profiles** (perfiles de navegador), elija **Import** y luego **From a file** (desde un archivo).
2. Seleccione un archivo de cookies: se convierte en un perfil, con el nombre del archivo, con esas cookies. Repita para cada perfil. O seleccione su hoja o su lista de proxies para crear muchos perfiles a la vez.
3. Elija **Preview**, revise lo que se ha encontrado y elija **Import**.
4. Dé a cada perfil su proxy: ábralo en el editor, o seleccione varios en la lista y use **Proxy** para asignar uno a cada uno desde la [biblioteca de proxies](/docs/proxies/add#assign-proxies-to-profiles).

Para añadir cookies a un perfil que ya existe, use en su lugar la importación de cookies del perfil; consulte [Cookies](/docs/profiles/cookies).

## Qué se traslada

| Desde Multilogin | En PassKeel |
|---|---|
| Cookies (JSON o Netscape) | Cookies, un perfil por archivo |
| Proxies que copie (HTTP, HTTPS, SOCKS5) | Proxies en su biblioteca |
| Nombres, grupos, notas y etiquetas que enumere en una hoja | Nombre del perfil, grupo, notas, etiquetas |
| Ajustes de la huella digital | No se copian: PassKeel los genera de nuevo |
| El archivo `.zip` de perfiles, el almacenamiento local, las extensiones | No se trasladan |

## 3. Revisar el resultado

Abra algunos perfiles y visite sus sitios habituales: con las cookies importadas, la mayoría de las sesiones continúan. Compruebe el proxy de cada perfil en la lista (allí aparece su país) y revise la huella digital de sus perfiles en un sitio de pruebas de huellas: el user agent debe indicar la versión de Chromium de Keel y la zona horaria debe coincidir con el proxy. Después elimine los archivos exportados; contienen cookies en texto plano.

[Descargar PassKeel](/download) · [Precios](/pricing) · [Todas las guías de migración](/docs/migrate)
