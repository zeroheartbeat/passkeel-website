---
title: 'Traspaso entre computadoras'
nav: 'Traspaso'
slug: sync/hand-over
description: 'Un perfil sincronizado está abierto en una sola computadora a la vez. Cómo se traspasa al instante entre sus propias computadoras, cómo lo reciben los compañeros de equipo tras un período de inactividad, Keep it open, Take over y cómo cerrar la sesión de computadoras.'
keywords: 'hand-over handover open elsewhere open on another computer ask to close it there take over keep it open idle lock stale another computer teammate sign out computer traspaso abierto en otra computadora pedir que lo cierre tomar el control mantener abierto inactividad compañero de equipo cerrar sesión'
---

Un perfil sincronizado está abierto en **una sola computadora a la vez**. Dos copias en ejecución a la vez cambiarían cada una las cookies y el almacenamiento, y uno de los conjuntos de cambios se perdería. PassKeel se encarga de trasladar el perfil entre computadoras por usted.

## Abrir un perfil que está abierto en otro lugar

Cuando abre un perfil que está abierto en otra computadora, PassKeel muestra:

> **Shop DE 01 is open on another computer**
> Office desktop (you@example.com) has had it open since 09:12.

(Shop DE 01 está abierto en otra computadora. Office desktop lo tiene abierto desde las 09:12.)

![El diálogo de traspaso: el perfil está abierto en el portátil de viaje, con un botón para pedir a esa computadora que lo cierre.](../../../../assets/shots/app/handover.webp)

Elija **Ask to close it there** (pedir que lo cierre allí). PassKeel espera entonces, y «the profile opens here as soon as the other computer closes it» (el perfil se abre aquí en cuanto la otra computadora lo cierre). Lo sigue intentando durante hasta 10 minutos; mientras tanto puede seguir trabajando.

Lo que ocurre en la otra computadora depende de quién sea.

## Sus propias computadoras: al instante

Si la otra computadora tiene **la sesión iniciada en su cuenta**, cierra el perfil **al instante**, lo guarda y sube sus cambios. Su perfil se abre entonces aquí con todo lo que acaba de hacer allí. Esto tarda como mucho un minuto: la otra computadora detecta la solicitud en su siguiente comprobación periódica (cada 60 segundos) y luego lo cierra y lo sube.

<div class="pk-note pk-tip">

Es el caso cotidiano: deje el perfil abierto en su computadora de escritorio, ábralo después en su portátil y se trasladará solo.

</div>

## Computadoras de compañeros de equipo: tras un tiempo de inactividad

Si un **compañero de equipo** tiene el perfil abierto, PassKeel no se lo quita de las manos. Su computadora espera hasta que nadie haya usado el perfil durante un rato y entonces lo cierra, lo guarda y lo traspasa.

En la computadora del compañero, un aviso dice «*Your desktop* wants Shop DE 01. It's handed over after 10 min without input here.» (*Su computadora de escritorio* quiere Shop DE 01. Se traspasará tras 10 min sin actividad aquí.) con dos opciones:

- **Keep it open** (mantenerlo abierto) rechaza esta solicitud; usted tendrá que volver a pedirlo más tarde.
- **Close and hand over** (cerrar y traspasar) lo traspasa ahora.

El tiempo de espera es un ajuste de cada computadora: **Settings > Sync > Let another computer take a profile** (ajustes > sincronización > permitir que otra computadora tome un perfil):

| Opción | Significado |
|---|---|
| **Off** (desactivado) | Nunca traspasar por sí solo a un compañero; tiene que pedírselo a usted |
| **After 5 min unused** (tras 5 min sin uso) | |
| **After 10 min unused** (tras 10 min sin uso) | El valor predeterminado |
| **After 30 min unused** (tras 30 min sin uso) | |
| **After 60 min unused** (tras 60 min sin uso) | |

PassKeel cuenta el uso del ratón y del teclado en la ventana del perfil (o, con versiones anteriores del navegador, en toda la computadora). Un script de automatización conectado cuenta como uso, así que un script en ejecución nunca se interrumpe.

## Take over: cuando la otra computadora está sin conexión

Si la computadora que tiene el perfil abierto **deja de responder** (se apagó, perdió la conexión o falló) durante más de 10 minutos, el diálogo dice:

> That computer isn't responding, so you can take the profile over. Changes it hasn't synced yet won't be in your copy. They are kept as a second version when it comes back.

(Esa computadora no responde, así que puede tomar el control del perfil. Los cambios que aún no ha sincronizado no estarán en su copia. Se conservarán como una segunda versión cuando vuelva.)

Elija **Take over…** (tomar el control) y luego **Take the profile over** (tomar el control del perfil). El perfil se abre aquí a partir de su última versión subida. Cuando la otra computadora vuelve, sus cambios no sincronizados se conservan como una [versión en conflicto](/docs/sync/versions#conflicts-two-versions), así que no se pierde nada sin avisar.

<div class="pk-note pk-info">

En un espacio de trabajo de equipo, solo los **owners y admins** del equipo pueden tomar el control de un perfil desde una computadora que no responde. En su espacio de trabajo personal usted es el owner, así que siempre puede.

</div>

En la computadora que perdió el perfil, PassKeel dice «*name* was taken over by another computer. Your changes will be kept as a conflict version when you close it.» (otra computadora tomó el control de *nombre*. Sus cambios se conservarán como versión en conflicto cuando lo cierre.)

## Cerrar la sesión de una computadora

Para liberar todo lo que tiene una computadora, por ejemplo un portátil perdido, abra **Account > Computers** (cuenta > computadoras) en cualquiera de sus computadoras:

- Cada computadora muestra su nombre, su sistema, su tarjeta gráfica y cuándo se vio por última vez. **This computer** (esta computadora) aparece marcada.
- **Sign out** (cerrar sesión) junto a otra computadora cierra su sesión en su cuenta, termina sus sesiones y libera los perfiles que tiene abiertos.

La lista **Sessions** (sesiones) de debajo muestra cada inicio de sesión; **Sign out** en una sesión termina solo esa («It has to sign in again»: tiene que volver a iniciar sesión).

<div class="pk-note pk-warning">

Si una computadora se perdió o se la robaron, [cambie también su contraseña](/docs/account/security#change-your-password) con **Sign out all other computers** (cerrar sesión en todas las demás computadoras) marcado, y active el inicio de sesión en dos pasos.

</div>

## Desde scripts

Abrir un perfil que está abierto en otro lugar responde `409 sync_locked` con el nombre de la computadora que lo tiene, su correo y su última comprobación periódica. `POST /v1/profiles/{id}/sync/takeover` solicita un traspaso (o lo fuerza cuando quien lo tiene ya no responde), y `PUT /v1/sync/settings` define el tiempo de inactividad para el traspaso en esta computadora. Consulte la [referencia de endpoints](/docs/reference/api#account-and-cloud-sync).
