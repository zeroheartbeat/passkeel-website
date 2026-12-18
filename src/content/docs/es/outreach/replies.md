---
title: 'Ejecutar una campaña y contestar respuestas'
nav: 'Ejecución y respuestas'
slug: outreach/replies
description: 'Siga una campaña de Outreach en curso: sus cifras, el estado de cada lead, pausar y reanudar, las pausas automáticas, y leer, etiquetar y contestar respuestas dentro de Outreach.'
keywords: 'prospección campaña en curso contactados enviados hoy respuestas bajas rebotes clics visitas estado del lead pausar reanudar pausa automática responder contestar etiqueta interesado reunión ahora no persona equivocada notificación outreach running campaign contacted sent today replies unsubscribed bounces clicked visits lead status pause resume paused automatically reply answer label interested meeting booked not now wrong person waiting for your answer notification'
---

Abra una campaña desde **Outreach › Campaigns** para seguirla.

![Una campaña en curso: las cifras de contactados, enviados hoy, respuestas, bajas y rebotes, la línea del ritmo y la lista de leads con su estado y próximo correo.](../../../../assets/shots/app/outreach-campaign.webp)

## Las cifras

| Cifra | Significa |
|---|---|
| **Contacted** (contactados) | Leads a los que se ha escrito hasta ahora, «of *n* leads» (de *n* leads) |
| **Sent today** (enviados hoy) | Correos enviados hoy, con «*n* more today» (*n* más hoy) o «Done for today» (terminado por hoy) |
| **Replies** (respuestas) | Leads que respondieron, con la proporción sobre los contactados |
| **Unsubscribed** (dados de baja) | Añadidos a Do not contact |
| **Bounces** (rebotes) | Direcciones que rebotaron; la campaña «Pauses at 3%» (se pausa al 3 %) |
| **Clicked** (clics) | Con [enlaces etiquetados](/docs/outreach/campaigns#tag-links): leads que visitaron su sitio web desde un enlace, y las páginas que vieron |

La línea bajo las cifras repite el ritmo, por ejemplo «Mon to Fri, 9 to 17 in each lead’s time zone · up to 30 emails a day · stops when a lead replies» (de lunes a viernes, de 9 a 17 en la zona horaria de cada lead · hasta 30 correos al día · se detiene cuando un lead responde).

## Los leads

La lista muestra cada lead con **Country** (país), **Status** (estado) y **Next email** (próximo correo, en su hora, como «Today 10:12 their time», hoy a las 10:12 en su hora). Pestañas: **All** (todos), **Replied** (respondieron), **Needs attention** (requieren atención) y **Waiting for your answer** (esperando su respuesta).

| Estado | Significa |
|---|---|
| **Scheduled** (programado) | Recibirá el correo a la hora indicada |
| **Sending** (enviando) | Se está enviando ahora |
| **Waiting for reply** (esperando respuesta) | Ya se le escribió |
| **Replied, stopped** (respondió, detenido) | Respondió; no se le envía nada más |
| **Unsubscribed** (dado de baja) | Hizo clic en el enlace de baja o lo pidió en una respuesta |
| **Bounced** (rebotado) | La dirección no existe (o el buzón siguió lleno) |
| **Paused for this lead** (en pausa para este lead) | Usted lo detuvo para este lead |
| **Not sent** (no enviado) | El envío se interrumpió; no se reintenta solo |

Haga clic en un lead para ver el correo que recibió (**First email sent**, primer correo enviado) y, si respondió, la respuesta.

## Pausar, reanudar y pausas automáticas

**Pause** (pausar) detiene el envío: «Nothing more is sent until you resume it.» (no se envía nada más hasta que la reanude). **Resume** (reanudar) continúa donde se detuvo.

Una campaña también se pone en pausa sola, muestra **Paused automatically** (en pausa automática) con el motivo y se lo indica en el [centro de notificaciones](/docs/account/notifications):

- rebotó más del 3 % de los correos («Check the lead list for old or mistyped addresses, then resume», revise la lista de leads en busca de direcciones antiguas o mal escritas y luego reanude),
- más del 5 % de las personas se dio de baja,
- el proveedor de correo rechazó un envío por ir contra su política, o siguió pidiendo que se intentara más tarde,
- la cuenta remitente no puede iniciar sesión («Fix it in Mails, then resume», corríjalo en Mails y luego reanude),
- la comprobación de SPF, DKIM o DMARC del dominio empezó a fallar.

Reanudar después de rebotes o rechazos reduce a la mitad el límite diario de la cuenta durante una semana, «to win back the mail providers’ trust» (para recuperar la confianza de los proveedores de correo).

Una campaña terminada dice «Every lead in this campaign has been emailed.» (se ha escrito a todos los leads de esta campaña). Una campaña que ha enviado correos no se puede eliminar: se conserva para sus registros (a quién se escribió, cuándo, y quién respondió o se dio de baja).

## Respuestas

Cada respuesta vuelve al buzón del remitente en Mails, y Outreach también la muestra, en **Replies** dentro de la campaña y en la lista **Replies** (un recuento en **Outreach**, en el menú de la izquierda, indica cuántas son nuevas). Filtre por **New** (nuevas), **Waiting for your answer** o **All**.

![Una respuesta a una campaña abierta como conversación: el correo de la campaña, la respuesta del lead, un menú de etiquetas y un cuadro para escribir la contestación.](../../../../assets/shots/app/outreach-replies.webp)

Abra una respuesta para ver la **Conversation with** (conversación con) el lead: el correo de su campaña y su respuesta. Después:

- Escriba **Your answer** (su respuesta) y elija **Send answer** (enviar respuesta). Se envía «Sent from the same account, in the same conversation, like a reply in Mails.» (desde la misma cuenta, en la misma conversación, como una respuesta en Mails). **Include their message** (incluir su mensaje) lo cita. Una contestación es un correo personal, sin el pie de Outreach.
- **Label** (etiquete) la respuesta: **Interested** (interesado), **Not now** (ahora no) o **Wrong person** (persona equivocada). La etiqueta también aparece en el lead.
- **Open in Mails** (abrir en Mails) abre la misma conversación en Mails.

Cualquier respuesta detiene la campaña para ese lead. Una respuesta que pide que la quiten («unsubscribe», «remove me») añade la dirección a Do not contact.
