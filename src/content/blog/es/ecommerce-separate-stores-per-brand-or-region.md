---
title: 'E-commerce con varias marcas o regiones: mantener separados los accesos de cada tienda'
description: 'Cómo una empresa con varias marcas o tiendas regionales separa paneles de administración, accesos del equipo y revisiones de tienda, y cumple las reglas de cada marketplace.'
date: 2026-12-17
tags: ['teams', 'sharing', 'guides']
---

Muchos negocios en línea no tienen una sola tienda. Una empresa puede vender dos marcas desde dos tiendas Shopify, tener un sitio WooCommerce para Alemania y otro para Francia, y además vender en uno o dos marketplaces. Cada uno tiene su propio panel de administración, sus propios accesos para el equipo y las agencias, sus propias apps y ajustes de pago.

Este artículo es para fundadores, responsables de e-commerce y las agencias que los ayudan. Muestra cómo dar a cada marca o región su propio perfil de navegador en PassKeel, para que los inicios de sesión, las cookies y los accesos del equipo se queden donde deben. También dice con claridad dónde están los límites, sobre todo en los marketplaces.

## El problema de cada día

En un solo navegador, todo se mezcla. Tienes abierta la administración de la tienda británica y un enlace del buzón de soporte abre la administración de la tienda alemana con la cuenta equivocada. Una app de una marca quiere instalarse en la otra, porque es la tienda que el navegador recuerda. Una compañera revisa la tienda francesa y ve precios británicos, porque su navegador está en Londres.

Nada de esto es grave, pero cuesta tiempo y causa errores: un descuento creado en la tienda equivocada, un cambio de tema publicado en la marca equivocada, una cuenta de empleado que se queda abierta en un ordenador compartido.

## Un perfil por tienda

Un perfil de PassKeel es un navegador aparte, con sus propias cookies, historial, inicios de sesión guardados y ajustes. Lo que inicias en un perfil no se ve en otro. Una organización que sirve a la mayoría de empresas con varias marcas:

1. **Un perfil por administración de tienda.** Por ejemplo «Marca A – UK admin», «Marca A – DE admin» y «Marca B – admin». Inicia sesión en la administración de esa tienda, y en las apps y paneles de pago que le pertenecen, solo en ese perfil.
2. **Un grupo por marca.** Cada grupo tiene un color, que también tiñe el marco de la ventana del navegador. Con dos marcas abiertas una al lado de otra, las distingues de un vistazo.
3. **Etiquetas para lo transversal,** como la región (`uk`, `de`, `fr`), la plataforma (`shopify`, `woocommerce`) o la tarea (`admin`, `storefront-check`). Los filtros sobre la lista combinan grupos y etiquetas.
4. **Páginas de inicio para cada perfil.** En la pestaña **General**, en **When it opens**, elige **Open start pages** y escribe las páginas de administración que esa persona usa a diario: pedidos, productos, atención al cliente. O deja la opción por defecto, **Continue where I left off**, para volver a abrir las pestañas del día anterior. Consulta [Páginas de inicio y sesiones](/es/docs/profiles/start-pages).
5. **Notas para el contexto.** Pasa el puntero sobre el nombre de un perfil en la lista para leer sus notas. Es un buen sitio para «Responsable: la jefa de marca. Preguntar antes de cambiar los pagos».

Cuando el primer perfil está listo, **Save as template** guarda su grupo, etiquetas, notas, proxy y páginas de inicio. Después, **New browser profile ▾ > From template…** crea el siguiente en segundos.

## Revisar las tiendas regionales

Las tiendas cambian según dónde esté el visitante: moneda, idioma, forma de mostrar impuestos, opciones de envío, avisos de cookies y redirecciones a la tienda de otro país. Para ver lo que ve un cliente de una región, da a un perfil de revisión un proxy en esa región.

Cuando un perfil tiene proxy, PassKeel ajusta su zona horaria, idiomas, configuración regional del navegador y geolocalización según la ubicación del proxy. Un perfil con proxy francés indica, por tanto, la hora de París y el francés primero. Si algo no coincide, la lista muestra un triángulo de aviso y el editor muestra **Location warnings**. [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy) explica por qué importa y cuándo conservar un valor a propósito.

Algunas costumbres hacen útiles estas revisiones:

- **No revises la tienda desde perfiles de administración.** Un perfil de revisión que nunca inicia sesión en la administración ve la tienda como un visitante nuevo.
- **Revisa los cambios no publicados en la administración de la tienda.** Una revisión muestra lo que está publicado, no lo que está en borrador.
- **Usa proxies que tengas derecho a usar.** PassKeel no vende proxies. Elige un proveedor que obtenga el consentimiento de las personas cuyas conexiones utiliza.

## Acceso para el equipo y las agencias sin compartir contraseñas

La mayoría de plataformas de tienda permiten invitar a empleados y colaboradores con su propio acceso y permisos. Usa eso primero. Cada persona debe tener su propio acceso a la tienda, para que los registros de la tienda muestren quién cambió qué.

PassKeel ayuda en el lado del navegador. En un espacio de equipo puedes compartir el grupo de una marca con las personas que trabajan en ella:

- **Can open** permite abrir los perfiles y trabajar en ellos.
- **Can edit** permite además cambiar los ajustes, el proxy elegido, las etiquetas y las notas.
- **Full access** añade ver las contraseñas de los proxies, exportar datos y automatizar.

Compartir un grupo incluye cada perfil de equipo del grupo, también los que se añadan después. La mayoría solo necesita **Can open**. Los roles también ayudan: una jefa de marca puede ser **Manager**, ver todos los perfiles y compartirlos; un asistente puede ser **Member** y ver solo lo que se comparte con él. [Compartir, permisos y transferencias](/es/docs/teams/sharing) tiene las tablas completas.

Conviene tener algo claro: quien puede abrir un perfil puede, con algo de esfuerzo, copiar sus cookies. Comparte solo con personas de confianza y da a cada una su propio acceso a la tienda, en lugar de una cuenta de administración común.

Cuando termina el trabajo de una agencia, deja de compartir el grupo. La clave del perfil se sustituye, así que no podrá leer nada de lo que se guarde después. Las copias que ya descargó no se pueden recuperar; quítale también el acceso en la propia plataforma de la tienda. [Cuando un empleado se va](/es/blog/when-an-employee-leaves) recorre los mismos pasos para el equipo.

## Marketplaces: cumple sus reglas sobre cuentas

Los marketplaces como Amazon, eBay y Etsy tienen sus propias reglas sobre cuántas cuentas de vendedor puede tener una empresa, y cuándo. Esas reglas cambian de un marketplace a otro y pueden cambiar con el tiempo. Algunos no permiten una segunda cuenta; otros permiten varias solo con un motivo comercial claro, y algunos exigen pedirlo antes y obtener su aprobación.

Por eso, la regla de este artículo es sencilla:

- **Lee y sigue las reglas de cada marketplace** sobre cuentas de vendedor.
- **Abre una cuenta de vendedor adicional solo donde el marketplace lo permita,** y solo con su aprobación donde la exija.
- **Si un marketplace suspende o cierra una cuenta, usa su proceso de apelación.** No abras otra cuenta para evitarlo.

Dentro de esas reglas, PassKeel es útil igual que con tus propias tiendas. Si tienes una cuenta de vendedor que el marketplace ha aprobado para una marca o una región, mantener su sesión en su propio perfil evita que se mezcle con el resto de tu trabajo. Muchos marketplaces también permiten añadir usuarios con su propio acceso y permisos a una cuenta de vendedor; usa eso en lugar de compartir una contraseña.

PassKeel no es una forma de saltarse los límites de ningún marketplace, y nada en él está pensado para eso.

## Proteger los perfiles sensibles

Las administraciones de tienda y los paneles de cobros merecen más cuidado que una revisión de tienda. En la pestaña **Security** de un perfil puedes activar **Lock with PIN**: sus cookies e inicios de sesión guardados se cifran, y abrirlo pide tu PIN de cuenta de 6 dígitos en cada ordenador. **Hide** saca un perfil de la lista hasta que muestres los perfiles ocultos, y **Close when idle** cierra un perfil que nadie usa. Consulta [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection).

También merece la pena activar el inicio de sesión en dos pasos en tu cuenta de PassKeel y en cada cuenta de tienda y de marketplace.

## Límites honestos

- **PassKeel no convierte en permitida una cuenta prohibida.** Si las reglas de un marketplace no permiten una cuenta, un perfil aparte no cambia nada.
- **No es una VPN.** Solo el navegador del perfil usa su proxy; el resto de tu ordenador, no.
- **Un proxy solo cambia la ubicación de red.** Cambia desde dónde parece llegar la visita. No cambia quién eres, qué cuentas tienes ni lo que dicen de ellas las reglas de una plataforma.
- **Los permisos no deshacen lo que alguien ya vio.** Compartir con permisos evita errores a la gente honrada; no protege frente a alguien en quien no debiste confiar.
- **No sustituye las cuentas de equipo de la plataforma de tienda.** Úsalas para decidir quién puede hacer qué en la tienda, y PassKeel para mantener separados los navegadores.

## Para empezar

1. Consigue PassKeel en Microsoft Store: [Descargar](/es/download).
2. Crea un grupo por marca y un perfil por administración de tienda.
3. Añade un perfil de revisión con un proxy en una de tus regiones y compáralo con lo que ves desde casa.
4. Cuando un compañero o una agencia necesite acceso, crea un equipo, invítalos y comparte el grupo de la marca con **Can open**.
