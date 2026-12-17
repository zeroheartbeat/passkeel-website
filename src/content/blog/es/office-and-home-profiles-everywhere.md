---
title: 'Oficina y casa: los mismos perfiles en todas sus computadoras'
description: '¿Trabaja en la oficina y en casa? Cómo llevar sus perfiles de PassKeel entre computadoras: sincronización automática, traspaso, cierre de sesión y conflictos.'
date: 2026-12-06
tags: ['sincronización', 'guías', 'varias computadoras']
---

Muchas personas que usan varios perfiles de navegador no trabajan siempre en el mismo puesto. Quizá va a la oficina tres días a la semana y trabaja desde casa los otros dos. O tiene una computadora de escritorio en el trabajo y un portátil que lleva a todas partes. En cualquier caso, quiere los mismos perfiles en los dos sitios: con la sesión iniciada en las mismas cuentas, las mismas pestañas, el mismo proxy y la misma identidad de dispositivo, sin ir copiando carpetas en una memoria USB.

Para eso sirve la sincronización en la nube de PassKeel. Este artículo recorre la rutina de oficina y casa desde el primer día, y los detalles que la hacen segura: qué ocurre al iniciar sesión en una segunda computadora, cuándo se hacen las subidas, por qué un perfil no se vuelve a descargar en la computadora que lo usó por última vez, por qué cerrar sesión espera a las subidas y qué hace PassKeel cuando el mismo perfil se usó en los dos sitios.

## El primer día: inicie sesión en la segunda computadora

Instale PassKeel en la computadora de casa e inicie sesión con la misma cuenta que usa en la oficina. No hay nada que exportar ni importar, ni nada que activar: la sincronización está **activada de forma predeterminada** mientras tenga la sesión iniciada, en todos los planes a partir de Solo (con Free, los perfiles se quedan en una sola computadora).

En aproximadamente un minuto, sus perfiles de la oficina aparecen en la lista. Sus nombres, grupos, etiquetas, notas, ajustes y proxies llegan de inmediato. Los archivos de los perfiles (cookies, almacenamiento, inicios de sesión, etc.) no se descargan todos a la vez: cada perfil muestra **In the cloud** hasta que lo abre, y se descarga la primera vez que lo hace. Una computadora de casa que solo abre tres de sus treinta perfiles solo descarga esos tres.

Cada persona puede usar PassKeel en tantas computadoras propias como quiera; las computadoras no cuentan para su plan.

## Lo que viaja con un perfil

Un perfil sincronizado lleva consigo todo lo que lo convierte en ese perfil: cookies, almacenamiento local e IndexedDB, inicios de sesión guardados, ventanas y pestañas abiertas (para que «continuar donde lo dejé» funcione en los dos sitios), datos de extensiones, su proxy con la contraseña incluida y todos los ajustes de la huella digital. También viajan su **bloqueo con PIN** y su estado **oculto**, algo que importa para la [segunda parte de esta historia](/blog/lock-and-hide-profiles-on-shared-computers).

La identidad del dispositivo es la misma en las dos computadoras, incluida la tarjeta gráfica que declara el perfil, aunque la computadora de casa tenga un hardware distinto del de la oficina. La página [perfiles en otras computadoras](/docs/profiles/other-computers) explica qué cambia y qué no con un hardware diferente.

Algunas cosas se quedan en cada computadora: la biblioteca de extensiones (cada computadora instala sus extensiones), las plantillas, las grabaciones y programaciones de automatización, las claves de API y los ajustes de la aplicación. La tabla completa está en [cómo funciona la sincronización en la nube](/docs/sync/how-it-works#what-is-synced).

## La rutina diaria: nada que pulsar

No hay que pulsar ningún botón de sincronización. PassKeel sube:

- un perfil nuevo unos segundos después de crearlo;
- un perfil abierto **cuando se cierra correctamente**, porque es entonces cuando sus archivos están completos;
- todo lo que quede pendiente, aproximadamente una vez por minuto, empezando por lo usado más recientemente.

Después de la primera subida, solo se envían las partes del perfil que han cambiado, así que la mayoría de las sincronizaciones son pequeñas. Los perfiles modificados en su otra computadora llegan aproximadamente una vez por minuto, incluso con la ventana de PassKeel cerrada.

Así que la rutina es sencilla: trabaje en la oficina, cierre sus perfiles al terminar, vuelva a casa y ábralos. Cada subida se cifra en su computadora antes de salir; [cómo funciona la sincronización cifrada](/blog/encrypted-sync-and-hand-over) lo explica, incluido el compromiso que elegimos en cuanto a la recuperación.

## ¿Se olvidó de cerrar un perfil en la oficina?

Pasa. Llega a casa, abre un perfil y PassKeel le dice que está abierto en otra computadora, y cuál. Un perfil sincronizado solo puede estar abierto en una computadora a la vez, porque dos copias de una base de datos de cookies no se pueden fusionar de forma segura.

Elija **Ask to close it there**. Como las dos computadoras son suyas, la de la oficina cierra el perfil al instante, lo guarda, sube sus cambios y el perfil se abre en casa, normalmente en menos de un minuto. No hace falta que nadie en la oficina haga nada, siempre que esa computadora esté encendida y conectada.

Si la computadora de la oficina se apagó con el perfil todavía abierto, no puede responder. Tras 10 minutos sin noticias de ella, PassKeel ofrece **Take over**, y el perfil se abre a partir de su última versión subida. Los cambios que la computadora de la oficina nunca llegó a subir no se pierden; lo vemos más abajo. La [guía del traspaso](/docs/sync/hand-over) tiene los detalles.

## Sin descargar lo que ya tiene

Este detalle ahorra tiempo si sus perfiles son grandes. Cuando abre un perfil en la computadora que lo sincronizó por última vez, y no se ha subido nada más reciente desde ningún otro sitio, PassKeel lo abre de inmediato. No descarga la copia de la nube encima de una copia que ya tiene.

PassKeel lo comprueba con su propio registro de lo que esta computadora subió o descargó por última vez, así que sigue funcionando incluso después de cerrar sesión y volver a iniciarla. Si la computadora de casa subió entretanto algo más reciente, la de la oficina descarga esa versión nueva al abrir el perfil, que es justo lo que usted quiere.

## Cerrar sesión espera a las subidas

Supongamos que cierra unos cuantos perfiles al final del día y cierra sesión en PassKeel justo después. Las subidas de esos perfiles pueden estar todavía en curso o esperando su turno.

El cierre de sesión se encarga de ello. Primero se cierran y se guardan los perfiles abiertos (el botón dice **Close and sign out**) y después PassKeel termina de subir los perfiles cerrados que tienen subidas pendientes antes de cerrar la sesión, esperando hasta dos minutos en total. Los cambios que hizo en la oficina ya están en la nube cuando llega a casa.

Si cierra sesión en una computadora que no es suya, consulte [cerrar sesión en una computadora compartida o de la oficina](/blog/lock-and-hide-profiles-on-shared-computers#signing-out-of-a-shared-or-office-pc) para conocer la opción que quita sus perfiles de ella.

## Cuando un perfil se usó en los dos sitios

El traspaso mantiene un perfil abierto en un solo sitio a la vez, así que la mayoría de las personas nunca ven un conflicto. Aun así, puede producirse uno cuando el mismo perfil cambió en dos computadoras sin que ninguna viera los cambios de la otra. Las dos formas habituales:

- eligió **Open offline** en casa (no se podía contactar con el servidor de sincronización) mientras la computadora de la oficina todavía tenía el perfil;
- usó **Take over** en casa y, más tarde, la computadora de la oficina, que tenía cambios sin sincronizar, volvió a conectarse.

PassKeel nunca elige un ganador en silencio. El estado del perfil pasa a ser **Two versions**, y su cuadro de diálogo **Sync…** indica «This profile was changed on two computers. We kept both» (este perfil se modificó en dos computadoras; conservamos ambas versiones) y qué versión se está usando. Elija **Use this computer's version instead** o **Use the other version instead**. La que elija pasa a ser la actual en todas las computadoras; la otra se queda en la lista de versiones, así que puede volver a ella. ¿No sabe cuál es la buena? Abra el perfil y compruebe lo importante: ¿tiene la sesión iniciada?, ¿están las pestañas correctas?

Además, cada subida se convierte en una versión que puede recuperar con **Restore** desde el mismo cuadro de diálogo. Consulte [versiones y conflictos](/docs/sync/versions).

## Algunos hábitos que ayudan

- **Cierre los perfiles antes de irse.** No es obligatorio, gracias al traspaso, pero así la subida se hace mientras sigue en esa computadora.
- **Use Open offline solo cuando esté seguro** de que ninguna otra computadora tiene el perfil. Está pensado para cuando no hay internet, y es la principal manera de acabar con dos versiones.
- **Mantenga conectada la computadora de la oficina** si suele dejar perfiles abiertos en ella, para que pueda responder a una solicitud de traspaso.
- **Deje un perfil en una sola computadora** si nunca debe salir de ella: desactive **Sync this profile** en su cuadro de diálogo **Sync…** y su estado pasará a ser **Only on this computer** («Solo en esta computadora»).

PassKeel también funciona sin conexión con los perfiles que ya están en una computadora, siempre que haya contactado con su servicio en las últimas 72 horas.

## Siguiente paso

Llevar los perfiles a todas partes también significa que están en más computadoras, y una computadora de oficina no siempre es privada. El artículo complementario trata esa parte: [bloquear, ocultar y cerrar sesión](/blog/lock-and-hide-profiles-on-shared-computers). ¿Va a configurar una computadora nueva? Tiene una [lista de comprobación para una nueva computadora de trabajo](/blog/new-work-computer-checklist).
