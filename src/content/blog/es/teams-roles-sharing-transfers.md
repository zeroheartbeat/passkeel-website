---
title: 'Equipos en PassKeel: roles, uso compartido y transferencias'
description: 'Equipos en PassKeel: espacios de trabajo, cinco roles, permisos por perfil, uso compartido por grupos y transferencias, y lo que compartir un perfil no protege.'
date: 2026-11-25
tags: ['equipos', 'uso compartido', 'guías']
---

Quien gestiona muchos perfiles de navegador casi nunca lo hace solo. Una agencia tiene gestores de cuentas y un jefe de equipo. Un negocio de comercio electrónico tiene a varias personas a cargo de tiendas en distintos países. Un grupo de QA se pasa perfiles de prueba de mano en mano. Las funciones de equipo de PassKeel existen para que todas estas personas usen los mismos perfiles sin enviarse contraseñas por chat, y para que la persona responsable pueda ver quién hizo qué.

Este artículo explica las piezas: espacios de trabajo, roles, uso compartido con permisos, uso compartido por grupos, transferencias y registros. Termina con los límites del uso compartido, porque un perfil de navegador es algo peculiar de compartir y preferimos que sepa exactamente qué hacen los permisos.

## Espacios de trabajo

Cada cuenta tiene un espacio de trabajo personal, **My profiles**. Un **espacio de trabajo de equipo** es un segundo lugar para perfiles, compartido con las personas que forman parte de él. Puede pertenecer a varios equipos, y **All profiles** muestra en una sola lista todo lo que usted puede ver.

Un equipo tiene su propia clave de cifrado, creada en la computadora que lo creó y entregada a cada miembro cifrada para su cuenta. Los perfiles del equipo se cifran con la clave del equipo, no con la clave personal de nadie. Eso es lo que permite que el equipo siga trabajando cuando alguien se va: su acceso termina y las claves que tenía se sustituyen.

Para llevar perfiles existentes a un equipo, selecciónelos y elija **Move to another workspace**. El perfil recibe una clave nueva en el equipo y cuenta para el plan del equipo.

## Cinco roles

Cada miembro tiene un rol. La aplicación describe cada uno en una línea:

- **Owner**: todo, incluida la facturación y el traspaso del equipo.
- **Admin**: todos los perfiles; invitaciones, roles y bajas (salvo de otros admins).
- **Manager**: todos los perfiles; crea y comparte perfiles.
- **Member**: solo los perfiles compartidos con él, con los permisos concedidos.
- **Viewer**: ve los nombres y quién tiene abierto un perfil; no puede abrir perfiles.

Una configuración típica de agencia es un owner, uno o dos admins que gestionan a las personas, managers que se ocupan de grupos de cuentas de clientes y members que trabajan en los perfiles compartidos con ellos. El rol viewer encaja con alguien que necesita ver qué cuentas están en uso sin tocarlas.

Algunas acciones están limitadas a propósito. Solo los owners y los admins pueden transferir perfiles fuera del equipo, ver el registro de auditoría o hacerse cargo de un perfil abierto en una computadora que ha dejado de responder. El owner no puede simplemente marcharse: primero cede el equipo a un admin con **Make owner…**.

## Invitar a personas

**Invite people**, en la pestaña Members, pide una dirección de correo electrónico y un rol, y el selector de roles explica qué puede hacer cada uno. La persona recibe un correo y ve la invitación en PassKeel; necesita una cuenta de PassKeel para unirse. Las invitaciones caducan a los 7 días.

Un **puesto** es una persona. Los puestos vienen con su plan (Pro 3, Team 10, Scale 30) y cubren a todas las personas de todos los equipos de los que es owner el titular, incluido él mismo, además de las invitaciones pendientes. Las computadoras no cuentan: cada persona puede usar PassKeel en tantas computadoras propias como quiera.

## Compartir un perfil

Los managers y los roles superiores ven todos los perfiles del equipo. Los members solo ven lo que se comparte con ellos, así que compartir es la forma de repartir el trabajo. **Share…** en un perfil añade a un compañero con un conjunto de permisos:

- **Open**: abrir y usar el perfil. Los nuevos usos compartidos solo tienen este permiso.
- **Edit settings**: cambiar los ajustes del perfil, el proxy elegido, las etiquetas y las notas.
- **See proxy password**: ver y cambiar la contraseña del proxy.
- **Export data and automate**: exportar cookies y conectar Puppeteer, Playwright o Selenium. Sin este permiso, el perfil no tiene conexión de automatización y se abre sin herramientas para desarrolladores.

Un perfil debe estar sincronizado para poder compartirse, ya que el uso compartido funciona a través de la copia en la nube.

En equipos grandes, compartir perfiles uno por uno se vuelve tedioso enseguida. El **uso compartido por grupos** comparte con un compañero todos los perfiles del equipo que pertenecen a un grupo, incluidos los que se añadan más tarde, con tres configuraciones predefinidas: **Can open**, **Can edit** y **Full access**. Mueva un perfil al grupo «Cliente A» y todas las personas que trabajan para el Cliente A lo tendrán.

## Compartir fuera del equipo

A veces quien necesita un perfil no está en su equipo: un cliente que quiere revisar su propia cuenta o un colaborador externo durante una semana. En todos los planes con sincronización (a partir de Solo), **Share with any PassKeel account** comparte un perfil con cualquier persona que tenga una cuenta de PassKeel, con cualquier plan, Free incluido. El perfil sigue contando solo para su plan.

## Transferencias

Al compartir, el perfil sigue siendo suyo. Una **transferencia** lo entrega para siempre: el perfil pasa a la otra cuenta con todas sus versiones y datos, cuenta para el plan de esa cuenta y usted pierde el acceso en cuanto la otra persona acepta. Es la herramienta adecuada cuando una cuenta cambia de manos: un cliente pasa a gestionar sus cuentas internamente o un proyecto se traslada a otra empresa.

Las transferencias se ofrecen por dirección de correo electrónico, esperan a que el destinatario pulse **Accept** o **Decline** y caducan a los 14 días. Están disponibles en todos los planes con sincronización (a partir de Solo).

## Quién hizo qué

Los equipos tienen dos tipos de registro. El **registro de auditoría del equipo** (owners y admins) recoge invitaciones, incorporaciones y bajas, cambios de rol, cambios de clave, usos compartidos y cambios de permisos, transferencias y traslados, con la computadora y la hora; se puede exportar como CSV. Además, cada computadora guarda un **registro de actividad** de lo que se hizo en ella, incluido si una acción vino de la aplicación o de un script.

Junto al uso compartido, el [traspaso](/blog/encrypted-sync-and-hand-over) evita que los miembros del equipo se pisen entre sí: un perfil está abierto en una sola computadora a la vez, y la computadora de un compañero solo lo cede tras un rato de inactividad, para que nadie pierda su trabajo a mitad de sesión.

## Lo que los permisos no pueden hacer

Esta es la parte honesta. Cuando alguien abre un perfil, sus cookies y su almacenamiento están en su computadora, porque así funciona un navegador. PassKeel aplica **Open** en su servidor: sin ese permiso, la persona no puede obtener el perfil en absoluto. Los otros tres permisos los aplica su aplicación PassKeel, que mantiene cerradas sus propias funciones de exportación, de contraseña del proxy y de automatización. Eso evita errores y ayuda a que la gente honrada siga siéndolo. No puede impedir que alguien decidido, que ya tiene los datos en su computadora, copie una cookie por otros medios.

Lo mismo vale para retirar el acceso. **Stop sharing** o dar de baja a un miembro sustituye la clave del perfil, de modo que esa persona no puede leer nada de lo que se guarde a partir de entonces, y sus computadoras borran sus copias en la siguiente comunicación con el servicio. Las copias que ya descargó no se pueden recuperar.

Por tanto: comparta con personas de confianza, asigne a cada una el rol y los permisos mínimos que le permitan trabajar y, si alguien se va en malos términos, cierre además la sesión de las cuentas afectadas en sus sitios web y cambie sus contraseñas.

## Primeros pasos

Los equipos de más de una persona necesitan un plan con puestos para todos: Pro (3 puestos), Team (10) o Scale (30). Los puestos adicionales cuestan 2 US$ al mes cada uno en Team, hasta 100 en total, y 2,50 US$ al mes cada uno en Scale, hasta 200 en total; para más, contáctenos. Las guías lo explican paso a paso: [espacios de trabajo, roles e invitaciones](/docs/teams/workspaces), [uso compartido, permisos y transferencias](/docs/teams/sharing) y [los registros de auditoría y de actividad](/docs/teams/activity-log).
