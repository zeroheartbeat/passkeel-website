---
title: 'Keel Browser'
slug: keel-browser
description: 'Keel es nuestro navegador basado en Chromium: instálelo por separado, qué cambia respecto a Chromium, Memory Saver y cómo Keel Engine ejecuta cada perfil de PassKeel.'
keywords: 'keel browser chromium 160 install microsoft store winget 9NKLMVT3PPZK update uninstall memory saver sleeping tabs widevine engine keel engine managed mode navegador instalar actualizar desinstalar pestañas en reposo motor modo gestionado'
---

Keel es nuestro propio navegador, compilado a partir de Chromium 160. Existe en dos compilaciones del mismo código:

- **Keel Browser**, un navegador que puede instalar y usar por separado, gratis.
- **Keel Engine**, la compilación que PassKeel lanza para cada perfil. No se instala aparte: viene con PassKeel.

![La página de nueva pestaña de Keel con su barra de pestañas, la barra de herramientas, un cuadro de búsqueda y un botón Customize Keel.](../../../assets/shots/keel/keel-new-tab.webp)

## Instalar Keel Browser

Keel Browser está en Microsoft Store (Windows 10 versión 2004 o posterior, o Windows 11, de 64 bits). Elija la insignia **Download from the Microsoft Store** en la [página de descarga](/download#keel) y luego **Obtener** (o **Instalar**) en la Store, o busque **Keel Browser** en la app Microsoft Store. Desde un terminal (PowerShell o Símbolo del sistema), use winget:

```powershell
winget install --id 9NKLMVT3PPZK --source msstore
```

Se instala para su usuario de Windows sin derechos de administrador y añade Keel al menú Inicio. Microsoft lo firma, así que Windows lo instala sin advertencias.

Keel no se convierte por sí solo en el navegador predeterminado y no añade servicios ni tareas programadas. Para que sea su navegador predeterminado, elíjalo en **Configuración > Aplicaciones > Aplicaciones predeterminadas** de Windows.

### Actualizaciones

Microsoft Store actualiza Keel automáticamente. Para actualizarlo de inmediato, abra la Store, vaya a **Biblioteca** (o **Descargas**) y elija **Obtener actualizaciones**, o ejecute `winget upgrade --id 9NKLMVT3PPZK`.

### Desinstalar

Use **Configuración > Aplicaciones > Aplicaciones instaladas > Keel Browser > Desinstalar**, o `winget uninstall --id 9NKLMVT3PPZK`. Como con otras apps de la Store, al desinstalar también se eliminan de esta computadora los datos de navegación de Keel (marcadores, historial, contraseñas guardadas, ajustes). Para conservar sus marcadores, expórtelos antes: **Bookmarks > Bookmark manager > Export bookmarks** (marcadores > administrador de marcadores > exportar marcadores).

### Pasar de la versión de instalador <span id="moving-from-the-setup-version"></span>

Antes de que Keel Browser estuviera en Microsoft Store, se distribuía como un programa de instalación. Esa versión no se actualiza por sí sola a la versión de la Store. Para pasarse:

1. Cierre todas las ventanas de Keel.
2. Desinstale la versión de instalador en **Configuración > Aplicaciones > Aplicaciones instaladas > Keel**. Así se conservan sus datos de navegación en `%LOCALAPPDATA%\Keel\User Data`.
3. Instale Keel Browser desde Microsoft Store (vea más arriba). Se abre con los datos de navegación que dejó la versión de instalador.

No mantenga ambas instaladas: las dos no comparten los cambios que haga después del paso.

## Qué cambia Keel

Por debajo es Chromium, así que los sitios funcionan como en Chrome, y están todas las extensiones de Chrome Web Store, DevTools, el visor de PDF, la impresión, el corrector ortográfico y la Navegación segura. Lo que cambia es lo que se ejecuta de forma predeterminada:

- **Eliminado de la compilación:** los recursos de Gemini y el servicio de modelos de IA en el dispositivo, RV y RA, el host de Escritorio remoto de Chrome, Cast, Live Caption, Lens, el modo en segundo plano y Family Link.
- **Desactivado:** Gemini en Chrome, Privacy Sandbox Topics y los informes de atribución, las sugerencias y descargas de modelos de Optimization Guide, Journeys y las funciones de compras.
- **El inicio de sesión de Google** está desactivado de forma predeterminada, y no hay estadísticas de uso ni informes de fallos salvo que los active.
- **Multimedia:** se incluye la reproducción de H.264, AAC y MP3. Widevine (para vídeo protegido) se descarga solo unos minutos después del primer inicio; la protección a nivel de hardware no está disponible.

Las funciones que necesitan las claves de API de Google (inicio de sesión y sincronización de Google, Translate, reconocimiento de voz en el servidor, ubicación por red) no funcionan en Keel.

## Memory Saver

Memory Saver está **activado desde el primer inicio**, en **Maximum** (máximo): las pestañas que no ha usado desde hace un rato (unas dos horas) se descartan para liberar su memoria, y se recargan al hacer clic en ellas.

- Las pestañas en reposo se reconocen fácilmente: un título atenuado y un icono gris y desvaído.
- Los sitios de feeds (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) esperan más antes de entrar en reposo.
- Cuando una pestaña se activa, Keel restaura la posición de desplazamiento en la mayoría de los sitios.
- Cámbielo en **Settings > Performance** (ajustes > rendimiento) o desactívelo.

![La barra de pestañas de Keel con dos pestañas en reposo atenuadas junto a pestañas activas.](../../../assets/shots/keel/keel-sleeping-tabs.webp)

![Los ajustes de rendimiento de Keel con Memory Saver activado y en Maximum.](../../../assets/shots/keel/keel-settings-performance.webp)

## Varios monitores

Con los monitores en modo extendido, Chromium podía abrir menús, burbujas y ventanas emergentes en el monitor equivocado cuando se forzaba la escala de pantalla. Keel lo corrige en el código de pantalla, así que los menús, las burbujas, las ventanas emergentes y las posiciones de las ventanas aparecen en la pantalla correcta.

## El motor dentro de PassKeel <span id="the-engine-inside-passkeel"></span>

Cada perfil de PassKeel se ejecuta en **Keel Engine**. Se presenta como Chromium normal, así que un perfil puede declarar de forma coherente que es Chrome o Edge, y añade un modo gestionado pensado para los gestores de perfiles:

- Los ajustes de un perfil llegan a los procesos del navegador, de red, de GPU y de página **antes de que cargue la primera página**, en cada marco, ventana emergente y worker. Sin extensiones, scripts inyectados ni anulaciones de DevTools. Consulte [Ajustes de la huella digital](/docs/profiles/fingerprint).
- Las contraseñas de los proxies y la clave de almacenamiento del perfil llegan al motor por un canal privado, nunca en un archivo ni en la línea de comandos.
- El motor rechaza los puertos de depuración remota; sus herramientas se conectan a través del puente de PassKeel protegido con token (consulte [Conectar Puppeteer, Playwright o Selenium](/docs/automation/connect)).
- Con un proxy definido, nada recurre a una conexión directa, los nombres de host se resuelven a través del proxy y se bloquea el UDP que no se puede enviar por el proxy.
- Los ajustes que se contradicen entre sí se rechazan con un error claro, en lugar de producir una identidad a medio camino entre real y falsa.
- El [sincronizador de ventanas](/docs/automation/synchronizer) usa la captura y reproducción de entrada del propio motor.
- Un perfil conserva la tarjeta gráfica que declara cuando se abre en una computadora con otro hardware. El dibujo sigue usando la GPU de esta computadora, y las fuentes, los emoji y los controles de formulario siguen siendo los de la computadora.

Keel Engine conserva el conjunto normal de funciones de Chrome (no elimina funciones de Google, ya que un perfil que declara ser Chrome debe comportarse como Chrome). Su Memory Saver está en **Balanced** (equilibrado, unas cuatro horas).

PassKeel instala y actualiza el motor por sí mismo; no hace falta instalar Keel Browser, y hacerlo no le afecta.

## Plataformas

Por ahora, solo Windows 10 y 11 (64 bits). macOS y Linux están previstos.

<div class="pk-note pk-planned">

Actualizaciones automáticas para el navegador independiente, y compilaciones para macOS y Linux.

</div>

Consulte la [página del producto Keel Browser](/products/keel-browser) y las [notas de la versión](/release-notes#keel).
