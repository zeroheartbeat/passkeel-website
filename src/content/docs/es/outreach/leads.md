---
title: 'Leads y Do not contact'
nav: 'Leads'
slug: outreach/leads
description: 'Importe leads en Outreach desde un archivo CSV, asigne las columnas, registre dónde los encontró, fíltrelos y expórtelos, y mantenga la lista Do not contact. Normas por país, consentimiento y copias de seguridad automáticas.'
keywords: 'prospección leads importar csv pegar columnas encontrado en origen campos personalizados etiquetas consentimiento no contactar baja rebote normas por país exportar eliminar copia de seguridad restaurar interacción outreach leads import csv paste columns found via source custom fields tags consent do not contact unsubscribe bounce country rules export delete backup restore engagement'
---

**Outreach › Leads** reúne a las personas a las que puede contactar. Los leads se quedan en sus computadoras, cifrados. Cada plan guarda un número de leads (10.000 en Pro, 50.000 en Team, 200.000 en Scale); la lista muestra «*n* of *max* leads» (*n* de *máx.* leads).

![La pestaña Leads de Outreach con la lista de leads, su empresa, país, estado, dónde se encontraron y su última actividad, con los filtros encima.](../../../../assets/shots/app/outreach-leads.webp)

## Importar leads

**Import leads** (importar leads) tiene tres pasos: **File** (archivo), **Columns** (columnas) e **Import** (importar).

1. **File.** **Choose a CSV file** (elegir un archivo CSV), o pegue las filas en el cuadro, con una primera línea de nombres de columna.
2. **Columns.** **Match the columns** (asignar las columnas): cada columna de su archivo pasa a ser un campo del lead (Email, First name, Last name, Company, Role, Website, City, Country, Tags; correo, nombre, apellidos, empresa, cargo, sitio web, ciudad, país, etiquetas), un **Custom field** (campo personalizado) o **Don’t import** (no importar). La columna con la dirección de correo es obligatoria. Después:
   - **Found via: where did you find these leads?** (encontrado en: ¿dónde encontró estos leads?) **Company website** (sitio web de la empresa), **Event** (evento), **Referral** (recomendación), **Existing customer** (cliente existente) o **Business directory** (directorio de empresas), con un detalle como el evento concreto. «It goes into the first line of every email’s footer, and EU and UK leads without it can’t be emailed.» (figura en la primera línea del pie de cada correo, y a los leads de la UE y del Reino Unido que no lo tengan no se les puede escribir).
   - **Source for these leads** (origen de estos leads): sus propias palabras, por ejemplo el producto en el que se registraron, para filtrar después.
3. **Import.** **What will happen** (qué ocurrirá) enumera los leads nuevos, los que se actualizarán (ya están en su lista; se añaden los datos nuevos), las direcciones que están en Do not contact (se importan como no contactar), las direcciones que no pueden recibir correo (se excluyen) y los leads que superen el límite de su plan. Elija **Import *n* leads** (importar *n* leads).

La sintaxis de las direcciones se comprueba de inmediato; sus servidores de correo se comprueban a través de la red de un remitente verificado en cuanto tenga uno.

También puede añadir un solo lead con **Add lead** (añadir lead), o añadir personas por su dirección mientras [crea una campaña](/docs/outreach/campaigns#who).

## Datos del lead

Haga clic en un lead para ver y cambiar sus datos: **Email**, **First name**, **Last name**, **Company**, **Role**, **Website**, **City**, **Country**, **Tags**, **Source** (origen), **Found via**, sus **Custom fields**, **Consent** (consentimiento: **None**, **Given** o **Existing customer**, ninguno, dado o cliente existente, con cómo y cuándo se dio) y **Type** (tipo: **Business** o **Personal**, profesional o personal, deducido de la dirección; indique Personal cuando lo sepa). **History** (historial) muestra lo ocurrido: importado, enviado por una campaña, respondió, se dio de baja, rebotó, etiquetado.

Los campos completan el correo: **Insert field** (insertar campo) en una campaña añade el nombre, la empresa, el cargo, la ciudad, etc. del lead.

## Encontrar y ordenar leads

- **Search leads** (buscar leads) para encontrar uno rápidamente.
- Filtros: **All** (todos), **Active in last 90 days** (activos en los últimos 90 días), **Replied** (respondieron), **Clicked** (hicieron clic), **No response** (sin respuesta), **Bounced** (rebotados), **Unsubscribed** (dados de baja). Activo significa una respuesta u otro correo suyo, o una visita desde un enlace etiquetado.
- **Filter by source** (filtrar por origen).
- Seleccione leads para **Set source** (definir origen), **Export** (exportar), **Add to do not contact** (añadir a no contactar) o **Delete** (eliminar). Al eliminar también puede elegir **Also never contact these addresses again** (no volver a contactar nunca estas direcciones).

## Do not contact <span id="do-not-contact"></span>

«Nobody on this list is ever emailed, by any campaign or mail account in this workspace. Nothing overrides it.» (nadie de esta lista recibe nunca un correo de ninguna campaña ni cuenta de correo de este espacio de trabajo; nada lo anula). Las personas se añaden solas cuando hacen clic en el enlace de baja, piden en una respuesta que las quiten o su dirección rebota de forma definitiva. **Add addresses** (añadir direcciones) añade direcciones o dominios enteros (`company.com` cubre todas sus direcciones).

**Remove** (quitar) saca una entrada de la lista después de que usted indique el motivo («For example: they asked us in writing to get in touch again.», por ejemplo: nos pidieron por escrito que volviéramos a contactarles); se registran su nombre y el motivo.

## Quién queda excluido automáticamente <span id="who-is-left-out-automatically"></span>

Cuando elige a quién escribir en una campaña, PassKeel excluye a los leads a los que no puede escribir y muestra el motivo en **Left out automatically** (excluidos automáticamente):

- están en la lista Do not contact,
- están en un país cuyas normas exigen consentimiento previo (por ejemplo, Alemania, Austria y Canadá), salvo que usted haya registrado el consentimiento,
- son direcciones personales en países que exigen consentimiento para ellas (la UE y el Reino Unido, por ejemplo),
- están en la UE o el Reino Unido sin **Found via**,
- recibieron un correo en los últimos 90 días,
- están activos en otra campaña,
- rebotaron antes,
- ya contestaron: respondieron, interesados, ahora no o persona equivocada.

«Nobody can be forced back in; recording consent on a lead is the only way.» (no se puede forzar la inclusión de nadie; registrar el consentimiento en un lead es la única vía). Los valores predeterminados por país están en **Settings › Outreach › Country rules** (ajustes › Outreach › normas por país): puede hacer una norma más estricta; para relajarla, se le pide confirmación y queda registrado.

## Copias de seguridad

PassKeel guarda copias de sus datos de Outreach en esta computadora: una al día y una antes de cada importación. **Settings › Outreach › Backup** (copia de seguridad) las muestra. **Export backup** (exportar copia) guarda un solo archivo con todos sus leads, campañas, envíos y la lista Do not contact, sellado con una contraseña que usted elige (al menos 8 caracteres; PassKeel no puede recuperarla). **Restore backup** (restaurar copia) sustituye los datos actuales por una copia de seguridad, después de guardar una copia de ellos.
