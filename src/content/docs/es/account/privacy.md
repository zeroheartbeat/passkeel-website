---
title: 'Ajustes de privacidad y eliminación de la cuenta'
nav: 'Privacidad y eliminación'
slug: account/privacy
description: 'El ajuste de estadísticas de uso anónimas y cómo desactivarlo, qué registra PassKeel por seguridad y cómo eliminar su cuenta (con un período de gracia de 7 días).'
keywords: 'privacy usage statistics telemetry opt out PASSKEEL_NO_TELEMETRY delete account deletion erase data accountability records gdpr privacidad estadísticas de uso telemetría desactivar eliminar cuenta borrar datos registros rgpd'
---

## Estadísticas de uso anónimas

Cuando se inicia el servicio en segundo plano de PassKeel, envía un único evento anónimo de «launch» (inicio), para que sepamos cuántas instalaciones están en uso y con qué versiones. En palabras de la app: «When PassKeel starts, it sends only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type.» (Cuando PassKeel se inicia, solo envía un ID de instalación aleatorio, la versión de la app y la versión de Windows. Nunca sus perfiles, sitios, proxies, cuenta ni nada de lo que escribe.)

El evento también incluye un ID aleatorio para ese inicio, la hora y si PassKeel se ejecuta bajo un sistema de pruebas automatizadas. Todos los detalles: [Telemetría](/telemetry).

### Desactivarlas

**Settings > Privacy > Send anonymous usage statistics** (ajustes > privacidad > enviar estadísticas de uso anónimas): desactive el interruptor. Está activado de forma predeterminada, y PassKeel se lo indica una vez, con un aviso, la primera vez.

Al desactivarlo, el envío se detiene de inmediato y se elimina cualquier evento pendiente de enviar.

En instalaciones gestionadas, defina la variable de entorno `PASSKEEL_NO_TELEMETRY=1`. El interruptor muestra entonces «Turned off on this computer (PASSKEEL_NO_TELEMETRY=1)» (desactivado en esta computadora) y no se puede activar.

![La sección Privacy de los ajustes con el interruptor de estadísticas de uso anónimas y lo que se recopila y lo que no.](../../../../assets/shots/app/settings-privacy.webp)

## Qué registra PassKeel por seguridad

Aparte de las estadísticas de uso, y porque es necesario para prestar el servicio, los servidores de PassKeel registran «which computer and network address use your account, and when profiles open. Never your browsing or what's in your profiles» (qué computadora y qué dirección de red usan su cuenta, y cuándo se abren los perfiles; nunca su navegación ni el contenido de sus perfiles). En las aperturas de perfiles esto incluye el tipo, la dirección y el puerto del proxy (nunca su nombre de usuario ni su contraseña). Se aplica a todos los perfiles, incluidos los que solo se guardan en una computadora.

Estos registros se usan por seguridad y para evitar el abuso del servicio, y se conservan durante 12 meses. La [Política de privacidad](/privacy) los explica en detalle.

Los informes de fallos se quedan en su computadora: «Kept on this computer; PassKeel never uploads them.» (se guardan en esta computadora; PassKeel nunca los sube). En un paquete de diagnóstico solo se incluyen sus nombres y tamaños.

## Eliminar su cuenta <span id="delete-your-account"></span>

**Account > Delete account…** (cuenta > eliminar cuenta):

> Permanently deletes your PassKeel account, its encryption keys and every profile stored in the cloud, 7 days after you confirm. Profiles on this computer are kept but stop syncing. Until then you can cancel here.

(Elimina de forma permanente su cuenta de PassKeel, sus claves de cifrado y todos los perfiles guardados en la nube, 7 días después de que lo confirme. Los perfiles de esta computadora se conservan, pero dejan de sincronizarse. Hasta entonces puede cancelarlo aquí.)

1. Introduzca su contraseña y un código de dos pasos si lo tiene activado.
2. Escriba **DELETE** para confirmar.
3. Confirme: «Your other computers are signed out now, and in 7 days your account and all cloud profiles are erased for good.» (Sus otras computadoras cierran sesión ahora y, dentro de 7 días, su cuenta y todos los perfiles en la nube se borran definitivamente.)

Durante los 7 días, PassKeel muestra «This account will be deleted on *date*, with every synced profile. Syncing is paused.» (Esta cuenta se eliminará el *fecha*, con todos los perfiles sincronizados. La sincronización está en pausa.) **Keep my account** (conservar mi cuenta) cancela la eliminación. También le enviamos un correo.

Pasados 7 días, se borran su cuenta, sus claves, los espacios de trabajo de los que es propietario, todos los perfiles y versiones en la nube, sus computadoras, sus sesiones y el registro de auditoría del equipo. La dirección se puede usar para una cuenta nueva.

**Lo que queda tras la eliminación:** las facturas (cuando existan los planes de pago) y los registros de seguridad descritos más arriba hasta que termine su conservación de 12 meses (más tiempo solo si lo exige una obligación legal). Las copias de seguridad cifradas se renuevan en un plazo de 30 días.

<div class="pk-note pk-warning">

Antes de eliminarla: traspase o transfiera los espacios de trabajo de equipo y los perfiles de los que dependen otras personas. Los perfiles de sus computadoras se quedan allí, pero ya no se pueden abrir una vez que su cuenta desaparezca, porque para abrirlos hace falta una cuenta con la sesión iniciada; [transfiera](/docs/teams/sharing#transfer-a-profile) antes a otra cuenta los que quiera conservar.

</div>
