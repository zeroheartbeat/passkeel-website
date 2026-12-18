---
title: 'Leer y escribir correo'
nav: 'Leer y escribir'
slug: mails/reading-writing
description: 'Los tres paneles de Mails, todas las bandejas de entrada y las conversaciones, leer el correo de forma segura con las imágenes remotas y los rastreadores bloqueados, escribir con el editor, plantillas, responder más tarde, deshacer el envío, enviar más tarde, confirmaciones de lectura, carpetas, búsqueda y atajos de teclado.'
keywords: 'correo todas las bandejas de entrada bandeja unificada conversaciones hilos responder más tarde recordatorios plantillas rastreadores remitentes que imitan leer escribir redactar responder reenviar adjunto borrador carpeta mover archivar eliminar marcar buscar imágenes remotas píxel de seguimiento texto sin formato firma atajos código fuente deshacer envío enviar más tarde programar bandeja de salida confirmación de lectura mail all inboxes unified inbox conversations threads reply later reminders templates trackers look-alike read write compose reply forward attachment draft folder move archive delete flag search remote images tracking pixel html plain text signature shortcuts eml source undo send later schedule outbox read receipt gmail outlook keys'
---

**Mails** tiene tres paneles: sus cuentas de correo y sus carpetas a la izquierda, los mensajes en el centro y el mensaje abierto a la derecha. Un número junto a **Mails** en el menú de la izquierda muestra su correo sin leer.

## Todas las bandejas de entrada

Cuando tiene dos o más cuentas de correo, **All inboxes** (todas las bandejas de entrada) aparece encima de ellas en el panel izquierdo. Reúne la bandeja de entrada de cada cuenta en una sola lista, primero lo más reciente. Cada mensaje muestra el color y el nombre de su cuenta.

Elija un mensaje para abrirlo en su propia cuenta. Las respuestas y las demás acciones usan entonces esa cuenta. Una cuenta de correo bloqueada con su PIN solo se une a la lista después de que introduzca el PIN.

## Correo no leído <span id="unread-mail"></span>

Los recuentos de no leídos aparecen en rojo en cada carpeta, alias y vista. **Unread** (no leídos), en el panel izquierdo, reúne en una sola lista todos los mensajes no leídos de todas sus cuentas, boletines incluidos. El correo nuevo también aparece como un pequeño punto rojo en el icono de PassKeel de la barra de tareas; desactívelo en **Settings › Notifications › Taskbar badge** (ajustes › notificaciones › indicador de la barra de tareas). **More** (más), en el panel izquierdo, deja el resto a un clic: **Account health** (estado de la cuenta), **Contacts** (contactos), **Newsletters** (boletines), **Files** (archivos) y **Trackers** (rastreadores).

## Conversaciones

**Group conversations** (agrupar conversaciones, en el menú **Sort and view** de la lista) muestra un mensaje y sus respuestas como una sola conversación, con el número de mensajes que contiene. Desactívelo para ver un mensaje por línea.

## Leer de forma segura

- **Las imágenes remotas están bloqueadas** hasta que elija **Show images** (mostrar imágenes) o las permita para un remitente. A menudo son rastreadores que le dicen al remitente cuándo y dónde abrió el correo. Cuando las muestra, PassKeel las carga a través del proxy de la cuenta.
- El correo se muestra **sin scripts, formularios ni otro contenido activo**, en un marco que no puede ejecutar código.
- Los enlaces se abren en su navegador predeterminado, nunca dentro de PassKeel.
- **Rastreadores:** PassKeel busca imágenes de seguimiento y enlaces rastreados en cada mensaje e indica lo que ha encontrado. Mientras las imágenes están bloqueadas, no averiguan nada; con las imágenes visibles, las imágenes de seguimiento conocidas se sustituyen igualmente por una vacía. **Trackers** (rastreadores; en **More**, en el panel izquierdo) muestra para cada cuenta cuánto de su correo los lleva y quién está detrás.
- **Remitentes que imitan a otros:** cuando el dominio de un remitente se parece a uno conocido pero no lo es, o el nombre del remitente menciona otra empresa, el mensaje lo indica.
- Los **Attachments** (adjuntos) aparecen debajo del mensaje; elija uno para guardarlo. **Save as .eml** (guardar como .eml) y **View source** (ver código fuente) están en el menú **⋯** del mensaje.

## Escribir

Elija **New message** (mensaje nuevo), o **Reply** (responder), **Reply all** (responder a todos) o **Forward** (reenviar) en un mensaje abierto.

- **To** (para), **Cc** y **Bcc** (CCO) sugieren direcciones a las que ya ha escrito.
- El editor tiene negrita, cursiva, subrayado, tachado, listas, enlaces y citas. **Plain text** (texto sin formato) envía sin formato.
- **Attach** (adjuntar): archivos de hasta 25 MB en total.
- **High importance** (importancia alta) y **Ask for a read receipt** (solicitar confirmación de lectura) están debajo del texto.
- Su **signature** (firma; ajustes de la cuenta, pestaña **Writing**, redacción) se añade automáticamente.
- **Save draft** (guardar borrador) guarda el mensaje en la carpeta Drafts (borradores) de la cuenta, en el servidor. Ábralo allí para continuar.
- **Plantillas:** guarde un mensaje como plantilla y vuelva a usarlo. Escriba `{name}` donde deba ir el nombre del destinatario. Las plantillas se sincronizan con la cuenta de correo en la que las guarda.
- Si responde desde una cuenta distinta de aquella a la que llegó el mensaje, PassKeel pregunta antes.

El correo enviado se guarda en la carpeta Sent (enviados) de la cuenta. Gmail y algunos otros proveedores lo hacen por su cuenta; PassKeel lo sabe y no lo guarda dos veces.

## Deshacer el envío

Después de elegir **Send** (enviar), aparece durante unos segundos el aviso **Sending…** (enviando…) con **Undo** (deshacer). Elija **Undo** y el mensaje vuelve a la ventana de redacción, para que pueda cambiarlo o descartarlo.

La espera es de 5 segundos, salvo que la cambie. Ajústela para cada cuenta en la pestaña **Writing** (redacción) de los ajustes de la cuenta, en **Undo send** (deshacer el envío): **Off** (desactivado), o 5, 10, 20 o 30 segundos. Con **Off**, el correo se envía al momento.

## Enviar más tarde

El menú junto a **Send** envía el mensaje más tarde:

- **Tomorrow morning (8:00)** (mañana por la mañana, 8:00)
- **Tomorrow afternoon (13:00)** (mañana por la tarde, 13:00)
- **Monday morning (8:00)** (el lunes por la mañana, 8:00)
- **Pick a date and time…** (elegir fecha y hora…), con hasta un año de antelación

El mensaje espera en la bandeja de salida de la cuenta, en esta computadora. PassKeel lo envía a esa hora mientras está abierto. Si PassKeel estaba cerrado en ese momento, el mensaje sale la próxima vez que PassKeel se abra.

Si el envío se corta a medias (por ejemplo, se apaga la computadora), el mensaje se marca como fallido y verá **A message couldn't be sent** (no se pudo enviar un mensaje). PassKeel no lo vuelve a intentar por su cuenta, así que el mensaje nunca se envía dos veces.

## Responder más tarde

**Reply later** (responder más tarde) en un mensaje lo pone en su lista **Reminders** (recordatorios): **In 2 hours** (en 2 horas), **This evening** (esta tarde, antes de las 17:00), **Tomorrow morning (8:00)** (mañana por la mañana, 8:00), **Monday morning (8:00)** (el lunes por la mañana, 8:00) o **In a week** (en una semana). Cuando vence, aparece en **Reminders** con **Due now** (vence ahora).

Cuando escribe un mensaje, **Remind me if nobody answers** (recordarme si nadie responde, tras un número de días) le avisa cuando no ha llegado ninguna respuesta: **No answer yet from …** (todavía sin respuesta de …).

Los recordatorios se guardan en esta computadora y necesitan que PassKeel esté abierto.

## Confirmaciones de lectura <span id="read-receipts"></span>

Algunos remitentes solicitan una confirmación de lectura. Cuando abre uno de esos mensajes, PassKeel pregunta: **… asks for a read receipt.** (… solicita una confirmación de lectura). Elija **Send receipt** (enviar confirmación) o **Don't send** (no enviar). PassKeel pregunta solo una vez por mensaje.

La confirmación solo le dice al remitente que el mensaje se mostró en su pantalla. Nunca se envían confirmaciones de los mensajes que usted mismo envió.

Para cambiar lo que ocurre, abra los ajustes de la cuenta, pestaña **Sync and privacy** (sincronización y privacidad), **Read receipts** (confirmaciones de lectura):

| Opción | Qué hace |
|---|---|
| **Ask me (recommended)** (preguntarme, recomendado) | PassKeel pregunta cada vez, como se describe arriba. |
| **Never send** (no enviar nunca) | Sin confirmaciones y sin preguntas. |
| **Always send** (enviar siempre) | Se envía una confirmación sin preguntar. |

## Organizar

- **Flag** (marcar), **Mark as unread** (marcar como no leído), **Move to** (mover a) una carpeta (o arrastrar los mensajes hasta ella), **Archive** (archivar) y **Delete** (eliminar). Eliminar mueve a la papelera (Trash); en la papelera, elimina definitivamente.
- Seleccione varios mensajes con <kbd>Ctrl</kbd> o <kbd>Shift</kbd> para actuar sobre ellos a la vez.
- Cree, cambie de nombre y elimine sus propias carpetas desde la lista de carpetas. Inbox, Sent, Drafts, Trash y las demás carpetas estándar no se pueden renombrar ni eliminar.
- **Search** (buscar), en la parte superior de la lista, encuentra correo por remitente, asunto y texto en la copia sin conexión de la carpeta.

Para las reglas, los remitentes bloqueados, la respuesta automática y los contactos, consulte [Reglas, respuesta automática y contactos](/docs/mails/rules-contacts). Para los códigos de inicio de sesión, el filtro de remitentes nuevos, el correo fijado y apartado, los boletines y los archivos, consulte [Códigos de inicio de sesión, filtro y concentración](/docs/mails/focus).

## Atajos de teclado <span id="keyboard-shortcuts"></span>

<kbd>Ctrl</kbd>+<kbd>6</kbd> abre Mails. Dentro de Mails puede usar las teclas propias de PassKeel, o las que conoce de Gmail u Outlook. Elíjalas en **Settings › General › Keyboard shortcuts in Mails** (ajustes › general › atajos de teclado en Mails): **PassKeel**, **Like Gmail** (como Gmail) o **Like Outlook** (como Outlook). La elección se aplica a esta computadora.

En todos los conjuntos, <kbd>↓</kbd> / <kbd>↑</kbd> van al mensaje siguiente / anterior, <kbd>Delete</kbd> elimina (mueve a la papelera) y <kbd>Shift</kbd>+<kbd>Delete</kbd> elimina definitivamente.

| Acción | PassKeel | Como Gmail | Como Outlook |
|---|---|---|---|
| Mensaje siguiente / anterior | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>↓</kbd> / <kbd>↑</kbd> |
| Responder | <kbd>R</kbd> | <kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Responder a todos | <kbd>A</kbd> | <kbd>A</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Reenviar | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Ctrl</kbd>+<kbd>F</kbd> |
| Mensaje nuevo | <kbd>N</kbd> o <kbd>C</kbd> | <kbd>C</kbd> | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Archivar | <kbd>E</kbd> | <kbd>E</kbd> | <kbd>Backspace</kbd> |
| Marcar | <kbd>S</kbd> | <kbd>S</kbd> | <kbd>Insert</kbd> |
| Marcar como leído | – | <kbd>Shift</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>Q</kbd> |
| Marcar como no leído | <kbd>U</kbd> | <kbd>Shift</kbd>+<kbd>U</kbd> | <kbd>Ctrl</kbd>+<kbd>U</kbd> |
| Buscar | <kbd>/</kbd> | <kbd>/</kbd> | <kbd>Ctrl</kbd>+<kbd>E</kbd> |
| Eliminar (a la papelera) | <kbd>Delete</kbd> | <kbd>Delete</kbd> o <kbd>#</kbd> | <kbd>Delete</kbd> |
| Eliminar definitivamente | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> |
| Hecho / Fijar / Apartar / Silenciar | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> para Fijar / Apartar / Silenciar |

## Scripts

La [API local](/docs/local-api) tiene las mismas funciones de correo en `/v1/mail/…`, por ejemplo para leer un código de inicio de sesión que llega por correo. Usa las mismas claves de API y los mismos permisos que el resto de la API.
