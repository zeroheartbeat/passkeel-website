---
title: 'Espacios de trabajo, roles e invitaciones'
nav: 'Espacios de trabajo y roles'
slug: teams/workspaces
description: 'Cree un espacio de trabajo de equipo, invite a personas, elija roles (owner, admin, manager, member, viewer), gestione los miembros, quite miembros y traspase un equipo.'
keywords: 'team workspace roles owner admin manager member viewer invite invitation seats members remove member leave team make owner security key fingerprint equipo espacio de trabajo roles invitar invitación puestos quitar miembro abandonar el equipo clave de seguridad'
---

PassKeel organiza los perfiles en **espacios de trabajo**:

- **My profiles** (mis perfiles), su espacio de trabajo personal. Todas las cuentas tienen uno. Los perfiles que otras personas han compartido con usted también aparecen aquí.
- **Espacios de trabajo de equipo**, compartidos con las personas con las que trabaja, cada una con un rol.

El selector de espacios de trabajo también ofrece **All profiles** (todos los perfiles), que muestra en una sola lista todo lo que puede ver.

Los espacios de trabajo de equipo funcionan mediante la sincronización, así que están desde Solo. A cuántas personas puede invitar depende de los miembros de su plan: Solo tiene uno (usted), así que puede crear un equipo pero aún no invitar a nadie; Pro tiene 3, Team 10 y Scale 30, y puede añadir miembros hasta 100 en total en Team y hasta 200 en total en Scale.

## Crear un equipo

1. Abra **Team** (equipo, <kbd>Ctrl</kbd>+<kbd>5</kbd>) y elija **New team** (nuevo equipo).
2. Dele un nombre (de 1 a 80 caracteres).

«A team has its own key, made on this computer and given to each member encrypted to their account.» (Un equipo tiene su propia clave, creada en esta computadora y entregada a cada miembro cifrada para su cuenta.) Los perfiles del equipo se cifran con la clave del equipo, no con la suya. La página del equipo tiene las pestañas **Members** (miembros), **Browser profiles** (perfiles de navegador), **Shared with me** (compartidos conmigo), **Transfers** (transferencias) y **Audit log** (registro de auditoría).

Para poner perfiles existentes en el equipo, selecciónelos y elija **Move to another workspace** (mover a otro espacio de trabajo); consulte [Mover perfiles entre espacios de trabajo](/docs/teams/sharing#move-profiles-between-workspaces).

## Roles

| Rol | En palabras de la app |
|---|---|
| **Owner** | Todo, incluida la facturación y el traspaso del equipo |
| **Admin** | Todos los perfiles; invitaciones, roles y expulsiones (no de otros admins) |
| **Manager** | Todos los perfiles; crea y comparte perfiles |
| **Member** | Solo los perfiles compartidos con él, con los permisos otorgados |
| **Viewer** | Ve los nombres y quién tiene un perfil abierto; no puede abrir perfiles |

En detalle:

| Acción | Owner | Admin | Manager | Member | Viewer |
|---|:-:|:-:|:-:|:-:|:-:|
| Ver todos los perfiles del equipo | Sí | Sí | Sí | Los compartidos | Solo nombres y estado |
| Abrir perfiles | Todos | Todos | Todos | Si se comparten con **Open** | No |
| Compartir perfiles y grupos con compañeros | Sí | Sí | Sí | No | No |
| Compartir con cuentas de fuera del equipo | Sí | Sí | Sí | No | No |
| Transferir un perfil a otra cuenta | Sí | Sí | No | No | No |
| Invitar a personas | Cualquier rol excepto owner | Manager, member, viewer | No | No | No |
| Cambiar roles y quitar personas | A todos | Managers, members, viewers | No | No | No |
| Cambiar el nombre del equipo, ver las invitaciones y el registro de auditoría | Sí | Sí | No | No | No |
| Tomar el control de un perfil desde una computadora que no responde | Sí | Sí | No | No | No |
| Abandonar el equipo | Después de traspasarlo | Sí | Sí | Sí | Sí |

Solo el owner puede hacer admin a alguien.

<div class="pk-note pk-tip">

Dé a cada persona el rol más pequeño que le permita trabajar. La mayoría de los operadores son **members** con los perfiles que necesitan compartidos con ellos; los jefes de equipo son **managers**; solo quienes gestionan el propio equipo necesitan **admin**.

</div>

## Invitar a personas

1. En **Members**, elija **Invite people** (invitar a personas).
2. Introduzca su dirección de correo y elija un rol. El selector de roles explica qué puede hacer cada rol.
3. Elija **Send invitation** (enviar invitación).

«They get an e-mail. They need a PassKeel account to join.» (Reciben un correo. Necesitan una cuenta de PassKeel para unirse.) La invitación aparece como «Invited as *role*» (invitado como *rol*) hasta que se acepta; **Cancel invitation** (cancelar invitación) la retira. Las invitaciones caducan a los 7 días.

La persona invitada ve **Invitations for you** (invitaciones para usted) en PassKeel («*Alex* invited you as member»: *Alex* le ha invitado como member), con **Accept** (aceptar) y **Decline** (rechazar), y puede definir **Your name in this team** (su nombre en este equipo).

Los owners, admins y managers que se unen necesitan la clave del equipo, que la computadora de un owner o de un admin transmite automáticamente en un minuto aproximadamente. Hasta entonces, su pertenencia muestra «Waiting for key» (esperando la clave).

## Miembros (puestos)

Un **miembro** (la app lo llama *seat*, puesto) es una persona. Los miembros de un plan cubren a todas las personas de todos los equipos de los que es propietario el owner, incluido el propio owner, más las invitaciones pendientes a personas que aún no son miembros. La pestaña **Members** muestra «*n* of 10 seats used» (*n* de 10 puestos usados).

| Plan | Miembros |
|---|---|
| Free | 1 (sin espacios de trabajo de equipo: Free no tiene sincronización) |
| Solo | 1 |
| Pro | 3 |
| Team | 10 incluidos; miembros adicionales a 2 US$ al mes cada uno, hasta 100 en total |
| Scale | 30 incluidos; miembros adicionales a 2,50 US$ al mes cada uno, hasta 200 en total |

¿Necesita más miembros (más de 100 en Team, más de 200 en Scale)? Escriba a [sales@passkeel.com](mailto:sales@passkeel.com) para un plan a medida.

En Team y Scale, el owner del equipo añade o quita miembros en la app: **Add members** (añadir miembros) en la pestaña **Members** (o en el cuadro de diálogo **Invite people**, invitar a personas, cuando el equipo está completo) abre el cuadro de diálogo **Team members** (miembros del equipo). Consulte [Añadir o quitar miembros](/docs/account/plans#add-or-remove-members). En los demás planes, el cuadro de diálogo indica qué planes permiten añadir miembros, con **See plans** (ver planes).

Si una invitación superara el límite: «The Team plan has 10 seats and 10 are in use (members and pending invitations); upgrade for more» (el plan Team tiene 10 puestos y los 10 están en uso, contando miembros e invitaciones pendientes; mejore el plan para tener más). Cancele las invitaciones pendientes que ya no necesite para liberar puestos.

Las computadoras no están limitadas: cada persona puede usar PassKeel en tantas computadoras propias como quiera.

## Cambiar un rol o quitar a alguien

En **Members**, cambie el rol de un miembro desde el menú de roles junto a su nombre.

**Remove** (quitar) pone fin a su acceso: «Their access ends now and every key they had is replaced. Copies they already downloaded can't be recalled.» (Su acceso termina ahora y se sustituyen todas las claves que tenía. Las copias que ya descargó no se pueden recuperar.) Sus computadoras eliminan sus copias de los perfiles del equipo en su siguiente comprobación periódica, aproximadamente un minuto después.

<div class="pk-note pk-warning">

Quitar a alguien le impide abrir los perfiles del equipo y leer cualquier cosa que se guarde a partir de entonces. No puede deshacer lo que ya vio: alguien que podía abrir un perfil podría, con esfuerzo, haber copiado sus cookies. Si eso importa, cierre también la sesión de las cuentas afectadas en sus sitios y cambie sus contraseñas.

</div>

## Abandonar un equipo

**Leave** (abandonar) pone fin a su acceso de inmediato y elimina las copias de los perfiles del equipo de esta computadora. El owner no puede abandonar el equipo: «As the owner, hand the team over to an admin before leaving.» (Como owner, traspase el equipo a un admin antes de abandonarlo.)

## Traspasar un equipo

El owner puede elegir **Make owner…** (hacer owner) en un admin: «You become an admin. Their plan must have room for the team.» (Usted pasa a ser admin. Su plan debe tener espacio para el equipo.) A partir de entonces se aplican al equipo los límites de perfiles y de miembros del plan de esa persona.

## Claves de seguridad

Cada cuenta tiene una clave de seguridad que las computadoras de los compañeros usan para compartir con ella las claves del equipo. **Your security key…** (su clave de seguridad) muestra la suya, y **Verify security key…** (verificar clave de seguridad) en un miembro muestra la de esa persona, para que pueda compararlas por otro canal (una llamada, un chat) si quiere asegurarse de que nadie se interpone. Si la clave de un miembro cambia, PassKeel la marca como **Key changed** (clave cambiada) y espera hasta que alguien que la haya comprobado elija **Trust new key** (confiar en la clave nueva).

![La página del equipo con cuatro miembros con los roles owner, admin, manager y member, los puestos usados y una invitación pendiente.](../../../../assets/shots/app/team-members.webp)

## Inicio de sesión único

<div class="pk-note pk-planned">

Inicio de sesión único (SAML) para los planes de equipo. Hasta que esté disponible, active el [inicio de sesión en dos pasos](/docs/account/security#two-step-sign-in) para todos los miembros.

</div>
