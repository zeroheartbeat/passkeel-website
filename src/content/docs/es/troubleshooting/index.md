---
title: 'Solución de problemas'
slug: troubleshooting
description: 'Qué significan los mensajes de PassKeel y cómo resolverlos: perfiles que no se abren, proxies, problemas de inicio de sesión y de licencia, el servicio en segundo plano y la sincronización.'
keywords: 'troubleshooting error didn''t open proxy failed sign-in licence offline not responding crash exit code vcruntime140.dll missing background service not running sync problem fix solución de problemas error no se abrió proxy fallido inicio de sesión licencia sin conexión no responde fallo código de salida servicio en segundo plano problema de sincronización'
---

Empiece por el mensaje que muestra PassKeel: la mayoría incluyen un botón que resuelve el problema o le indica dónde mirar. Si nada de lo que hay aquí le ayuda, [cree un paquete de diagnóstico](/docs/troubleshooting/support-bundle) y envíenoslo.

## Un perfil no se abre

Cuando un perfil no se abre, PassKeel muestra «*name* didn't open» (*nombre* no se abrió) con el motivo y el siguiente paso. Todas las variantes tienen **Show log** (mostrar registro) y **Details** (detalles).

| Motivo | Qué hacer |
|---|---|
| El proxy no respondió o rechazó las credenciales | **Edit proxy** (editar proxy) para corregir la dirección o las credenciales, u **Open anyway** (abrir de todos modos) para abrir sin la comprobación (las páginas no cargarán hasta que el proxy funcione). Consulte [Problemas de proxies](/docs/proxies/troubleshooting). |
| Un ajuste no es válido | **Fix it for me** (arréglelo por mí) lo corrige, o **Edit profile** (editar perfil) para cambiarlo usted mismo. |
| El navegador se cerró al iniciarse | **Try again** (intentar de nuevo). Si sigue ocurriendo, envíe un paquete de diagnóstico. |
| Está abierto en otra computadora | Consulte [Traspaso](/docs/sync/hand-over). |
| «Can't reach the sync server to open *name*» (no se puede contactar con el servidor de sincronización) | Compruebe su conexión, o **Open offline** (abrir sin conexión) si ninguna otra computadora usa el perfil. Consulte [Uso sin conexión](/docs/sync/how-it-works#offline-use). |
| Está bloqueado con un PIN | Introduzca el PIN de su cuenta. Consulte [Perfiles bloqueados con PIN y ocultos](/docs/profiles/protection). |
| Se ha alcanzado el límite de su plan | Consulte [Planes y límites](/docs/account/plans#what-happens-at-a-limit). |

### Cuando el navegador se detiene

Si el navegador se cierra solo, **Details** indica el motivo:

| Motivo | Significado y solución |
|---|---|
| The browser stopped unexpectedly (el navegador se detuvo inesperadamente) | Un fallo. Vuelva a abrir el perfil; si sigue ocurriendo, envíe un paquete de diagnóstico (incluye en la lista el informe de fallos). |
| PassKeel ended the browser (PassKeel terminó el navegador) | No se cerró a tiempo, o eligió **End** (terminar). Puede que los cambios recientes no se hayan guardado; vuelva a abrir el perfil. |
| This profile is already open in another Keel window (este perfil ya está abierto en otra ventana de Keel) | Cambie a esa ventana o ciérrela. Si no se ve ninguna, termine el proceso de Keel del perfil en el Administrador de tareas. |
| Keel rejected the profile's settings (Keel rechazó los ajustes del perfil) | Corrija el ajuste que indica el error. Si no editó ajustes a mano, envíe un paquete de diagnóstico. |
| The proxy rejected its credentials at start-up (el proxy rechazó sus credenciales al iniciarse) | Compruebe el nombre de usuario y la contraseña del proxy en **Proxies**. |
| The storage key doesn't match (la clave de almacenamiento no coincide) | La carpeta del perfil pertenece a otro perfil o a otra computadora. No se ha cambiado nada. Envíe un paquete de diagnóstico. |
| This Keel build can't run PassKeel profiles (esta compilación de Keel no puede ejecutar perfiles de PassKeel) | PassKeel apunta al navegador Keel independiente en lugar de a Keel Engine. Vuelva a instalar PassKeel. |

### «Not responding»

Si el navegador de un perfil deja de responder durante unos 15 segundos, su estado muestra **Not responding** (no responde) con un botón **End** (terminar). Espere un momento (una página pesada puede causarlo), o elija **End** y vuelva a abrir el perfil.

## Problemas de inicio de sesión

| Mensaje | Solución |
|---|---|
| «Wrong e-mail address or password, or the address isn't confirmed yet…» (correo o contraseña incorrectos, o la dirección aún no está confirmada) | Compruebe ambos; confirme su dirección desde el correo que le enviamos; o [restablezca su contraseña](/docs/account/security#reset-a-forgotten-password). |
| «The two-factor code is wrong or was already used» (el código de dos factores es incorrecto o ya se usó) | Espere al siguiente código de su app de autenticación. |
| «The code doesn't match; check the device's clock» (el código no coincide; compruebe el reloj del dispositivo) | Configure el reloj de su teléfono (y de su computadora) con la hora automática. |
| Ha perdido su teléfono | Use un código de recuperación en la página de restablecimiento de contraseña; consulte [Códigos de recuperación](/docs/account/security#recovery-codes). |

## Estados de la licencia

La tarjeta **Plan and licence** (plan y licencia) de la página Account, y un aviso cuando hace falta, muestran el estado de la licencia:

| Estado | Significado y solución |
|---|---|
| **Not signed in** (sin sesión iniciada) | Inicie sesión para abrir y crear perfiles. |
| **Offline: grace running out** (sin conexión: el período de gracia se agota) | PassKeel no ha contactado con su servicio desde hace más de 48 horas. Conéctese en el próximo día. |
| **Sign-in required** (se requiere iniciar sesión) | «PassKeel couldn't reach the PassKeel service for 72 hours.» (PassKeel no ha podido contactar con el servicio de PassKeel durante 72 horas.) Conéctese; no se ha eliminado nada. |
| **Clock problem** (problema con el reloj) | El reloj de su computadora va muy desfasado. Configúrelo con la hora automática. |
| **Licence not valid** (licencia no válida) | Cierre sesión y vuelva a iniciarla; si persiste, contacte con soporte. |
| **Account suspended** (cuenta suspendida) | Su cuenta se suspendió según nuestras condiciones. «Contact support to appeal.» (Contacte con soporte para recurrir.) |

## El servicio en segundo plano

La ventana de PassKeel habla con un servicio en segundo plano que ejecuta los perfiles, la API y la sincronización.

- **«PassKeel isn't running.»** (PassKeel no está en ejecución.) El servicio no está iniciado. Elija **Start PassKeel** (iniciar PassKeel).
- **«…background service isn't responding»** (el servicio en segundo plano no responde). Elija **Retry now** (reintentar ahora). Si no se recupera, salga de PassKeel desde el icono de la bandeja y vuelva a iniciarlo.
- **Los scripts no pueden conectarse** (conexión rechazada en el puerto 50325): el servicio no está en ejecución u otro programa usa el puerto. Compruebe **Settings > API**.

## Poca memoria

Cuando la computadora se queda con poca memoria, PassKeel muestra un aviso que sugiere cerrar los perfiles que no está usando. Cada perfil abierto es un navegador completo; calcule unos 600 MB por perfil.

## Instalación e inicio

- **«VCRUNTIME140.dll was not found»** al iniciarse: tiene una compilación antigua. Instale la [versión actual](/download) desde Microsoft Store, que no la necesita.
- **¿Dónde está el programa de instalación?** PassKeel se distribuye ahora a través de Microsoft Store, que lo firma y lo mantiene actualizado; no hay ningún archivo de instalación aparte que comprobar. Consulte [Instalar PassKeel](/docs/getting-started/install), y [Pasar de la versión de instalador](/docs/getting-started/install#moving-from-the-setup-version) si usó la anterior.

## Problemas de sincronización

Un perfil con el estado **Sync problem** (problema de sincronización): abra su diálogo **Sync…** para ver por qué. Causas habituales:

- Sin conexión: lo reintenta solo (tras 1, 2, 4 y 8 minutos, y luego cada 15 minutos), o elija **Sync now** (sincronizar ahora).
- **Not synced: plan full** (no sincronizado: plan lleno) o almacenamiento lleno: consulte [Límites del plan](/docs/sync/how-it-works#plan-limits).
- **Two versions** (dos versiones): consulte [Conflictos](/docs/sync/versions#conflicts-two-versions).

## Registros

**Settings > Diagnostics > Logs** (ajustes > diagnóstico > registros) muestra el registro propio de PassKeel; **Show log** en un perfil muestra el registro de su navegador. **Settings > About > Copy version details** (ajustes > acerca de > copiar los detalles de la versión) copia las versiones para pegarlas en un mensaje dirigido a nosotros.
