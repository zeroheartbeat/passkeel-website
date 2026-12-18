---
title: 'Correo en equipo'
nav: 'Correo en equipo'
slug: mails/team
description: 'Comparta una cuenta de correo con compañeros de equipo o con cualquier cuenta de PassKeel sin compartir su contraseña, elija qué puede hacer cada persona, asigne conversaciones, escriba notas internas con @menciones, vea quién está respondiendo y comparta borradores y plantillas.'
keywords: 'correo en equipo bandeja compartida buzón compartido compartir cuenta de correo sin contraseña asignar conversación asignado a mí notas internas mención está respondiendo borradores compartidos plantillas transferir dar a otra persona team mail shared inbox shared mailbox share mail account without password their own sign-in can open can edit full access assign conversation assigned to me internal notes mention is replying collision shared drafts templates transfer give to someone else'
---

Una cuenta de correo se puede compartir como un [perfil](/docs/teams/sharing): con personas de su espacio de trabajo de equipo, o con cualquier cuenta de PassKeel por correo electrónico. Esas personas leen y envían su correo en PassKeel, a través de la red y el proxy de la propia cuenta.

Los mensajes leídos, marcados y movidos son los mismos para todos, porque están en el servidor de correo. Las notificaciones, la sincronización y el bloqueo con PIN son de cada persona.

## Compartir una cuenta de correo

Elija **Share** (compartir) junto a la cuenta en Mails, elija a un compañero de equipo (o escriba el correo electrónico de cualquier cuenta de PassKeel) y elija qué puede hacer:

| Nivel | Qué puede hacer |
|---|---|
| **Their own sign-in** (su propio inicio de sesión) | Leer y enviar correo, iniciando sesión con su propia contraseña para este buzón (por ejemplo, una contraseña de aplicación creada para esa persona). Su contraseña no se comparte, y dejar de compartir termina de verdad su acceso. |
| **Can open** (puede abrir) | Leer y enviar correo con la contraseña de la cuenta. Nunca la ve, pero dejar de compartir no la cambia. |
| **Can edit** (puede editar) | Además, cambiar los ajustes, las reglas, la respuesta automática, los servidores y las carpetas de la cuenta. |
| **Full access** (acceso completo) | Además, cambiar su red y su proxy. |

Los **viewers** del equipo solo ven la cuenta en la lista y no pueden abrirla.

**Stop sharing** (dejar de compartir) quita la cuenta de sus computadoras en su próxima sincronización. Si podían usar la contraseña de la cuenta, PassKeel le recuerda que la cambie en el proveedor de correo e introduzca la nueva.

Las cuentas de correo compartidas con usted aparecen en **Shared with me** (compartido conmigo), en la barra lateral de Mails, con quién las compartió. Sus ajustes se abren en modo de solo lectura, salvo los propios de esta computadora: notificaciones, sincronización, ocultar y el bloqueo con PIN.

### En un equipo

En los ajustes de la cuenta, **Belongs to** (pertenece a) la mueve a un espacio de trabajo de equipo. Los owners, admins y managers del equipo también la tienen entonces, y puede compartirla con sus compañeros. **Team › Mail accounts** (equipo › cuentas de correo) lista las cuentas del equipo, y el registro de actividad del equipo anota quién añadió, compartió, movió o quitó una.

### Dársela a otra persona

**Give to someone else** (dar a otra persona) ofrece la cuenta a otra cuenta de PassKeel. Pasa a esa persona, con sus ajustes y su contraseña, cuando acepta; sale de la suya y sus usos compartidos terminan.

Las reglas y las respuestas automáticas de una cuenta compartida se ejecutan en las computadoras de una sola persona (las del propietario, salvo que se configure otra cosa), así que nada se reenvía ni se responde dos veces.

## Trabajar juntos

En las cuentas de correo de un espacio de trabajo de equipo, todos los que pueden abrir la cuenta pueden:

- **Asignar una conversación** a un miembro, o a **Me** (a mí). La persona recibe un aviso y un correo electrónico (sin el contenido del correo) y la encuentra en **Assigned to me** (asignado a mí). La lista muestra a quién está asignada cada conversación.
- Escribir **Internal notes** (notas internas) junto a una conversación. Escriba **@** para mencionar a alguien; se le avisa una vez. Las notas muestran su autor y la hora, y nunca se envían con el correo.
- Ver quién está respondiendo: **Anna is replying** (Anna está respondiendo) mientras alguien escribe, y **Anna replied 3 min ago** (Anna respondió hace 3 min) después. Si pulsa **Send** (enviar) mientras otra persona está respondiendo, PassKeel pregunta antes.
- **Compartir un borrador** para que un compañero pueda tomar el control con **Take over** y terminarlo. Los adjuntos se quedan en la computadora en la que se añadieron.
- Guardar **plantillas** para el equipo. Escriba `{name}` donde deba ir el nombre del destinatario.

Las notas internas, los borradores compartidos y las plantillas tienen cifrado de extremo a extremo con la clave de la cuenta de correo: el servidor de PassKeel los guarda, pero no puede leerlos.

## Uso compartido y vistas de alias

Compartir da acceso al buzón completo, con todas sus [vistas](/docs/mails/aliases). Para compartir solo un alias, conviértalo en un buzón propio o en un grupo que entregue en la propia cuenta de su compañero.
