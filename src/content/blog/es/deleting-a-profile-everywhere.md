---
title: 'Trash, Delete forever y Delete from the cloud: cómo eliminar un perfil en todas partes'
description: 'Con perfiles en varias computadoras, «eliminar» puede significar varias cosas. Qué hacen la papelera, Delete forever, Delete from the cloud y cada computadora.'
date: 2026-12-06
tags: ['sincronización', 'seguridad', 'guías']
---

Cuando sus perfiles viven en una [computadora de la oficina y otra en casa](/blog/office-and-home-profiles-everywhere), eliminar uno plantea una pregunta lógica: ¿eliminarlo *dónde*? ¿En esta computadora, en la otra, en la nube? PassKeel tiene cuatro acciones distintas, cada una para una tarea diferente. Aquí las repasamos una por una.

## Move to trash: para poder cambiar de opinión

Seleccione un perfil y elija **Move to trash** (o pulse <kbd>Delete</kbd>). El perfil sale de su lista y espera en la **Trash** (papelera) durante 30 días con todo su contenido, de modo que **Restore** lo devuelve tal como estaba. El aviso que aparece a continuación incluye **Undo**.

La papelera pertenece a la computadora en la que está. Mover un perfil a la papelera en una computadora no lo elimina de la nube ni de sus otras computadoras. Los perfiles de la papelera siguen contando para el límite de perfiles de su plan.

## Delete forever: fuera de su cuenta

En la papelera, **Delete forever** borra un perfil en ese momento, y **Empty trash** hace lo mismo con todo lo que haya allí. Los perfiles que pasan 30 días en la papelera se eliminan de la misma manera.

Desde la versión 2.1.3, esto llega también a la nube. La confirmación lo dice claramente: las «cookies, logins and browsing data are erased from this computer and from your account's cloud, so it doesn't come back on your other computers. This can't be undone.» (las cookies, los inicios de sesión y los datos de navegación se borran de esta computadora y de la nube de su cuenta, para que no vuelvan a aparecer en sus otras computadoras; no se puede deshacer). La copia en la nube desaparece con todas sus versiones.

Lo que hacen sus otras computadoras en el minuto siguiente a detectarlo, aproximadamente:

- un perfil que solo figuraba en la lista (sus archivos nunca se descargaron) desaparece;
- un perfil cuyos archivos sí se descargaron pasa a la papelera de esa computadora, con la sincronización desactivada, para que no vuelva a subirse por sí solo.

Este segundo punto importa para la privacidad. Si elimina en casa un perfil delicado, la copia de la computadora de la oficina queda en su papelera, desde donde todavía podría restaurarse. Si quiere que desaparezca también de esa computadora, vacíe allí la papelera.

Si en ese momento el perfil está abierto en otra computadora, o usted no tiene conexión, PassKeel recuerda la eliminación y la completa en cuanto puede. Hay un par de casos que funcionan de otra manera a propósito:

- **Los perfiles de equipo y los perfiles compartidos con usted** no se eliminan para todos con su Delete forever. Solo salen de su computadora; el equipo los conserva. Eliminar un perfil de equipo para todo el equipo es la acción explícita **Delete from the cloud**, que se explica más abajo.
- **La persona con la que compartió un perfil** conserva la copia local que ya tenía, aunque deja de sincronizarse. Ese es el límite del [uso compartido](/blog/teams-roles-sharing-transfers): los datos que ya llegaron a otra computadora no se pueden recuperar.

## Delete from the cloud: conservarlo aquí y quitarlo de todo lo demás

A veces quiere lo contrario: conservar un perfil solo en esta computadora y quitarlo de la nube y de sus otras computadoras. Ciérrelo en todas partes, abra su cuadro de diálogo **Sync…** y elija **⋯ > Delete from the cloud…**.

Esta computadora conserva su copia con la sincronización desactivada. La copia en la nube y sus versiones se eliminan, y sus otras computadoras descartan las suyas la próxima vez que consultan la nube: las copias con archivos van a su papelera, donde pueden restaurarse durante 30 días. Si más adelante vuelve a activar la sincronización, el perfil se sube de nuevo desde cero.

## Only on this computer: no subirlo nunca

Si un perfil simplemente no debe salir nunca de una computadora, desactive **Sync this profile** en su cuadro de diálogo **Sync…**. Su estado pasa a ser **Only on this computer** («Solo en esta computadora») y nada vuelve a activar la sincronización por sí solo. Una copia que ya esté en la nube se queda allí hasta que use **Delete from the cloud…**.

## Cerrar sesión con «quitar» no es eliminar

**Also remove this account's profiles from this computer**, al cerrar sesión en una computadora compartida, quita sus perfiles solo de esa computadora. Los sincronizados siguen en su cuenta y vuelven allí donde inicie sesión la próxima vez. Es así a propósito: sirve para dejar limpia una computadora, no para eliminar nada. Más detalles en [bloquear, ocultar y cerrar sesión](/blog/lock-and-hide-profiles-on-shared-computers).

## ¿Cuál necesito?

| Quiere… | Use |
|---|---|
| Ordenar, con posibilidad de volver atrás | **Move to trash** |
| Borrar un perfil de su cuenta para siempre | **Delete forever** (y después vacíe la papelera en sus otras computadoras) |
| Conservarlo aquí y quitarlo de la nube y de las otras computadoras | **Sync… > Delete from the cloud…** |
| No subirlo nunca | Desactive **Sync this profile** |
| Dejar limpia una computadora compartida | **Sign out** con **Also remove this account's profiles from this computer** |

La documentación explica cada una: [papelera y restauración](/docs/profiles/trash) y [versiones y eliminación de la nube](/docs/sync/versions#delete-a-profile-from-the-cloud).
