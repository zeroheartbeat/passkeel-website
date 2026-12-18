---
title: 'Pasarse de GoLogin a PassKeel'
nav: 'Desde GoLogin'
slug: migrate/gologin
description: 'Cómo migrar de GoLogin a PassKeel: exporte sus perfiles, proxies y cookies de GoLogin, impórtelos en PassKeel y vea qué se traslada con ellos.'
keywords: 'migrate from gologin gologin alternative switch from gologin export gologin profiles csv cookies proxies import migrar desde gologin alternativa a gologin exportar perfiles importar'
---

GoLogin le permite exportar los perfiles como un archivo CSV y las cookies por perfil, y puede copiar los proxies como texto. PassKeel 2.1.3 y posteriores leen los tres. Las huellas digitales no se trasladan: cada perfil recibe una identidad de PassKeel nueva y coherente (consulte [por qué](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Exportar desde GoLogin

### Perfiles (CSV)

En la página **All profiles** de GoLogin, seleccione los perfiles, elija **Export profiles** y guarde el archivo CSV. GoLogin lo documenta en [Profile export and import](https://gologin.com/docs/profile-export-and-import).

El CSV de GoLogin contiene los nombres de los perfiles, las notas, los ajustes del proxy con su usuario y contraseña, las cookies y las URL de inicio (y los ajustes de huella digital, que PassKeel no copia). GoLogin indica que las carpetas y las etiquetas no están incluidas, así que recupérelas en PassKeel con **Groups** (grupos) y **Add a tag to every profile** (añadir una etiqueta a cada perfil), o importe una carpeta cada vez.

**¿Usa la API de GoLogin?** Su lista de perfiles (`GET https://api.gologin.com/browser/v2`) guardada como archivo `.json` también se importa, con carpetas y etiquetas: PassKeel la reconoce como GoLogin y asigna `name`, `notes`, `folders`, `tags` y los ajustes de `proxy`. La API devuelve 30 perfiles por página; guarde cada página como un archivo aparte.

### Cookies (por perfil)

En un perfil, abra su menú **⋯**, elija **Cookies** y luego **Export**. GoLogin exporta un perfil cada vez; consulte [Cookies import and export](https://gologin.com/docs/browser-profiles/profile-features/browser-cookies/cookies-import-and-export). Al importar un archivo de cookies en PassKeel se crea un perfil con esas cookies.

### Proxies

GoLogin no documenta una exportación de proxies (los proxies sí viajan dentro del CSV de perfiles). Para importar los proxies por separado, copie sus líneas de proxy desde donde las guarde (o desde su proveedor de proxies) en un archivo de texto, una por línea. PassKeel lee los formatos que usa GoLogin, incluido un nombre al final:

```
203.0.113.1:8000:login:password
socks5://login:password@203.0.113.2:8000:Office
socks5://login:password@203.0.113.3:8000[https://change-ip.example]:Mobile
```

El enlace de cambio de IP y el nombre se omiten. Un formato necesita editarse antes: `http://host:port:login:password:name` (con un nombre después de la contraseña), porque una contraseña puede contener `:`; quite la parte `:name`.

Los proxies integrados de GoLogin no se pueden trasladar: su dirección y sus credenciales se quedan en GoLogin. Las filas que usan uno muestran un error en la revisión; elija **Proxies from the library, in turn** (proxies de la biblioteca, por turnos) o **No proxy** (sin proxy) y luego dé a esos perfiles un proxy propio.

## 2. Importar en PassKeel

1. En **Browser profiles** (perfiles de navegador), elija **Import**, luego **From a file** (desde un archivo), y seleccione el archivo CSV, JSON, de cookies o de proxies.
2. Elija **Preview**. Revise las columnas: cada una muestra cómo se importa (**Imported as**, importado como). Si una columna de GoLogin no se reconoció, elija su campo en la lista.
3. Elija sus opciones de **Groups** y **Proxies** y, opcionalmente, **Add a tag to every profile** (por ejemplo `from-gologin`).
4. Elija **Import**.

Una lista de proxies crea un perfil por proxy; puede cambiarles el nombre después, o asignar los proxies a perfiles importados desde la [biblioteca de proxies](/docs/proxies/add#assign-proxies-to-profiles).

## Qué se traslada

| Desde GoLogin | En PassKeel |
|---|---|
| Nombre del perfil, notas | Nombre, notas |
| Carpetas (solo lista de la API; la primera carpeta) | Grupo |
| Etiquetas (solo lista de la API) | Etiquetas |
| Proxy (HTTP, HTTPS, SOCKS5 con usuario y contraseña) | Proxy, añadido una vez a su biblioteca |
| Cookies (JSON o Netscape) | Cookies |
| URL de inicio | Páginas de inicio |
| User agent, sistema operativo, WebGL, canvas, fuentes, resolución, zona horaria, idioma, geolocalización, WebRTC | No se copian: PassKeel los genera de nuevo |
| Proxies integrados de GoLogin, marcadores, extensiones | No se trasladan; vuelva a instalar las extensiones en el perfil |

## 3. Revisar el resultado

Abra algunos perfiles y compruebe que cada proxy funciona (su país aparece en la lista de perfiles) y que sus sitios le siguen reconociendo. Revise la huella digital de sus perfiles en un sitio de pruebas de huellas: el user agent debe indicar la versión de Chromium de Keel y la zona horaria debe coincidir con el proxy. Después elimine los archivos de exportación: contienen contraseñas de proxies y cookies en texto plano.

¿Compara planes? Consulte [PassKeel frente a GoLogin](/blog/passkeel-vs-gologin) y [Precios](/pricing). [Descargar PassKeel](/download).
