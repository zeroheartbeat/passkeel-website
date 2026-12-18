---
title: 'Añadir cuentas de correo'
nav: 'Cuentas de correo'
slug: mails/accounts
description: 'Añada a PassKeel buzones de Gmail, Yahoo, iCloud, Zoho, Outlook.com, Microsoft 365 y de dominios propios, de uno en uno o muchos a la vez, envíe cada uno a través de su propio proxy y zona horaria, bloquéelo con su PIN y mantenga su configuración sincronizada en sus otras computadoras.'
keywords: 'correo correo electrónico buzón añadir cuenta añadir muchas importar csv lista ajustes predefinidos contraseña de aplicación dominio propio el mismo proxy que un perfil zona horaria sincronizar notificaciones límite del plan iniciar sesión con microsoft bloquear con pin ocultar grupos etiquetas estado límites de envío mail email mailbox add account add many import csv list imap smtp presets gmail app password yahoo icloud zoho fastmail gmx web.de custom domain proxy same proxy as a profile time zone sync push idle notifications plan limit sign in with microsoft outlook.com hotmail live microsoft 365 pin lock hide groups tags health sending limits'
---

Cada **mail account** (cuenta de correo) de [Mails](/docs/mails) funciona como un perfil: tiene su propio nombre, color, red y zona horaria, y puede bloquearla con su PIN u ocultarla.

## Añadir una cuenta

1. Abra **Mails** y elija **Add mail account** (añadir cuenta de correo).
2. Escriba la **e-mail address** (dirección de correo). PassKeel encuentra los servidores de correo por sí solo: tiene ajustes listos para Gmail, Yahoo, iCloud, Zoho y otros proveedores conocidos, y busca la configuración de los demás dominios.
3. Escriba la **password** (contraseña). La mayoría de los proveedores piden aquí una **app password** (contraseña de aplicación, vea más abajo), no la contraseña con la que inicia sesión en su sitio web. Las cuentas de Outlook.com y Microsoft 365 no piden contraseña; consulte [Iniciar sesión con Microsoft](#sign-in-with-microsoft).
4. Para usar un proxy o la red de un perfil, abra **More options** (más opciones) y elija la **network** (red) y la **time zone** (zona horaria, vea más abajo). Después, añada la cuenta.

PassKeel inicia sesión antes de guardar nada. Si el proveedor lo rechaza, el mensaje dice por qué y no se guarda nada.

### Contraseñas de aplicación

Gmail, Yahoo, AOL, iCloud, Zoho, Fastmail, GMX y otros no aceptan su contraseña normal desde una aplicación de correo. Cree una contraseña de aplicación en los ajustes de seguridad del proveedor y péguela en PassKeel:

| Proveedor | Dónde |
|---|---|
| Gmail | Cuenta de Google › Seguridad › Verificación en dos pasos › Contraseñas de aplicaciones (la verificación en dos pasos debe estar activada) |
| Yahoo, AOL | Seguridad de la cuenta › Generar contraseña de aplicación |
| iCloud | appleid.apple.com › Inicio de sesión y seguridad › Contraseñas específicas de apps |
| Zoho, Fastmail | Ajustes de seguridad › Contraseñas de aplicación |
| GMX, WEB.DE | Configuración › POP3/IMAP: permitir el acceso; use su contraseña o una contraseña de aplicación |

### Iniciar sesión con Microsoft <span id="sign-in-with-microsoft"></span>

**Outlook.com y Microsoft 365** no permiten iniciar sesión con contraseña en las aplicaciones de correo. Para ellos, PassKeel inicia sesión en la propia página de Microsoft, y no se guarda ninguna contraseña en PassKeel.

- **Dirección de Outlook.com, Hotmail o Live:** se elige automáticamente iniciar sesión con Microsoft.
- **Dirección en un dominio propio** en Microsoft 365: active **Sign in with Microsoft (Outlook.com, Microsoft 365)** (iniciar sesión con Microsoft).

1. Elija la red y la zona horaria y luego añada la cuenta.
2. La página de inicio de sesión de Microsoft se abre en un navegador, en la red de la cuenta. Inicie sesión allí.

Qué navegador se abre:

- **The same proxy as a profile** (el mismo proxy que un perfil): ese perfil.
- **A proxy** (un proxy): un perfil que use el mismo proxy. Si ningún perfil lo usa, PassKeel se lo indica. Asigne el mismo proxy a un perfil, o elija **The same proxy as a profile** en la pestaña **Network** (red) de la cuenta.
- **Direct** (directa): su navegador habitual.

Después de iniciar sesión, el correo funciona. Los ajustes de la cuenta muestran **Signed in with Microsoft** (sesión iniciada con Microsoft) y un botón para volver a iniciar sesión por si alguna vez lo necesita. Algunas organizaciones de Microsoft 365 desactivan las aplicaciones de correo (IMAP); en ese caso, PassKeel lo indica.

### Otros servidores

Para un proveedor que PassKeel no conoce, abra **Server settings** (configuración del servidor) y escriba el host, el puerto y la seguridad (SSL/TLS o STARTTLS) de IMAP y SMTP. Las páginas de ayuda de su proveedor los indican. Las conexiones sin cifrar solo se permiten hacia esta computadora (por ejemplo, Proton Mail Bridge).

## Añadir muchas cuentas a la vez

Elija **Add many** (añadir muchas), junto a **Add mail account**:

1. Pegue una cuenta por línea: **dirección, contraseña** y, si quiere, un **nombre** y un **proxy**. O elija **Open a CSV or text file** (abrir un archivo CSV o de texto).
2. PassKeel revisa las líneas y muestra cuántas cuentas están listas y qué líneas ha omitido, y por qué (sin dirección de correo, sin contraseña, ya existe).
3. Elija **Add** (añadir). Cada cuenta se añade por turno y muestra **Added** (añadida) o qué salió mal. **Stop** (detener) deja de añadir; **Try the others again** (volver a intentar las demás) reintenta las que no funcionaron.

PassKeel encuentra los servidores de correo de cada cuenta, como arriba. Las cuentas sin proxy se conectan directamente desde esta computadora. Las cuentas de Microsoft necesitan iniciar sesión con Microsoft, así que añádalas de una en una. Para un proveedor cuyos servidores PassKeel no conoce, añada la cuenta por separado, donde puede introducirlos.

## Red y zona horaria <span id="network-and-time-zone"></span>

Igual que un perfil, cada cuenta de correo puede parecer que está en otro lugar. En la pestaña **Network** (red) de la cuenta:

- **Connect through** (conectar a través de): **Direct (this computer's connection)** (directa: la conexión de esta computadora), **A proxy** (un proxy de su biblioteca de proxies) o **The same proxy as a profile** (el mismo proxy que un perfil). Todas las conexiones de la cuenta van por esa vía: leer, enviar, encontrar los servidores, iniciar sesión con Microsoft y las imágenes de los mensajes. Si el proxy falla, PassKeel no recurre a su propia conexión; la cuenta espera y dice por qué.
- **Check this account's IP** (comprobar la IP de esta cuenta) muestra la dirección y la ubicación que ve el servidor de correo.
- **Time zone for sent mail** (zona horaria del correo enviado): la hora que aparece en la línea *Date* del correo que envía. Hágala coincidir con la ubicación del proxy.

PassKeel no añade su propio nombre al correo que envía y se presenta ante el servidor de correo con un nombre neutro en lugar del nombre de su computadora.

Un proxy que usa una cuenta de correo no se puede eliminar de la biblioteca de proxies; PassKeel indica qué cuentas lo usan.

## Sincronización y privacidad

En la pestaña **Sync and privacy** (sincronización y privacidad) de una cuenta:

| Ajuste | Qué hace |
|---|---|
| **Get new mail right away** (recibir el correo nuevo al instante) | Mantiene una conexión abierta para que el correo nuevo aparezca en segundos, si el servidor lo permite. Activado de forma predeterminada. |
| **Check for new mail every** (buscar correo nuevo cada) | Con qué frecuencia PassKeel revisa las demás carpetas, y la bandeja de entrada cuando el servidor no permite lo anterior. |
| **Keep mail on this computer for** (conservar el correo en esta computadora durante) | Cuánto correo reciente se guarda sin conexión (de 30 días a todo). El correo más antiguo se queda en el servidor. |
| **Remote images** (imágenes remotas) | **Ask first** (preguntar antes, recomendado) o **Always show** (mostrar siempre), y los remitentes cuyas imágenes se muestran siempre. |
| **Read receipts** (confirmaciones de lectura) | **Ask me** (preguntarme, recomendado), **Never send** (no enviar nunca) o **Always send** (enviar siempre). Consulte [Confirmaciones de lectura](/docs/mails/reading-writing#read-receipts). |
| **Blocked senders** (remitentes bloqueados) | Direcciones o dominios cuyo correo nuevo va a Junk (correo no deseado). Consulte [Remitentes bloqueados](/docs/mails/rules-contacts#blocked-senders). |
| **Mark messages as read when opened** (marcar los mensajes como leídos al abrirlos) | Activado de forma predeterminada. |
| **Notify me about** (avisarme de) | **All new mail** (todo el correo nuevo), **Only from people I write to** (solo de las personas a las que escribo) o **Nothing** (nada), con horas de silencio. |
| **Only on this computer** («Solo en esta computadora») | No sincronizar esta cuenta, ni su contraseña, con sus otras computadoras. |

## Bloquear y ocultar <span id="lock-and-hide"></span>

En los ajustes de la cuenta, **Lock with PIN** (bloquear con PIN) bloquea una cuenta de correo con el PIN de su cuenta, igual que en los [perfiles](/docs/profiles/protection). Una cuenta bloqueada muestra **This mail account is locked** (esta cuenta de correo está bloqueada) hasta que introduzca el PIN, y hasta entonces su correo no se incluye en **All inboxes** (todas las bandejas de entrada) ni en **Sign-in codes** (códigos de inicio de sesión). Después de un PIN correcto, PassKeel no vuelve a pedirlo durante 5 minutos.

**Hide this mail account** (ocultar esta cuenta de correo) la oculta igual que se oculta un [perfil oculto](/docs/profiles/protection), hasta que se introduzca su PIN.

## Organizar muchas cuentas

- Pestaña **Organize** (organizar): asigne a una cuenta un **grupo** (los mismos grupos que sus perfiles) y **etiquetas**. Una cuenta que usa el proxy de un perfil también está en el grupo de ese perfil y lleva sus etiquetas, salvo que le asigne los suyos propios.
- **Groups and tags** (grupos y etiquetas) en la barra lateral de Mails: cada grupo y cada etiqueta abre un «All inboxes» solo con esas cuentas.
- **Vistas guardadas:** el **+** de la barra lateral, o **Save this view…** (guardar esta vista) en el menú de la lista, guarda una lista sobre las cuentas, los grupos o las etiquetas que elija (con carpeta, no leídos, marcados, adjuntos, remitente, destinatario y palabras). Las vistas guardadas se conservan en esta computadora.
- **Account health** (estado de las cuentas) enumera las cuentas que necesitan atención (un inicio de sesión rechazado, correo que no se pudo enviar, una cuenta cerca de su límite de envío) con **Open settings** (abrir ajustes) y **Check all now** (comprobar todas ahora).
- **Remind me if I haven't opened it in…** (recordarme si no la he abierto en…, pestaña Organize): algunos proveedores cierran las cuentas que nadie abre. PassKeel se lo recuerda con una notificación de Windows, y **Open now** (abrir ahora) abre la cuenta y su perfil.
- **Direcciones con «+» y alias:** dé a cada sitio su propia dirección (`nombre+tienda@…`) cuando el proveedor las entregue; **Show its mail** (mostrar su correo) lista el correo que llegó a ella.

La paleta de comandos (<kbd>Ctrl</kbd>+<kbd>K</kbd>) también encuentra cuentas de correo, carpetas, vistas guardadas y comandos de Mails.

## En sus otras computadoras

Mientras tenga la sesión iniciada en PassKeel, los ajustes de cada cuenta de correo se sincronizan con sus otras computadoras, cifrados en esta computadora con la clave de su cuenta, igual que los perfiles. Eso incluye la contraseña de inicio de sesión (o el inicio de sesión con Microsoft) y el proxy de la cuenta, de modo que la cuenta funciona allí de inmediato. El correo en sí no se sincroniza a través de PassKeel: cada computadora lo lee del servidor de correo.

Al quitar una cuenta de correo, se quita también de sus otras computadoras y se borra la copia de su correo en esta computadora. El correo del servidor no se toca.

## Límites de los planes

Las cuentas de correo se cuentan aparte de los perfiles: Free 2, Solo 10, Pro 50, Team 200, Scale 1000. **Account › Plan and billing** (cuenta › plan y facturación) muestra cuántas usa.

## Límites de envío <span id="sending-limits"></span>

Mails es para buzones que usted tiene derecho a usar, y no hay combinación de correspondencia (mail merge). Para evitar que se use para correo masivo, cada cuenta de correo puede enviar:

| Límite | |
|---|---|
| Mensajes por hora | 200 |
| Destinatarios por mensaje | 100 |
| Destinatarios en 24 horas | 500 (100 en Free) |

Los límites cuentan en todas sus computadoras y entre todas las personas con las que se comparte una cuenta de correo. Cuando alcanza uno, PassKeel le indica cuándo puede volver a enviar. Su proveedor de correo también tiene sus propios límites. Consulte la [política de uso aceptable](/aup).
