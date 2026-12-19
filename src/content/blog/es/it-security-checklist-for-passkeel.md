---
title: 'Una lista de seguridad para TI: qué guarda PassKeel, dónde y cómo protegerlo'
description: 'Para responsables de TI y seguridad: dónde guarda PassKeel los datos de los perfiles, qué se cifra y quién, PIN, cierre de sesión, registros y telemetría.'
date: 2026-12-19
tags: ['security', 'teams', 'guides']
---

Alguien de su equipo quiere usar PassKeel para cuentas de clientes, tiendas en marketplaces o cuentas de publicidad. Antes de aceptar, usted tiene preguntas razonables. ¿Dónde están los datos? ¿Qué sale de la computadora? ¿Quién podría leerlos? ¿Qué pasa si se pierde un portátil o alguien deja la empresa?

Este artículo es para administradores de TI, responsables de seguridad y esa persona de una empresa pequeña que acaba haciendo las dos cosas. Es una lista para una tarde, fiel a lo que PassKeel hace de verdad y a lo que no hace.

## 1. Sepa dónde están los datos en cada computadora

Todo lo que PassKeel guarda en una computadora está en una sola carpeta: `%LOCALAPPDATA%\PassKeel`. Incluye la base de datos de perfiles, los datos de navegación de cada perfil, las versiones del navegador instaladas, los registros y los ajustes. **Settings > Data and storage** (ajustes > datos y almacenamiento) muestra **Data folder**, **Profiles folder** y **Logs folder**, cada una con **Show folder**, así que no hay que adivinar.

Como está en los datos de aplicación locales del usuario de Windows, pertenece a esa cuenta de Windows.

**Compruebe:** en cada portátil, la carpeta está en un disco cifrado. PassKeel protege sus propios secretos (siguiente punto), pero no es un cifrado de disco completo.

## 2. Entienda qué se cifra y quién lo cifra

Hay tres capas, y conviene distinguirlas.

- **Secretos en la computadora.** Las claves de almacenamiento, contraseñas de proxy, claves de API y tokens se cifran con la protección de datos de Windows, ligada a la cuenta de Windows.
- **Perfiles bloqueados con PIN.** Cuando un perfil tiene activado **Lock with PIN** (bloquear con PIN), sus cookies y credenciales guardadas se cifran, de modo que una copia de los archivos del perfil no sirve sin el PIN. Al abrirlo, pide el PIN en cada computadora.
- **Perfiles sincronizados.** Cada perfil se cifra en la computadora antes de subirlo, con AES-256-GCM, y se envía por TLS. Los servidores solo guardan el resultado cifrado. Los datos se almacenan en la UE (Alemania, AWS Fráncfort).

**La contrapartida, dicha claramente.** Para que una contraseña olvidada se pueda restablecer por correo sin perder todos los perfiles, PassKeel guarda una copia de recuperación sellada de la clave de la cuenta. La clave que la abre se guarda aparte de la base de datos y de sus copias de seguridad, y solo se usa para restablecer contraseñas. Esto significa que **PassKeel podría técnicamente descifrar los perfiles sincronizados**: la sincronización no está cifrada de extremo a extremo frente a nosotros. Si un perfil nunca debe salir de la computadora, abra su diálogo **Sync…** y desactive **Sync this profile**. Su estado pasa a **Only on this computer** («Solo en esta computadora») y nunca llega a nuestros servidores. La explicación completa está en [Cómo funciona la sincronización en la nube](/es/docs/sync/how-it-works#how-its-encrypted).

**Compruebe:** decida qué perfiles pueden sincronizarse y cuáles deben quedarse **Only on this computer**, y déjelo por escrito.

## 3. Proteja las cuentas, no solo las computadoras

Cada persona inicia sesión en PassKeel con su propia cuenta. Incluya esto en la incorporación:

- **Inicio de sesión en dos pasos.** En **Account**, **Two-step sign-in** añade un código de 6 dígitos de una aplicación de autenticación al iniciar sesión en una computadora nueva. La documentación lo describe como la protección más eficaz para una cuenta, sobre todo para los owners y admins de un equipo. PassKeel muestra una sola vez 10 códigos de recuperación; pida que se guarden en el gestor de contraseñas de la empresa.
- **Sesiones.** Las sesiones duran 30 días. **Account > Computers** lista cada computadora con la sesión iniciada, con el sistema, la gráfica y cuándo se vio por última vez. **Sign out** junto a una de ellas «ends its sessions and releases the profiles it has open» (cierra sus sesiones y libera los perfiles que tiene abiertos).
- **Cambios de contraseña.** Al cambiar la contraseña, se puede marcar **Sign out all other computers** si alguien más podría conocer la anterior.

**Compruebe:** todos los owners y admins tienen activado el inicio de sesión en dos pasos. Nadie comparte una cuenta de PassKeel; dé a cada persona la suya y comparta perfiles en su lugar.

Cada paso está en [Seguridad de la cuenta](/es/docs/account/security).

## 4. Bloquee los perfiles que pueden causar daño

El PIN de la cuenta es un PIN de 6 dígitos por cuenta. Se comprueba en la computadora y nunca se envía a los servidores de PassKeel. En la pestaña **Security** de un perfil hay tres protecciones:

- **Lock with PIN** para cuentas de pago, de administración y de clientes con dinero en juego. Tras un PIN correcto, PassKeel no lo vuelve a pedir durante 5 minutos. Ese margen termina antes cuando Windows se bloquea, al cerrar sesión, al cerrar la ventana de PassKeel o con **Hide hidden profiles now**.
- **Hide** (ocultar) saca un perfil de la lista, la búsqueda y la API hasta que alguien muestre los perfiles ocultos con el PIN. Ocultar no es cifrar; úselo junto con el bloqueo.
- **Close when idle** cierra un perfil sin uso tras 5 a 60 minutos (o un tiempo personalizado), lo que vuelve a bloquear un perfil bloqueado con PIN.

**Compruebe:** los perfiles sensibles están bloqueados, y Windows se bloquea solo tras poco tiempo de inactividad, lo que termina el margen del PIN. Más en [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection).

## 5. Computadoras compartidas y prestadas

Cuando alguien cierra sesión, sus perfiles se quedan en la computadora, pero ocultos; quien inicie sesión con otra cuenta no los ve. En una computadora compartida o prestada hay una opción más fuerte: marque **Also remove this account's profiles from this computer** al cerrar sesión. Los perfiles sincronizados vuelven cuando esa persona inicia sesión en otro lugar. PassKeel avisa si algún perfil nunca se sincronizó, porque se perdería.

**Compruebe:** una regla escrita para las computadoras compartidas, por ejemplo «cerrar sesión siempre con **Also remove this account's profiles from this computer**».

## 6. Dé a cada persona el rol más pequeño

En un espacio de trabajo de equipo, los perfiles se cifran con la clave del equipo, no con la de una persona. Los roles van de **Owner** y **Admin**, pasando por **Manager** y **Member**, hasta **Viewer**, que ve nombres y estado pero no puede abrir perfiles. Los members solo ven los perfiles compartidos con ellos, con los permisos que se les dieron. Por ejemplo, exportar las cookies de un perfil compartido requiere el permiso **Export data and automate**. Importa, porque unas cookies exportadas equivalen a tener la sesión iniciada.

Cuando alguien se va, **Remove** termina su acceso: «Their access ends now and every key they had is replaced.» (Su acceso termina ahora y se reemplaza cada clave que tenía.) Sea honesto con el límite: quitar a alguien no deshace lo que ya vio. Si eso importa, cierre la sesión de las cuentas afectadas en sus sitios y cambie sus contraseñas. Nuestro artículo [Cuando un empleado se va](/es/blog/when-an-employee-leaves) recorre el día en sí, y [Espacios de trabajo, roles e invitaciones](/es/docs/teams/workspaces) tiene la tabla completa de roles.

**Compruebe:** la mayoría de las personas son **Member**; solo quienes gestionan el equipo en sí son **Admin**.

## 7. Sepa qué se registra y dónde

PassKeel lleva dos registros:

- El **registro de auditoría** del equipo (**Team > Audit log**, solo para owners y admins) recoge invitaciones, cambios de rol, claves del equipo, uso compartido, transferencias y perfiles que entran en el equipo o salen de él. Puede buscar en él y exportarlo con **Export as CSV**.
- El **registro de actividad** (**Settings > Activity log**) lista lo que se hizo en esa computadora, por una persona en la aplicación o por un script a través de la API: perfiles abiertos y cerrados, cookies exportadas, claves de API creadas o eliminadas, ajustes cambiados. Se queda en esa computadora y se exporta como CSV o JSON.

Aparte, por seguridad y para evitar abusos, los servidores de PassKeel registran qué computadora y qué dirección de red usan una cuenta, y cuándo se abren los perfiles; nunca la navegación ni lo que hay en los perfiles. Estos registros se guardan 12 meses. Consulte [Registro de auditoría y registro de actividad](/es/docs/teams/activity-log).

## 8. Scripts y la API local

Si su equipo automatiza tareas, la API local solo escucha en `127.0.0.1`, así que otras computadoras de la red no pueden alcanzarla. Cada solicitud necesita una clave de API, y se rechazan las solicitudes de páginas web sin una clave válida. Dé a cada script su propia clave con una etiqueta clara, para poder revocar una herramienta sin detener las demás. Los scripts que abren perfiles bloqueados con PIN deben enviar el PIN en cada apertura.

**Compruebe:** ninguna clave de API en documentos compartidos ni en el código fuente; una clave por herramienta.

## 9. Telemetría, informes de fallos y paquetes de diagnóstico

Al iniciarse, PassKeel envía un evento de inicio anónimo; en palabras de la aplicación, «only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type.» (Solo un ID de instalación aleatorio, la versión de la aplicación y la de Windows. Nunca sus perfiles, sitios, proxies, su cuenta ni nada de lo que escriba.) Está activado por defecto. Desactívelo en **Settings > Privacy > Send anonymous usage statistics** o, en instalaciones gestionadas, defina la variable de entorno `PASSKEEL_NO_TELEMETRY=1`, que lo desactiva y lo mantiene desactivado.

Los informes de fallos se quedan en la computadora; PassKeel nunca los sube. Un paquete de diagnóstico es un zip creado en la computadora que nunca se sube por sí solo. Usted decide si lo envía, y no contiene nada del interior de un perfil. Más detalles en [Privacidad y eliminación de la cuenta](/es/docs/account/privacy) y en la página de [Telemetría](/es/telemetry).

## Lo que PassKeel no hace

Una lista honesta incluye los límites. PassKeel no es una VPN ni un cifrado de disco completo, y no puede proteger una computadora que ya está comprometida. Por la copia de recuperación descrita arriba, la sincronización no está cifrada de extremo a extremo frente a PassKeel. Y ningún ajuste sustituye los buenos hábitos: una cuenta por persona, pantallas bloqueadas e inicio de sesión en dos pasos en los propios sitios. La página de [Seguridad](/es/security) describe lo que hacemos por nuestra parte y cómo informar de una vulnerabilidad.

## Primeros pasos

Instale PassKeel desde Microsoft Store en la [página de descarga](/es/download) y recorra esta lista con un perfil de prueba antes de implantarlo. Empiece por el inicio de sesión en dos pasos, el PIN y la decisión sobre la sincronización.
