---
title: 'Remitentes y verificación'
nav: 'Remitentes'
slug: outreach/senders
description: 'Qué cuentas de correo pueden enviar campañas de Outreach, cómo elegir una en la lista From y confirmarla con un código de 6 dígitos, y los consejos de SPF, DKIM y DMARC que mejoran la entrega.'
keywords: 'prospección remitente dominio propio verificar verificación código confirmar que la dirección es suya buzón gratuito entrega límite diario outreach sender from own domain verify verification code confirm this address is yours free mailbox gmail outlook yahoo google spf dkim dmarc dns delivery tips daily limit'
---

Un **remitente** es una cuenta de correo de [Mails](/docs/mails) con su propio dominio. Cada correo de la campaña sale desde ella, por la red propia de la cuenta, y las respuestas llegan a su buzón. El nombre y la dirección del remitente figuran en cada correo.

## Añadir un remitente

Añada primero el buzón en Mails ([Añadir cuentas de correo](/docs/mails/accounts)), por ejemplo `alex@your-company.com`. Use un buzón al que la gente pueda responder y que usted lea.

Estas cuentas no pueden enviar campañas, y la lista From indica el motivo:

| Cuenta | Motivo |
|---|---|
| Buzones gratuitos como Gmail, Outlook.com o Yahoo | «It protects your accounts and the people you write to. Use a mailbox on your own domain.» (así se protegen sus cuentas y las personas a las que escribe; use un buzón de su propio dominio) |
| Cuentas con inicio de sesión de Google | Podrán enviar cuando Google haya aprobado PassKeel. Hasta entonces, añada la cuenta con una contraseña de aplicación para usarla ya. |
| Una cuenta de correo compartida con usted que esta computadora no puede abrir | Pida a quien la compartió que le permita abrirla. |

## Elegir el remitente

En una campaña nueva, el remitente es la fila **From** (de) del correo en el paso **Email**. Haga clic en ella para abrir la lista de sus cuentas de correo y escriba un nombre, una dirección o un dominio para acotarla («Type a name, address or domain»). Cada cuenta muestra su estado:

- **Verified** (verificada): lista para enviar.
- **Not verified yet** (aún sin verificar): elíjala y confirme un código (vea más abajo).
- **Can't send** (no puede enviar): uno de los motivos de arriba.

Una campaña nueva empieza con la dirección que confirmó más recientemente. Una vez iniciada la campaña, su remitente no se puede cambiar.

![La lista From abierta en una campaña nueva, con tres remitentes de dominio propio, uno verificado y otro aún sin verificar, y un cuadro de búsqueda.](../../../../assets/shots/app/outreach-sender-dropdown.webp)

## Confirmar que la dirección es suya

La primera vez que elige una dirección, PassKeel le pide **Confirm this address is yours** (confirme que esta dirección es suya):

1. Elija **Send code** (enviar código). PassKeel envía un código de 6 dígitos desde la dirección a sí misma. El código es válido durante 30 minutos.
2. PassKeel busca por sí solo el código en el buzón (bandeja de entrada, correo no deseado y enviados), así que normalmente no tiene que hacer nada: «Found the code in … — verified» (código encontrado en …: verificada). También puede escribirlo en **Code** (código) y elegir **Confirm** (confirmar).
3. La dirección muestra **Verified**.

Solo se pide una vez por dirección. Un código erróneo deja menos intentos («That code isn’t right. 2 tries left.», ese código no es correcto; quedan 2 intentos); tras demasiados intentos, o pasados 30 minutos, elija **Send a new code** (enviar un código nuevo).

## Consejos para mejorar la entrega

Con el remitente elegido, PassKeel comprueba una vez al día los registros **SPF**, **DKIM** y **DMARC** del dominio y muestra «*n* tips to improve delivery» (*n* consejos para mejorar la entrega) cuando algo está **Weak** (débil), **Failing** (falla) o **Missing** (falta). Conviene corregirlos, pero no son obligatorios:

| Registro | Qué hace |
|---|---|
| **SPF** | Indica qué servidores pueden enviar en nombre del dominio. Las páginas de ayuda de su proveedor de correo le dan el registro. |
| **DKIM** | Firma su correo. Actívelo en los ajustes de administración de su proveedor de correo. |
| **DMARC** | Indica a los proveedores de correo qué hacer con el correo que no supera SPF y DKIM. Un registro como `v=DMARC1; p=none` es un comienzo. |

Si las comprobaciones de un dominio empiezan a fallar mientras se ejecuta una campaña, la campaña se pone en pausa sola: «Fix the DNS records, then resume.» (corrija los registros DNS y luego reanude).

## Cuánto envía un remitente

Cada cuenta remitente envía de forma predeterminada hasta 30 correos al día; puede reducirlo por campaña en **Pace** (ritmo), en el paso **Start** (como máximo 50). Una cuenta nueva en PassKeel empieza con 10 al día y sube 5 por semana. Todas las campañas de un espacio de trabajo juntas envían hasta 200 al día. Los correos de las campañas cuentan para el propio límite de envío de la cuenta en Mails, y una campaña siempre deja margen para su correo habitual.
