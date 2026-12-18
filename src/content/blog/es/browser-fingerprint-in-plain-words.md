---
title: 'Qué es la huella digital del navegador, con palabras sencillas, y qué pueden hacer los perfiles separados'
description: 'La huella digital del navegador explicada para todos: qué ven los sitios, por qué borrar las cookies no la cambia y dónde ayudan los perfiles separados.'
date: 2026-12-14
tags: ['explainer', 'fingerprints']
---

Borra las cookies, abre una ventana privada y visita un sitio que conoce. Aun así, parece reconocer su ordenador. Una posible razón es la **huella digital de su navegador** («fingerprint» en inglés).

Este artículo es para quien ha oído el término y quiere saber qué significa sin ser informático. Explica qué es una huella digital, qué no es y, igual de importante, qué pueden hacer los perfiles separados por su privacidad y qué no.

## Reconocer un coche sin ver la matrícula

Imagine a un vigilante de aparcamiento que nunca anota matrículas. Aun así reconoce su coche: es el familiar azul con baca, el parachoques abollado y la silla infantil detrás. Muchos coches son azules. Muchos llevan baca. Muy pocos reúnen las cuatro cosas a la vez.

La huella digital del navegador funciona igual. Cuando abre una página, su navegador responde a muchas preguntas pequeñas para que la página funcione bien:

- ¿Qué navegador es y qué versión?
- ¿Windows o macOS?
- ¿Qué tamaño tiene la pantalla y qué escala usa?
- ¿Qué tarjeta gráfica dibuja la página?
- ¿Qué fuentes están instaladas?
- ¿Qué idiomas lee y en qué zona horaria está?

Cada respuesta es inofensiva y la comparten millones de personas. Juntas describen su dispositivo con bastante detalle. Esa descripción es la huella digital.

## En qué se diferencia de una cookie

Una **cookie** es una nota que un sitio deja en su navegador. La próxima vez, el navegador devuelve la nota y el sitio sabe que es usted. Las cookies se pueden ver, borrar y bloquear.

Una **huella digital** no se guarda en su ordenador. No hay nada que borrar, porque el sitio la calcula de nuevo en cada visita a partir de las respuestas de su navegador.

Eso explica dos sorpresas habituales:

- **Borrar las cookies no la cambia.** Ha cerrado sesión en todas partes, pero la pantalla, las fuentes y la tarjeta gráfica son las mismas de antes.
- **Una ventana privada no suele cambiarla mucho.** Las ventanas privadas olvidan el historial y las cookies al cerrarlas. Funcionan en el mismo ordenador y con el mismo navegador. Algunos navegadores limitan lo que los sitios pueden leer, pero una ventana privada no es un dispositivo nuevo.

Su **dirección IP** es otra cosa distinta. Pertenece a su conexión a Internet, no a su navegador. Los sitios la ven junto a la huella digital, y les indica más o menos dónde está.

## No solo sirve para rastrear

Las huellas digitales tienen mala fama, y en parte se la han ganado: pueden usarse para seguir a las personas de un sitio a otro con fines publicitarios sin preguntar con claridad. Pero también tienen usos corrientes:

- **Proteger su cuenta.** Cuando su banco o su correo le avisan de un «inicio de sesión desde un dispositivo desconocido», a menudo han comparado el dispositivo con los que usa normalmente.
- **Mantener alejados a los bots** de los formularios de registro y los comentarios.
- **Adaptar las páginas**, porque un sitio necesita el tamaño de su pantalla y su idioma para mostrarle la versión adecuada.

Así que el objetivo no es no tener huella digital. Todos los navegadores tienen una. La pregunta útil es **cuáles de sus actividades comparten la misma**.

## Qué pueden hacer los perfiles separados

Un perfil de PassKeel es un navegador aparte, con sus propias cookies, historial, inicios de sesión guardados, extensiones y su propia identidad de dispositivo. La huella digital se crea con el perfil, como un conjunto creíble de valores que encajan entre sí, y se mantiene igual cada vez que lo abre.

Para la privacidad del día a día, eso aporta tres cosas.

**Mantiene separadas las partes de su vida.** Supongamos que usa un perfil para sus cuentas personales, otro para el trabajo y otro para una pequeña tienda de aficionado. Un sitio que visita en el perfil de la tienda no encuentra allí sus cookies personales, y el dispositivo que ve no es el que muestra su perfil personal.

**Elimina vínculos accidentales.** Con un solo navegador para todo, las cookies y el dispositivo compartidos conectan sin que se note cosas que usted nunca quiso conectar. Los perfiles separados eliminan esos vínculos.

**Es estable.** Algunas herramientas cambian la huella digital en cada visita. Parece más privado, pero un dispositivo distinto cada vez resulta raro, y los sitios que protegen su cuenta pueden pedirle una y otra vez que confirme su identidad. Un perfil estable parece lo que debe ser: el mismo dispositivo, que vuelve. Explicamos los motivos en [Huellas digitales del navegador: por qué la coherencia gana a la aleatoriedad](/es/blog/fingerprint-consistency).

## Qué no pueden hacer los perfiles separados

Esta parte importa más que la publicidad de cualquier herramienta de privacidad, incluida la nuestra.

- **No le hacen anónimo.** Si inicia sesión con su nombre, el sitio sabe su nombre. Ningún ajuste de la huella digital cambia eso.
- **Por sí solos no ocultan su dirección IP.** Sin un proxy o una VPN, todos los perfiles usan su propia conexión a Internet, y los sitios ven la misma dirección IP en todos. PassKeel no es una VPN ni vende proxies. Puede asignar a un perfil un proxy que ya tenga.
- **No separan lo que usted mismo une.** Si usa el mismo correo, el mismo teléfono o la misma tarjeta de pago en dos perfiles, o inicia sesión en la misma cuenta en ambos, el sitio puede relacionarlos.
- **No borran el pasado.** Lo que un sitio ya sabe de usted se queda en ese sitio.
- **No bloquean anuncios ni rastreadores.** Un perfil mantiene sus rastreadores lejos de sus otros perfiles. Para bloquearlos, añada a ese perfil un bloqueador de contenido como extensión.
- **No son una forma de saltarse las reglas.** Si un sitio permite una sola cuenta por persona, eso sigue valiendo para usted. Los perfiles son para cuentas que tiene derecho a usar.

Desconfíe de cualquier producto que prometa que será «100 % indetectable» o «totalmente anónimo». Nadie puede prometerlo con honestidad.

## Pequeños hábitos que ayudan más que los ajustes

No tiene que cambiar ni un solo ajuste de la huella digital para beneficiarse. La mayoría de la gente nunca lo hace. Estos hábitos importan más:

1. **Decida qué va junto** y asigne un perfil a cada grupo. Con dos o tres, la mayoría tiene de sobra.
2. **Quédese en el perfil correcto.** Abra el correo personal en el perfil personal, siempre. Un solo inicio de sesión en el lugar equivocado vuelve a unir dos grupos.
3. **Instale solo las extensiones que necesite** en cada perfil. Una extensión a menudo puede leer las páginas que visita.
4. **Deje la huella digital generada como está.** Los valores se eligieron para encajar entre sí, y cambiar uno a mano puede crear contradicciones.
5. **Use contraseñas seguras y la verificación en dos pasos.** Protegen sus cuentas mucho más que cualquier huella digital.

Si quiere ver su propia huella digital, la página gratuita «Cover Your Tracks» de la Electronic Frontier Foundation muestra lo que revela su navegador de todos los días.

## Cuándo no lo necesita

Si tiene un solo grupo de cuentas y solo quiere que le sigan menos anuncios, un buen bloqueador de contenido y la protección contra rastreo de su navegador son un mejor primer paso. Si solo quiere dos sesiones a la vez, quizá le basten los perfiles gratuitos de su navegador actual. Nuestra comparación entre [perfiles de navegador, perfiles de Chrome y contenedores de Firefox](/es/blog/profiles-vs-chrome-profiles-vs-firefox-containers) muestra qué separa de verdad cada uno.

Una identidad de dispositivo propia merece la pena cuando sus cuentas pertenecen a distintas partes de su vida, o a distintas personas, y quiere que siga siendo así.

## Para empezar

PassKeel es gratis para 5 perfiles, con proxies y extensiones. Instálelo desde Microsoft Store en la [página de descarga](/es/download), elija **New browser profile**, póngale un nombre y ábralo. No hay que configurar nada para la huella digital.

Si tiene curiosidad, abra el editor del perfil y elija **Fingerprint**. La línea superior describe el dispositivo que ese perfil muestra a los sitios web. El significado de cada valor está en [Ajustes de la huella digital](/es/docs/profiles/fingerprint), y [Su primer perfil](/es/docs/getting-started/first-profile) le guía en el resto.
