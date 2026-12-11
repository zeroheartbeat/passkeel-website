---
title: 'Bloquear, ocultar y cerrar sesión: perfiles privados en computadoras compartidas'
description: 'Si sus perfiles están en la computadora de la oficina y en la de casa, ¿quién puede abrirlos? Bloqueo con PIN, perfiles ocultos y cierre de sesión en PassKeel.'
date: 2026-12-06
tags: ['seguridad', 'guías', 'varias computadoras']
---

Llevar sus perfiles entre [la oficina y casa](/blog/office-and-home-profiles-everywhere) es cómodo, pero significa que sus perfiles están en más de una computadora. En casa, normalmente no pasa nada. En la oficina, un compañero puede sentarse en su puesto mientras usted está en una reunión, la computadora puede compartirse con el siguiente turno o el departamento de TI puede asignar su equipo a otra persona el año que viene.

PassKeel tiene varias protecciones pensadas justo para esto, y son herramientas distintas para riesgos distintos. Este artículo explica cada una con palabras sencillas, incluido aquello de lo que no protege.

## Un solo PIN para su cuenta

Bloquear y ocultar usan el **PIN de su cuenta**: un único PIN de 6 dígitos que, en palabras de la aplicación, «opens every locked profile and shows hidden ones, on all your computers. You only need to set it once.» (abre todos los perfiles bloqueados y muestra los ocultos en todas sus computadoras; solo tiene que crearlo una vez).

PassKeel le pide **Create your PIN** la primera vez que bloquea u oculta un perfil; también puede crearlo o cambiarlo en **Settings > Security**. El mismo PIN sirve en la computadora de la oficina y en la de casa. Se comprueba en su computadora y nunca se envía a los servidores de PassKeel.

## Lock with PIN: para los perfiles donde un extraño podría hacer daño

Abra el editor de un perfil, vaya a la pestaña **Security** y active **Lock with PIN**. Sus cookies e inicios de sesión guardados se cifran, y abrirlo requiere su PIN, en todas las computadoras.

Conviene saber algunas cosas:

- Después de introducir su PIN, PassKeel no vuelve a pedirlo durante **5 minutos** (desde PassKeel 2.1.4): los perfiles bloqueados se abren, los bloqueos se cambian y los perfiles ocultos se muestran sin preguntar. Los 5 minutos cuentan desde su PIN y no se alargan con el uso. Terminan antes si elige **Hide hidden profiles now**, bloquea Windows, cierra sesión o cierra la ventana de PassKeel, y cuando se cambia o restablece el PIN. El PIN nunca se guarda en el disco.
- El bloqueo se sincroniza: un perfil que bloquea en casa queda bloqueado también en la oficina.
- Los perfiles bloqueados muestran un candado en la lista. Para quitar el bloqueo hace falta el PIN.
- Los scripts que abren un perfil bloqueado mediante la API local tienen que enviar el PIN en cada apertura.

Úselo para los perfiles que importan: cuentas de pago y de administración, cuentas de clientes con dinero, cualquier cosa que no querría que abriera quien se siente en su puesto.

**Los intentos fallidos están limitados.** Los cuatro primeros PIN incorrectos seguidos no tienen consecuencias; del 5.º al 9.º, tendrá que esperar antes del siguiente intento (30 segundos, luego más, hasta 5 minutos). Tras el 10.º, el PIN queda desactivado en esa computadora hasta que se restablezca con la contraseña de su cuenta. ¿Lo ha olvidado usted? **Forgot PIN?** y la contraseña de su cuenta le permiten crear uno nuevo, y no se pierde nada: sus perfiles bloqueados se abren con el nuevo PIN.

## Hide: mantener un perfil fuera de la vista

En la misma pestaña **Security**, active **Hide**: «It leaves the list, search and the API until you show hidden profiles.» (sale de la lista, de la búsqueda y de la API hasta que muestre los perfiles ocultos). Los perfiles ocultos también desaparecen de los grupos, de los recuentos y de la automatización, y el estado oculto se sincroniza con sus otras computadoras.

Para verlos, elija **⋯ > Show hidden profiles…** e introduzca su PIN. Vuelven a ocultarse solos cuando Windows se bloquea, tras 10 minutos sin uso, cuando cierra sesión y cuando cierra PassKeel. También puede ocultarlos de inmediato con **Hide hidden profiles now** en **Settings > Security**, una buena costumbre antes de levantarse del puesto.

La aplicación es clara sobre el límite, y nosotros también: «Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data.» (ocultar no es cifrar: solo mantiene el perfil fuera de la vista; bloquéelo con su PIN para proteger sus datos). Ocultar evita que un compañero que eche un vistazo a su lista vea el nombre de un perfil. Bloquear evita que lo abra. Para los perfiles que deben seguir siendo privados, use ambas cosas.

## Close when idle: no dejar un perfil abierto en un puesto vacío

Un bloqueo solo sirve cuando el perfil está cerrado. Si deja abierto un perfil bloqueado y se va, está abierto. **Close when idle**, también en la pestaña **Security**, cierra un perfil que nadie está usando: tras 5, 15 (el valor predeterminado), 30 o 60 minutos, o un tiempo personalizado. PassKeel tiene en cuenta el uso del ratón y del teclado en la ventana de ese perfil, y los perfiles que ejecutan una automatización siguen abiertos. Un minuto antes, un aviso ofrece **Keep open**.

Combinado con **Lock with PIN**, esto significa que un perfil que olvidó abierto en la oficina se vuelve a bloquear solo al cabo de un rato.

<a id="signing-out-of-a-shared-or-office-pc"></a>

## Cerrar sesión en una computadora compartida o de la oficina

Elija **Sign out** al final del menú. Sus perfiles se quedan en la computadora pero, como dice la aplicación, «are hidden until you sign in again. Anyone who signs in here with another account can't see them.» (quedan ocultos hasta que vuelva a iniciar sesión; nadie que inicie sesión aquí con otra cuenta puede verlos). Cada perfil pertenece a una sola cuenta, así que otra persona que inicie sesión en PassKeel en la misma computadora solo ve sus propios perfiles.

En una computadora que comparte o que está a punto de devolver, marque **Also remove this account's profiles from this computer**: «For a shared computer. Synced profiles stay in your account and come back when you sign in on any computer.» (para una computadora compartida; los perfiles sincronizados se quedan en su cuenta y vuelven cuando inicie sesión en cualquier computadora). PassKeel le avisa antes si algún perfil no se ha sincronizado nunca, porque esos se perderían, y lo confirma con **Remove and sign out**.

Antes de que termine la sesión, cerrar sesión cierra sus perfiles abiertos (**Close and sign out**) y completa las subidas pendientes, para que no deje sus últimos cambios olvidados en la computadora de la oficina.

**¿Ha perdido un portátil o se dejó la sesión iniciada en la oficina?** Desde cualquier otra computadora, abra **Account > Computers** y elija **Sign out** junto a ella. Eso «ends its sessions and releases the profiles it has open» (cierra sus sesiones y libera los perfiles que tiene abiertos). Si activa el inicio de sesión en dos pasos (**Account**, en **Security**), alguien que averigüe su contraseña seguirá sin poder iniciar sesión en una computadora nueva sin su teléfono.

## Delete forever significa que desaparece de su cuenta

A veces lo correcto es deshacerse del perfil por completo. Moverlo a la **Trash** (papelera) permite restaurarlo durante 30 días. **Delete forever** (o **Empty trash**) lo borra, y desde la versión 2.1.3 eso incluye la nube: la confirmación indica que sus «cookies, logins and browsing data are erased from this computer and from your account's cloud, so it doesn't come back on your other computers» (las cookies, los inicios de sesión y los datos de navegación se borran de esta computadora y de la nube de su cuenta, para que no vuelvan a aparecer en sus otras computadoras).

Lo que ocurre en sus otras computadoras: en aproximadamente un minuto detectan que el perfil ya no está en su nube. Una copia que solo figuraba en la lista desaparece; una copia cuyos archivos se descargaron pasa a la papelera de esa computadora, con la sincronización desactivada. Así que, si elimina en casa un perfil delicado, conviene vaciar también la papelera de la computadora de la oficina. Encontrará más detalles en [eliminar un perfil definitivamente](/blog/deleting-a-profile-everywhere).

## Lo que estas protecciones no pueden hacer

Para ser claros con los límites:

- Ocultar no es cifrar. Bloquear, sí.
- Un bloqueo protege un perfil cerrado. Un perfil abierto en un puesto desbloqueado y desatendido está abierto; bloquee Windows cuando se levante (eso también oculta los perfiles ocultos).
- El software que se ejecuta con su propio usuario de Windows puede acceder a las mismas claves que usa PassKeel. El PIN protege frente a una persona sentada al teclado y frente a archivos copiados, no frente a malware en su cuenta.
- Si alguien ya copió datos de un perfil abierto, ningún ajuste puede recuperarlos. Cambie las contraseñas de los sitios afectados.

## Una configuración sensata para la oficina y casa

1. Cree su PIN una sola vez, en **Settings > Security**.
2. Bloquee los perfiles que manejan dinero, permisos de administración o datos de clientes.
3. Oculte aquellos cuyo nombre preferiría que nadie viera, y bloquéelos también.
4. Active **Close when idle** en los perfiles bloqueados que use en la oficina.
5. Bloquee Windows cuando se levante del puesto y use **Hide hidden profiles now** si los había mostrado.
6. En una computadora compartida, cierre sesión con **Also remove this account's profiles from this computer**.

La documentación lo explica paso a paso: [perfiles bloqueados con PIN y ocultos](/docs/profiles/protection) y [seguridad de la cuenta](/docs/account/security). Para la parte de sincronización de esta misma rutina, consulte [oficina y casa: los mismos perfiles en todas sus computadoras](/blog/office-and-home-profiles-everywhere).
