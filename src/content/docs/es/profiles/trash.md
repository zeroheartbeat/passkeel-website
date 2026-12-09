---
title: 'Papelera y restauración'
slug: profiles/trash
description: 'Los perfiles eliminados se quedan en la papelera durante 30 días. Restáurelos, elimínelos definitivamente o vacíe la papelera.'
keywords: 'trash delete restore recover empty trash deleted profiles 30 days undo papelera eliminar restaurar recuperar vaciar papelera perfiles eliminados 30 días deshacer'
---

## Eliminar un perfil

Seleccione uno o varios perfiles y elija **Move to trash** (mover a la papelera), o pulse <kbd>Delete</kbd>. PassKeel pregunta «Move *n* profiles to the trash?» (¿mover *n* perfiles a la papelera?) y le recuerda «They can be restored from the trash for 30 days.» (se pueden restaurar desde la papelera durante 30 días). El aviso posterior ofrece **Undo** (deshacer).

Los perfiles abiertos se cierran primero.

## La papelera

Elija **Trash** (papelera) en Profiles en el menú. La lista funciona como siempre, con una columna **Deleted** (eliminado) en lugar de **Changed** (modificado).

- **Restore** (restaurar) recupera los perfiles seleccionados, con todos sus datos.
- **Delete forever** (eliminar definitivamente) los borra ahora: «Their cookies, logins and browsing data are erased from this computer and from your account's cloud, so they don't come back on your other computers. This can't be undone.» (Sus cookies, inicios de sesión y datos de navegación se borran de esta computadora y de la nube de su cuenta, para que no vuelvan en sus otras computadoras. No se puede deshacer.)
- **Empty trash** (vaciar papelera) elimina definitivamente todo lo que hay en la papelera, también de la nube de su cuenta.
- **Back to profiles** (volver a los perfiles) regresa a la lista.

Los perfiles de la papelera se eliminan definitivamente 30 días después de moverse allí.

<div class="pk-note pk-info">

Los perfiles de la papelera siguen contando para el límite de perfiles de su plan. Si llega al límite, vacíe la papelera (o elimine definitivamente los perfiles que no necesite).

</div>

## Perfiles sincronizados

La papelera pertenece a esta computadora. Mover un perfil sincronizado a la papelera no elimina su **copia en la nube**, y sus otras computadoras conservan la suya.

**Delete forever** y **Empty trash** (y la limpieza de los 30 días) también borran el perfil de la nube de su cuenta, con sus versiones, para que no vuelva en sus otras computadoras (PassKeel 2.1.3 y posteriores). Esas computadoras descartan su copia la próxima vez que consultan la nube; una copia cuyos archivos se descargaron allí va a la papelera de esa computadora con la sincronización desactivada. Si el perfil está abierto en otro lugar o usted está sin conexión, la eliminación en la nube se hace en la siguiente ocasión. Un perfil de equipo, o uno compartido con usted, solo sale de esta computadora; el equipo lo conserva.

Para quitar un perfil de la nube y de sus otras computadoras pero conservarlo aquí, use **Sync… > Delete from the cloud…** (sincronizar > eliminar de la nube) en su menú de fila. Esta computadora conserva su copia (con la sincronización desactivada); sus otras computadoras mueven sus copias a su papelera la próxima vez que consultan la nube, así que allí aún se pueden restaurar durante 30 días. Consulte [Eliminar un perfil de la nube](/docs/sync/versions#delete-a-profile-from-the-cloud).

## Desde scripts

`DELETE /v1/profiles/{id}` mueve un perfil a la papelera; `POST /v1/profiles/{id}/restore` lo restaura; `DELETE /v1/trash/{id}` elimina uno definitivamente y `POST /v1/trash/empty` vacía la papelera. Liste la papelera con `GET /v1/profiles?trash=true`.
