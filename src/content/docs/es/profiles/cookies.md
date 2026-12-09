---
title: 'Cookies'
slug: profiles/cookies
description: 'Exporte e importe las cookies de un perfil en formato JSON (Cookie-Editor, EditThisCookie) o cookies.txt de Netscape, y gestione los permisos de ubicación.'
keywords: 'cookies import export json netscape cookies.txt cookie-editor editthiscookie merge replace location permission geolocation importar exportar combinar reemplazar permiso de ubicación geolocalización'
---

Cada perfil guarda sus propias cookies. La pestaña **Cookies** del editor de perfiles las exporta y las importa, tanto si el perfil está abierto como cerrado.

## Formatos

| Formato | Lo usan |
|---|---|
| **JSON** («Cookie-Editor or EditThisCookie») | Las extensiones Cookie-Editor y EditThisCookie, y la mayoría de las apps multiperfil |
| **Netscape cookies.txt** | `curl`, `wget`, `yt-dlp` y muchos scripts |

Al importar, **Detect** (detectar) reconoce el formato por sí solo.

## Exportar cookies

1. Abra el editor del perfil y elija la pestaña **Cookies**.
2. En **Export**, elija el formato.
3. Elija **Save file** (guardar archivo: `cookies-<profile name>.json` o `.txt`) o **Copy** (copiar).

<div class="pk-note pk-warning">

Las cookies exportadas equivalen a tener la sesión iniciada: cualquiera que tenga el archivo puede usar las sesiones que contiene. Mantenga las exportaciones en privado y elimínelas cuando termine.

</div>

## Importar cookies

1. Elija **Import…** en la pestaña **Cookies**.
2. **Choose a file…** (elegir un archivo: .json o .txt), o pegue las cookies en **Or paste cookies here** (o pegue aquí las cookies).
3. Elija qué ocurre con las **Existing cookies** (cookies existentes) del perfil:
   - **Keep (merge)** (conservar, combinar): se añaden las cookies importadas, sustituyendo las que tengan el mismo nombre, dominio y ruta.
   - **Delete first (replace)** (eliminar primero, reemplazar): se eliminan todas las cookies del perfil y luego se importan estas. PassKeel le pide confirmación.
4. Mantenga marcado **Skip cookies the browser would reject** (omitir las cookies que el navegador rechazaría) para dejar fuera las cookies no válidas.
5. Elija **Import**. El resultado dice, por ejemplo, «214 cookies imported, 3 expired skipped» (214 cookies importadas, 3 caducadas omitidas).

## Conviene saber

- Las cookies de un perfil sincronizado **cerrado** se cambian en su copia local; si el perfil aún se está sincronizando, PassKeel espera primero a que termine (hasta dos minutos).
- Un perfil [bloqueado con su PIN](/docs/profiles/protection) tiene las cookies cifradas; ábralo para trabajar con ellas.
- Para importar cookies en **muchos perfiles a la vez**, use el [asistente de importación](/docs/profiles/create#import-profiles): una hoja de cálculo con una columna de cookies, o un archivo de cookies por perfil.
- Desde scripts: `GET` y `POST /v1/profiles/{id}/cookies` (JSON o Netscape). Consulte la [referencia de endpoints](/docs/reference/api#profiles).
- En un equipo, exportar las cookies de un perfil compartido requiere el permiso **Export data and automate** (exportar datos y automatizar).

## Permiso de ubicación <span id="location-permission"></span>

La sección **Location permission** (permiso de ubicación) de la misma pestaña lista los sitios autorizados a leer la ubicación que declara el perfil sin preguntar: «Sites allowed to read the location the profile claims, without asking.»

- Añada un sitio por su origen (por ejemplo `https://example.com`) y elija **Allow** (permitir) o **Block** (bloquear); **Remove** (quitar) elimina la entrada.
- Estos permisos se cambian con el perfil cerrado. Con el perfil abierto verá «Close the profile to change site permissions.» (cierre el perfil para cambiar los permisos de los sitios).

Qué ubicación declara el perfil se describe en [Ajustes de la huella digital](/docs/profiles/fingerprint#geolocation).
