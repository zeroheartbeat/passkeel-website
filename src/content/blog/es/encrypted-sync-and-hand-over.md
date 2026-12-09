---
title: 'Cómo funcionan la sincronización cifrada y el traspaso'
description: 'Cómo PassKeel sincroniza perfiles entre computadoras: qué se cifra y cómo, la recuperación elegida, una computadora a la vez y qué pasa si chocan dos versiones.'
date: 2026-11-18
tags: ['sincronización', 'seguridad', 'explicaciones']
---

Un perfil de navegador es mucho estado: cookies e inicios de sesión, almacenamiento local e IndexedDB, pestañas abiertas, ajustes de extensiones, el proxy, la identidad del dispositivo. Trasladar ese estado entre computadoras de forma segura es más difícil de lo que parece. Si copia la carpeta de un perfil mientras el navegador está abierto, obtiene una copia rota. Si abre el mismo perfil en dos computadoras a la vez, un conjunto de cambios gana y el otro se pierde. Si lo sube sin cifrar, quien controle el servidor controla sus sesiones.

La sincronización en la nube de PassKeel se basa en tres respuestas: cifrar en la computadora, mantener cada perfil abierto en un solo lugar a la vez y no descartar nunca una versión en silencio. Este artículo repasa cada una, incluida la única concesión que hicimos a propósito.

## Qué se sincroniza

Un perfil sincronizado lleva consigo todo lo que hace que sea *ese* perfil:

- su nombre, notas, etiquetas y grupo;
- todos los ajustes de la huella digital, sus páginas de inicio y lo que ocurre al abrirlo;
- su proxy, contraseña incluida;
- cookies, almacenamiento local, IndexedDB, service workers y datos de sitios en caché;
- los inicios de sesión guardados y las ventanas y pestañas abiertas, para que «continuar donde lo dejé» funcione en cualquier computadora;
- los datos de las extensiones, como sus ajustes.

Algunas cosas se quedan en cada computadora: la propia biblioteca de extensiones (cada computadora instala las extensiones), las plantillas, las grabaciones y programaciones de automatización, las claves de API, los ajustes de la aplicación y las cachés del navegador. Algunas aplicaciones web muy grandes guardan voluminosas bases de datos sin conexión; esas no se sincronizan, para que las subidas sean pequeñas, pero sus cookies y su almacenamiento sí, de modo que usted mantiene la sesión iniciada.

## Cifrado antes de salir

Cada perfil se cifra en su computadora con AES-256-GCM **antes** de subirse, y viaja por TLS. Los servidores de PassKeel guardan el resultado cifrado. Su contraseña tampoco sale nunca de su computadora: desbloquea localmente la clave de su cuenta, y al iniciar sesión usted demuestra que la conoce sin enviarla.

Las subidas son incrementales. Tras la primera, solo se envían las partes del perfil que cambiaron, así que la mayoría de las sincronizaciones son pequeñas. Sus datos se almacenan en la UE, en Alemania.

## La concesión que elegimos

Esta es la parte sobre la que queremos ser claros. Si los perfiles se cifraran solo con una clave derivada de su contraseña, olvidar la contraseña significaría perder para siempre todos los perfiles sincronizados. Según nuestra experiencia, ese es para la mayoría de las personas un daño mucho más probable que el riesgo del que protege.

Por eso PassKeel guarda además una **copia de recuperación sellada** de la clave de su cuenta, que le permite restablecer por correo electrónico una contraseña olvidada y conservar sus perfiles. La clave que la abre se guarda aparte de nuestra base de datos y de sus copias de seguridad, y solo se usa para restablecer contraseñas. La consecuencia es que **PassKeel podría técnicamente descifrar los perfiles sincronizados**. La sincronización está cifrada, pero no está cifrada de extremo a extremo frente a nosotros, y no decimos lo contrario.

Si un perfil no debe salir nunca de su computadora, desactive **Sync this profile** en su cuadro de diálogo de sincronización. Su estado pasa a ser **Only on this computer** («Solo en esta computadora»), y nada vuelve a activar la sincronización por sí solo.

## Cuándo se suben los datos

No tiene que pulsar nada. Un perfil nuevo se sube unos segundos después de crearlo. Un perfil abierto se sube cuando **se cierra correctamente**, porque en ese momento sus archivos están completos y son coherentes. Lo que quede pendiente se reintenta aproximadamente una vez por minuto, perfil a perfil, empezando por el usado más recientemente. Los perfiles de sus otras computadoras también llegan más o menos una vez por minuto, incluso con la ventana de PassKeel cerrada; sus archivos se descargan la primera vez que los abre.

Si un perfil no se cierra correctamente (un fallo, un corte de luz), sus cambios se suben en el siguiente cierre correcto o cuando usted elija **Sync now**. Si no se puede contactar con el servidor, las subidas esperan y se reintentan solas.

## Una computadora a la vez

El problema más difícil de la sincronización de perfiles no es el cifrado, sino la concurrencia. Los datos del navegador no se pueden fusionar archivo por archivo: dos copias de una base de datos de cookies que cambiaron ambas no se pueden combinar en una que sea correcta. Por eso un perfil sincronizado está abierto en **una sola computadora a la vez**.

Cuando usted abre un perfil, PassKeel lo bloquea. Mientras está abierto, la computadora da señales de vida cada minuto. Si luego abre el mismo perfil en otra computadora, PassKeel le indica que está abierto en otro sitio, dice en qué computadora y ofrece **Ask to close it there**. Lo que ocurre después depende de a quién pertenezca la computadora:

- **Sus propias computadoras hacen el traspaso de inmediato.** La otra computadora cierra el perfil, lo guarda, sube sus cambios, y el perfil se abre donde está usted, normalmente en menos de un minuto. Déjelo abierto en su computadora de escritorio, ábralo por la tarde en su portátil, y el perfil se traslada.
- **La computadora de un compañero espera a que el perfil esté inactivo.** No le quitamos un perfil a alguien que está trabajando en él. De forma predeterminada, tras 10 minutos sin actividad en esa ventana, se cierra, se guarda y se traspasa. El compañero ve la solicitud y puede elegir **Keep it open** o **Close and hand over**; cada computadora fija su propio tiempo de espera o desactiva el traspaso automático.

Un script de automatización conectado cuenta como actividad, así que una tarea en curso nunca se interrumpe por una solicitud de traspaso.

## Cuando una computadora desaparece

A veces la computadora que tiene un perfil simplemente deja de responder: se apagó con el perfil abierto o perdió la conexión. Tras 10 minutos sin señales, el bloqueo se considera caducado y PassKeel ofrece **Take over**. El perfil se abre desde su última versión subida. En un equipo, solo los owners y los admins pueden tomar el control; en su espacio de trabajo personal, usted siempre puede.

Los cambios no sincronizados de la computadora desaparecida no se descartan. Cuando vuelve, se guardan como **versión en conflicto**.

## Dos versiones, ambas conservadas

Los conflictos se producen cuando el mismo perfil cambió en dos lugares sin que ninguno viera los cambios del otro: después de tomar el control, o después de que alguien eligiera **Open offline** mientras otra computadora tenía el perfil. PassKeel nunca elige un ganador en silencio. El perfil muestra **Two versions**, y su cuadro de diálogo de sincronización dice «This profile was changed on two computers. We kept both» (este perfil se modificó en dos computadoras; conservamos ambas versiones), con un botón para usar la otra versión. La que usted no elija permanece en la lista de versiones.

Además, cada subida se convierte en una versión. Free conserva una versión anterior, los planes de pago conservan cinco, y todos los planes guardan además hasta cinco versiones en conflicto. **Restore** convierte una versión anterior en la actual en todas partes, y antes guarda sus cambios no sincronizados como versión, de modo que una restauración también se puede deshacer.

## Sin conexión

PassKeel funciona sin conexión con los perfiles que ya están en su computadora, siempre que haya contactado con su servicio en las últimas 72 horas. Al abrir un perfil sincronizado, normalmente se comprueba el bloqueo con el servidor; si no se puede contactar con él, está disponible **Open offline**, con la advertencia de usarlo solo cuando ninguna otra computadora tenga el perfil.

## Cerrar sesión

Cada perfil pertenece a una cuenta. Si otra persona inicia sesión en la misma computadora, no ve sus perfiles. Cuando usted cierra sesión, sus perfiles se quedan en la computadora, pero ocultos; en una computadora compartida puede eliminarlos al cerrar sesión, y los sincronizados vuelven allí donde inicie sesión la próxima vez. Para liberar los perfiles de un portátil perdido, cierre su sesión desde **Account > Computers** en cualquier otra computadora.

## Más información

La documentación explica cada parte en detalle: [cómo funciona la sincronización](/docs/sync/how-it-works), [el traspaso entre computadoras](/docs/sync/hand-over) y [versiones y conflictos](/docs/sync/versions). Para la parte de seguridad, incluido cómo informar de una vulnerabilidad, consulte la [página de seguridad](/security).
