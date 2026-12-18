---
title: 'PPC y ad ops: ver los anuncios como los ven los clientes de tu cliente'
description: 'Cómo los equipos de publicidad revisan landing pages, resultados y anuncios desde el país de un cliente, con un perfil que coincide con su proxy y dentro de las reglas de las redes.'
date: 2026-12-15
tags: ['proxies', 'teams', 'guides']
---

Si gestionas campañas de búsqueda o de redes sociales para clientes de otros países, seguro que has tenido esta conversación. El cliente de Madrid dice que la landing page muestra precios equivocados. Alguien en tu oficina de Buenos Aires abre la página y todo parece correcto. Los dos tienen razón: la página, los resultados de búsqueda y los anuncios cambian según dónde parece estar el visitante.

Este artículo es para especialistas en PPC, equipos de ad ops y responsables de agencia. Muestra cómo configurar perfiles de PassKeel que miran la web desde el mercado de un cliente, para revisar landing pages, ofertas locales y el contexto en el que aparecen tus anuncios. También muestra dónde está el límite: lo que las propias redes publicitarias ofrecen para esto y lo que nunca deberías hacer con tus propios anuncios.

## Empieza por las herramientas de las redes publicitarias

La mayoría de las plataformas publicitarias permiten ver cómo se mostraría un anuncio para una ubicación y un idioma elegidos sin hacer una búsqueda real: una herramienta de vista previa de anuncios, una página de diagnóstico o una vista previa dentro del editor de campañas. Úsalas primero. No cuentan como impresiones, no tocan el presupuesto de tu cliente y son la respuesta de la propia plataforma a "¿se mostraría mi anuncio aquí?".

Lo que no muestran tan bien es todo lo que rodea al anuncio:

- la landing page tal como la recibe un visitante de ese país, con la moneda, el idioma, el banner de cookies y las reglas de envío locales;
- las redirecciones que mandan a los visitantes de un país a otra versión del sitio;
- los resultados orgánicos y los competidores alrededor de tu anuncio en una página de resultados normal;
- los formularios, métodos de pago y números de teléfono que cambian según la región.

Ahí es donde ayuda un perfil que de verdad se conecta desde el país del cliente.

## Qué es un perfil que coincide

Un perfil de PassKeel es un navegador aparte, con sus propias cookies, su historial y su [huella digital](/es/blog/browser-fingerprint-in-plain-words). Dale un proxy en el país del cliente y PassKeel ajusta la zona horaria, los idiomas, la configuración regional del navegador y la geolocalización del perfil **según la ubicación del proxy**. Un perfil con un proxy español dice hora de Madrid y español primero, en lugar de conectarse desde España mientras afirma estar en Buenos Aires.

Esto importa porque los sitios comparan lo que un navegador dice de sí mismo con dónde está su dirección IP. Una contradicción puede cambiar lo que muestra un sitio, o hacer que trate la visita como inusual. [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy) explica los detalles.

PassKeel no vende proxies. Tráelos de cualquier proveedor y elige el tipo que encaje con el trabajo: [¿Proxies de centro de datos o residenciales?](/es/blog/datacenter-vs-residential-proxies) compara los dos.

## Configuración para un cliente

Una organización que funciona para la mayoría de los equipos:

1. **Añade los proxies del cliente.** En la pantalla **Proxies**, elige **Add proxy > One proxy…** o **Paste a list…**. Ponles nombres que cualquiera entienda, por ejemplo `Cliente A – ES 1`. Deja marcada **Check it after adding**.
2. **Comprueba la ubicación.** La comprobación indica la **IP address** de salida, su **Location** y la **Network**. Si la ubicación no es la que necesitas, corrige el proxy antes de montar nada encima.
3. **Crea un perfil por cliente y mercado.** Por ejemplo "Cliente A – España" y "Cliente A – México". Elige el proxy en el campo **Proxy**. La zona horaria, los idiomas y la ubicación lo siguen.
4. **Usa un grupo por cliente** y etiquetas para el mercado o el canal (`es`, `search`, `social`). El color de un grupo también tiñe el marco de la ventana del navegador, lo que ayuda cuando hay tres mercados abiertos a la vez.
5. **Define páginas de inicio.** En la pestaña **General**, en **When it opens**, elige **Open start pages** y escribe las landing pages que más revisas. Cada apertura empieza en las mismas páginas, y tus revisiones se pueden repetir.
6. **Guarda uno como plantilla.** Cuando el primer perfil esté como quieres, elige **Save as template** y crea los demás mercados con **New browser profile ▾ > From template…**, cada uno con su propio proxy.

## Leer los avisos

Si los ajustes de un perfil no coinciden con su proxy, su fila muestra un triángulo de aviso ("Location doesn't match the proxy") y el editor muestra **Location warnings**, por ejemplo "Time zone doesn't match the proxy." Para revisar anuncios, casi siempre querrás **Match the proxy**.

Hay buenas razones para elegir **Keep** *valor*, por ejemplo cuando necesitas ver una página en español desde Estados Unidos porque el cliente se dirige allí a hispanohablantes. Un valor conservado queda marcado como "Kept on purpose", para que un compañero que abra el perfil más tarde sepa que no fue un error.

Dos cosas más:

- Si la última comprobación correcta de un proxy tiene más de cinco minutos, PassKeel lo vuelve a comprobar antes de abrir el perfil. Si falla, el perfil no se abre, así que no acabas mirando tu propio país por error.
- Algunos proveedores rotan las salidas entre países. La lista **Proxies** muestra la última ubicación de cada proxy; **Check all** actualiza toda la biblioteca antes de una ronda de revisiones.

## Reglas que os protegen a ti y a tu cliente

Revisar cómo se ve una página está bien. Interactuar con anuncios reales como si fueras un cliente, no. Algunas reglas para la lista de tu equipo:

- **Nunca hagas clic en tus anuncios o en los de tu cliente para "comprobarlos".** Los clics cuestan dinero, y las redes publicitarias tratan los clics repetidos que no vienen de clientes potenciales reales como tráfico no válido. Usa las herramientas de vista previa para ver el anuncio y abre la landing page directamente por su dirección.
- **No hagas búsquedas repetidas de las palabras clave de tu cliente solo para ver el anuncio.** Eso suma impresiones sin interés real y puede distorsionar los números del cliente. Un vistazo para confirmar el contexto basta; las herramientas de vista previa cubren el resto.
- **Sigue las reglas de cada plataforma sobre cuentas.** Si gestionas cuentas publicitarias de clientes, usa el acceso de agencia o de administrador de la plataforma cuando exista. Los perfiles de PassKeel separan el trabajo; no sirven para saltarse los límites de una plataforma.
- **Usa proxies que tengas permiso para usar**, de proveedores que obtienen el consentimiento de las personas cuyas conexiones enrutan.

## Trabajar en equipo

La mayoría de los equipos de publicidad se reparten este trabajo. En un espacio de equipo puedes compartir el grupo de un cliente para que cada persona tenga los perfiles adecuados:

- **Can open** permite a un analista abrir los perfiles y revisar páginas.
- **Can edit** también permite cambiar ajustes, el proxy elegido, etiquetas y notas.
- **Full access** añade **See proxy password**, exportar y automatizar.

Casi todo el mundo solo necesita **Can open**. Las contraseñas de los proxies no se ven, y cuando alguien se va dejas de compartir en lugar de cambiar cada contraseña. Consulta [Compartir, permisos y transferencias](/es/docs/teams/sharing).

## Lo que PassKeel no hace

- No es una VPN para todo tu ordenador. Solo el navegador del perfil usa su proxy.
- No te muestra "el" anuncio. Los anuncios dependen de mucho más que la ubicación: el dispositivo, el historial, las subastas y la hora del día. Un perfil te muestra una vista realista desde un mercado, no todas.
- Las bases de datos de ubicación por IP no son perfectas. Las direcciones móviles y algunas residenciales a veces se sitúan en la ciudad equivocada. PassKeel busca las ubicaciones en una base de datos en tu ordenador y dice dónde cree que está el proxy; si sabes más, conserva tus propios valores.
- No sustituye a los informes de las plataformas. Úsalos para saber qué se publicó, dónde y con qué coste.

## Primeros pasos

1. Descarga PassKeel desde Microsoft Store: [Descargar](/es/download).
2. Añade un proxy en el país de tu cliente y compruébalo.
3. Crea un perfil con ese proxy, añade las landing pages como páginas de inicio y ábrelo.
4. Compara lo que ves con la vista previa de anuncios de la plataforma para el mismo país e idioma.

Para la lista completa de lo que sigue a un proxy, consulta [Comprobaciones de proxy y ubicación](/es/docs/proxies/location).
