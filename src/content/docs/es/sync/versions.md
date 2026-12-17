---
title: 'Versiones y conflictos'
slug: sync/versions
description: 'Restaure una versión anterior de un perfil sincronizado, resuelva los conflictos «Two versions» y elimine un perfil de la nube.'
keywords: 'versions restore earlier version history backup conflict two versions use this computer''s version delete from the cloud rollback versiones restaurar versión anterior historial copia de seguridad conflicto dos versiones eliminar de la nube'
---

Cada subida de un perfil sincronizado se convierte en una nueva **versión** en la nube. PassKeel conserva algunas versiones anteriores, para que pueda volver atrás tras un error, como cerrar sesión en un sitio por accidente o una extensión que estropeó los datos de un perfil.

## Versiones conservadas

| Plan | Versiones anteriores por perfil |
|---|---|
| Free | Ninguna (Free no tiene sincronización) |
| Solo, Pro, Team y Scale | 5 |

En todos los planes con sincronización se conservan además hasta 5 **versiones en conflicto**. Las versiones se conservan por número, no por antigüedad: cada subida descarta la más antigua que supere el número de su plan.

## Restaurar una versión

1. **Cierre el perfil** («Close the profile to sync or restore it.»: cierre el perfil para sincronizarlo o restaurarlo).
2. Abra su diálogo **Sync…** desde el menú de fila.
3. En **Versions** («Earlier versions of this profile. Restoring one makes it the current version on every computer.»: versiones anteriores de este perfil; restaurar una la convierte en la versión actual en todas las computadoras), busque la versión por fecha y computadora. La más reciente está marcada como **Current** (actual).
4. Elija **Restore** (restaurar) y luego **Restore version *n*** (restaurar la versión *n*) para confirmar.

La versión que restaura pasa a ser la actual en todas las computadoras. «Changes not synced yet are kept as a version first» (los cambios aún no sincronizados se conservan antes como versión), así que la propia restauración se puede deshacer.

![El diálogo de sincronización en la nube con la sincronización activada, el perfil al día y versiones anteriores de dos computadoras que se pueden restaurar.](../../../../assets/shots/app/sync-versions.webp)

El diálogo también muestra cuándo se sincronizó el perfil por última vez, el tamaño de cada versión y cuánto ocupa en la nube («Stored in the cloud»: guardado en la nube).

## Conflictos: «Two versions» <span id="conflicts-two-versions"></span>

Se produce un conflicto cuando el mismo perfil cambió en dos computadoras sin que una viera los cambios de la otra, por ejemplo después de **Open offline** (abrir sin conexión), o cuando una computadora que no respondía vuelve después de un **Take over** (tomar el control). Los datos del navegador no se pueden combinar archivo por archivo, así que PassKeel **conserva ambas** y nunca sustituye por sí solo su versión actual.

El estado del perfil pasa a ser **Two versions** (dos versiones), y su diálogo **Sync…** lo explica:

> This profile was changed on two computers. We kept both. Using: Office desktop's version.

(Este perfil se cambió en dos computadoras. Hemos conservado ambas. En uso: la versión de Office desktop.)

![El diálogo de sincronización explicando que el perfil cambió en dos computadoras, qué versión está en uso y un botón para cambiar.](../../../../assets/shots/app/sync-conflict.webp)

Elija la que quiere:

- **Use this computer's version instead** (usar en su lugar la versión de esta computadora), o
- **Use the other version instead** (usar en su lugar la otra versión).

La que elija pasa a ser la versión actual en todas las computadoras. La otra se queda en la lista de versiones, así que todavía puede volver a ella.

<div class="pk-note pk-tip">

¿No sabe cuál conservar? Abra el perfil con la versión en uso y compruebe lo que importa (¿tiene la sesión iniciada? ¿están las pestañas correctas?). Si falta algo, cambie a la otra versión.

</div>

## Eliminar un perfil de la nube <span id="delete-a-profile-from-the-cloud"></span>

Para quitar la copia en la nube de un perfil, y todas sus versiones, pero conservarlo en esta computadora:

1. Cierre el perfil en todas partes.
2. Abra **Sync…** y elija **⋯ > Delete from the cloud…** (eliminar de la nube).
3. Confirme. «This can't be undone.» (No se puede deshacer.)

Esta computadora conserva su copia, con la sincronización desactivada. Sus otras computadoras descartan la suya la próxima vez que consultan la nube; las copias que tenían archivos allí van a su [papelera](/docs/profiles/trash), donde aún se pueden restaurar durante 30 días.

Si más adelante vuelve a activar la sincronización, el perfil se sube de nuevo desde cero.

## Desde scripts

`GET /v1/profiles/{id}/sync` lista las versiones; `POST /v1/profiles/{id}/sync/restore` restaura una versión o una versión en conflicto; `DELETE /v1/profiles/{id}/sync` elimina la copia en la nube. Consulte la [referencia de endpoints](/docs/reference/api#account-and-cloud-sync).
