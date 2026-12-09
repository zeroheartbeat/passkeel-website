---
title: 'Planes y límites'
slug: account/plans
description: 'Los planes Free, Solo, Pro, Team y Scale: todas las funciones en todos los planes, todos los límites en una tabla, qué ocurre al llegar a un límite y cómo comprar, cambiar o cancelar un plan.'
keywords: 'plans pricing limits free solo pro team scale yearly annual launch pricing profiles seats storage sync versions automation schedules synchronizer upgrade billing payment plan limit planes precios límites anual precios de lanzamiento perfiles puestos almacenamiento sincronización versiones automatización facturación pago'
---

## Los planes

Todos los planes incluyen todas las funciones. Solo se diferencian en los límites: perfiles, puestos y almacenamiento de sincronización.

| | Free | Solo | Pro | Team | Scale |
|---|---|---|---|---|---|
| **Precio, facturación mensual** | 0 US$ | 5 US$ / mes | 15 US$ / mes | 39 US$ / mes | 99 US$ / mes |
| **Precio, facturación anual** | 0 US$ | 3,50 US$ / mes | 10 US$ / mes | 29 US$ / mes | 79 US$ / mes |
| **Perfiles** (por cuenta, sincronizados y locales juntos) | 5 | 50 | 200 | 1000 | 5000 |
| **Puestos** (personas en sus espacios de trabajo de equipo) | 1 | 1 | 3 | 10 incluidos, puestos adicionales a 2 US$ / mes cada uno | Ilimitados |
| **Almacenamiento de sincronización cifrada** | 200 MB | 2 GB | 10 GB | 50 GB | 200 GB |
| **Tamaño máximo por perfil sincronizado** | 200 MB | 200 MB | 500 MB | 500 MB | 500 MB |
| **Versiones anteriores conservadas por perfil** | 1 | 5 | 5 | 5 | 5 |
| **Versiones en conflicto conservadas** | 5 | 5 | 5 | 5 | 5 |
| **Límites diarios de apertura** | Ninguno | Ninguno | Ninguno | Ninguno | Ninguno |

Incluido en todos los planes, también en Free:

- Sincronización en la nube y traspaso automático
- API local, SDK, Puppeteer, Playwright y Selenium
- Sincronizador de ventanas (hasta 50 ventanas seguidoras)
- Grabadora sin código, ejecuciones de hasta 50 perfiles a la vez y hasta 200 programaciones
- Espacios de trabajo de equipo con roles y permisos por perfil (invite a tantas personas como permitan sus puestos)
- Uso compartido con cualquier cuenta de PassKeel y transferencias a otra cuenta

Los precios están en dólares estadounidenses, sin impuestos. La facturación anual es más barata porque es un solo pago al año en lugar de doce. No hay límite de computadoras ni de perfiles abiertos a la vez; el límite práctico es la memoria de su computadora (calcule unos 600 MB por perfil abierto).

<div class="pk-note pk-planned">

**El proceso de pago abrirá pronto.** Hasta entonces, los planes de pago no están a la venta y todo el mundo empieza en Free. Son precios de lanzamiento: los primeros clientes los conservan mientras mantengan la suscripción. Si hoy necesita más que Free, [contáctenos](/contact). Consulte [Precios](/pricing): lo indicará en cuanto el proceso de pago esté abierto.

</div>

## Comprar, cambiar y cancelar un plan

Cuando el proceso de pago esté abierto, los planes de pago se compran en la [página de precios](/pricing), no en la app, y en el sitio web no hay inicio de sesión: **su plan sigue a la dirección de correo electrónico con la que paga**. **Change plan** (cambiar plan) en la app (Account) abre la página de precios.

### Comprar un plan <span id="buy-a-plan"></span>

1. En [Precios](/pricing), elija facturación mensual o anual y escoja un plan. Para Team, indique primero el número de puestos (10 o más; cada puesto por encima de 10 se factura como puesto adicional; el proceso de pago de Polar también permite cambiarlo).
2. Se abre el proceso de pago seguro de Polar. **Polar** es nuestro proveedor de pagos y vendedor registrado (merchant of record): cobra el pago, calcula el impuesto sobre las ventas o el IVA que corresponda y le envía por correo el recibo y las facturas.
3. En el proceso de pago, introduzca la **dirección de correo electrónico de su cuenta de PassKeel** (o aquella con la que la va a crear).
4. Tras el pago verá **Payment received** (pago recibido) y le enviaremos por correo lo que ocurre a continuación:
   - **Ya tiene una cuenta con ese correo:** pasa al nuevo plan en segundos. Sus computadoras reciben los nuevos límites en su próxima comprobación periódica; **Check now** (comprobar ahora) en la página Account de la app los obtiene de inmediato.
   - **Aún no hay ninguna cuenta con ese correo:** [descargue PassKeel](/download) y [cree su cuenta en la app](/docs/getting-started/account#create-an-account-in-the-app) con ese mismo correo. El plan se aplica en cuanto confirme la dirección.

### Cambiar o cancelar un plan

Las suscripciones se gestionan en el **portal del cliente de Polar**: ábralo con **Manage subscription** (gestionar suscripción) en [Gestionar plan](/account) e inicie sesión allí con el correo con el que pagó (Polar le envía un código de un solo uso). Allí puede:

- Pasar a otro plan o al otro período de facturación, o cambiar el número de puestos de Team.
- Actualizar su método de pago y ver facturas y recibos.
- **Cancelar.** Un plan cancelado se mantiene hasta el final del período pagado; después la cuenta pasa a Free. No se elimina nada (vea más abajo).

Si un pago falla, el plan se mantiene mientras Polar lo reintenta; actualice su método de pago en el portal del cliente.

¿Ha comprado un plan dos veces o ha pagado con una dirección de correo equivocada? Escriba a [support@passkeel.com](mailto:support@passkeel.com): reembolsamos las compras duplicadas y podemos mover un plan a la cuenta correcta.

Preguntas sobre un pago o un reembolso: [support@passkeel.com](mailto:support@passkeel.com).

## Dónde ver su plan

**Account > Plan and billing** (cuenta > plan y facturación) muestra su plan con indicadores de perfiles, almacenamiento en la nube y versiones conservadas, y si la API de automatización está incluida. La tarjeta **Plan and licence** (plan y licencia) muestra el estado de la licencia y «Works offline until …» (funciona sin conexión hasta …). **Check now** obtiene su plan del servidor, por ejemplo justo después de un cambio.

## Qué ocurre al llegar a un límite <span id="what-happens-at-a-limit"></span>

PassKeel rechaza la acción e indica qué límite se ha alcanzado y qué hacer. Los casos más frecuentes:

| Situación | Mensaje |
|---|---|
| Crear un perfil por encima del límite | «Your plan allows 5 profiles per account and your account has 5 (synced ones plus those kept only on your computers). Delete profiles, sign out computers you no longer use (Account page, Computers), or upgrade the plan.» (Su plan permite 5 perfiles por cuenta y su cuenta tiene 5, sumando los sincronizados y los guardados solo en sus computadoras. Elimine perfiles, cierre la sesión de las computadoras que ya no usa o mejore el plan.) |
| Importar más perfiles de los que caben | «Your plan has room for 2 of these 40 profiles (3 of 5 used)…» (su plan tiene espacio para 2 de estos 40 perfiles; 3 de 5 en uso), con **Import the first 2 only** (importar solo los 2 primeros) |
| No hay espacio en la nube | Estado **Not synced: plan full** (no sincronizado: plan lleno); el perfil se queda en esta computadora y se sube cuando haya espacio |
| Un perfil demasiado grande para sincronizar | Primero se omiten los datos opcionales; si no basta, no se sube («The Free plan syncs up to 200 MB per profile»: el plan Free sincroniza hasta 200 MB por perfil) |
| Almacenamiento en la nube lleno | «The workspace's storage is full» (el almacenamiento del espacio de trabajo está lleno) |
| Invitar por encima del límite de puestos | «The Pro plan has 3 seats and 3 are in use (members and pending invitations); upgrade for more» (el plan Pro tiene 3 puestos y los 3 están en uso, contando miembros e invitaciones pendientes; mejore el plan para tener más) |

<div class="pk-note pk-tip">

Los perfiles de la papelera y los que solo se guardan en una computadora que ya no usa siguen contando. Vacíe la papelera y cierre la sesión de las computadoras antiguas en **Account > Computers** para liberar espacio.

</div>

## Pasar a un plan más pequeño

Los perfiles existentes se siguen sincronizando tras pasar a un plan más pequeño; los perfiles nuevos por encima del nuevo límite se rechazan, y las subidas nuevas por encima de los nuevos límites esperan a que haya espacio.

## Período de gracia sin conexión

Su plan se confirma con el servicio de PassKeel cada pocas horas. Si PassKeel no puede contactar con él durante **72 horas**, deja de abrir y crear perfiles hasta que vuelva a estar en línea; no se elimina nada. Consulte [Uso sin conexión](/docs/sync/how-it-works#offline-use).
