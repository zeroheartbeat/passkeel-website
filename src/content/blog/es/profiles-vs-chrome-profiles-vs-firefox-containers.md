---
title: 'Perfiles de navegador, perfiles de Chrome y contenedores de Firefox: qué se separa de verdad'
description: 'Los perfiles de Chrome, los contenedores de Firefox y los perfiles de PassKeel prometen separación. Esto es lo que cada uno separa de verdad y lo que comparte.'
date: 2026-12-13
tags: ['explainer', 'fingerprints']
---

Si alguna vez ha querido mantener separadas en un mismo navegador dos cuentas de Google, el trabajo y lo personal, o su navegación y la de un familiar, probablemente conoce al menos una de estas opciones: los **perfiles de Chrome**, los **contenedores de Firefox** o un gestor de perfiles como PassKeel. Las tres se presentan como «separadas». No separan lo mismo.

Este artículo es para quien esté eligiendo entre ellas. Explica con palabras sencillas qué separa cada una, qué sigue compartiendo y cuál encaja con cada tarea. A menudo basta con la herramienta gratuita que ya tiene. A veces no, y conviene saber por qué.

## Las capas que un navegador puede separar

Piense en su navegación como capas, de la más visible a la menos visible:

1. **Sesiones y cookies**: quién cree un sitio que es usted en este momento.
2. **Almacenamiento de los sitios y caché**: los datos que los sitios guardan en su navegador (local storage, IndexedDB, archivos en caché).
3. **Historial, marcadores y contraseñas guardadas**: sus propios registros.
4. **Extensiones y ajustes**: las herramientas que se ejecutan en cada página que visita.
5. **Identidad del dispositivo (la huella)**: lo que su navegador cuenta a los sitios sobre el ordenador: versión del navegador, sistema operativo, pantalla, tarjeta gráfica, fuentes, idiomas, zona horaria y más.
6. **Identidad de red**: la dirección IP que ven los sitios y el lugar al que apunta.

Cada herramienta separa algunas de estas capas y comparte el resto. Esa es toda la diferencia.

## Perfiles de Chrome

Un perfil de Chrome es una carpeta propia dentro de los datos de Chrome. Cada perfil tiene sus propios:

- cookies y sesiones,
- almacenamiento de los sitios y caché,
- historial, marcadores y contraseñas guardadas,
- extensiones y ajustes.

Eso cubre las capas 1 a 4, y es una buena separación para el día a día. Puede tener una cuenta de Google distinta abierta en cada perfil, y una extensión instalada en un perfil no se ejecuta en los demás.

Lo que los perfiles de Chrome **comparten**:

- **La identidad del dispositivo.** Cada perfil es el mismo Chrome en el mismo ordenador, así que informa de la misma versión del navegador, la misma pantalla, la misma tarjeta gráfica, las mismas fuentes y la misma zona horaria. Para un sitio, dos perfiles parecen el mismo ordenador.
- **La red.** Todos los perfiles usan la misma conexión a internet y el mismo ajuste de proxy, así que los sitios ven la misma dirección IP en todos.

Por tanto, los perfiles de Chrome sirven para «que mis cuentas no se mezclen». No están pensados para «que parezcan dos personas o dos dispositivos distintos».

## Contenedores de Firefox

Los contenedores de Firefox vienen del complemento **Multi-Account Containers** de Mozilla. Un contenedor es un tipo de pestaña de color dentro de un perfil de Firefox. Cada contenedor tiene sus propios:

- cookies y sesiones,
- almacenamiento de los sitios y caché.

Son las capas 1 y 2. Puede tener una pestaña «Trabajo» y otra «Personal» una al lado de la otra en la misma ventana, cada una con una cuenta distinta. Para cambiar rápido entre dos sesiones en el mismo sitio, es muy cómodo.

Lo que los contenedores **comparten**, porque todos viven en un solo perfil de Firefox:

- **Historial, marcadores y contraseñas guardadas.** Su historial mezcla todos los contenedores.
- **Extensiones y ajustes.** Cada extensión ve todos los contenedores.
- **La identidad del dispositivo.** El mismo navegador, el mismo ordenador, la misma huella.
- **La red**, por defecto. El complemento puede enviar un contenedor a través de Mozilla VPN si usted está suscrito; si no, todos los contenedores usan la misma conexión.

Los contenedores son la opción más ligera de las tres: estupendos para separar unas pocas sesiones, pero separan menos que un perfil de Chrome. (Firefox también tiene perfiles completos, en `about:profiles`, que separan más o menos lo mismo que los perfiles de Chrome.)

## Perfiles de PassKeel

Un perfil de PassKeel es un navegador aparte. Cada uno se abre en su propia ventana de Keel Engine, nuestra versión de Chromium 160, y tiene sus propios:

- cookies y sesiones,
- almacenamiento de los sitios y caché,
- historial y contraseñas guardadas,
- extensiones,
- **identidad de dispositivo**: una huella completa y coherente (versión del navegador, sistema operativo, pantalla, tarjeta gráfica, fuentes, idiomas, zona horaria y el resto, elegidos juntos para que encajen),
- **proxy**, si le asigna uno, con la zona horaria, los idiomas, la geolocalización y WebRTC ajustados a la ubicación del proxy.

Eso cubre las seis capas. Dos perfiles de PassKeel en un mismo portátil parecen, para los sitios, dos ordenadores distintos. Los ajustes de huella se aplican dentro del motor del navegador antes de que cargue la primera página, no mediante una extensión ni un script inyectado. Todas las opciones están en [Ajustes de huella](/es/docs/profiles/fingerprint).

PassKeel añade además lo que las otras dos no tienen:

- **Lock with PIN** y **Hide**: en un ordenador compartido, un perfil pide su PIN para abrirse, o ni siquiera aparece en la lista. Consulte [Bloquear y ocultar perfiles](/es/blog/lock-and-hide-profiles-on-shared-computers).
- **Sincronización entre sus ordenadores**, cifrada en su ordenador antes de subirla, con cada perfil abierto en un solo ordenador a la vez. Un perfil también puede quedarse **Only on this computer**.
- **Compartir con un equipo** sin entregar contraseñas.

## Comparación directa

| Capa | Perfiles de Chrome | Contenedores de Firefox | Perfiles de PassKeel |
|---|---|---|---|
| Sesiones y cookies | Separadas | Separadas | Separadas |
| Almacenamiento de los sitios y caché | Separados | Separados | Separados |
| Historial y contraseñas guardadas | Separados | Compartidos | Separados |
| Extensiones | Separadas | Compartidas | Separadas |
| Identidad del dispositivo (huella) | Compartida | Compartida | Separada |
| Dirección IP / proxy | Compartida | Compartida (opción VPN) | Por perfil, si añade un proxy |

## ¿Cuál necesita?

**Solo quiere dos cuentas de Google sin que el selector de cuentas se líe.** Basta con un perfil de Chrome o un contenedor de Firefox. Use lo que ya tiene.

**Quiere separar por completo el trabajo y lo personal, incluidas extensiones e historial.** Perfiles de Chrome o PassKeel. PassKeel añade un bloqueo con PIN y la opción de ocultar, algo útil en un ordenador que usan otras personas. Nuestro artículo sobre [el trabajo y lo personal en un solo portátil](/es/blog/work-and-personal-on-one-laptop) explica esa configuración paso a paso.

**Gestiona cuentas de distintos clientes, o prueba un sitio desde distintos países y dispositivos.** Aquí importan la huella y la IP compartidas de las herramientas gratuitas. Los sitios ven un solo ordenador que inicia sesión en muchas cuentas, y en el trabajo con clientes eso puede provocar comprobaciones de seguridad o avisos de «nuevo dispositivo». Dé a cada cuenta un perfil de PassKeel con su propia huella y, cuando tenga sentido, un proxy en la ubicación adecuada. Consulte [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy).

Elija lo que elija, úselo para cuentas a las que tiene derecho. Los perfiles separados mantienen sus propias cuentas ordenadas y aisladas entre sí. No son una forma de saltarse las normas de un sitio sobre cuántas cuentas puede tener una persona; respete esas normas.

## Lo que ninguna hace

Algunos límites honestos, para que nada le sorprenda:

- **Ninguna es una VPN.** Sin proxy ni VPN, cada perfil de cada herramienta usa su propia conexión a internet y su dirección IP. PassKeel no vende proxies.
- **Ninguna le hace anónimo.** Los sitios combinan muchas señales, entre ellas su comportamiento y la reputación de su dirección IP. Una huella propia mantiene separados los perfiles; no oculta quién es usted si inicia sesión con su nombre. Más en [Huellas de navegador: por qué la coherencia es mejor que el azar](/es/blog/fingerprint-consistency).
- **Iniciar sesión une las cosas.** Si inicia sesión en la misma cuenta en dos perfiles, el sitio sabe que van juntos, use la herramienta que use.

## Primeros pasos

PassKeel es gratis para 5 perfiles, con proxies y extensiones. Instálelo desde Microsoft Store en la [página de descarga](/es/download), elija **New browser profile**, póngale un nombre y ábralo. Para ver el dispositivo que declara un perfil, abra su editor y elija **Fingerprint**; para añadir un proxy, consulte [Añadir proxies](/es/docs/proxies/add).

Si ya usa perfiles de Chrome, no tiene por qué dejarlos. Muchas personas mantienen su navegación diaria en Chrome y usan PassKeel solo para las cuentas que deben estar realmente separadas.
