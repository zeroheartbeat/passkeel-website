---
title: 'Huellas digitales del navegador: por qué la coherencia gana a la aleatoriedad'
description: 'Qué es la huella digital del navegador, por qué los valores aleatorios hacen que un perfil destaque y cómo PassKeel crea cada perfil como dispositivo creíble.'
date: 2026-11-10
tags: ['huellas digitales', 'explicaciones']
---

Cada vez que se carga una página, esta puede hacerle al navegador una larga lista de preguntas. ¿Qué navegador es usted y qué versión? ¿De qué tamaño es la pantalla y cuánta superficie queda libre? ¿Qué tarjeta gráfica dibuja la página? ¿Qué fuentes están instaladas? ¿Qué hora es donde está usted y qué idiomas lee? Ninguna de estas respuestas identifica a una persona por sí sola. Juntas describen un dispositivo, y esa descripción se llama **huella digital del navegador**.

Las huellas digitales se usan para muchas cosas corrientes: detectar una sesión robada cuando un inicio de sesión llega de pronto desde un dispositivo muy distinto, mantener a los bots lejos de los formularios de registro, medir anuncios. Si usted gestiona varias cuentas por motivos legítimos, por ejemplo unas cuantas tiendas o las cuentas sociales de los clientes de una agencia, importan por una razón más sencilla: dos cuentas abiertas desde el mismo dispositivo parecen relacionadas, porque lo están.

Este artículo explica cómo entendemos las huellas digitales en PassKeel y por qué la propiedad más importante de un buen perfil no es lo *inusuales* que sean sus valores, sino lo bien que *encajan entre sí*.

## Qué puede ver un sitio

A grandes rasgos, las señales se dividen en unos pocos grupos:

- **El propio navegador.** La cadena del user agent, los Client Hints (marca, versión completa, plataforma, arquitectura) y las funciones web que admite el navegador. Las funciones admitidas son la razón por la que un navegador no puede declarar la versión que quiera: un sitio puede comprobar una función que se añadió en la versión 160 y comparar la respuesta con la versión que se le dijo.
- **La pantalla y la ventana.** El ancho y el alto de la pantalla, la superficie disponible sin la barra de tareas, la profundidad de color y la relación de píxeles del dispositivo, que procede del escalado de pantalla de Windows.
- **Los gráficos.** Las cadenas de fabricante y de renderizador de la tarjeta gráfica a través de WebGL y WebGPU, y las pequeñas diferencias en cómo una tarjeta concreta dibuja una imagen.
- **Fuentes y texto.** Qué fuentes están instaladas y cómo se mide el texto.
- **Ubicación e idioma.** La zona horaria, el encabezado `Accept-Language` y `navigator.languages`, la configuración regional de la interfaz y, si usted lo permite, la posición que da la API de geolocalización.
- **La red.** La dirección IP y lo que dice sobre dónde está usted y en qué tipo de red; cómo WebRTC revela direcciones locales y públicas.
- **Pistas del hardware.** El número de núcleos del procesador, la memoria aproximada, si el dispositivo tiene pantalla táctil, etc.

Un script de fingerprinting recopila decenas de estas señales y las combina. De ahí se derivan dos consecuencias importantes.

## Los valores aleatorios llaman la atención

La idea obvia para mantener separadas dos cuentas es hacer que sus huellas sean distintas, y la forma fácil de hacer que algo sea distinto es aleatorizarlo. Cambiar un poco el resultado del canvas en cada carga de página, elegir un tamaño de pantalla de una lista, declarar un número aleatorio de núcleos, añadir unas cuantas fuentes al azar.

El problema es que los dispositivos reales no son aleatorios. Un portátil con un chip gráfico de Intel no suele declarar una tarjeta NVIDIA de escritorio. Una computadora en Berlín con teclado alemán suele tener la zona horaria de Alemania. Una pantalla de Windows con un escalado del 125 % tiene una relación de píxeles de 1,25, no de 1,3. Un navegador que dice ser la versión 160 admite lo que admite la versión 160. Cuando los valores se eligen por separado, estas relaciones se rompen, y una relación rota es mucho más fácil de detectar que cualquier valor inusual por sí solo.

Dicho de otro modo: un valor poco frecuente que encaja con todo lo demás llama mucho menos la atención que un valor común que contradice el resto. Un perfil cuyo resultado de canvas cambia en cada carga de página es inusual de una forma en que no lo es ninguna computadora real.

## Un dispositivo, no una lista de valores

Por eso PassKeel no genera los valores uno a uno. Genera un **dispositivo**: un conjunto completo de ajustes elegidos juntos, tal como se encontrarían en una computadora real, y después lo conserva.

Cuando usted crea un perfil:

- **El sistema operativo** se elige primero y no se puede cambiar después. Depende demasiado de él, desde las fuentes y el ancho de las barras de desplazamiento hasta las cadenas de plataforma.
- **La versión del navegador** es siempre la versión de Keel que el perfil ejecuta realmente. El nombre del navegador puede ser Google Chrome o Microsoft Edge; la versión no se puede falsear, porque las funciones la delatarían.
- **La pantalla** parte del propio monitor de su computadora con su propio escalado y su superficie de trabajo real, de modo que una ventana maximizada ocupa la pantalla que declara, como en una computadora real.
- **La tarjeta gráfica** es una tarjeta de la misma familia que la suya. Solo cambian los nombres; el dibujo lo sigue haciendo su tarjeta real, así que lo que miden los sitios coincide con lo que se les dice.
- **La zona horaria, los idiomas y la geolocalización** siguen la ubicación de salida del proxy: un proxy alemán da una zona horaria alemana, el alemán en primer lugar en la lista de idiomas y una posición cercana a la ciudad del proxy.
- **WebRTC** se limita al proxy, para que no revele sus propias direcciones.

Después, estos valores **se mantienen iguales** cada vez que se abre el perfil, en cualquiera de sus computadoras, hasta que usted los cambie. Un visitante habitual cuyo dispositivo cambia en cada visita resulta más extraño que uno cuyo dispositivo no cambia nunca.

## Aplicado dentro del motor

Cómo se aplican los valores importa tanto como qué valores se eligen. Las extensiones y los scripts inyectados pueden cambiar lo que ve JavaScript en la página principal, pero suelen dejarse sitios: un worker, un iframe creado muy pronto, una ventana emergente, los encabezados de red, los valores que informa el proceso de la GPU. Un sitio que hace la misma pregunta en dos lugares y obtiene dos respuestas ha aprendido algo.

Cada perfil de PassKeel se ejecuta en Keel Engine, nuestra propia compilación de Chromium. Los ajustes de un perfil llegan a los procesos del navegador, de red, de la GPU y de las páginas **antes de que se cargue la primera página**, y se aplican en cada marco, ventana emergente y worker. No hay ninguna extensión que detectar ni ningún script compitiendo con la página. Cuando usted conecta Puppeteer, Playwright o Selenium a través de PassKeel, el perfil se presenta igual; `navigator.webdriver` sigue en false.

El motor también rechaza los ajustes que se contradicen. Si un perfil editado a mano declara una relación de píxeles que Windows no ofrece, o una superficie de pantalla disponible mayor que la pantalla, el perfil no se abre con una identidad a medias; se detiene con un error claro, y **Fix it for me** de PassKeel lo corrige.

## De una computadora a otra

Los perfiles se sincronizan entre sus computadoras, así que un perfil creado en una computadora de escritorio con tarjeta NVIDIA puede abrirse más tarde en un portátil con gráficos Intel. Un dispositivo real no cambia de tarjeta gráfica cuando usted inicia sesión en otro lugar, de modo que el perfil sigue declarando la tarjeta con la que se creó, en cualquier computadora. El dibujo lo hace el chip del propio portátil, y las fuentes, los emojis y los controles de formulario son los del portátil; para la mayoría de los sitios es una diferencia corriente, y mucho menos sospechosa que un dispositivo que cambia de identidad.

La pantalla es el único valor que quizá quiera cambiar al trasladarse: si el monitor del portátil es más pequeño que la pantalla del perfil, **Fit this monitor**, en la pestaña Fingerprint, ajusta la pantalla al monitor actual y deja todo lo demás como estaba.

## Lo que no prometemos

Queremos ser claros con los límites. Ninguna herramienta puede garantizar que ningún sitio relacione nunca dos cuentas. Los sitios miran mucho más que la huella digital: su comportamiento, la reputación de su dirección IP, los datos de pago, las listas de contactos, las horas en que está activo. Un dispositivo perfectamente coherente que se usa a través de un proxy con mala reputación, o que usa una sola persona para manejar veinte cuentas exactamente al mismo ritmo, sigue siendo reconocible.

Lo que hace PassKeel es eliminar los vínculos accidentales: cookies y almacenamiento compartidos, un dispositivo compartido, una dirección IP compartida, zonas horarias que no coinciden. El resto depende de cómo use las cuentas, y nuestra [política de uso aceptable](/aup) es clara al respecto: PassKeel es para cuentas que usted tiene derecho a usar, no para fraude, spam, eludir bloqueos ni incumplir las condiciones de un sitio.

## Consejos prácticos

- **Deje los ajustes generados como están**, salvo que tenga un motivo. La mayoría de las personas no cambia ninguno.
- **Dé a cada perfil su propio proxy**, en el lugar al que pertenece la cuenta, y deje que la zona horaria y los idiomas lo sigan.
- **Cambie valores por un motivo**, por ejemplo, una persona francófona que vive en Alemania: cambie el orden de los idiomas y mantenga la zona horaria.
- **No regenere sin motivo la huella de un perfil que funciona.** Un dispositivo que cambia de repente es justo lo que se quiere evitar.
- **Dedique cada perfil a una sola cuenta** o a un conjunto de cuentas estrechamente relacionadas.

La lista completa de ajustes, qué es cada uno y cuándo cambiarlo, está en la [guía de ajustes de la huella digital](/docs/profiles/fingerprint). Si empieza desde cero, [cree su primer perfil](/docs/getting-started/first-profile) y mire el resumen de una línea en la parte superior de su pestaña Fingerprint: ese es el dispositivo que el perfil presentará, siempre.
