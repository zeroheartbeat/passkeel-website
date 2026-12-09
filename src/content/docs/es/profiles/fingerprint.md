---
title: 'Ajustes de la huella digital'
slug: profiles/fingerprint
description: 'Qué hace cada ajuste de la huella digital, las reglas de coherencia que aplica PassKeel, cuándo cambiar un ajuste y cómo funcionan New fingerprint, Fix it for me y el editor JSON.'
keywords: 'fingerprint user agent client hints screen resolution dpr gpu webgl webgpu canvas audio noise fonts hardware concurrency device memory time zone language locale geolocation webrtc dns doh edge chrome json editor regenerate new fingerprint fix it for me huella digital resolución de pantalla tarjeta gráfica ruido fuentes memoria zona horaria idioma configuración regional geolocalización editor json regenerar'
---

Una huella digital del navegador es todo lo que un sitio web puede medir sobre un navegador y la computadora que hay debajo: el navegador y su versión, la pantalla, la tarjeta gráfica, las fuentes, la zona horaria, los idiomas y más. Los sitios combinan todo eso en la imagen de un dispositivo.

PassKeel da a cada perfil su propia huella digital, generada para que **todos los valores encajen entre sí**, como en una computadora real. Los valores se aplican dentro del navegador Keel antes de que cargue la primera página, en cada página, marco y worker, y son los mismos cada vez que se abre el perfil.

<div class="pk-note pk-info">

La mayoría de las personas nunca cambian un ajuste de la huella digital. La coherencia importa más que cualquier valor aislado: un valor «poco habitual» que encaja con el resto del dispositivo llama mucho menos la atención que un valor «habitual» que lo contradice. Si tiene dudas, deje los ajustes generados como están.

</div>

## La pestaña Fingerprint

Abra el editor de un perfil y elija **Fingerprint** (huella digital). Arriba, un resumen de una línea describe el dispositivo, por ejemplo «Windows · Chrome 160 · 1920×1080 · Intel graphics · Time zone and language follow the proxy» (la zona horaria y el idioma siguen al proxy).

- **New fingerprint** (nueva huella digital) vuelve a crear los ajustes (consulte [más abajo](#new-fingerprint-and-fix-it-for-me)).
- **Fit this monitor** (ajustar a este monitor) define la pantalla del perfil con el tamaño y la escala del monitor de esta computadora, para que una ventana maximizada lo llene. Los demás ajustes se quedan como están. (No disponible para perfiles macOS.)
- **Browser** (navegador): **Google Chrome** (el predeterminado) o **Microsoft Edge**.
- **Show details** (mostrar detalles) lista los valores actuales. Cada uno está generado, tomado de esta computadora (se muestra como «This computer's», el de esta computadora) o definido por usted.

Todos los demás valores se editan en el editor JSON: **⋯ > Edit as JSON…** (editar como JSON) en el encabezado del editor.

Los cambios se aplican la próxima vez que se abre el perfil.

## Los ajustes, uno a uno

### Sistema operativo (Device) <span id="operating-system-device"></span>

**Qué es:** el sistema que ven los sitios web: Windows o macOS. Se elige al crear el perfil y **no se puede cambiar** después, porque demasiados valores (fuentes, gráficos, barras de desplazamiento, cadenas de plataforma) dependen de él.

Un perfil solo se abre en una computadora de la misma familia de sistemas. La excepción: los perfiles macOS pueden abrirse en computadoras con Windows, aunque algunos sitios aún pueden notar las fuentes y los gráficos de Windows.

### Navegador y versión

**Qué es:** el nombre y la versión del navegador en el user agent y en Client Hints (marcas, versión completa, plataforma, arquitectura).

- **Browser**: Google Chrome o Microsoft Edge. Con Edge, los sitios ven el nombre y la versión de Edge. Algunas cosas siguen pareciendo de Chrome: la lista de voces de síntesis, el DRM (sin PlayReady), las funciones exclusivas de Edge y el handshake de red. Es normal para la mayoría de los sitios.
- **Versión**: siempre la versión del navegador Keel sobre la que se ejecuta el perfil. Un perfil no puede declarar una versión distinta de la que ejecuta realmente, porque los sitios pueden comprobar funciones según la versión que se les indica.
- **Browser version** (versión del navegador, en Show details): **Always the newest (recommended)** (siempre la más reciente, recomendado), o una compilación instalada concreta de la misma versión principal, cuando un sitio la necesite.

Las actualizaciones de parche dentro de una versión principal se aplican solas. Una versión principal nueva nunca se aplica automáticamente a los perfiles existentes.

### Plataforma

`navigator.platform` es `Win32` en los perfiles Windows y `MacIntel` en los perfiles macOS, siempre de acuerdo con el sistema operativo.

### Pantalla y escala

**Qué es:** el ancho y el alto de la pantalla, el área disponible (sin la barra de tareas), la profundidad de color y la relación de píxeles del dispositivo (la escala de pantalla de Windows).

**Se genera como:** el monitor principal de esta computadora con su propia escala y su área de trabajo real. Así, una ventana maximizada llena la pantalla que declara, que es lo que hace una computadora real.

**Reglas:** la escala debe ser una de las que ofrece Windows (100 %, 125 %, 150 %, etc.); el área disponible debe caber dentro de la pantalla. Se permite una pantalla mayor que su monitor, pero se muestra como advertencia.

**Cuándo cambiarlo:** cuando traslade un perfil a una computadora con otro monitor, use **Fit this monitor**.

### Zona horaria, idiomas y configuración regional

**Qué es:** la zona horaria (y por tanto la hora que ven los sitios), la lista `Accept-Language` y `navigator.languages`, y la configuración regional de la interfaz del navegador.

**Se genera a partir de:** la ubicación de salida del proxy. Un proxy alemán da una zona horaria alemana y el alemán en primer lugar en la lista de idiomas. Sin proxy, o cuando aún no se conoce la ubicación, son los valores propios de esta computadora.

**Reglas:** la configuración regional debe ser un idioma que admita Chrome; una configuración regional que no está en la lista de idiomas es una advertencia.

**Cuándo cambiarlo:** cuando sepa que el usuario real de la cuenta está en otro lugar, por ejemplo una persona francófona en Alemania. Cambie el orden de los idiomas y mantenga la zona horaria. Consulte [Ajuste a la ubicación](/docs/proxies/location).

### Geolocalización <span id="geolocation"></span>

**Qué es:** la posición que recibe un sitio cuando le pide su ubicación y usted lo permite.

**Se genera como:** un punto a menos de unos 5 km de la ciudad del proxy, con una precisión de 20 a 99 m. También puede elegir la posición real de esta computadora o denegar las solicitudes de ubicación.

Los sitios solo obtienen una posición después de que usted lo permita, como en Chrome. Puede aprobar sitios por adelantado en **Location permission** (permiso de ubicación) en la [pestaña Cookies](/docs/profiles/cookies#location-permission). PassKeel nunca consulta el servicio de ubicación de Google.

### WebRTC

**Qué es:** cómo trata WebRTC (lo usan las videollamadas y algunos rastreadores) sus direcciones IP.

**Se genera como:** **proxy only** (solo proxy) cuando el perfil tiene un proxy con una ubicación conocida: el tráfico WebRTC pasa por el proxy y no se revelan sus direcciones local y pública. Las otras opciones son **disabled** (desactivado) y **real**.

**Cuándo cambiarlo:** casi nunca. **Disabled** puede romper las videollamadas; **real** revela su propia dirección IP.

### Gráficos (GPU)

**Qué es:** la tarjeta gráfica que ven los sitios a través de WebGL y WebGPU (las cadenas de fabricante y de renderizador).

**Se genera como:** una tarjeta de la misma familia que la de esta computadora (NVIDIA, AMD, Intel, etc.), tal como la informa Chrome en Windows. Solo cambian los nombres; el dibujo en sí lo hace su tarjeta gráfica real, así que lo que miden los sitios es coherente con lo que se les dice.

En las computadoras sin controlador gráfico (máquinas virtuales, Escritorio remoto), el perfil se configura como una pequeña máquina virtual con renderizado por software.

Un perfil conserva su identidad gráfica en otra computadora. Consulte [Perfiles en otras computadoras](/docs/profiles/other-computers).

### Canvas, WebGL y audio

**Qué es:** los sitios pueden dibujar una imagen o un sonido fuera de pantalla y leer el resultado; diferencias mínimas identifican un dispositivo.

**Se genera como:** **noise** (ruido): una variación invisible y estable, única del perfil, igual cada vez y en cada contexto. Puede poner cada uno en **real**. Canvas y WebGL deberían usar el mismo modo; una mezcla se señala.

### Hardware: núcleos de CPU y memoria

**Qué es:** `navigator.hardwareConcurrency` (procesadores lógicos) y `navigator.deviceMemory`.

**Se genera como:** valores habituales, ponderados según lo que informan las computadoras reales: por ejemplo 8, 12 o 16 núcleos y 8 o 16 GB. La memoria del dispositivo es siempre uno de los valores que informa Chrome: 2, 4, 8, 16 o 32 GB.

### Fuentes

**Qué es:** la lista de fuentes que pueden detectar los sitios.

**Se genera como:** las fuentes que incluye la versión de Windows declarada y que están instaladas en esta computadora. Un perfil no puede declarar una fuente que no está instalada, porque los sitios pueden medir si el texto se renderiza realmente con ella. Los perfiles macOS en Windows se limitan a las fuentes que comparten ambos sistemas.

### DNS-over-HTTPS

**Se genera como:** un proveedor de DNS-over-HTTPS habitual en el país del proxy (por ejemplo Cloudflare, Google o Quad9), enviado a través del proxy. Si falla, los nombres se siguen resolviendo a través del proxy, nunca con su DNS local.

### Siempre definido

- `navigator.webdriver` es siempre `false`, también cuando hay herramientas de automatización conectadas.
- El tratamiento de IPv6 se puede definir en JSON (automático, desactivado o solo a través del proxy).

## Reglas de coherencia

PassKeel comprueba cada cambio de ajustes:

- **Los errores** impiden guardar, y el navegador se niega a iniciarse con un conjunto no válido. Ejemplos: un user agent cuya versión no coincide con el navegador, una plataforma que no coincide con el sistema, un factor de escala que Windows no tiene, una fuente que no está instalada.
- **Las advertencias** se pueden conservar a propósito: una zona horaria o un idioma que no coinciden con el proxy, una ubicación lejos de él, una pantalla mayor que su monitor.

Los avisos de ubicación aparecen en la parte superior del editor con **Match the proxy** (ajustar al proxy) y **Keep *value*** (conservar *valor*). Consulte [Ajuste a la ubicación](/docs/proxies/location#location-warnings).

## New fingerprint y Fix it for me <span id="new-fingerprint-and-fix-it-for-me"></span>

**New fingerprint** (pestaña Fingerprint) vuelve a crear los ajustes: «It is made again to match its proxy's location, and settings you changed by hand are replaced.» (Se vuelve a crear para que coincida con la ubicación de su proxy, y se sustituyen los ajustes que cambió a mano.) Úselo tras cambios importantes, por ejemplo un proxy en otro país, o cuando ha editado ajustes y quiere volver a un conjunto limpio y coherente. El resultado se genera a partir de la propia semilla del perfil, así que el dispositivo sigue siendo reconociblemente el mismo perfil; no es una forma de convertir un perfil en otro dispositivo. Para obtener un dispositivo realmente nuevo, cree un perfil nuevo o clone uno.

**Fix it for me** (arréglelo por mí) aparece cuando un perfil no se abrió porque «one of its fingerprint settings isn't valid» (uno de sus ajustes de huella digital no es válido). Reconstruye los ajustes y abre el perfil. Las cookies, el proxy y las páginas de inicio se quedan como están.

## El editor JSON

**⋯ > Edit as JSON…** muestra todos los ajustes de huella digital del perfil (no se incluyen las contraseñas) y los comprueba mientras escribe: «Valid» (válido), o el número de errores y advertencias con sus mensajes. **Save** (guardar) está bloqueado mientras haya errores.

Úselo para los ajustes sin formulario, como WebRTC, los modos de canvas y audio, o IPv6. La [API local](/docs/local-api) acepta el mismo documento (`POST /v1/settings/validate` comprueba uno sin guardarlo).

<div class="pk-note pk-warning">

Los ajustes que no figuran aquí (batería, voces de síntesis, dispositivos multimedia, Do Not Track) no los cambia PassKeel: son lo que informa el navegador Keel, como hace Chrome.

</div>
