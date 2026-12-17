---
title: 'Cómo funciona la sincronización en la nube'
nav: 'Cómo funciona la sincronización'
slug: sync/how-it-works
description: 'Qué sincroniza PassKeel, cómo se cifra (y la contrapartida de la recuperación), cuándo se suben los datos, los límites del plan, mantener un perfil en una sola computadora, el uso sin conexión y las etiquetas de estado de sincronización.'
keywords: 'cloud sync encrypted encryption end-to-end escrow recovery upload automatic only on this computer offline plan limit storage size cap status synced waiting two versions sync all sincronización en la nube cifrada cifrado de extremo a extremo recuperación subida automática solo en esta computadora sin conexión límite del plan almacenamiento estado sincronizado'
---

La sincronización en la nube mantiene sus perfiles iguales en todas sus computadoras. Abra un perfil en su computadora de escritorio por la mañana y en su portátil por la noche: las mismas cookies, los mismos inicios de sesión, las mismas pestañas y ajustes, y la misma identidad del dispositivo.

La sincronización está **activada de forma predeterminada** mientras tiene la sesión iniciada, en todos los planes con sincronización (desde Solo). El plan Free no tiene sincronización: los perfiles se quedan en la computadora en la que se crearon, y los ajustes de sincronización indican qué plan la incluye.

## Qué se sincroniza <span id="what-is-synced"></span>

| Se sincroniza con cada perfil | Se guarda por computadora |
|---|---|
| Nombre, notas, etiquetas y nombre del grupo | La biblioteca de extensiones y qué extensiones usa cada perfil |
| Todos los ajustes de la huella digital, las páginas de inicio y «When it opens» (al abrirse) | Las plantillas |
| El proxy (incluida su contraseña) | Las grabaciones y programaciones de automatización |
| Cookies, almacenamiento local, IndexedDB, service workers y datos de sitios en caché | Las claves de API y los ajustes de la app |
| Inicios de sesión guardados | Las versiones instaladas del navegador |
| Ventanas y pestañas abiertas, para que «continuar donde lo dejó» funcione en todas partes | El registro de actividad local |
| Datos de extensiones (por ejemplo, los ajustes de una extensión) | Las cachés del navegador |
| Bloqueo con PIN y estado oculto | |

El proxy de un perfil sincronizado se añade a la biblioteca de proxies de la otra computadora (o se asocia con uno existente) cuando llega el perfil.

Unas pocas aplicaciones web grandes guardan grandes bases de datos sin conexión (por ejemplo Gmail, Slack, Microsoft Teams, WhatsApp Web, Outlook, Google Drive y Docs, Figma y Discord). Su almacenamiento sin conexión no se sincroniza, para que las subidas sean pequeñas; sus cookies y su almacenamiento local sí, así que sigue con la sesión iniciada.

## Cómo se cifra <span id="how-its-encrypted"></span>

Cada perfil se **cifra en su computadora antes de subirse**, con AES-256-GCM, y se envía por TLS. Los servidores de PassKeel solo guardan el resultado cifrado. Su contraseña nunca sale de su computadora: desbloquea localmente la clave de su cuenta, y al iniciar sesión se demuestra que la conoce sin enviarla.

<div class="pk-note pk-warning">

**La contrapartida de la recuperación, sin rodeos.** Para que pueda restablecer por correo una contraseña olvidada *sin perder sus perfiles sincronizados*, PassKeel también guarda una copia de recuperación sellada de la clave de su cuenta. La clave que la abre se guarda separada de nuestra base de datos y de sus copias de seguridad, y solo se usa para restablecer contraseñas. Esto significa que **PassKeel podría técnicamente descifrar los perfiles sincronizados**, así que la sincronización no está cifrada de extremo a extremo frente a nosotros. Lo elegimos así porque perder todos los perfiles por una contraseña olvidada era el daño más probable. Si un perfil no debe salir nunca de su computadora, configúrelo como «Solo en esta computadora» (vea más abajo). Más información en la página de [Seguridad](/security).

</div>

Sus datos se guardan en la UE (Alemania, AWS Fráncfort).

## Cuándo se suben los datos

No tiene que hacer nada. PassKeel sube:

- un perfil nuevo unos segundos después de crearlo,
- un perfil abierto **cuando se cierra de forma ordenada**,
- todo lo que aún no se ha subido, aproximadamente una vez por minuto, un perfil cada vez (primero los usados más recientemente),
- los cambios en el grupo o el proxy de un perfil cerrado, un momento después.

Solo se suben las partes de un perfil que han cambiado, así que tras la primera subida la mayoría de las sincronizaciones son pequeñas.

Los perfiles de sus otras computadoras llegan aproximadamente una vez por minuto, incluso con la ventana de PassKeel cerrada. Aparecen en la lista de inmediato; los archivos de cada perfil se descargan la primera vez que lo abre aquí.

Controles manuales, cuando los quiera:

- **Sync now** (sincronizar ahora) en el diálogo **Sync…** de un perfil (menú de fila) envía sus cambios o descarga una versión más reciente.
- **⋯ > Sync all** (sincronizar todo) sube todos los perfiles que aún no están en la nube, excepto los configurados como «Solo en esta computadora».
- **⋯ > Check for new profiles** (buscar perfiles nuevos) obtiene ahora los perfiles de sus otras computadoras.

Si un perfil no se cerró con normalidad (un fallo, un corte de luz o un cierre sin conexión), sus cambios se suben en su siguiente cierre ordenado o cuando elija **Sync now**. Si no se puede contactar con el servidor de sincronización, las subidas se conservan y se reintentan solas.

![El diálogo de sincronización mientras se sube un perfil, con una barra de progreso que muestra los archivos completados.](../../../../assets/shots/app/sync-progress.webp)

## Estado de sincronización <span id="sync-status"></span>

La columna **Status** (estado) muestra el estado de sincronización de cada perfil:

| Etiqueta | Significado |
|---|---|
| **Waiting to sync** (pendiente de sincronizar) | Aún no se ha subido; lo hará en breve |
| **Syncing…** (sincronizando) | Subiendo o descargando |
| **Synced** (sincronizado) | Al día |
| **Open here** (abierto aquí) | Abierto en esta computadora (se sube al cerrarse) |
| **Open elsewhere** (abierto en otro lugar) | Abierto en otra computadora; consulte [Traspaso](/docs/sync/hand-over) |
| **In the cloud** (en la nube) | Sus archivos aún no se han descargado en esta computadora; se descargan en la primera apertura |
| **Two versions** (dos versiones) | Cambió en dos computadoras; consulte [Conflictos](/docs/sync/versions#conflicts-two-versions) |
| **Taken over** (tomado por otra computadora) | Otra computadora tomó el control mientras estaba abierto aquí |
| **Sync problem** (problema de sincronización) | La última sincronización falló; abra **Sync…** para ver por qué |
| **Only on this computer** («Solo en esta computadora») | La sincronización está desactivada para este perfil |
| **Not synced: plan full** (no sincronizado: plan lleno) | Su plan no tiene espacio para él en la nube |

## Mantener un perfil en una sola computadora

Abra el diálogo **Sync…** del perfil y desactive **Sync this profile** (sincronizar este perfil). Su estado pasa a ser «Solo en esta computadora»: «PassKeel won't upload it by itself.» (PassKeel no lo subirá por sí solo.) Nada vuelve a activar la sincronización por sí solo. Una copia que ya esté en la nube se queda allí hasta que la elimine ([Eliminar de la nube](/docs/sync/versions#delete-a-profile-from-the-cloud)).

Los perfiles que solo están en una computadora siguen contando para el límite de perfiles de su plan.

## Límites del plan <span id="plan-limits"></span>

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| Perfiles por cuenta (sincronizados y locales juntos) | 5 | 50 | 200 | 1000 | 5000 |
| Tamaño máximo por perfil sincronizado | Sin sincronización | 200 MB | 500 MB | 500 MB | 500 MB |
| Almacenamiento de sincronización cifrada (total de la cuenta) | Sin sincronización | 2 GB | 10 GB | 50 GB | 200 GB |
| Versiones anteriores conservadas por perfil | Sin sincronización | 5 | 5 | 5 | 5 |

- **Tamaño del perfil:** si un perfil supera el límite de su plan, primero se omiten los datos opcionales del navegador (como la caché de favicons), empezando por los más grandes: «Other computers rebuild it.» (las demás computadoras los reconstruyen). Si solo los datos esenciales ya son demasiado grandes, el perfil no se sube.
- **Plan lleno:** los perfiles que no caben muestran **Not synced: plan full** y se quedan en esta computadora. «It uploads by itself when there's room.» (Se sube solo cuando haya espacio.)
- **Almacenamiento lleno:** las subidas se detienen con «The workspace's storage is full» (el almacenamiento del espacio de trabajo está lleno) hasta que libere espacio (eliminando las copias en la nube que no necesite) o pase a un plan superior.

Consulte [Planes y límites](/docs/account/plans).

## Uso sin conexión <span id="offline-use"></span>

- PassKeel funciona sin conexión con los perfiles que ya están en su computadora, siempre que haya contactado con su servicio en las últimas **72 horas**. En las últimas 24 horas de ese plazo le avisa; después deja de abrir y crear perfiles hasta que vuelva a estar en línea («PassKeel couldn't reach the PassKeel service for 72 hours…»: PassKeel no ha podido contactar con el servicio de PassKeel durante 72 horas). Listar, editar, cerrar y exportar siguen funcionando.
- Al abrir un perfil **sincronizado**, normalmente se comprueba con el servidor de sincronización que ninguna otra computadora lo tenga abierto. Si no se puede contactar con el servidor, PassKeel dice «Can't reach the sync server to open *name*» (no se puede contactar con el servidor de sincronización para abrir *nombre*) y ofrece **Open offline** (abrir sin conexión). Hágalo solo si ninguna otra computadora está usando el perfil; de lo contrario acabará con [dos versiones](/docs/sync/versions#conflicts-two-versions). Los cambios se suben en el siguiente cierre, una vez que esté en línea.

## Cerrar sesión y otras cuentas

Cada perfil pertenece a una cuenta. Si otra persona inicia sesión en PassKeel en la misma computadora, no ve, no abre ni sube sus perfiles. Cuando cierra sesión, sus perfiles se quedan en la computadora, ocultos, hasta que vuelva a iniciarla; consulte [Cerrar sesión en esta computadora](/docs/account/security#sign-out-of-this-computer).

## Desde scripts

`GET /v1/sync/profiles` lista el estado de sincronización de todos los perfiles, `POST /v1/profiles/{id}/sync/now` sincroniza uno, `PUT /v1/profiles/{id}/sync` activa o desactiva la sincronización, y `POST /v1/sync/all` ejecuta **Sync all**. Consulte la [referencia de endpoints](/docs/reference/api#account-and-cloud-sync).
