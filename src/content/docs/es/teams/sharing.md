---
title: 'Uso compartido, permisos y transferencias'
nav: 'Uso compartido y transferencias'
slug: teams/sharing
description: 'Comparta perfiles y grupos con compañeros de equipo o con cualquier cuenta de PassKeel, elija permisos (Open, Edit settings, See proxy password, Export data and automate), deje de compartir, transfiera perfiles y muévalos entre espacios de trabajo.'
keywords: 'share profile permissions open edit settings see proxy password export data and automate group share shared with me outside workspace transfer move workspace stop sharing access tab compartir perfil permisos contraseña del proxy exportar datos automatizar compartir grupo compartidos conmigo transferir mover espacio de trabajo dejar de compartir'
---

## Compartir un perfil

Puede compartir un perfil desde:

- el menú de fila o el clic con el botón derecho: **Share…** (compartir),
- el botón **Share** del encabezado del editor de perfiles,
- el menú **⋯** de acciones en bloque, para muchos perfiles a la vez,
- la pestaña **Access** (acceso) del editor («Who can use this profile»: quién puede usar este perfil).

Un perfil debe estar sincronizado para compartirse («Turn on sync for this profile to share it.»: active la sincronización de este perfil para compartirlo).

1. Elija **Share…**.
2. Añada a un compañero de equipo o una dirección de correo (consulte [Compartir fuera del equipo](#sharing-outside-the-team)).
3. Marque los permisos (vea más abajo) y guarde.

Volver a compartir con la misma persona cambia sus permisos.

![El diálogo Share con dos compañeros de equipo y sus permisos para abrir, editar, ver el proxy y exportar, y un campo para añadir a alguien por correo.](../../../../assets/shots/app/share.webp)

## Permisos <span id="permissions"></span>

| Permiso | Le permite |
|---|---|
| **Open** (abrir) | Abrir y usar el perfil. Los nuevos usos compartidos solo tienen este. |
| **Edit settings** (editar ajustes) | Cambiar los ajustes del perfil, la elección de proxy, las etiquetas y las notas. |
| **See proxy password** (ver la contraseña del proxy) | Ver la contraseña del proxy (y cambiar un proxy que tenga una). |
| **Export data and automate** (exportar datos y automatizar) | Exportar cookies y conectar herramientas de automatización (Puppeteer, Playwright, Selenium). Sin él, el perfil no tiene conexión de automatización y se abre sin herramientas para desarrolladores. |

Cómo se aplican, en palabras de la app: «PassKeel checks 'Open' on its server. 'Edit settings', 'See proxy password' and 'Export data and automate' are checked by the member's PassKeel app: someone who opens a profile has its data on their computer.» (PassKeel comprueba «Open» en su servidor. «Edit settings», «See proxy password» y «Export data and automate» los comprueba la app PassKeel del miembro: quien abre un perfil tiene sus datos en su computadora.)

<div class="pk-note pk-warning">

«Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust.» (Cualquiera que pueda abrir un perfil puede, con esfuerzo, copiar sus cookies. Comparta solo con personas de confianza.) Los permisos evitan errores de las personas honestas y mantienen cerradas las funciones propias de exportación y automatización de la app; no pueden detener a una persona decidida que ya tiene los datos en su computadora.

</div>

## Compartir un grupo

En lugar de compartir los perfiles de uno en uno, comparta un **grupo** con un compañero: «Every team profile in the group is shared with the teammate, including profiles that join the group later; a profile that leaves the group stops being shared.» (Todos los perfiles del equipo que hay en el grupo se comparten con el compañero, incluidos los que se unan más tarde al grupo; un perfil que sale del grupo deja de compartirse.)

Los grupos compartidos usan ajustes predefinidos:

| Ajuste predefinido | Permisos |
|---|---|
| **Can open** (puede abrir) | Open |
| **Can edit** (puede editar) | Open y Edit settings |
| **Full access** (acceso total) | «Everything: also see proxy passwords, export data and automate.» (Todo: también ver las contraseñas de los proxies, exportar datos y automatizar.) |

Los grupos solo se comparten con compañeros de equipo. Los viewers nunca reciben permisos.

## Compartidos conmigo

Los perfiles que otras personas han compartido con usted aparecen en su lista de perfiles, también en **My profiles**, incluso cuando no pertenece a ningún equipo. También se listan en **Team > Shared with me** (equipo > compartidos conmigo). Para ver solo esos, use el filtro **Shared with me** encima de la lista.

Un perfil compartido lleva una insignia **Shared · *permission*** (compartido · *permiso*; por ejemplo «Shared · Can edit») en la lista y en el encabezado del perfil. Señale la insignia para ver «Shared by *e-mail* · *permission*» (compartido por *correo* · *permiso*). Usted no es su propietario, así que **Share…** y **Transfer…** no aparecen, y **Sync…** y **Move to trash** están desactivados («Only the owner can …»: solo el propietario puede…).

## Notificaciones <span id="notifications"></span>

Cuando se comparte un perfil con usted o alguien quiere transferirle uno, PassKeel se lo indica:

- **En la app:** un recuento en **Team** en la barra lateral, y un aviso en **Browser profiles**: «*e-mail* shared “*name*” with you — **Open**» (*correo* ha compartido «*nombre*» con usted) o «*e-mail* wants to transfer a profile (*size*) to you — **Review**» (*correo* quiere transferirle un perfil (*tamaño*); **Review**, revisar).
- **Notificación de Windows:** una notificación por cada uso compartido u oferta, mientras PassKeel está abierto. Haga clic en ella para ir al perfil o a **Team > Transfers**.
- **Por correo:** un mensaje a su dirección de correo de PassKeel.

Active o desactive estas notificaciones en **Settings > Notifications > Shares and transfers** (ajustes > notificaciones > usos compartidos y transferencias): **In the app** (en la app: la insignia, los avisos y las notificaciones de Windows) y **By e-mail** (por correo). Ambas están activadas de forma predeterminada.

## Dejar de compartir

Quite a la persona en la pestaña **Access** del perfil o en **Share…**: «Stop sharing with *name*? The profile's key is replaced, so they can't read anything saved from now on. Copies they already downloaded can't be recalled.» (¿Dejar de compartir con *nombre*? Se sustituye la clave del perfil, así que no podrá leer nada de lo que se guarde a partir de ahora. Las copias que ya descargó no se pueden recuperar.)

## Compartir fuera del equipo <span id="sharing-outside-the-team"></span>

**Share with any PassKeel account** (compartir con cualquier cuenta de PassKeel) le permite compartir un perfil con alguien que no está en su equipo, por ejemplo un cliente o un colaborador externo. Necesita una cuenta de PassKeel; el perfil solo cuenta para su plan.

- Disponible en todos los planes con sincronización (desde Solo).
- El destinatario puede estar en cualquier plan, Free incluido.
- Compartir un perfil de **My profiles** (su espacio de trabajo personal) con cualquiera cuenta como compartir fuera del equipo, porque nadie más está en su espacio de trabajo personal.

## Transferir un perfil <span id="transfer-a-profile"></span>

Una **transferencia** entrega un perfil a otra cuenta para siempre: «Permanent: the profile moves to their account and counts against their plan. You lose access once they accept.» (Permanente: el perfil pasa a su cuenta y cuenta para su plan. Usted pierde el acceso en cuanto lo acepte.)

1. Elija **Transfer…** (transferir) en el menú de fila (o en el menú **⋯** de acciones en bloque para varios).
2. Introduzca **Their PassKeel e-mail** (su correo de PassKeel) y envíe.
3. La otra persona ve «*your e-mail* wants to transfer a profile (*size*) to you» (*su correo* quiere transferirle un perfil (*tamaño*)) con **Accept** y **Decline** en **Team > Transfers > Waiting for you** (equipo > transferencias > pendientes de usted), y recibe una notificación (consulte [Notificaciones](#notifications)). Sus ofertas se listan en **Sent by you** (enviadas por usted).
4. Cuando acepta, ve «“*name*” is now in your profiles» («*nombre*» ya está en sus perfiles) y el perfil aparece en su lista.

Hasta que responda, **Cancel transfer** (cancelar transferencia) retira la oferta; las ofertas caducan a los 14 días. Cuando la acepta, el perfil se traslada con todas sus versiones y datos, y terminan sus usos compartidos, bloqueos y otras ofertas. Sus copias se eliminan de sus computadoras. Su plan necesita espacio para él.

Las transferencias están disponibles en todos los planes con sincronización (desde Solo). En un equipo, los owners y admins pueden transferir los perfiles del equipo.

![El diálogo Transfer para trasladar un perfil a otra cuenta.](../../../../assets/shots/app/transfer.webp)

## Mover perfiles entre espacios de trabajo <span id="move-profiles-between-workspaces"></span>

**Move to another workspace** (mover a otro espacio de trabajo) traslada perfiles entre su espacio de trabajo personal y un equipo, o entre equipos: «The profile gets a new key in the workspace you choose and counts against that workspace's plan. It must be closed everywhere; its shares end.» (El perfil recibe una clave nueva en el espacio de trabajo que elija y cuenta para el plan de ese espacio de trabajo. Debe estar cerrado en todas partes; sus usos compartidos terminan.)

Puede mover perfiles desde su espacio de trabajo personal, o desde un equipo en el que sea owner o admin, a su espacio de trabajo personal o a un equipo en el que sea owner, admin o manager.

## Desde scripts

`POST /v1/profiles/{id}/shares` comparte un perfil (`accountId` para un compañero de equipo o `email` para cualquier cuenta), `POST /v1/groups/{id}/share` comparte un grupo, `POST /v1/profiles/{id}/transfer` ofrece una transferencia y `PUT /v1/profiles/{id}/workspace` mueve un perfil. Consulte la [referencia de endpoints](/docs/reference/api#teams-and-sharing).
