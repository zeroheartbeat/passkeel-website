---
title: 'Cómo mantener ligera la sincronización de perfiles: datos sin conexión, límites y «Don''t sync»'
description: 'Por qué algunos perfiles superan el límite de sincronización, qué omite ya PassKeel y cómo elegir qué sitios guardan sus datos sin conexión en una computadora.'
date: 2026-12-06
tags: ['sincronización', 'guías']
---

Si lleva sus perfiles entre [la computadora de la oficina y la de casa](/blog/office-and-home-profiles-everywhere), el tamaño de la sincronización importa. Los perfiles pequeños se suben en segundos al cerrarlos y se descargan rápido en el otro extremo. Un perfil que ha crecido sin que se note hasta cientos de megabytes tarda más, consume más almacenamiento de su plan y, a partir de cierto punto, no se sube en absoluto.

Este artículo explica de dónde sale ese tamaño, qué deja fuera PassKeel por su cuenta y qué puede elegir sitio por sitio cuando un perfil supera el límite de su plan.

## De dónde salen los megabytes

Las cookies y los inicios de sesión ocupan muy poco. Lo que suele hacer grande un perfil son los **datos sin conexión**: algunas aplicaciones web guardan grandes bases de datos y cachés en el navegador para funcionar sin conexión y cargar más rápido. Una aplicación web de mensajería o de correo puede acumular cientos de megabytes en un solo perfil.

Esos datos son útiles en la computadora que los tiene, pero no son lo que hace que un perfil sea *suyo*. Si faltan en otra computadora, el sitio vuelve a descargar lo que necesita. Su sesión iniciada, en cambio, vive en las cookies y en el almacenamiento local, que siempre se sincronizan.

## Lo que PassKeel ya deja fuera

De forma predeterminada, la sincronización omite las cachés del navegador, los informes de fallos y archivos temporales similares, además del almacenamiento sin conexión de unas cuantas aplicaciones web grandes: Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive y Docs, Figma y Discord. Sus cookies y su almacenamiento local se siguen sincronizando, así que su sesión sigue iniciada; solo las grandes bases de datos sin conexión se quedan en cada computadora.

Además, las subidas son incrementales: tras la primera subida de un perfil, solo se envían las partes que han cambiado.

## El límite por perfil

Cada perfil sincronizado tiene un límite de tamaño que fija su plan: 200 MB en Solo, 500 MB en Pro y superiores (Free no tiene sincronización) (consulte [planes y límites](/docs/account/plans) para ver la tabla actual, incluido el almacenamiento total). Si un perfil lo supera por poco, primero se dejan fuera los datos opcionales del navegador. Si aun así lo supera, no se sube nada y el estado del perfil pasa a **Sync problem**.

## Elegir qué no sincronizar

Desde la versión 2.1.3, cuando un perfil supera el límite, PassKeel le explica el motivo con palabras. El cuadro de diálogo **Sync…** del perfil indica cuánto ocupa el perfil, cuánto permite su plan y «Nothing was uploaded» (no se ha subido nada), y después enumera, de mayor a menor, cada sitio con datos sin conexión en el perfil y cuánto necesita dejar fuera. Cuando procede, también indica el plan en el que cabría el perfil. Si el cuadro de diálogo está cerrado, un aviso ofrece **Choose…** para abrirlo.

Junto a cada sitio hay un botón **Don't sync**. La aplicación explica la contrapartida: «A site's offline data you don't sync stays only on this computer; on other computers the site may need to download it again. Its cookies and logins still sync.» (los datos sin conexión de un sitio que no sincroniza se quedan solo en esta computadora; en las demás, el sitio puede tener que volver a descargarlos; sus cookies e inicios de sesión se siguen sincronizando). Elíjalo para el sitio más grande que no necesite sin conexión en todas partes, y PassKeel vuelve a sincronizar el perfil de inmediato. Repita hasta que quepa.

La elección pertenece a ese perfil y viaja con él, así que todas sus computadoras dejan fuera el mismo sitio. Y es reversible: la lista **Offline data not synced** del cuadro de diálogo muestra todos los sitios excluidos, incluidos los predeterminados (marcados como **Not synced by default**), cada uno con **Sync again**. Si volver a sincronizar un sitio hiciera que el perfil superara de nuevo su límite, PassKeel se lo advierte antes.

Algunas carpetas no se pueden asociar a un sitio. Aparecen por el nombre de la carpeta, sin botón; para hacer sitio, borre los datos de ese sitio en el navegador.

## Otras formas de mantener los perfiles ligeros

- **Borre los datos de un sitio** en el navegador cuando ya no necesite su copia sin conexión.
- **Deje un perfil pesado en una sola computadora** si solo lo usa allí: desactive **Sync this profile** en su cuadro de diálogo **Sync…** (estado **Only on this computer**). Sigue contando para el límite de perfiles de su plan.
- **Elimine las copias en la nube que no necesite** si se llena el almacenamiento de su espacio de trabajo: **Sync… > ⋯ > Delete from the cloud…** elimina la copia en la nube de un perfil y sus versiones, pero lo conserva en esta computadora.
- **Pase a un plan superior** si sus perfiles realmente necesitan más de 200 MB cada uno.

## Más información

[Cómo funciona la sincronización en la nube](/docs/sync/how-it-works) explica qué se sincroniza, los límites de los planes y las etiquetas de estado. Para la parte del cifrado, consulte [cómo funcionan la sincronización cifrada y el traspaso](/blog/encrypted-sync-and-hand-over).
