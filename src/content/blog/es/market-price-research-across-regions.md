---
title: 'Estudios de mercado y de precios en varias regiones sin mezclar cookies'
description: 'Cómo los equipos de estudios y pricing ven un sitio como lo ven los compradores de cada país: un perfil limpio por mercado, con un proxy a juego.'
date: 2026-12-23
tags: ['proxies', 'guides']
---

Pide a dos compañeros que comprueben el precio de un competidor para el mismo producto y puedes recibir dos respuestas distintas. Uno abrió la página desde la oficina; la otra, desde un portátil que visitó la web alemana de la tienda la semana pasada y aún guarda sus cookies. La tienda recordó el país elegido, la moneda y quizá un grupo de prueba, y a cada uno le mostró algo diferente. Ninguno de los dos vio lo que ve un comprador que entra por primera vez desde Francia.

Este artículo es para investigadores de mercado, analistas de pricing, product managers y equipos de e-commerce que comparan ofertas, precios y páginas entre países. Muestra cómo preparar un perfil de PassKeel por mercado, para que cada vista quede limpia y repetible, y repasa las reglas que mantienen este tipo de estudio dentro de lo correcto.

## Por qué tu propio navegador da la respuesta equivocada

Muchos sitios cambian lo que muestran según quién creen que los visita. Los factores habituales son:

- **De dónde viene la conexión.** La dirección IP decide el país y, a menudo, la moneda, el idioma y las opciones de envío.
- **Lo que el navegador dice de sí mismo.** La zona horaria, los idiomas y la ubicación se comparan con la dirección IP. Un navegador que dice «hora de Londres, inglés primero» desde una IP francesa obtiene resultados mezclados.
- **Lo que el sitio recuerda.** Las cookies guardan un país que elegiste una vez, un carrito, artículos vistos, una elección de consentimiento y, a veces, qué versión de una página te tocó.

Tu navegador de siempre arrastra todo eso de cada sitio que has visitado. Borrar cookies a mano antes de cada comprobación es lento, fácil de olvidar y te cierra la sesión en las herramientas con las que trabajas de verdad. Los perfiles separados lo resuelven mejor.

## Un perfil por mercado

Un perfil de PassKeel es un navegador aparte, con sus propias cookies, su historial y su [huella digital](/es/blog/browser-fingerprint-in-plain-words). Nada de lo que se guarda en el perfil «Francia» llega al perfil «Alemania», y ninguno toca tu propio navegador.

Da a cada perfil un proxy en su mercado y PassKeel ajusta la zona horaria, los idiomas, la configuración regional del navegador y la geolocalización del perfil **según la ubicación del proxy**. Un perfil con un proxy francés dice hora de París y francés primero. [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy) explica por qué importa.

PassKeel no vende proxies; tráelos del proveedor que prefieras. Qué tipo de proxy conviene para estudios se explica en [¿Proxies de centro de datos o residenciales?](/es/blog/datacenter-vs-residential-proxies)

## Preparar un espacio de estudio

Una organización que sirve a la mayoría de los equipos:

1. **Añade los proxies.** En la pantalla **Proxies**, elige **Add proxy > One proxy…** o **Paste a list…**, y ponles nombres que cualquiera entienda, por ejemplo `Research – FR 1`. Deja marcada **Check it after adding**.
2. **Comprueba por dónde salen.** La comprobación indica **IP address**, **Location** y **Network**. Si un proxy no sale en el país que necesitas, corrígelo antes de crear perfiles sobre él.
3. **Crea un perfil por mercado**, por ejemplo «Precios – Francia», «Precios – Alemania» y «Precios – España», y elige el proxy correspondiente en el campo **Proxy**.
4. **Ponlos en un grupo** como «Estudio de precios» y añade etiquetas para el país o la categoría que sigues (`fr`, `de`, `electronica`). El color del grupo también tiñe la ventana del navegador de cada perfil, lo que ayuda cuando hay varios abiertos.
5. **Indica las páginas que revisas.** En la pestaña **General**, en **When it opens**, elige **Open start pages** y escribe las páginas de producto o de categoría, una por línea. Cada apertura empieza en las mismas páginas, así que la comprobación de esta semana se puede comparar con la de la anterior.
6. **Guarda uno como plantilla.** Elige **Save as template** en un perfil que te guste y crea los demás mercados con **New browser profile ▾ > From template…**. Cada perfil nuevo conserva las páginas de inicio, el grupo, las etiquetas y los ajustes, y recibe **su propia huella digital**. Después elige el proxy propio de cada mercado.

La primera vez que se abre, un perfil nuevo muestra la comprobación de huella digital de PassKeel, para que confirmes su dispositivo, ubicación, zona horaria e idiomas antes de mirar ninguna tienda.

## Mantener limpia cada vista

Hay dos tipos de estudio, y piden costumbres distintas.

**«¿Qué ve un cliente que vuelve?»** Conserva el perfil y sus cookies. El sitio recuerda el consentimiento y el país, como lo haría el navegador de un visitante habitual, y tus comprobaciones a lo largo de las semanas siguen siendo coherentes.

**«¿Qué ve un visitante nuevo?»** Usa un perfil sin historial. **Clone**, en el menú de la fila de un perfil, crea una copia con los mismos ajustes, notas, etiquetas, grupo, proxy y páginas de inicio, pero **sin cookies, historial ni inicios de sesión guardados**. Clona tu perfil de mercado, usa la copia para la comprobación y luego llévala a la papelera. Tu perfil principal queda como estaba.

Si necesitas enseñar a un compañero en qué estado exacto estaba un perfil, la pestaña **Cookies** permite guardarlas con **Export** en JSON o en cookies.txt de Netscape. Trata ese archivo como privado: las cookies de un sitio con la sesión iniciada valen tanto como la propia sesión.

## Comparar mercados uno al lado del otro

Mirando tres países uno tras otro es fácil pasar por alto pequeñas diferencias. Dos herramientas ayudan:

- **Arrange windows…** (selecciona los perfiles y luego el menú de acciones en bloque **⋯**) coloca sus ventanas en una cuadrícula en un monitor, para que las páginas francesa, alemana y española queden juntas.
- **Mirror actions across windows…** repite en las demás ventanas lo que haces en una ventana principal: desplazamiento, clics y, con **Go to the same pages as the main window** activado, la navegación. Baja una vez hasta la sección de envíos y las tres ventanas te siguen. Funciona mejor cuando las webs regionales comparten diseño. Consulta el [sincronizador de ventanas](/es/docs/automation/synchronizer).

## Apunta lo que viste, y cuándo

Los precios cambian cada hora, y una captura sin fecha vale poco. Algunas costumbres sencillas:

- Nombra cada captura con el mercado, la fecha y la hora en que la hiciste.
- Usa las notas de cada perfil para lo que explique su vista, por ejemplo «Sin sesión, consentimiento: rechazar todo».
- **⋯ > Export the list as CSV** te da nombres, grupos, etiquetas, proxies y notas de todos los perfiles: un registro práctico de cómo se montó un estudio. No contiene cookies ni contraseñas.

## Hacerlo de forma justa

Mirar páginas públicas como lo haría un comprador de otro país es un estudio normal. Unas cuantas reglas lo mantienen así:

- **Sigue las condiciones de cada sitio.** Si un sitio prohíbe el acceso automatizado o ciertos usos de sus datos, respétalo. Un estudio que incumple las condiciones de un sitio no se vuelve aceptable por hacerse desde un perfil limpio.
- **Mirar, no saturar.** Revisar unas decenas de páginas a mano es navegar con normalidad. Miles de peticiones por minuto son una carga para el sitio de otra persona. Si automatizas comprobaciones con la [Local API](/es/docs/local-api), hazlo despacio y solo con páginas que tengas permiso para recoger.
- **Solo tus propias cuentas.** Algunos precios solo aparecen con la sesión iniciada. Usa cuentas a las que tengas derecho según las reglas del sitio; nunca el acceso de otra persona, y no crees cuentas falsas para ver precios de socios.
- **Nada de compras ni reseñas falsas.** Añadir algo al carrito para ver los gastos de envío está bien; hacer pedidos que vas a cancelar, o dejar reseñas, no es investigación.
- **Usa proxies que tengas permiso para usar**, de proveedores que obtienen el consentimiento de las personas cuyas conexiones enrutan.

## Lo que PassKeel no hace

- **No muestra «el» precio.** Los precios también pueden depender del dispositivo, el stock, la hora y los experimentos que haga un sitio. Un perfil te da una vista realista desde un mercado, no todas las vistas.
- **No es una VPN.** Solo el navegador del perfil usa su proxy; el resto de tu ordenador se conecta como siempre.
- **Las ubicaciones por IP no son perfectas.** PassKeel busca la ubicación de cada proxy en una base de datos de tu ordenador, y las direcciones móviles o algunas residenciales a veces se sitúan en la ciudad equivocada. Si un perfil muestra un aviso de ubicación, usa **Match the proxy**, o conserva un valor a propósito con **Keep** si sabes que es correcto.
- **No recoge ni analiza precios por ti.** Te da navegadores limpios y coherentes; la hoja de cálculo sigue siendo cosa tuya.

## Para empezar

1. Consigue PassKeel en Microsoft Store: [Descargar](/es/download).
2. Añade un proxy en un mercado que sigas y comprueba por dónde sale.
3. Crea un perfil con ese proxy, escribe tus páginas de producto en **Open start pages** y ábrelo.
4. Guárdalo como plantilla, añade el siguiente mercado y compara los dos uno al lado del otro con **Arrange windows…**.

Para saber qué sigue a un proxy y cómo funcionan los avisos de ubicación, consulta [Comprobación de proxies y ubicación](/es/docs/proxies/location). Los equipos de publicidad que revisan páginas de destino quizá aprecien también [PPC y operaciones de anuncios](/es/blog/ppc-checking-ads-from-a-clients-country).
