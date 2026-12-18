---
title: 'Alias, vistas y firmas'
nav: 'Alias y vistas'
slug: mails/aliases
description: 'Muestre el correo enviado a un alias como sales@ o support@ en una vista propia, responda desde el alias con su propio nombre y su propia firma, ordene el correo que ya está en el buzón y, si quiere, muévalo a carpetas del servidor.'
keywords: 'alias vista vistas ventas soporte dirección compartida enviar como dirección del remitente identidad firma por alias ordenar el correo existente grupo lista de distribución carpetas etiquetas gmail mover deshacer alias aliases view views sales support shared address send as from address identity signature per alias sort existing mail delivered-to group distribution list folders labels gmail move undo'
---

Muchas empresas tienen un buzón que también recibe correo para otras direcciones: **sales@**, **support@**, **billing@**. Son alias (o grupos) que entregan en el mismo buzón. En PassKeel, cada alias puede tener una **vista** propia: el correo enviado a support@ aparece en **Support**, como una bandeja de entrada aparte, mientras sigue en la bandeja de entrada (Inbox) del buzón en el servidor. En el servidor de correo no cambia nada.

En el panel izquierdo, las vistas están debajo de la **Inbox** de la cuenta, cada una con su color y su número de mensajes sin leer. El número de la cuenta suma su Inbox y sus vistas.

## Configurar las vistas

Abra los ajustes de la cuenta y la pestaña **Addresses and views** (direcciones y vistas). Enumera **el propio buzón** y cada alias, uno por fila:

| Columna | Qué hace |
|---|---|
| **Address** (dirección) | El alias. Elija **Add an alias** (añadir un alias) y escriba la dirección completa. |
| **Shown as** (se muestra como) | El nombre y el color de la vista. **Don't show separately** (no mostrar por separado) conserva la dirección solo como dirección de remitente para las respuestas. |
| **In main Inbox** (en la bandeja principal) | **Only in the view** (solo en la vista, el valor predeterminado) o **Also in Inbox** (también en la bandeja de entrada). |
| **Signature** (firma) | La firma del correo enviado desde esta dirección. |
| **Alerts** (avisos) | **On** (activados), **Off** (desactivados) o **Work hours** (horario laboral: de 9:00 a 17:00, de lunes a viernes, según el reloj de esta computadora). |

Elija una fila para cambiar el **nombre** y el **color** de la vista y **Name on mail from this address** (nombre en el correo desde esta dirección). **Remove this address** (quitar esta dirección) elimina la vista; el correo enviado a ella se queda en el buzón.

**Sugerencias:** cuando una dirección de su propio dominio que no está en la lista recibe correo una y otra vez, PassKeel pregunta: *hello@… received 14 messages in the last 30 days. Show it separately?* (hello@… recibió 14 mensajes en los últimos 30 días. ¿Mostrarla por separado?). Elija **Add a view** (añadir una vista) o **Ignore** (ignorar).

Las vistas forman parte de los ajustes de la cuenta, así que llegan a sus otras computadoras junto con la cuenta.

## Cómo se ordena el correo

Un mensaje aparece en una vista cuando la dirección del alias figura en los encabezados que añadió el servidor que lo recibió (*Delivered-To*, *X-Original-To*), en **To** o **Cc**, o en la línea *Received* más reciente. Así también se encuentran el correo en CCO y el que llega a través de un grupo o una lista de distribución.

- Un mensaje enviado a dos alias aparece en ambas vistas. Es un solo mensaje, así que está leído o sin leer en las dos.
- Las listas de correo se ordenan solo por la dirección a la que entregó la lista.
- El correo que no menciona ningún alias se queda en **Inbox**.
- Para mover un mensaje a mano, use **Move to view** (mover a la vista) en la barra de herramientas o en el menú contextual de la lista, o arrástrelo hasta una vista. **Always put mail from this sender in…** (poner siempre el correo de este remitente en…) añade una regla para ese remitente, la primera de la lista.
- El panel de lectura muestra una barra en el correo ordenado: *Sent to support@… Replies go out from support@ with the Support signature.* (Enviado a support@… Las respuestas salen desde support@ con la firma de Support). **Not for Support?** (¿no es para Support?) lo mueve.

Las reglas también pueden usar las vistas: la condición **Sent to address** (enviado a la dirección) y la acción **Show in view** (mostrar en la vista). Consulte [Reglas](/docs/mails/rules-contacts#rules).

## Las respuestas salen desde el alias

- **Reply** (responder) en una vista envía desde la dirección de esa vista, con su nombre y su firma.
- Un **correo nuevo** escrito con una vista abierta empieza con la dirección de la vista en **From** (de).
- **From**, en la ventana de redacción, lista la dirección del buzón y todos sus alias.
- Cada vista tiene su propia carpeta **Sent** (enviados): el correo enviado desde su dirección. La carpeta **Sent** de la cuenta lo muestra todo.

Un alias sin firma propia envía sin firma.

## El correo que ya está en el buzón

No hay un paso aparte: al guardar las vistas, PassKeel ordena el correo que ya está allí.

- El correo guardado en esta computadora se ordena al instante.
- El correo más antiguo del servidor se encuentra con una búsqueda por cada alias, a través de la red de la cuenta. Solo se descargan los encabezados; el mensaje se descarga cuando lo abre.
- El progreso aparece en la parte superior de la vista (*Sorting existing mail… 1,240 of 3,906*, ordenando el correo existente…) y en el recuadro **Existing mail** (correo existente) de la pestaña, que termina con un resumen. **Check the sorting** (revisar el orden) lista los mensajes que no mencionaban claramente ningún alias, para que pueda ordenarlos a mano. **Sort again** (volver a ordenar) empieza de nuevo.

La ordenación se ejecuta en segundo plano, nunca impide leer y continúa después de que la computadora entre en suspensión o se quede sin conexión.

### Opcional: mover a carpetas del servidor

Si también quiere la separación en su teléfono y en el correo web, PassKeel puede mover una vez el correo ordenado a carpetas del servidor:

1. En **Existing mail**, elija **Also move them into folders on the server** (moverlos también a carpetas del servidor), revise los nombres de las carpetas y los recuentos que muestra PassKeel y elija **Move** (mover).
2. PassKeel crea las carpetas y mueve los mensajes, mostrando el progreso. Si se interrumpe, continúa más tarde; ningún mensaje se pierde ni se duplica.
3. **Undo the move** (deshacer el traslado) los devuelve a Inbox, durante 30 días. Las carpetas creadas por PassKeel se eliminan cuando quedan vacías.

Esto no mueve el correo nuevo. Para seguir haciéndolo con el correo nuevo, marque **Keep doing this for new mail** (seguir haciéndolo con el correo nuevo): si el servidor de correo admite las reglas de PassKeel, mueve el correo nuevo por sí mismo, también con PassKeel cerrado; si no, PassKeel lo mueve mientras está abierto.

Gmail tiene etiquetas, no carpetas: PassKeel añade las etiquetas en su lugar, como hace la función **Mover a** del propio Gmail.

## Las vistas no son privadas

Cualquiera que pueda abrir el buzón puede leer todo su correo, sea cual sea la vista que mire. Compartir una cuenta de correo comparte todas sus vistas. Para dar a un compañero solo support@, conviértalo en un buzón propio o en un grupo que entregue en su propia cuenta. Consulte [Correo en equipo](/docs/mails/team).

## Firmas

Cada cuenta de correo tiene una **Signature** (firma) en su pestaña **Writing** (redacción), que se añade al correo nuevo y a las respuestas enviadas desde la dirección del propio buzón. Cada alias tiene su propia firma en la pestaña **Addresses and views**. La firma sigue a la dirección de remitente desde la que envía.
