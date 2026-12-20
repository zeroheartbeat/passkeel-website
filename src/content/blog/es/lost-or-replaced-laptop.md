---
title: 'Portátil perdido o reemplazado: recuperar todos sus perfiles en una computadora nueva'
description: 'Su portátil se perdió, se lo robaron o dejó de funcionar. Qué hacer primero, cómo vuelven sus perfiles de PassKeel a una computadora nueva y cómo prepararse.'
date: 2026-12-20
tags: ['sync', 'security', 'guides']
---

Un portátil se queda olvidado en un tren. O se cae de la mesa, o una mañana simplemente no arranca. Sus perfiles de navegador estaban en él: la pequeña tienda que lleva aparte, las cuentas de sus clientes como freelance, su correo personal y su banco. ¿Y ahora qué?

Este artículo es para personas que usan PassKeel en su propio portátil. Trata tres cosas: qué hacer en la primera hora si el portátil se perdió o se lo robaron, cómo recuperar todos los perfiles en una computadora nueva, y qué preparar hoy para que perder un portátil sea una molestia y no un desastre.

Primero, una aclaración honesta. Recuperar los perfiles depende de la **sincronización en la nube**, incluida en todos los planes a partir de Solo. El plan Free no tiene sincronización: sus perfiles se quedan en la computadora donde se crearon y, si esa computadora desaparece, ellos también. Volvemos a esto más abajo.

## Si el portátil se perdió o se lo robaron: la primera hora

Empiece por la cuenta, no por los perfiles. Use otra computadora con PassKeel, o la nueva en cuanto tenga PassKeel instalado.

1. **Cierre la sesión del portátil perdido.** Abra **Account > Computers** (cuenta > computadoras). Cada computadora aparece con su nombre, sistema, tarjeta gráfica y la última vez que se vio. Elija **Sign out** (cerrar sesión) junto al portátil que falta. Así terminan sus sesiones y se liberan los perfiles que tenía abiertos, para que puedan abrirse en otro sitio.
2. **Cambie su contraseña.** En **Account > Security**, elija **Change password** (cambiar contraseña) y marque **Sign out all other computers** (cerrar sesión en todas las demás computadoras). Sus perfiles siguen cifrados con las mismas claves; solo cambia la contraseña que los desbloquea.
3. **Active el inicio de sesión en dos pasos** si aún no lo tiene. Pide un código de 6 dígitos de una app de autenticación cuando alguien inicia sesión en una computadora nueva.

Cerrar la sesión de una computadora no la borra a distancia. Los archivos que ya están en el disco del portátil siguen ahí. Lo que los protege es lo que usted preparó antes: el cifrado de disco y el inicio de sesión de Windows, y el bloqueo con PIN de PassKeel. En un perfil con **Lock with PIN** (bloquear con PIN) activado, las cookies y los inicios de sesión guardados están cifrados, así que una copia de sus archivos no sirve de nada sin su PIN.

Si un perfil tenía algo delicado y no estaba bloqueado, suponga que alguien podría usar sus sesiones. Cierre la sesión en ese sitio desde otro dispositivo, si el sitio lo permite, y cambie la contraseña del sitio.

## Recuperar sus perfiles en la computadora nueva

Esta parte es corta, porque la sincronización hace el trabajo.

1. Instale PassKeel desde Microsoft Store en la computadora nueva. Una sola instalación incluye el navegador; no necesita nada más.
2. Inicie sesión con su dirección de correo y su contraseña (y el código de su app de autenticación, si tiene activado el inicio de sesión en dos pasos).
3. PassKeel añade los perfiles que usted sincronizó, y lo dice: «Signed in. 12 profiles from your other computers were added.» (sesión iniciada; se añadieron 12 perfiles de sus otras computadoras, con su propio número).

Los perfiles aparecen enseguida en la lista, con el estado **In the cloud** (en la nube). Los archivos de cada perfil se descargan la primera vez que lo abre en esta computadora, así que no espera a que llegue todo a la vez.

Cada perfil vuelve con:

- sus cookies, su almacenamiento local y sus inicios de sesión guardados, para que siga con la sesión iniciada en la mayoría de los sitios,
- sus ventanas y pestañas abiertas,
- todos los ajustes de la huella digital, sus notas, etiquetas y su grupo,
- su proxy, contraseña incluida (se añade a la biblioteca de proxies de esta computadora),
- su bloqueo con PIN y su estado oculto.

La lista completa está en [Cómo funciona la sincronización en la nube](/es/docs/sync/how-it-works).

### El mismo dispositivo, en otro hardware

Su portátil nuevo seguramente tiene otra tarjeta gráfica u otra pantalla. Un perfil conserva su propia identidad dondequiera que se abra, incluida la tarjeta gráfica que declara, así que los sitios ven el mismo dispositivo que antes. Si la tarjeta gráfica nueva es de otro fabricante, PassKeel se lo indica: el perfil sigue mostrando a los sitios su tarjeta gráfica anterior, pero los dibujos salen del hardware nuevo y quedan un poco distintos, como después de actualizar un controlador.

Si la pantalla nueva tiene otro tamaño, elija **Fit this monitor** (ajustar a este monitor) en la pestaña **Fingerprint** del perfil. Adopta el tamaño y la escala de este monitor y no cambia nada más. Los detalles están en [Perfiles en otras computadoras](/es/docs/profiles/other-computers).

### Lo que hay que configurar de nuevo

Algunas cosas pertenecen a una computadora, no a un perfil, y por eso no viajan:

- **Las extensiones.** La biblioteca de extensiones y qué extensiones usa cada perfil se guardan por computadora. Los datos de una extensión (sus ajustes) sí se sincronizan: en cuanto vuelve a añadir la extensión, sus ajustes regresan.
- **Las plantillas**, **las grabaciones y programaciones de automatización**, **las claves de API** y los ajustes de la aplicación.
- **Los datos sin conexión de algunas aplicaciones web grandes.** Para que las subidas sean pequeñas, no se sincronizan las grandes bases de datos sin conexión de aplicaciones como Gmail, Slack o WhatsApp Web. Sus cookies sí, así que normalmente sigue con la sesión iniciada, pero algunos sitios guardan el inicio de sesión en esos datos y puede que tenga que volver a iniciar sesión en ellos.

### Su correo también vuelve

Si usa **Mails**, los ajustes de cada cuenta de correo, con su inicio de sesión y su proxy, se sincronizan como los perfiles, así que las cuentas funcionan enseguida en la computadora nueva. Los mensajes llegan del servidor de correo, por lo que la primera descarga puede tardar si tiene varios buzones grandes. Desde PassKeel 2.5.1, sus perfiles de navegador se abren al momento mientras se descarga el correo, y la entrada **Mails** del menú muestra **Syncing** (sincronizando) hasta que termina.

Las cuentas con **Only on this computer** («Solo en esta computadora») no le siguen; vuelva a añadirlas.

## Lo que puede perder

La sincronización sube un perfil cuando se cierra correctamente, y todo lo que aún no se ha subido, más o menos una vez por minuto. Así que un portátil perdido le cuesta los cambios hechos desde la última subida de cada perfil. En la práctica suele ser la sesión que estaba abierta cuando desapareció el portátil.

Dos casos merecen pensarse:

- **Los perfiles «Solo en esta computadora».** Nunca llegaron a la nube, por decisión suya. Si el portátil desaparece, ellos también. Entienda ese ajuste como «acepto perder esto».
- **Los perfiles del plan Free.** Sin sincronización no hay copia en ningún otro sitio. Está prevista una exportación cifrada de un perfil completo, pero hoy no hay forma de guardar una copia de un perfil fuera de la sincronización.

Si algo salió mal después del cambio, por ejemplo un perfil que volvió con la sesión cerrada, abra su diálogo **Sync…**. En **Versions** (versiones), PassKeel guarda 5 versiones anteriores de cada perfil sincronizado, y **Restore** (restaurar) convierte una de ellas en la versión actual en todas las computadoras. Consulte [Versiones y conflictos](/es/docs/sync/versions).

## Un portátil reemplazado es más fácil

Si cambia a un portátil nuevo y el antiguo todavía funciona, hágalo en este orden:

1. En el portátil antiguo, cierre sus perfiles y elija **⋯ > Sync all** (sincronizar todo) para subir lo que aún no esté en la nube. Revise la columna **Status**: debería ver **Synced** (sincronizado) en todas partes, salvo en los perfiles que mantiene a propósito «Solo en esta computadora».
2. Decida sobre esos perfiles. Si quiere uno en el portátil nuevo, abra su diálogo **Sync…**, active **Sync this profile** (sincronizar este perfil) y deje que se suba.
3. Inicie sesión en el portátil nuevo y abra algunos perfiles para comprobar que están como los dejó.
4. En el portátil antiguo, elija **Sign out** y marque **Also remove this account's profiles from this computer** (quitar también de esta computadora los perfiles de esta cuenta). PassKeel le avisa si algún perfil nunca se sincronizó, porque se perdería. Confirme con **Remove and sign out**.

Nuestra [lista de comprobación para una nueva computadora de trabajo](/es/blog/new-work-computer-checklist) recorre el mismo cambio con más detalle.

## Prepárese hoy, en diez minutos

El momento de pensar en un portátil perdido es antes de perderlo:

- **Mantenga la sincronización activada** en cada perfil que no querría reconstruir. Está activada por defecto mientras tiene la sesión iniciada, a partir de Solo.
- **Active el inicio de sesión en dos pasos** y guarde los 10 códigos de recuperación en su gestor de contraseñas, no solo en el portátil. Si pierde el teléfono, un código de recuperación funciona en la página para restablecer la contraseña.
- **Bloquee con su PIN los perfiles importantes**: banco, pagos y cuentas de clientes con dinero en juego. Consulte [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection).
- **Active el cifrado de disco de Windows** y un inicio de sesión de Windows. PassKeel protege sus propios secretos, pero no es un cifrado completo del disco.
- **Eche un vistazo de vez en cuando a Account > Computers** y cierre la sesión de las computadoras que ya no usa.

## Lo que PassKeel no puede hacer

PassKeel no puede encontrar su portátil ni borrarlo a distancia. No es una VPN ni una copia de seguridad de toda su computadora: sus documentos y fotos necesitan su propia copia de seguridad. Y no puede cerrar su sesión en un sitio por usted; para eso está la página de seguridad de cada sitio. Lo que sí puede hacer es devolverle sus perfiles de navegador, con la sesión iniciada y vistos como el mismo dispositivo.

## Primeros pasos

Descargue PassKeel desde Microsoft Store en la [página de descarga](/es/download), inicie sesión y compruebe que sus perfiles importantes muestran **Synced**. Si usa el plan Free y quiere esta red de seguridad, la [página de precios](/es/pricing) indica qué planes incluyen sincronización. Para saber cómo funcionan por dentro la sincronización y el traspaso, lea [Cómo funcionan la sincronización cifrada y el traspaso](/es/blog/encrypted-sync-and-hand-over).
