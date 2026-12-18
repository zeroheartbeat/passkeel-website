---
title: 'Outreach'
nav: 'Resumen de Outreach'
slug: outreach
description: 'Outreach envía correos en frío personales y envíos a varios leads desde sus cuentas de correo de dominio propio, a un ritmo constante en el horario laboral de cada lead, y se detiene con quien responda o se dé de baja. Pro, Team y Scale.'
keywords: 'prospección correo en frío campaña envío leads remitente dominio propio plan pro team scale qué es outreach límites ritmo respuesta baja no contactar outreach cold email campaign broadcast leads sender own domain plan pro team scale what is outreach limits pacing reply unsubscribe do not contact'
---

**Outreach** (<kbd>Ctrl</kbd>+<kbd>7</kbd>, en el menú de la izquierda, en **Workspace**) escribe a las personas que usted elija, con un correo personal para cada una, desde sus propias cuentas de correo. Usted escribe el correo una sola vez, como en una aplicación de correo; PassKeel completa los datos de cada lead, envía a un ritmo constante en su horario laboral y se detiene con quien responda o se dé de baja. Las respuestas vuelven a Outreach, donde las lee y las contesta.

Outreach envía a través de las cuentas de correo que tiene en [Mails](/docs/mails), por la red propia de cada cuenta, desde su computadora. Los servidores de PassKeel no envían los correos de sus campañas.

![La pantalla Outreach con la lista de tres campañas, con su estado, remitente, progreso, respuestas y próximo correo.](../../../../assets/shots/app/outreach-campaigns.webp)

## Las tres pestañas

| Pestaña | Para qué sirve |
|---|---|
| **Campaigns** (campañas) | Un correo personal a cada lead que elija. Cada campaña muestra su **Status** (estado: Draft, Scheduled, Running, Paused, Paused automatically, Finished; borrador, programada, en curso, en pausa, en pausa automática, terminada), **Sender** (remitente), **Progress** (progreso), **Replies** (respuestas) y **Next email** (próximo correo). **New campaign** (nueva campaña) crea una. |
| **Broadcasts** (envíos) | Un mensaje a muchos leads que elige por reglas o etiquetas, enviado al ritmo de una campaña. «Everyone gets their own email, never a list of addresses.» (cada persona recibe su propio correo, nunca una lista de direcciones). **New broadcast** (nuevo envío) crea uno. |
| **Leads** | Las personas a las que puede contactar, y la lista **Do not contact** (no contactar). **Import leads** (importar leads) los trae desde un archivo CSV. |

## Antes de su primera campaña

1. **Un remitente de su propio dominio.** Añada la cuenta de correo en Mails (por ejemplo, `alex@your-company.com`). Los buzones gratuitos como Gmail, Outlook.com o Yahoo no pueden enviar campañas. Consulte [Remitentes](/docs/outreach/senders).
2. **Leads.** Impórtelos, o añada personas por su dirección mientras crea la campaña. Consulte [Leads y Do not contact](/docs/outreach/leads).
3. **El nombre y la dirección postal de su empresa.** Figuran en el pie de cada correo, como exige la ley. PassKeel se los pide una sola vez, en el último paso de su primera campaña; puede cambiarlos más tarde en **Settings › Outreach** (ajustes › Outreach).

Después, siga [Crear una campaña](/docs/outreach/campaigns): **Who**, **Email**, **Start** (a quién, correo, inicio).

## Planes

Outreach forma parte de **Pro**, **Team** y **Scale**. Los planes solo se diferencian en cuántos leads puede guardar: **10.000** en Pro, **50.000** en Team y **200.000** en Scale. Los límites de envío de abajo son los mismos en todos los planes. En Pro, los correos de las campañas llevan una breve línea «Sent with PassKeel» (enviado con PassKeel) bajo el pie; en Team y Scale puede quitarla en **Settings › Outreach**. En Free y Solo, Outreach explica lo que hace y ofrece **See plans** (ver planes). Consulte [Planes y límites](/docs/account/plans).

## Límites de envío <span id="sending-limits"></span>

| Límite | Valor |
|---|---|
| Correos al día por cuenta remitente | 30 de forma predeterminada, como máximo 50 (solo puede reducirlo) |
| Una cuenta de correo nueva en PassKeel | Empieza con 10 al día y sube 5 por semana, durante sus primeros 30 días |
| Todas las campañas y envíos de un espacio de trabajo | Hasta 200 al día (puede reducirlo en **Settings › Outreach**) |
| Tiempo entre dos correos | Entre 2 y 7 minutos, al azar |
| Cuándo | Días y horas laborables en la zona horaria de cada lead |
| Rebotes | La campaña se pone en pausa sola por encima del 3 % |
| Bajas | La campaña se pone en pausa sola por encima del 5 % |

Los correos de las campañas también cuentan para el propio [límite de envío en Mails](/docs/mails/accounts#sending-limits) de la cuenta remitente, y una campaña siempre deja margen para su correo habitual.

## Integrado en cada correo

- Un enlace **Unsubscribe** (darse de baja) y un encabezado para darse de baja con un clic.
- El nombre y la dirección postal de su empresa, y «Privacy and link analytics · Unsubscribe» (privacidad y analítica de enlaces · darse de baja). La página de privacidad explica a cada persona por qué recibió el correo.
- Sin imágenes de seguimiento y sin confirmaciones de lectura, nunca. Las respuestas son la medida. Etiquetar los enlaces para ver las visitas al sitio web es opcional (consulte [Etiquetar enlaces](/docs/outreach/campaigns#tag-links)).

Quien se da de baja, pide en una respuesta que lo quiten o tiene una dirección que rebota pasa a **Do not contact**, y nada anula esa lista.

## A quién puede escribir

Outreach está pensado para contactos profesionales a los que puede escribir legalmente, en su dirección de trabajo. PassKeel excluye por sí solo a los leads de países que exigen consentimiento previo, salvo que usted lo haya registrado, las direcciones personales cuando la ley pide consentimiento, a cualquiera que haya recibido un correo en los últimos 90 días y a cualquiera que ya esté en otra campaña activa. No se permiten listas de consumidores compradas ni direcciones personales extraídas de la web: consulte la [política de uso aceptable](/aup).

## Dónde se ejecuta Outreach

Una campaña envía desde la computadora en la que la inició, mientras PassKeel está abierto en ella. Si PassKeel está cerrado, el envío se pausa y se reanuda donde lo dejó. Sus otras computadoras muestran el progreso de la campaña («Sends from *Office PC*. This computer shows its progress.», envía desde *Office PC*; esta computadora muestra su progreso). Para que el envío continúe, active **Start PassKeel when Windows starts** (iniciar PassKeel al iniciar Windows) en el paso **Start** de la campaña.
