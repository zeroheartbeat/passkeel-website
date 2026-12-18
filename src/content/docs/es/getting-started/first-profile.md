---
title: 'Su primer perfil'
slug: getting-started/first-profile
description: 'Cree un perfil, ábralo, trabaje en él y ciérrelo. Lo que PassKeel configura por usted y qué comprobar cuando un perfil no se abre.'
keywords: 'new profile create open close first profile window create and open device windows macos nuevo perfil crear abrir cerrar primer perfil ventana dispositivo'
---

Un **perfil** es un navegador independiente con sus propias cookies, su historial, sus inicios de sesión guardados, sus extensiones, su proxy y su identidad del dispositivo. Lo que hace en un perfil nunca aparece en otro.

## Crear un perfil

1. En **Browser profiles** (perfiles de navegador), elija **New browser profile** (nuevo perfil de navegador), o pulse <kbd>N</kbd>.
2. Rellene el diálogo. Solo el nombre es obligatorio:

| Campo | Qué hace |
|---|---|
| **Name** (nombre) | Cómo aparece el perfil en la lista y en su ventana. Use un esquema que pueda buscar, como `Shop DE 01`. |
| **Device** (dispositivo) | **Windows** o **macOS**: el sistema operativo que ven los sitios web. De forma predeterminada es el sistema de esta computadora y **no se puede cambiar después**. |
| **Proxy** | Un proxy de su biblioteca, o **Paste a new proxy** (pegar un proxy nuevo) para añadir uno aquí. «Time zone, language and location follow the proxy.» (La zona horaria, el idioma y la ubicación siguen al proxy.) Sin proxy, el perfil usa su propia conexión. |
| **Group** (grupo, opcional) | Un grupo por perfil, para ordenar y filtrar. |
| **Tags** (etiquetas, opcional) | Tantas como quiera, por ejemplo `amazon, vip`. |

3. Elija cómo terminar:
   - **Create and open** (crear y abrir), o <kbd>Enter</kbd>, crea el perfil y lo abre.
   - **Create** (crear), o <kbd>Ctrl</kbd>+<kbd>S</kbd>, lo crea sin abrirlo.
   - **Create and edit settings** (crear y editar ajustes) lo crea y abre el editor.

<div class="pk-note pk-info">

Un perfil macOS en una computadora con Windows funciona, pero algunos sitios aún pueden notar las fuentes y los gráficos de Windows. Para obtener el resultado más coherente, cree perfiles Windows en Windows.

</div>

## Lo que PassKeel configura por usted

No necesita configurar una huella digital. Para cada perfil nuevo, PassKeel genera un conjunto coherente de ajustes que parece una sola computadora real:

- una identidad de navegador (user agent y Client Hints) que coincide con la versión de Keel sobre la que se ejecuta,
- el tamaño y la escala de pantalla de esta computadora, para que una ventana maximizada llene su monitor,
- una tarjeta gráfica de la misma familia que la suya, el número de núcleos de CPU y el tamaño de la memoria,
- las fuentes que incluye la versión de Windows declarada,
- la zona horaria, los idiomas y la ubicación según la ubicación del proxy, y WebRTC limitado al proxy.

La mayoría de las personas nunca los cambian. Qué hace cada ajuste: [Ajustes de la huella digital](/docs/profiles/fingerprint).

Si los ajustes del perfil no coinciden con su proxy (por ejemplo, una zona horaria de otro país), el editor muestra un **Location warning** (aviso de ubicación) con **Match the proxy** (ajustar al proxy). Consulte [Ajuste a la ubicación](/docs/proxies/location).

## Abrir un perfil

Elija **Open** (abrir) en la fila del perfil, selecciónelo y pulse <kbd>O</kbd>, o use el menú de fila.

1. Si el proxy no se comprobó en los últimos cinco minutos, PassKeel lo comprueba primero. Si no funciona, el perfil **no se abre**, para que su dirección IP real no quede expuesta. Consulte [Solución de problemas de proxies](/docs/proxies/troubleshooting).
2. Si el perfil está sincronizado y abierto en otra de sus computadoras, PassKeel pide primero a esa computadora que lo cierre. Consulte [Traspaso](/docs/sync/hand-over).
3. Se abre la ventana del navegador. Su título muestra el nombre del perfil entre corchetes, y su marco usa el color del grupo, para que pueda distinguir las ventanas.

La columna **Status** (estado) muestra **Opening…** (abriendo) y luego **Open · 2 min** (abierto · 2 min) con la memoria y la CPU que usa el perfil.

## Trabajar en el perfil

La ventana es una ventana normal del navegador Chromium: inicie sesión en sitios, abra pestañas, instale extensiones desde Chrome Web Store, use DevTools. Todo se queda dentro de este perfil.

<div class="pk-note pk-tip">

Para dar las mismas extensiones a muchos perfiles, añádalas una vez a la biblioteca **Extensions** (extensiones) y asígnelas en bloque, en lugar de instalarlas en cada ventana. Consulte [Extensiones](/docs/profiles/extensions).

</div>

## Cerrar el perfil

Cierre la ventana del navegador, elija **Close** (cerrar) en la fila o vuelva a pulsar <kbd>O</kbd>. PassKeel cierra el navegador de forma ordenada, guarda el perfil y, si tiene la sesión iniciada, sube sus cambios.

La próxima vez que lo abra, **continúa donde lo dejó**, con las mismas ventanas y pestañas. Para abrir páginas fijas en su lugar, consulte [Páginas de inicio](/docs/profiles/start-pages).

## Si un perfil no se abre

La fila muestra una insignia roja **Didn't open** (no se abrió). Haga clic en ella para ver el motivo y qué hacer:

- **El proxy no funciona**: **Edit proxy** (editar proxy) u **Open anyway** (abrir de todos modos; el navegador se queda entonces sin conexión si el proxy no funciona).
- **Un ajuste de la huella digital no es válido**: **Fix it for me** (arréglelo por mí) reconstruye los ajustes y abre el perfil. Las cookies, el proxy y las páginas de inicio se quedan como están.
- **El navegador se cerró al iniciarse**: **Try again** (intentar de nuevo); **Show log** (mostrar registro) tiene los detalles.

Todos los mensajes y soluciones: [Solución de problemas](/docs/troubleshooting).

## Siguiente paso

Conozca [la lista de perfiles](/docs/getting-started/profile-list).
