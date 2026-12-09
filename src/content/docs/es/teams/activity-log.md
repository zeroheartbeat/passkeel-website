---
title: 'Registro de auditoría del equipo y registro de actividad'
nav: 'Registros de auditoría y actividad'
slug: teams/activity-log
description: 'El registro de auditoría del equipo muestra quién invitó, compartió, transfirió y cambió roles. El registro de actividad muestra lo que se hizo en esta computadora, también desde scripts.'
keywords: 'audit log activity log history who did what export csv json team events security log registro de auditoría registro de actividad historial quién hizo qué exportar eventos del equipo registro de seguridad'
---

PassKeel lleva dos registros.

## El registro de auditoría del equipo

**Team > Audit log** (equipo > registro de auditoría) muestra lo que ha ocurrido en un equipo. Solo los **owners y admins** pueden verlo.

Cada entrada indica qué ocurrió (**What**), en qué computadora (**Computer**) y cuándo (**When**). Registra:

- la creación del equipo o el cambio de su nombre,
- las invitaciones enviadas, canceladas o rechazadas; los miembros que se unen, se van o son quitados; los cambios de rol,
- las claves del equipo entregadas a los miembros y sustituidas,
- el traspaso del equipo a un nuevo owner,
- los perfiles y grupos que se comparten o se dejan de compartir, y los cambios de permisos,
- las transferencias ofrecidas, recibidas o enviadas, y los perfiles que entran en el equipo o salen de él.

Busque en el registro, o use **Export as CSV** (exportar como CSV) para guardar una copia o analizarlo en otro lugar. La app muestra las 200 entradas más recientes.

Nuestros servidores también registran, para el equipo, qué computadora y qué dirección de red tomaron y liberaron el bloqueo de cada perfil, para que los owners puedan resolver con el soporte las preguntas del tipo «¿quién lo tenía abierto?».

![El registro de auditoría del equipo con quién compartió un perfil, cambió un rol, invitó a alguien y creó el equipo, con horas y computadoras.](../../../../assets/shots/app/team-audit.webp)

## El registro de actividad de esta computadora

**Settings > Activity log** (ajustes > registro de actividad) muestra «what was done on this computer» (lo que se hizo en esta computadora): perfiles abiertos y cerrados (por usted en la app o por un script a través de la API), cookies exportadas, claves de API creadas o eliminadas, ajustes cambiados, paquetes de diagnóstico creados y más. Filtre por área y período.

- Se guarda solo en esta computadora; no se sincroniza ni se sube.
- «The list shows the newest 5,000 entries; older ones stay in the log file.» (La lista muestra las 5000 entradas más recientes; las más antiguas se quedan en el archivo de registro.)
- Expórtelo como CSV o JSON.

<div class="pk-note pk-tip">

El registro de actividad indica si una acción vino de la app o de un script. Si varios scripts usan la API local, dé a cada uno su propia [clave de API](/docs/local-api#api-keys) con una etiqueta clara, para poder revocar una herramienta sin detener las demás.

</div>

![El registro de actividad con eventos recientes como perfiles abiertos por la app o por un script, cookies exportadas y una clave de API creada.](../../../../assets/shots/app/activity-log.webp)
