---
title: 'Pasar de GoLogin, Dolphin Anty u Octo Browser: qué se importa y qué comprobar después'
description: 'Un plan práctico para cambiar un equipo a PassKeel: qué exporta cada herramienta, qué trae la importación, qué se queda atrás y qué comprobar antes de retirar la herramienta anterior.'
date: 2026-12-12
tags: ['migration', 'guides']
---

Cambiar el navegador en el que su equipo trabaja cada día no es algo que nadie haga por gusto. Tiene cientos de perfiles, cada uno ligado a un cliente, una tienda o una cuenta de pruebas, y cada uno tiene un proxy y unas sesiones de las que depende alguien. Si está pensando en pasar de GoLogin, Dolphin Anty u Octo Browser a PassKeel, este artículo es para quien tiene que planificar el cambio: el responsable de operaciones, quien dirige una agencia o esa persona del equipo que «sabe de navegadores».

En pocas palabras: los nombres, grupos, etiquetas, notas, proxies y cookies vienen con usted. Las huellas no, y es a propósito. Y el trabajo posterior a la importación importa tanto como la propia importación.

## Qué viene con usted y qué se queda atrás

Antes de exportar nada, conviene saber qué lee realmente PassKeel.

**Viene con usted:**

- Nombres de perfil, notas y etiquetas
- Grupos (a partir de carpetas, cuando la exportación las incluye)
- Proxies: HTTP, HTTPS y SOCKS5, con usuario y contraseña. Cada uno se añade una sola vez a su biblioteca de proxies y se reutiliza, sin duplicados.
- Cookies, en formato JSON o Netscape `cookies.txt`, para seguir con la sesión iniciada donde las cookies lo permitan
- Páginas de inicio

**Se queda atrás:**

- Los ajustes de huella de la otra herramienta: user agent, sistema, pantalla, WebGL, canvas, fuentes, zona horaria, idioma, CPU y memoria
- Contraseñas y secretos 2FA introducidos en la otra herramienta
- El almacenamiento local, el historial y las contraseñas guardadas dentro de los perfiles antiguos
- Las extensiones (las reinstala en el perfil)
- Los proxies SOCKS4, SSH y Tor, que PassKeel no admite

Lo de las huellas sorprende a mucha gente, así que vale la pena explicarlo. Una huella solo se sostiene cuando todas sus partes coinciden: la versión del navegador, el user agent, la tarjeta gráfica, la pantalla y la ubicación del proxy. Los valores generados para el motor de otra herramienta, a menudo en otro ordenador, rara vez coinciden con el navegador que PassKeel ejecuta de verdad. Un sitio que compara una señal con otra ve la discrepancia, y una discrepancia resulta más rara que un dispositivo corriente. Por eso cada perfil importado recibe una identidad nueva y coherente, del mismo generador que un perfil nuevo: basada en la familia gráfica real de su ordenador, con la zona horaria y el idioma tomados del proxy del perfil. Más en [Huellas del navegador: por qué la coherencia gana a la aleatoriedad](/es/blog/fingerprint-consistency).

## Exportar desde cada herramienta

Cada una de las tres exporta de forma distinta. Esto es lo que funciona hoy; las guías completas están en [Pasarse a PassKeel](/es/docs/migrate).

### GoLogin

En la página **All profiles** de GoLogin, seleccione los perfiles y elija **Export profiles** para obtener un CSV. Contiene nombres, notas, ajustes de proxy con usuario y contraseña, cookies y URL de inicio. Según GoLogin, las carpetas y etiquetas no están en ese CSV, así que importe una carpeta cada vez y elija el grupo en PassKeel, o use la opción de etiqueta que se describe más abajo.

Si alguien de su equipo usa la API de GoLogin, la lista de perfiles que devuelve, guardada como archivo `.json`, también se importa, y esa sí incluye carpetas y etiquetas. Llega en páginas de 30 perfiles; guarde cada página en su propio archivo.

Hay algo que no se puede trasladar: los proxies integrados de GoLogin. Su dirección y sus credenciales se quedan en GoLogin. Las filas que usan uno muestran un error en la vista previa; elija otra opción de proxy y dé a esos perfiles un proxy propio.

### Dolphin Anty

Dolphin Anty no exporta la lista de perfiles como hoja de cálculo, pero hay tres buenas vías:

- Si creó perfiles con la plantilla **Mass import** de Dolphin, importe ese mismo archivo. Sus columnas se reconocen por el nombre.
- En los planes que incluyen la API de Dolphin, su lista de perfiles guardada como `.json` se importa con nombres, etiquetas, notas y proxies.
- O cree una hoja sencilla con columnas como `Name`, `Group`, `Notes`, `Tags` y `Proxy`.

Para las cookies, marque los perfiles en Dolphin y elija **Export cookies**; obtendrá archivos JSON en su carpeta de Descargas.

### Octo Browser

Los archivos de perfil `.octo` solo se abren en Octo Browser. Si elige uno, PassKeel se lo indica. Lo que sí funciona es la hoja **Bulk Create** de Octo: si creó perfiles con ella, importe el mismo archivo CSV, TXT o XLSX, y PassKeel reconoce sus campos, incluido **Folder**. Las cookies se exportan de un perfil abierto cada vez (el icono **Export cookies** de Octo, o <kbd>Ctrl</kbd>+<kbd>Mayús</kbd>+<kbd>K</kbd>).

### Solo los proxies

Con las tres herramientas también puede pegar los proxies en un archivo de texto, uno por línea, en las formas habituales (`host:port`, `host:port:login:password`, `login:password@host:port`, con o sin `socks5://` delante). Una lista de proxies crea un perfil por proxy; también puede asignar después los proxies a perfiles existentes desde la biblioteca de proxies.

## La importación

En la pantalla **Profiles**, elija **Import**. El asistente **Import profiles** lee CSV, TSV, XLSX, TXT de AdsPower, JSON, archivos de cookies y listas de proxies, hasta 24 MB y 5.000 filas cada vez.

Elija primero **Preview**. Todavía no cambia nada. La vista previa muestra el formato detectado, cada columna y como qué se importa (**Imported as**), y cada fila con algún problema. Si una columna no se reconoció, elija su campo en la lista y la vista previa se actualiza.

Después, tres decisiones:

- **Groups**: From the file (missing groups are created), All in one group o No group.
- **Proxies**: From the file (added to the proxy library), Proxies from the library, in turn o No proxy.
- **Add a tag to every profile**: por ejemplo `from-gologin` o `import-2026-12`. Es la forma más sencilla de encontrar el lote y revisarlo perfil por perfil más tarde.

La importación tiene que caber en su plan. Si no cabe, el asistente dice cuántos perfiles caben y ofrece importar solo los primeros. Free admite 5 perfiles, Solo 50, Pro 200 y Team 1.000; todos los planes tienen todas las funciones, importación incluida. Consulte los [Precios](/es/pricing).

## Un orden sensato para un equipo

Para una empresa, un cambio gradual es más seguro que hacerlo todo en un fin de semana. Por ejemplo:

1. **Empezar por un grupo.** Importe diez o veinte perfiles de un cliente o de una tienda, con una etiqueta. Deje que las personas que los usan trabajen unos días en PassKeel.
2. **Iniciar sesión una vez a mano donde importa.** Los sitios pueden notar que una cuenta inicia sesión ahora desde otro dispositivo, igual que si comprara un portátil nuevo. Las cookies ayudan, pero en las cuentas importantes inicie sesión una vez en el perfil nuevo y siga usándolo con el mismo proxy.
3. **Trasladar el resto grupo a grupo**, cada uno con su etiqueta.
4. **Configurar el acceso.** Cuando los perfiles estén sincronizados, compártalos con sus compañeros, o comparta un grupo entero para que los perfiles nuevos que entren en él se incluyan solos. Elija qué puede hacer cada persona: abrir, editar ajustes, ver la contraseña del proxy, exportar datos y automatizar. Consulte [Compartir, permisos y transferencias](/es/docs/teams/sharing).

Si durante la prueba varias personas importaron perfiles en sus propios espacios, **Move to another workspace** los pasa al equipo.

## Qué comprobar después

No retire la herramienta anterior hasta que pasen estas comprobaciones:

- **Los proxies funcionan.** Abra algunos perfiles. La lista de perfiles muestra el país de cada proxy; compruebe que es el esperado.
- **Las sesiones se mantienen.** Visite los sitios importantes y compruebe que le siguen reconociendo, o inicie sesión a mano.
- **La huella es coherente.** Abra la [comprobación de huella](/es/fingerprint-check) dentro de un perfil importado. El user agent debe indicar la versión de Chromium de Keel, y la zona horaria y el idioma deben coincidir con el proxy.
- **Las extensiones han vuelto.** Reinstale las que necesite cada perfil.
- **Los archivos exportados se han borrado.** Las exportaciones de cualquiera de estas herramientas contienen cookies y contraseñas de proxy en texto plano. Cuando todo esté comprobado, bórrelas, incluidas las copias en Descargas y en chats.

## Lo que PassKeel no hace

Conviene dejarlo claro. PassKeel no copia las huellas de otra herramienta y no puede trasladar proxies que pertenecen al servicio de otro proveedor. No es una VPN, y una huella por sí sola no hace anónimo a nadie. Tampoco cambia las reglas de los sitios que usa: si un marketplace o una red publicitaria limita cuántas cuentas puede tener una empresa, cumpla sus reglas. PassKeel mantiene cuentas legítimas separadas y ordenadas; no es una forma de saltarse las condiciones de una plataforma.

## Para empezar

[Descargue PassKeel](/es/download) desde Microsoft Store y empiece por la guía de su herramienta actual: [GoLogin](/es/docs/migrate/gologin), [Dolphin Anty](/es/docs/migrate/dolphin-anty) u [Octo Browser](/es/docs/migrate/octo-browser). Si aún está comparando, [PassKeel vs GoLogin](/es/blog/passkeel-vs-gologin) pone los dos frente a frente.
