---
title: 'Reglas, respuesta automática y contactos'
nav: 'Reglas y contactos'
slug: mails/rules-contacts
description: 'Ordene el correo nuevo automáticamente con reglas, creadas con un clic derecho en un mensaje como en Outlook o en el editor de reglas, en PassKeel o en el servidor de correo; envíe a Junk a los remitentes no deseados, responda automáticamente mientras está fuera y guarde contactos para cada cuenta de correo.'
keywords: 'clic derecho crear regla mover siempre enviado a la dirección mostrar en vista reglas filtro ordenar mover marcar reenviar eliminar remitentes bloqueados bloquear correo no deseado spam contactos libreta de direcciones todas las bandejas de entrada respuesta automática fuera de la oficina vacaciones ausencia reglas en el servidor right-click create rule always move outlook sent to address show in view mail rules filter sort move flag forward delete blocked senders block junk spam contacts address book all inboxes unified inbox automatic reply out of office vacation away sieve managesieve server rules'
---

## Reglas <span id="rules"></span>

Las reglas ordenan el correo nuevo por usted.

### Desde un mensaje (clic derecho)

Haga clic derecho en un mensaje de la lista (o pulse <kbd>Shift</kbd>+<kbd>F10</kbd> sobre él) y elija **Rules ›** (reglas), como en Outlook. El menú **⋯** del mensaje abierto también tiene **Rules ›**.

- **Always move messages from *remitente*** (mover siempre los mensajes de…) pide una carpeta y guarda la regla al instante.
- **Create rule…** (crear regla) abre un diálogo breve rellenado a partir del mensaje: **From** (de) el remitente, **Sent to** (enviado a) su dirección, **Subject contains** (el asunto contiene) el asunto (sin Re: ni Fwd:). Marque las condiciones que quiera y luego una acción: **Move to folder** (mover a la carpeta), **Mark as read** (marcar como leído), **Flag** (marcar), **Delete** (eliminar) o **Forward to** (reenviar a). **OK** añade la regla después de las demás reglas de la cuenta; **Advanced options…** (opciones avanzadas) la abre en el editor de reglas completo.
- **Manage rules** (administrar reglas) abre la pestaña **Rules** de la cuenta.

Las personas con las que se comparte una cuenta de correo solo pueden crear reglas si pueden editar la cuenta.

### En el editor de reglas

Abra los ajustes de la cuenta y la pestaña **Rules** (reglas), y elija **Add rule** (añadir regla).

Las reglas se aplican al correo nuevo de la bandeja de entrada, de arriba abajo. Si llegó correo mientras PassKeel estaba cerrado, las reglas se aplican en la siguiente sincronización después de que PassKeel se inicie.

Las reglas no se aplican al correo que ya está en la bandeja de entrada cuando añade la cuenta.

Cada regla tiene:

- un **nombre** y un interruptor para activar o desactivar la regla;
- **If** (si): elija **all of these are true** (se cumplen todas estas condiciones) o **any of these is true** (se cumple alguna), y luego añada las condiciones;
- **Then** (entonces): las acciones que se realizan;
- **Don't run the rules below when this one matches** (no ejecutar las reglas de abajo cuando esta coincida): márquelo para detenerse en esta regla.

Las flechas suben o bajan una regla, y la papelera la elimina. **Add condition** (añadir condición) y **Add action** (añadir acción) añaden más líneas.

### Condiciones

| What to check (qué comprobar) | How (cómo) |
|---|---|
| **From** (de) | **contains** (contiene), **doesn't contain** (no contiene), **is** (es) o **ends with** (termina en) un texto |
| **To or Cc** (para o Cc) | igual |
| **Sent to address** (enviado a la dirección) | igual; también cuenta CCO y el correo que llegó a través de un grupo o un alias |
| **Subject** (asunto) | igual |
| **Message text** (texto del mensaje) | igual |
| **Has an attachment** (tiene un adjunto) | no hay nada más que rellenar |
| **Size** (tamaño) | **is larger than** (es mayor que) o **is smaller than** (es menor que) un tamaño en KB |

Por ejemplo, **From** **ends with** `@example.com` coincide con todo el correo de ese dominio.

### Acciones

| Acción | Qué hace |
|---|---|
| **Move to** (mover a) | Mueve el mensaje a una carpeta. |
| **Copy to** (copiar a) | Pone una copia en una carpeta y deja el mensaje en la bandeja de entrada. |
| **Flag** (marcar) | Marca el mensaje. |
| **Mark as read** (marcar como leído) | Marca el mensaje como leído. |
| **Delete** (eliminar) | Mueve el mensaje a la papelera (Trash). Si la cuenta no tiene papelera, el mensaje se elimina definitivamente. |
| **Forward to** (reenviar a) | Reenvía el mensaje a una dirección. |
| **Show in view** (mostrar en la vista) | Muestra el mensaje en una de las [vistas de alias](/docs/mails/aliases) de la cuenta. Solo se ejecuta en PassKeel. |

Las reglas forman parte de los ajustes de la cuenta, así que llegan a sus otras computadoras junto con la cuenta, salvo que la cuenta esté configurada como **Only on this computer** («Solo en esta computadora»).

### Reglas en el servidor de correo

Normalmente PassKeel aplica sus reglas, así que solo funcionan mientras PassKeel está abierto. Active **Run these rules on the mail server too** (aplicar también estas reglas en el servidor de correo) para ponerlas también en el servidor. Donde el servidor lo permite (admite filtros llamados Sieve, como muchos proveedores de alojamiento), las reglas funcionan entonces incluso con PassKeel cerrado.

- Las reglas que el servidor no puede aplicar, como **Has an attachment** (tiene un adjunto), se quedan en PassKeel. La pestaña las enumera: **Stay in PassKeel: …** (se quedan en PassKeel: …)
- PassKeel no vuelve a aplicar las reglas que aplica el servidor, así que nada se mueve ni se reenvía dos veces.
- La pestaña muestra dónde se aplican las reglas: **Runs on the mail server …, even while PassKeel is closed.** (se aplica en el servidor de correo…, incluso con PassKeel cerrado) o **Runs in PassKeel while it's running.** (se aplica en PassKeel mientras está abierto). **Check the server** (comprobar el servidor) vuelve a consultar al servidor.

Gmail y Outlook.com no lo ofrecen. Allí las reglas se aplican en PassKeel.

## Remitentes bloqueados <span id="blocked-senders"></span>

Para dejar de recibir correo de alguien, abra los ajustes de la cuenta, pestaña **Sync and privacy** (sincronización y privacidad), **Blocked senders** (remitentes bloqueados). Escriba direcciones, o dominios completos como `@example.com`, una por línea.

Su correo nuevo va a la carpeta **Junk** (correo no deseado; a **Trash**, la papelera, si el servidor de correo no tiene carpeta Junk). El [filtro de remitentes nuevos](/docs/mails/focus#screener) también puede bloquear a un remitente nuevo con un clic.

## Respuesta automática

Una respuesta automática contesta el correo nuevo por usted, por ejemplo mientras está fuera. Abra los ajustes de la cuenta y la pestaña **Automatic reply** (respuesta automática):

| Ajuste | Qué hace |
|---|---|
| **Send an automatic reply** (enviar una respuesta automática) | Activa o desactiva la respuesta. |
| **Subject** (asunto) | Déjelo vacío para usar «Re:» y el asunto del remitente. |
| **Message** (mensaje) | El texto de la respuesta. |
| **From** (desde) y **Until** (hasta) | Fechas opcionales en las que se envía la respuesta. |
| **Reply to the same person again after** (volver a responder a la misma persona después de) | 1, 2, 4, 7, 14 o 30 días (4 días, salvo que lo cambie). Hasta entonces, el mismo remitente no recibe una segunda respuesta. |

La respuesta nunca se envía a listas de correo, correo masivo o automático, direcciones «no-reply» ni a usted mismo.

### Dónde se ejecuta la respuesta

- Si el servidor de correo admite filtros (Sieve, que ofrecen muchos proveedores de alojamiento), PassKeel pone la respuesta en el servidor. Así funciona incluso con PassKeel cerrado.
- Si no, por ejemplo con Gmail y Outlook.com, PassKeel envía la respuesta por sí mismo mientras está abierto.

La pestaña muestra cuál es el caso: **Runs on the mail server …, even while PassKeel is closed.** o **Runs in PassKeel while it's running.** **Check the server** (comprobar el servidor) vuelve a consultar al servidor.

Si ya usa un script de filtros propio en el servidor de correo, PassKeel nunca lo reemplaza. La respuesta y las reglas se ejecutan entonces en PassKeel, y la pestaña lo indica.

## Contactos

Cada cuenta de correo tiene sus propios **Contacts** (contactos), debajo de sus carpetas, en el panel izquierdo.

- Las personas a las que la cuenta escribe se añaden automáticamente. En cada una se ve cuántas veces le ha escrito y cuándo fue la última.
- **Add contact** (añadir contacto) añade a alguien a mano, con un nombre y una dirección de correo.
- Junto a cada contacto: **Write** (escribir) empieza un mensaje nuevo para esa persona, **Show mail from them** (mostrar su correo) lista su correo, y además **Change name** (cambiar nombre) y **Remove contact** (quitar contacto). Al quitar un contacto, su correo se conserva.
- **Search contacts** (buscar contactos), arriba, encuentra un contacto.

Los contactos se quedan en esta computadora. Se guardan en la copia cifrada de su correo de esa cuenta y no se sincronizan con sus otras computadoras.
