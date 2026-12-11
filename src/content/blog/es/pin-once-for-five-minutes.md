---
title: 'Introduzca su PIN una vez y trabaje 5 minutos: PassKeel 2.1.4'
description: 'PassKeel 2.1.4 deja de pedir su PIN en cada clic. Qué cubren los 5 minutos, qué los termina antes y por qué sus perfiles bloqueados siguen protegidos.'
date: 2026-12-11
tags: ['security', 'product']
---

Si mantiene algunos perfiles de PassKeel bloqueados (su banco, la cuenta publicitaria de un cliente, el acceso de administrador de su tienda), seguramente ha visto la petición del PIN más veces de las que le gustaría. Abrir un perfil: PIN. Abrir el siguiente: PIN otra vez. Mostrar sus perfiles ocultos y luego desbloquear uno: PIN, PIN.

Era a propósito. Las versiones anteriores no guardaban ningún estado de «desbloqueado durante un rato», así que cada acción lo pedía. Era seguro, y era agotador. PassKeel 2.1.4, ya en Microsoft Store, lo cambia de una forma pequeña que notará todos los días:

**Después de introducir su PIN, PassKeel no vuelve a pedirlo durante 5 minutos.**

Este artículo explica qué cubren esos 5 minutos, qué los termina antes y por qué el cambio no debilita la protección de sus perfiles bloqueados. Está pensado para cualquiera que use PassKeel en su propia computadora; si usa automatización, hay una sección breve para usted cerca del final.

## Un recordatorio rápido: qué protege el PIN

PassKeel tiene un **PIN de 6 dígitos** para toda su cuenta. Abre todos los perfiles bloqueados y muestra los ocultos, en todas sus computadoras. Solo tiene que configurarlo una vez.

Lo usa en dos lugares:

- **Lock with PIN** (pestaña **Security** del perfil) cifra las cookies y los inicios de sesión guardados del perfil. Sin su PIN, el perfil no se puede abrir en ninguna computadora.
- **Hide** quita un perfil de la lista, la búsqueda y la API hasta que elige **Show hidden profiles…** e introduce su PIN. Como dice la aplicación, ocultar no es cifrar: solo mantiene el perfil fuera de la vista. Use ambos para los perfiles que deben seguir siendo privados.

Su PIN se comprueba en su computadora y nunca se envía a los servidores de PassKeel. Explicamos cómo elegir entre estas protecciones en [Bloquear, ocultar y cerrar sesión](/es/blog/lock-and-hide-profiles-on-shared-computers).

## Qué cambió en la 2.1.4

Cuando introduce el PIN correcto en la aplicación PassKeel, empieza una ventana de 5 minutos. Durante ella:

- **Los perfiles bloqueados se abren sin preguntar.** Abra su perfil del banco, ciérrelo, abra el de su cliente: un solo PIN para ambos.
- **Los bloqueos se cambian sin preguntar.** Activar o desactivar **Lock with PIN** en otro perfil no vuelve a pedirlo.
- **Los perfiles ocultos se muestran sin preguntar.** Muéstrelos, encuentre el que necesita y ábralo, todo con el mismo PIN.
- **Abrir varios perfiles bloqueados a la vez pregunta una sola vez.** Seleccione cinco perfiles bloqueados e inícielos juntos: introduce el PIN para el primero y los demás siguen.

La propia petición ahora lo dice: «This profile is locked. Enter your PIN to open it. PassKeel won’t ask again for 5 minutes.»

Los 5 minutos cuentan desde el momento en que introdujo su PIN. Usar PassKeel no los alarga. Cuando terminan, el siguiente perfil bloqueado vuelve a preguntar y empiezan otros 5 minutos.

## Qué termina los 5 minutos antes

La ventana está pensada para «estoy en mi escritorio trabajando», así que todo lo que sugiera que se ha ido la cierra de inmediato:

- **Bloquea Windows** (tecla Windows + L, o la pantalla se bloquea sola).
- **Elige Hide hidden profiles now** en **Settings > Security**. Úselo cuando alguien se acerque a su escritorio.
- **Cierra sesión en PassKeel.**
- **Cierra la ventana de PassKeel.**
- **Su PIN se cambia o se restablece**, o se desactiva tras demasiados intentos fallidos.

Los mismos eventos vuelven a ocultar sus perfiles ocultos, así que ambas cosas funcionan juntas: se aleja, bloquea Windows y, al volver, sus perfiles ocultos están fuera de la vista y el siguiente perfil bloqueado pide su PIN.

## Por qué sigue siendo seguro

Pregunta razonable: si PassKeel deja de preguntar, ¿no queda algo desbloqueado?

**La protección en el disco no cambia.** Las cookies y los inicios de sesión guardados de un perfil bloqueado siguen cifrados en su computadora, y en la nube si lo sincroniza. Los 5 minutos no descifran nada por adelantado; solo significan que PassKeel puede abrirle el siguiente perfil sin una nueva petición.

**No se anota nada.** PassKeel guarda los 5 minutos solo en memoria. Nunca se guardan en el disco ni se envían a ninguna parte, así que no sobreviven a cerrar la ventana, cerrar sesión ni reiniciar la computadora.

**Solo usted, en la aplicación, obtiene los 5 minutos.** Los scripts y las claves de API no. Más sobre eso abajo.

**Los intentos fallidos siguen limitados.** A partir del 5.º PIN incorrecto, PassKeel le hace esperar antes del siguiente intento (primero 30 segundos, hasta 5 minutos). Tras 10 intentos fallidos, el PIN se desactiva en esa computadora hasta que lo restablezca con la contraseña de su cuenta.

En resumen, los 5 minutos protegen contra lo mismo que antes (alguien que no conoce su PIN) y solo eliminan las peticiones que le protegían de sí mismo.

## Algunos ejemplos cotidianos

**La rutina de la mañana.** Abre sus tres perfiles de clientes bloqueados para revisar los pedidos de la noche. Antes de la 2.1.4 eran tres PIN; ahora es uno.

**Encontrar un perfil oculto.** Mantiene un par de perfiles ocultos en una PC familiar. Los muestra con su PIN, abre el que necesita y no se lo vuelve a pedir. Cuando bloquea Windows para ausentarse, vuelven a quedar ocultos.

**Alguien pasa por su escritorio.** Elija **Hide hidden profiles now** en **Settings > Security**, o simplemente bloquee Windows. Ambas cosas terminan los 5 minutos al instante.

Si usa PassKeel [en la oficina y en casa](/es/blog/office-and-home-profiles-everywhere), se aplican las mismas reglas en cada computadora, y los 5 minutos de una no valen en la otra.

## Si usa la Local API o automatización

La automatización no cambia. Un script que abre un perfil bloqueado mediante la [Local API](/es/docs/local-api) sigue enviando el PIN con cada solicitud de apertura, y las claves de API nunca obtienen la ventana de 5 minutos, ni siquiera justo después de que usted introdujera su PIN en la aplicación. Es deliberado: un script que se ejecuta sin supervisión no debe heredar un desbloqueo que usted hizo a mano. Vea [Automatización con la Local API](/es/blog/automation-with-the-local-api) para saber cómo abren perfiles los scripts.

## Para empezar

PassKeel 2.1.4 ya está en Microsoft Store, y la Store actualiza PassKeel por sí sola. Si ya lo tiene desde la Store, recibirá la 2.1.4 automáticamente; también puede abrir **Library** en la Store y elegir **Get updates** para actualizar de inmediato.

¿Nuevo en PassKeel? [Obténgalo en Microsoft Store](/es/download), cree su primer perfil y configure su PIN la primera vez que bloquee u oculte uno. Todos los detalles están en [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection).
