---
title: 'Pasarse de Octo Browser a PassKeel'
nav: 'Desde Octo Browser'
slug: migrate/octo-browser
description: 'Cómo migrar de Octo Browser a PassKeel: traiga su hoja de Bulk Create, sus proxies y sus cookies, e impórtelos en PassKeel.'
keywords: 'migrate from octo browser octo browser alternative switch export cookies bulk create template proxies import migrar desde octo browser alternativa a octo browser exportar cookies plantilla importar'
---

La exportación de perfiles de Octo Browser (archivos `.octo`) solo se abre en Octo Browser, pero su hoja de **Bulk Create**, sus formatos de proxy y su exportación de cookies funcionan con PassKeel. Las huellas digitales no se trasladan: cada perfil recibe una identidad de PassKeel nueva y coherente (consulte [por qué](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Exportar desde Octo Browser

### Perfiles: la hoja de Bulk Create

Si creó perfiles en Octo a partir de una hoja (el **⋯** junto a **Create Profile** › **Bulk Create**, con la plantilla en la esquina inferior izquierda de la ventana), importe ese mismo archivo CSV, TXT o XLSX en PassKeel. PassKeel reconoce los campos de Octo: **Profile Name**, **Description**, **Cookies**, **Proxy**, **User Agent**, **OS** y **Folder**. Consulte [Profiles in bulk](https://docs.octobrowser.net/en/profiles/profiles-in-bulk/) de Octo.

¿No tiene una? Octo no exporta la lista de perfiles como hoja de cálculo; rellene la misma plantilla con los nombres, las carpetas y los proxies de sus perfiles, o cree una hoja sencilla con las columnas `Name`, `Group`, `Notes`, `Proxy`.

<div class="pk-note pk-info">

Los archivos de exportación `.octo` de Octo están empaquetados solo para Octo Browser. PassKeel 2.1.3 y posteriores lo indican si elige uno, y sugieren en su lugar los archivos de esta página.

</div>

### Cookies

En un perfil de Octo en ejecución, elija el icono **Export cookies** arriba a la derecha (o pulse <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>). Octo guarda las cookies como JSON, un perfil cada vez. Consulte [Export cookies](https://docs.octobrowser.net/en/cookies/export-cookies/) de Octo.

### Proxies

Copie sus proxies en un archivo de texto, uno por línea. PassKeel lee todos los formatos que documenta Octo:

```
http://203.0.113.20:3128
socks5://login:password:203.0.113.21:1080
socks5://login:password@203.0.113.22:1080
http://203.0.113.23:3128:login:password
```

## 2. Importar en PassKeel

1. En **Browser profiles** (perfiles de navegador), elija **Import**, luego **From a file** (desde un archivo), y seleccione la hoja o la lista de proxies.
2. Elija **Preview**. Para una hoja de Octo, la revisión la identifica como Octo Browser. Revise cómo se importa cada columna (**Imported as**, importado como).
3. En **Groups** (grupos), elija **From the file (missing groups are created)** (del archivo; se crean los grupos que falten) para convertir las carpetas de Octo en grupos. Elija su opción de **Proxies** y, opcionalmente, **Add a tag to every profile** (añadir una etiqueta a cada perfil; por ejemplo `from-octo`).
4. Elija **Import**.
5. Para el archivo de cookies de cada perfil: impórtelo en la pestaña **Cookies** de ese perfil (**Import…**), o impórtelo desde **Browser profiles › Import** para crear con él un perfil nuevo. Consulte [Cookies](/docs/profiles/cookies).

## Qué se traslada

| Desde Octo Browser | En PassKeel |
|---|---|
| Profile Name | Nombre |
| Description | Notas |
| Folder | Grupo |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, añadido una vez a su biblioteca |
| Cookies (JSON o Netscape) | Cookies |
| User Agent, OS | No se copian: PassKeel los genera de nuevo |
| Proxies SSH | No compatibles: la fila muestra un error; impórtela con otra opción de proxy |
| Archivos de perfil `.octo`, extensiones | No se trasladan |

## 3. Revisar el resultado

Abra algunos perfiles y compruebe cada proxy en la lista (allí aparece su país) y que sus sitios le siguen reconociendo. Revise la huella digital de sus perfiles en un sitio de pruebas de huellas: el user agent debe indicar la versión de Chromium de Keel y la zona horaria debe coincidir con el proxy. Después elimine los archivos de exportación: contienen cookies y contraseñas de proxies en texto plano.

[Descargar PassKeel](/download) · [Precios](/pricing) · [Todas las guías de migración](/docs/migrate)
