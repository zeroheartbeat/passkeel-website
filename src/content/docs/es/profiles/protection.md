---
title: 'Perfiles bloqueados con PIN y ocultos'
nav: 'PIN, ocultar y cierre automático'
slug: profiles/protection
description: 'Proteja los perfiles sensibles con el PIN de su cuenta, oculte perfiles de la lista, cierre automáticamente los perfiles inactivos y restablezca un PIN olvidado.'
keywords: 'pin lock protect password hidden hide show close when idle auto close forgot pin security tab bloquear proteger contraseña oculto ocultar mostrar cerrar por inactividad cierre automático olvidé el pin seguridad'
---

La pestaña **Security** (seguridad) del editor tiene tres protecciones: **Lock with PIN** (bloquear con PIN), **Hide** (ocultar) y **Close when idle** (cerrar por inactividad).

## El PIN de su cuenta

Un único **PIN de 6 dígitos** para toda su cuenta «opens every locked profile and shows hidden ones, on all your computers. You only need to set it once.» (abre todos los perfiles bloqueados y muestra los ocultos, en todas sus computadoras. Solo tiene que definirlo una vez.)

PassKeel le pide **Create your PIN** (cree su PIN) la primera vez que bloquea u oculta un perfil. También puede crearlo o cambiarlo en **Settings > Security** (ajustes > seguridad).

El PIN se comprueba en su computadora. Nunca se envía a los servidores de PassKeel, que solo guardan un registro cifrado que no pueden leer ni comprobar.

## Bloquear un perfil con su PIN <span id="lock-a-profile-with-your-pin"></span>

Active **Lock with PIN** en la pestaña **Security** del perfil. Sus cookies e inicios de sesión guardados se cifran, y abrirlo requiere su PIN, en todas las computadoras.

- Después de introducir su PIN, PassKeel no vuelve a pedirlo durante **5 minutos** (desde PassKeel 2.1.4): los perfiles bloqueados se abren y los bloqueos se cambian sin preguntar. Los 5 minutos cuentan desde su PIN y no se alargan con el uso. Terminan antes si elige **Hide hidden profiles now**, bloquea Windows, cierra sesión o cierra la ventana de PassKeel, y cuando se cambia o restablece el PIN. El PIN nunca se guarda en el disco.
- Desde PassKeel 2.3, en cuanto ya no queda ningún perfil abierto (después de **Close all** o cuando se cierra el último), el siguiente perfil bloqueado vuelve a pedir el PIN, incluso dentro de los 5 minutos. Mostrar los perfiles ocultos siempre pide el PIN. Las [cuentas de correo](/docs/mails/accounts#lock-and-hide) conservan los 5 minutos.
- Al abrir varios perfiles bloqueados a la vez, se pide el PIN una vez; los demás se abren después dentro de los 5 minutos. **Cancel** (cancelar) omite uno.
- Los scripts deben enviar el PIN en cada apertura (`"pin": "123456"` en la [solicitud de apertura](/docs/local-api#open-options)).
- Quitar el bloqueo requiere el PIN.
- Los perfiles bloqueados muestran un icono de candado en la lista.

<div class="pk-note pk-info">

Use bloqueos en los perfiles donde un desconocido ante su teclado podría causar daños: cuentas de pago, cuentas de administración, cuentas de clientes con dinero.

</div>

## Ocultar un perfil

Active **Hide**: «It leaves the list, search and the API until you show hidden profiles.» (Sale de la lista, de la búsqueda y de la API hasta que muestre los perfiles ocultos.) Los perfiles ocultos también salen de los grupos, los recuentos y la automatización.

- Para verlos, elija **⋯ > Show hidden profiles…** (mostrar perfiles ocultos) e introduzca su PIN.
- Vuelven a ocultarse cuando su computadora se bloquea, tras 10 minutos de inactividad, al cerrar sesión y cuando PassKeel se cierra, o de inmediato con **Hide hidden profiles now** (ocultar ahora los perfiles ocultos; Settings > Security).

<div class="pk-note pk-warning">

«Hiding isn't encryption: it only keeps the profile out of sight. Lock it with your PIN to protect its data.» (Ocultar no es cifrar: solo mantiene el perfil fuera de la vista. Bloquéelo con su PIN para proteger sus datos.) Use ambas cosas en los perfiles que deban mantenerse privados.

</div>

## PIN incorrectos

- Los cuatro primeros intentos fallidos seguidos no tienen consecuencias.
- Después del 5.º al 9.º PIN incorrecto, hay que esperar antes del siguiente intento: 30 segundos, luego más, hasta 5 minutos.
- Después de 10 intentos fallidos: «Your PIN is turned off on this computer after 10 wrong tries. Reset it with your account password.» (Su PIN se desactiva en esta computadora tras 10 intentos fallidos. Restablézcalo con la contraseña de su cuenta.)

## ¿Olvidó su PIN?

Elija **Forgot PIN?** (¿olvidó el PIN?) e introduzca la contraseña de su cuenta para elegir un PIN nuevo. No se vuelve a cifrar nada ni se pierde nada: sus perfiles bloqueados se abren con el PIN nuevo.

Si también ha olvidado la contraseña de su cuenta: cierre sesión, use **Forgot password?** en la página de inicio de sesión, inicie sesión con la contraseña nueva y luego restablezca el PIN.

## Perfiles con contraseña propia

Las primeras versiones de PassKeel bloqueaban cada perfil con una contraseña distinta. Esos perfiles siguen abriéndose con su contraseña. **Settings > Security** los lista en «Profiles that still have their own password» (perfiles que aún tienen contraseña propia) con **Move to PIN** (pasar al PIN), que los cambia a su PIN.

## Cerrar por inactividad

Active **Close when idle** para cerrar un perfil que nadie está usando, lo que libera memoria y, con un bloqueo, lo vuelve a bloquear:

- **Close after** (cerrar después de): 5, 15 (el valor predeterminado), 30 o 60 minutos, o **Custom…** (personalizado: de 1 a 1440 minutos).
- PassKeel cuenta el uso del ratón y del teclado en la ventana del perfil. Los perfiles que ejecutan automatización siguen abiertos.
- Un minuto antes, un aviso indica que el perfil «closes in a minute» (se cierra en un minuto), con **Keep open** (mantener abierto).
