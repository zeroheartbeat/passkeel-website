---
title: 'De viaje: mantener tus inicios de sesión habituales sin avisos de dispositivo nuevo cada día'
description: '¿De viaje con el portátil? Cómo PassKeel mantiene tus perfiles como el mismo dispositivo, qué cambia un proxy en tu país y cuáles son los límites.'
date: 2026-12-22
tags: ['guides', 'sync', 'multiple computers']
---

Aterrizas en otro país, abres el portátil en el hotel e inicias sesión en tu correo. Un minuto después vibra el teléfono: «Nuevo inicio de sesión en tu cuenta». Al día siguiente es el panel de tu tienda, y luego la herramienta de proyectos de tu cliente. Algunos sitios piden confirmar por correo, otros un código.

Esas comprobaciones existen por buenas razones, y no deberías intentar desactivarlas. Pero muchas saltan porque, desde el lado del sitio, *tú* pareces un dispositivo nuevo en un lugar nuevo. Este artículo es para personas que viajan con un portátil, por trabajo o por placer, y quieren que sus propias cuentas las sigan reconociendo. Explica en qué suelen fijarse los sitios, qué puede mantener estable PassKeel y qué no.

## Por qué los sitios creen que eres un dispositivo nuevo

Los sitios no cuentan exactamente cómo deciden, pero hay algunas señales habituales:

- **Las cookies.** Un sitio recuerda tu navegador con una cookie. Sin cookie no hay memoria: eres un dispositivo nuevo.
- **El navegador y el ordenador.** Los sitios pueden leer mucho del navegador: su versión, la pantalla, la tarjeta gráfica, las fuentes, la zona horaria y los idiomas. Todo junto forma la [huella del navegador](/es/blog/browser-fingerprint-in-plain-words).
- **La dirección IP y su ubicación.** La red de un hotel, una cafetería o un aeropuerto tiene una IP en una ciudad o un país nuevos.

Cuando cambian las tres cosas a la vez, el sitio tiene todos los motivos para preguntar quién eres. Cuando cambia solo una, muchos sitios se lo toman con más calma.

## El dispositivo: PassKeel lo mantiene estable

Cada perfil de PassKeel es un navegador propio, con sus cookies, sus inicios de sesión guardados y su propia huella. Esa huella es la misma cada vez que se abre el perfil. Así que, de viaje, la parte del dispositivo ya está resuelta, siempre que uses los mismos perfiles que en casa.

También funciona si viajas con otro ordenador. Con la sincronización en la nube (en todos los planes desde Solo), inicias sesión en el portátil de viaje y tus perfiles aparecen en la lista. Cada uno se descarga la primera vez que lo abres, con sus cookies, inicios de sesión guardados, pestañas abiertas, huella y proxy. Un perfil [mantiene su identidad en otro ordenador](/es/docs/profiles/other-computers), incluida la tarjeta gráfica que declara. Si la tarjeta gráfica del portátil de viaje es de otro fabricante, PassKeel te lo indica, y los dibujos salen un poco distintos, como tras actualizar un controlador.

Dos cosas que conviene revisar con otro portátil:

- **La pantalla.** Un perfil conserva su tamaño de pantalla. Si vas a usarlo un tiempo en el portátil de viaje, elige **Fit this monitor** en la pestaña **Fingerprint** del perfil. Adopta el tamaño y la escala de este monitor y no cambia nada más.
- **Perfiles que siguen abiertos en casa.** Un perfil sincronizado solo está abierto en un ordenador a la vez. Si lo dejaste abierto en el ordenador de sobremesa, PassKeel lo indica y ofrece **Ask to close it there**. Tus propios ordenadores lo traspasan en un minuto más o menos, con todo lo que hiciste allí. La [guía del traspaso](/es/docs/sync/hand-over) cubre el caso de un ordenador apagado.

Antes de salir, cierra tus perfiles en casa y comprueba que los que vas a necesitar muestran **Synced** en la columna **Status**. Los perfiles configurados como **Only on this computer** se quedan donde están.

## La ubicación: tú decides

Aquí es donde el viaje cambia las cosas. Tu portátil se conecta ahora desde la red de un hotel, y la ubicación de esa IP es donde estés.

Lo que PassKeel hace con la ubicación depende de si el perfil tiene proxy.

### Sin proxy

Un perfil sin proxy usa la zona horaria, los idiomas y la posición de este ordenador. Si Windows cambia tu reloj a la hora local, el reloj del perfil también cambia, y los sitios ven tu ubicación real y actual. Es lo honesto y a menudo lo más sencillo: el sitio ve el mismo dispositivo y las mismas cookies, solo que desde otro lugar. Muchos sitios preguntan una vez y luego lo recuerdan.

Si un sitio tiene una opción de viaje, por ejemplo un aviso de viaje en tu banco, úsala. Informa al sitio mejor que cualquier cosa que hagas por tu cuenta.

### Con un proxy en tu país

Hay quien prefiere que sus cuentas de cada día sigan viendo un lugar conocido mientras está fuera, por ejemplo en un perfil que siempre usa desde casa. Un proxy lo permite: el sitio ve la IP del proxy, no la del hotel.

Con proxy, PassKeel ajusta la zona horaria, los idiomas y la ubicación del perfil **según la ubicación del proxy**, no según tu portátil. Al cambiar de zona horaria, un perfil con un proxy en tu país mantiene la hora y los idiomas de casa, y su ubicación sigue cerca de la ciudad del proxy. No tienes que cambiar nada durante el viaje. Un efecto a tener en cuenta: las aplicaciones web de ese perfil muestran la hora de casa, así que un calendario puede mostrar las reuniones en tu zona horaria habitual.

Algunos consejos si eliges este camino:

- **Elige una dirección estable.** Para cuentas con sesión iniciada, un proxy estático o «sticky» funciona mejor que uno rotativo, porque la cuenta no salta de una dirección a otra. Consulta [Elegir proxies](/es/docs/proxies/choosing).
- **Prepáralo antes de salir.** Añade el proxy, asígnalo al perfil y abre el perfil una vez en casa, para que ya lo use antes del viaje.
- **Atento a los avisos de ubicación.** Si la zona horaria o el idioma de un perfil dejan de coincidir con su proxy, su fila muestra un triángulo de aviso y el editor ofrece **Match the proxy** o **Keep** para el valor actual. [Coincidencia de ubicación](/es/docs/proxies/location) explica cada aviso.
- **El wifi del hotel puede ser lento.** Si la última comprobación correcta de un proxy tiene más de cinco minutos, PassKeel lo comprueba de nuevo antes de abrir el perfil, y no lo abre si la comprobación falla. En una wifi con página de acceso, conéctate primero a la red y luego abre tus perfiles.

Si en lugar de un proxy usas una extensión VPN dentro de un perfil, activa **Match time zone, language and location to the IP address** en la pestaña **Proxy** del perfil. PassKeel comprueba entonces la IP que ven los sitios desde dentro del perfil y ajusta a ella la zona horaria, los idiomas y la ubicación.

### Respeta las normas de cada sitio

Un proxy sirve para mantener coherentes tus propias cuentas, no para saltarse las normas de un servicio. Algunos servicios solo pueden atenderte en ciertos países, y otros, como los bancos o los servicios públicos, te piden que avises cuando viajas. Si las condiciones de un sitio dicen desde dónde puedes usarlo, respétalas, y usa sus propias opciones de viaje cuando las tenga. Nuestra [política de uso aceptable](/es/aup) excluye usar PassKeel para eludir las restricciones de un sitio.

## Vuelos largos y conexiones irregulares

PassKeel funciona sin conexión con los perfiles que ya están en tu portátil, siempre que haya contactado con su servicio en las últimas 72 horas. Te avisa durante las últimas 24 horas de ese plazo. Tras 72 horas sin conexión deja de abrir y crear perfiles hasta que vuelvas a estar en línea; no se borra nada. Para una semana en una cabaña sin cobertura, abre PassKeel una vez con conexión por el camino.

Si PassKeel no puede contactar con el servidor de sincronización al abrir un perfil sincronizado, lo dice y ofrece **Open offline**. Hazlo solo si ningún otro ordenador está usando el perfil; si no, más adelante tendrás dos versiones entre las que elegir.

## Protege el propio portátil

De viaje, un portátil se pierde con más facilidad. Diez minutos antes de salir:

- **Bloquea los perfiles importantes** con tu PIN: banca, pagos, cuentas de clientes. Un perfil bloqueado con PIN tiene sus cookies e inicios de sesión guardados cifrados. Consulta [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection).
- **Activa el inicio de sesión en dos pasos** en tu cuenta de PassKeel y guarda los códigos de recuperación en tu gestor de contraseñas, no solo en el portátil.
- **Ten claro dónde cerrar sesión.** Si el portátil desaparece, en **Account > Computers** desde cualquier otro ordenador puedes elegir **Sign out** para él. Nuestro artículo sobre un [portátil perdido o sustituido](/es/blog/lost-or-replaced-laptop) recorre la primera hora.

## Lo que PassKeel no puede hacer

PassKeel no es una VPN. Envía el tráfico de un perfil por el proxy que le indiques, pero no protege el resto del tráfico de tu portátil en una wifi pública. No puede prometer que un sitio no te pida confirmar un inicio de sesión: eso lo deciden los sitios, y algunos revisan cada ubicación nueva por estable que parezca el dispositivo. Y no puede evitar los avisos de las cuentas que usas fuera de PassKeel. Lo que sí puede hacer es evitar que *tu dispositivo* parezca nuevo cada día.

## Primeros pasos

Consigue PassKeel en Microsoft Store desde la [página de descarga](/es/download), crea un perfil para las cuentas que más usas e inicia sesión en ellas una vez en casa. Si viajas con un segundo portátil, la [página de precios](/es/pricing) muestra qué planes incluyen la sincronización en la nube. Para ver cómo un perfil sigue a su proxy, lee [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy).
