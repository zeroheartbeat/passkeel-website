---
title: 'Por qué creamos nuestro propio navegador'
description: 'Por qué PassKeel funciona con Keel, nuestra compilación de Chromium, y no con un navegador estándar con extensiones o parches, y qué cambia Keel al navegar.'
date: 2026-11-28
tags: ['keel', 'ingeniería']
---

PassKeel podría haber sido una aplicación que abre Chrome con otra carpeta de datos de usuario y una extensión que reescribe unos cuantos valores. Muchas herramientas empezaron así. Decidimos desde el principio que no sería nuestro caso y que cada perfil de PassKeel funcionaría en un navegador compilado por nosotros. Ese navegador es **Keel**, basado en Chromium 160. Este artículo explica por qué, qué hizo falta y por qué acabamos publicando Keel también como navegador independiente.

## Lo que un gestor de perfiles necesita de un navegador

Un gestor de perfiles pide a un navegador cosas que los navegadores no están pensados para dar:

1. **Un dispositivo distinto en cada perfil.** Cada perfil presenta su propia pantalla, tarjeta gráfica, zona horaria, idiomas y más, y todo eso tiene que mantenerse en todas partes: en la página, en los iframes, en los workers, en las cabeceras de red y en lo que informa el proceso de la GPU.
2. **Antes del primer byte.** Los valores tienen que estar listos antes de que se ejecute el código de la página. Un script que reescribe valores cuando la página ya ha arrancado compite con ella, y a veces pierde.
3. **Secretos que siguen siendo secretos.** Las contraseñas de los proxies y la clave que cifra los datos de un perfil no deberían estar en un archivo ni en una línea de comandos que cualquier proceso pueda leer.
4. **Automatización sin delatarse.** Puppeteer, Playwright y Selenium suelen conectarse a través de un puerto de depuración remota, y abrir un navegador para automatizarlo cambia su comportamiento.
5. **Ningún fallo silencioso.** Si un proxy se cae, el perfil no debe recurrir a su conexión real.

Parte de esto se puede imitar desde fuera, con extensiones, scripts inyectados y sustituciones mediante DevTools. Cada método deja huecos, y los huecos son precisamente lo que busca el fingerprinting: un valor correcto en la página y erróneo en un worker es peor que no cambiar nada.

## Hacerlo dentro del motor

Así que el trabajo pasó al interior. Keel Engine, la compilación que abre PassKeel, tiene un modo gestionado pensado para gestores de perfiles:

- **Los ajustes se aplican de forma nativa.** Los ajustes de un perfil llegan a los procesos del navegador, de red, de la GPU y de la página antes de la primera navegación, en cada marco, ventana emergente y worker. No hay extensión, script inyectado ni sustitución de DevTools que una página pueda encontrar.
- **Los secretos viajan por un canal privado.** Las contraseñas de los proxies y la clave de almacenamiento del perfil llegan al motor por una tubería privada, nunca en un archivo ni en la línea de comandos.
- **Sin puerto de depuración.** En modo gestionado, el motor rechaza los puertos de depuración remota. Las herramientas de automatización se conectan a través del puente de PassKeel, protegido por token, que habla con el navegador por ese mismo canal privado. Nada del arranque cambia cuando se conecta una herramienta.
- **Enrutamiento estricto por el proxy.** Con un proxy configurado, nada recurre a una conexión directa, los nombres de host se resuelven a través del proxy y se bloquea el tráfico UDP que no puede pasar por él.
- **Comprobaciones de coherencia.** Los ajustes que se contradicen se rechazan con un error claro, en lugar de producir una identidad a medias.
- **Entrada nativa.** El sincronizador de ventanas usa la captura y reproducción de entrada del propio motor, más rápida y fiable que los eventos generados por scripts.

Keel Engine se presenta como Chromium estándar, de modo que un perfil puede declararse Chrome o Edge de forma coherente, y conserva el conjunto de funciones habitual de Chrome: un perfil que dice ser Chrome tiene que comportarse como Chrome.

## Un dispositivo que viaja

Tener nuestro propio motor también nos permitió resolver un problema que los métodos externos no pueden resolver. Los perfiles se sincronizan entre computadoras, y cada computadora tiene un hardware gráfico distinto. Un perfil creado en una computadora de escritorio con un fabricante de gráficos tendría que cambiar de identidad, o negarse a abrir, en un portátil con otro. Desde la versión r4 del motor, un perfil conserva en cualquier computadora la GPU que declara. El dibujo sigue usando el chip gráfico real de la computadora, y las fuentes, los emojis y los controles de formulario siguen siendo los suyos, pero la identidad que presenta el perfil es aquella con la que se creó.

## Lo que cuesta

Mantener un fork de Chromium es mucho trabajo. Chromium es enorme, avanza rápido y un fork que se queda atrás se convierte en un problema de seguridad. Nuestro enfoque es mantener los cambios pequeños y bien delimitados, llevarlos como parches que actualizamos sobre cada nueva versión de Chromium y probar cada compilación con los sitios y las comprobaciones de los que dependen nuestros usuarios. La versión del navegador de un perfil siempre coincide con la de Keel que realmente ejecuta, porque un navegador que declara una versión y admite las funciones de otra es fácil de detectar.

También decimos con claridad lo que no funciona. Las funciones que necesitan las claves de API de Google, como el inicio de sesión y la sincronización de Google, Translate, el reconocimiento de voz en el servidor y la ubicación por red, no funcionan en Keel. Y, por ahora, Keel funciona solo en Windows 10 y 11; macOS y Linux están previstos.

## Por qué publicarlo también como navegador

Una vez que tuvimos un navegador de confianza, usarlo a diario era la prueba natural, y algunos cambios que habíamos hecho para los perfiles resultaron ser lo que queríamos también de un navegador para el día a día. Por eso Keel se publica además como **Keel Browser**, un navegador gratuito que puede instalar por sí solo.

Las diferencias tienen que ver con lo que se ejecuta de forma predeterminada:

- **Memory Saver activado desde el principio.** Las pestañas inactivas se descartan y se recargan al hacer clic en ellas. Las pestañas en reposo aparecen atenuadas en la barra de pestañas, los sitios con feeds esperan más antes de entrar en reposo y Keel restaura la posición de desplazamiento en la mayoría de los sitios. En nuestra propia prueba con pestañas en segundo plano, la memoria privada bajó de unos 2,6 GB a unos 590 MB en 12 minutos a medida que se descartaban pestañas, con el tiempo de descarte acortado para la prueba.
- **Menos procesos en segundo plano.** Los recursos de Gemini, el servicio de modelos de IA en el dispositivo, VR y AR, el host de Escritorio remoto, Cast y Live Caption se eliminan de la compilación. Gemini en Chrome, Privacy Sandbox Topics y los informes de atribución, las descargas de modelos de Optimization Guide, las funciones de Shopping y Lens están desactivados. El inicio de sesión de Google está desactivado de forma predeterminada, sin estadísticas de uso ni informes de fallos salvo que usted los active.
- **Menús en el monitor correcto.** Con monitores en modo extendido y una escala de pantalla forzada, Chromium podía abrir menús, burbujas y ventanas emergentes en la pantalla equivocada. Encontramos la causa en el código de pantallas y la corregimos allí, así que menús, burbujas, ventanas emergentes y posiciones de ventana aparecen donde deben.

Todo lo demás es Chromium: las extensiones de Chrome Web Store, DevTools, el visor de PDF, la impresión, el corrector ortográfico y la Navegación segura funcionan, y se incluye la reproducción de H.264, AAC y MP3. Widevine, para el vídeo protegido, se descarga solo unos minutos después del primer inicio.

Keel Browser se obtiene en Microsoft Store, se instala por usuario sin derechos de administrador, no se convierte en el navegador predeterminado y no añade servicios ni tareas programadas; Microsoft Store lo mantiene actualizado.

## Dos compilaciones, un solo código

En resumen: Keel es un solo código con dos compilaciones. **Keel Engine** ejecuta cada perfil de PassKeel, conserva el conjunto de funciones de Chrome y añade el modo gestionado. **Keel Browser** es el navegador para el día a día, más discreto de forma predeterminada. Instalar uno no afecta al otro, y PassKeel siempre trae su propio motor.

Más información en la [página de Keel Browser](/products/keel-browser), en la [documentación de Keel](/docs/keel-browser) y en las [notas de la versión](/release-notes#keel), donde figura cada compilación del motor y del navegador.
