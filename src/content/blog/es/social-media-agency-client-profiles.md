---
title: 'Dirigir una agencia de redes sociales: un perfil por cliente, sin contraseñas compartidas'
description: 'Cómo una agencia puede guardar los accesos de cada cliente en su propio perfil de PassKeel, dar acceso al equipo por roles y mantener el control cuando cambian las personas o los clientes.'
date: 2026-12-12
tags: ['teams', 'sharing', 'guides']
---

Si dirige una agencia de redes sociales o de marketing, conoce la rutina. Cada cliente tiene un puñado de accesos: una página de empresa, una herramienta de programación, una cuenta publicitaria, quizá el panel de una tienda y un buzón compartido. Su equipo tiene que entrar en ellos cada día. Y en algún sitio hay una hoja de cálculo, un hilo de chat o una carpeta del gestor de contraseñas llamada «Accesos de clientes» que puede leer más gente de la que debería.

Este artículo es para dueños de agencias y jefes de equipo. Muestra cómo organizar el trabajo con clientes en PassKeel para que los accesos de cada cliente vivan en su propio perfil de navegador, su equipo abra esos perfiles sin ver nunca una contraseña y usted pueda cambiar en un minuto quién tiene acceso cuando alguien llega, se va o un cliente cambia.

## Primero, use las herramientas de acceso de las plataformas cuando existan

Muchas plataformas ofrecen formas propias de dar acceso a una agencia: administradores comerciales, acceso de socios, puestos de equipo, roles delegados. Cuando una plataforma lo ofrezca, úselo. Es la configuración más limpia, el cliente mantiene el control y usted respeta las reglas de la plataforma.

PassKeel ayuda con todo lo demás: las herramientas y cuentas que solo tienen un acceso, el cliente que prefiere que usted inicie sesión en su propia cuenta, la herramienta de programación con un solo puesto. No cambia las reglas de ninguna plataforma ni es una forma de saltárselas. Si una plataforma limita cuántas cuentas puede gestionar una persona, respete ese límite.

## Un perfil por cliente

Un perfil de PassKeel es un navegador aparte con sus propias cookies, inicios de sesión guardados, historial y extensiones, y su propia [huella digital](/es/blog/fingerprint-consistency). Iniciar sesión en las cuentas de un cliente dentro del perfil de ese cliente las mantiene separadas de todos los demás clientes. Nunca cierra sesión de un cliente para entrar en el siguiente, y la sesión de un cliente nunca se mezcla con la de otro.

Una organización sencilla que funciona para la mayoría de agencias:

- **Un perfil por cliente**, con el nombre del cliente. Si un cliente tiene varias marcas o regiones, un perfil por marca.
- **Grupos** según su forma de trabajar: «Mensuales», «Proyectos», «En pausa». Los grupos importan para compartir, como verá más abajo.
- **Etiquetas y notas** con lo que el equipo necesita saber: qué cuentas tienen la sesión iniciada, quién es el contacto del cliente, qué días se publica.
- **Páginas de inicio**, para que el perfil se abra directamente en el panel, el buzón y la herramienta de programación del cliente.
- **Un proxy** cuando ayude, por ejemplo para un cliente en otro país cuyas cuentas esperan un inicio de sesión desde allí. Vea [Ajustar un perfil a su proxy](/es/blog/matching-profile-to-proxy).

Si configura muchos clientes parecidos, prepare un perfil a su gusto y úselo como plantilla. Una plantilla conserva el grupo, las etiquetas, las notas, el proxy, las páginas de inicio y los ajustes cambiados a mano, y cada perfil nuevo recibe igualmente su propia huella digital.

## Ponga los perfiles de clientes en un espacio de equipo

PassKeel organiza los perfiles en **espacios de trabajo**. **My profiles** es el suyo; un **espacio de equipo** se comparte con las personas con las que trabaja. Cree uno en **Team** con **New team**, luego seleccione sus perfiles de clientes y elija **Move to another workspace**.

Un equipo tiene su propia clave, creada en esta computadora y entregada a cada miembro cifrada para su cuenta. Los perfiles del equipo se cifran con la clave del equipo y se sincronizan, así que están en las computadoras de los miembros que pueden abrirlos, y en ningún otro sitio.

## Dé a cada persona el rol más pequeño que le permita trabajar

Cada miembro del equipo tiene un rol:

| Rol | Lo que permite |
|---|---|
| **Owner** | Todo, incluida la facturación y el traspaso del equipo |
| **Admin** | Todos los perfiles; invitaciones, roles y bajas (no de otros admins) |
| **Manager** | Todos los perfiles; crea y comparte perfiles |
| **Member** | Solo los perfiles compartidos con él, con los permisos dados |
| **Viewer** | Ve los nombres y quién tiene un perfil abierto; no puede abrir perfiles |

Para una agencia suele significar: usted es owner; una persona responsable de operaciones es admin; los ejecutivos de cuentas son managers; community managers, diseñadores y freelancers son members con solo los perfiles de sus clientes compartidos.

Invite a personas desde **Members** con **Invite people**, su dirección de correo y un rol. Necesitan una cuenta de PassKeel para unirse, y las invitaciones caducan a los 7 días.

## Comparta clientes, no contraseñas

Esta es la parte que sustituye a la hoja «Accesos de clientes». Usted inicia sesión una vez en las cuentas del cliente, dentro del perfil del cliente. Luego comparte el **perfil**, no la contraseña. El miembro del equipo abre el perfil y ya tiene la sesión iniciada. Nunca ve ni escribe la contraseña, y no hay que copiar nada en un chat.

Cada uso compartido tiene permisos:

- **Open**: abrir y usar el perfil. Los nuevos usos compartidos solo tienen este.
- **Edit settings**: cambiar los ajustes del perfil, la elección de proxy, las etiquetas y las notas.
- **See proxy password**: ver la contraseña del proxy.
- **Export data and automate**: exportar cookies y conectar herramientas de automatización. Sin él, el perfil no tiene conexión de automatización y se abre sin herramientas de desarrollo.

Para un community manager, **Open** suele bastar.

Para ahorrar tiempo, comparta un **grupo** en lugar de perfiles sueltos: cada perfil del equipo en el grupo se comparte con el compañero, incluidos los perfiles que entren en el grupo más tarde. Comparta el grupo «Mensuales» con su ejecutivo de cuentas y cada cliente nuevo que añada a él se compartirá automáticamente. Los grupos compartidos usan opciones sencillas: **Can open**, **Can edit** y **Full access**.

Tenga presente un límite que PassKeel dice claramente: cualquiera que pueda abrir un perfil puede, con esfuerzo, copiar sus cookies. Comparta solo con personas de confianza. Los permisos evitan errores y mantienen cerradas la exportación y la automatización de la aplicación, pero no pueden detener a alguien decidido que ya tiene los datos en su computadora. Comparta con personas a las que también confiaría el trabajo del cliente.

## Freelancers y clientes fuera de su equipo

No todo el mundo necesita un puesto. **Share with any PassKeel account** le permite compartir un perfil con alguien de fuera del equipo, como una editora de vídeo freelance o la persona de marketing del cliente. Necesitan una cuenta gratuita de PassKeel; el perfil solo cuenta en su plan.

## Cuando cambian las personas o los clientes

Las agencias cambian constantemente, y ahí es donde más se nota la ventaja de los perfiles.

**Alguien se va.** En **Members**, elija **Remove**. Su acceso termina en ese momento y se sustituye cada clave que tenía. Sus computadoras borran sus copias de los perfiles del equipo en la siguiente comprobación, alrededor de un minuto después. Como nunca tuvo las contraseñas, no tiene que cambiar todas las contraseñas de clientes esa misma tarde. Si podía abrir un perfil, sigue siendo buena práctica cerrar las demás sesiones de esas cuentas y cambiar las contraseñas de las más sensibles, como indica el propio aviso de PassKeel.

**Alguien pasa a otros clientes.** Deje de compartir un grupo y comparta otro. Quitar un uso compartido sustituye la clave del perfil, de modo que no puede leer nada de lo que se guarde a partir de entonces.

**Un cliente se lleva el trabajo a su empresa.** **Transfer…** entrega el perfil para siempre a la cuenta de PassKeel del cliente, con todas las sesiones iniciadas. Lo acepta en **Team > Transfers** y el perfil sale de su cuenta.

## Saber quién hizo qué

Owners y admins ven **Team > Audit log**: invitaciones, altas y bajas, cambios de rol, perfiles compartidos y dejados de compartir, cambios de permisos, transferencias. Puede buscar en él o exportarlo con **Export as CSV**. En cada computadora, **Settings > Activity log** lista lo que se hizo allí, incluidos los perfiles abiertos por la aplicación o por un script.

Cuando un cliente pregunte «¿quién tuvo acceso a nuestra cuenta en marzo?», puede responder con el registro en lugar de con la memoria.

## Qué plan

Los espacios de equipo están en todos los planes con sincronización; la diferencia son los puestos. Solo tiene un puesto (usted), Pro tiene 3, Team 10 y Scale 30 (los puestos adicionales cuestan 2 US$ al mes cada uno en Team, hasta 100 en total, y 2,50 US$ al mes cada uno en Scale, hasta 200 en total). Los puestos cuentan personas, no computadoras: cada persona puede usar PassKeel en tantas computadoras propias como quiera. Los planes y precios actuales están en la [página de precios](/es/pricing).

## Para empezar

1. [Obtenga PassKeel en Microsoft Store](/es/download) y cree una cuenta.
2. Cree un perfil por cliente, inicie sesión allí en sus cuentas y añada páginas de inicio y notas.
3. Cree un equipo, mueva a él los perfiles de clientes e invite a su equipo con el rol más pequeño que encaje.
4. Comparta grupos de clientes, no contraseñas.

Para los detalles, vea [Espacios de trabajo, roles e invitaciones](/es/docs/teams/workspaces), [Compartir, permisos y transferencias](/es/docs/teams/sharing) y nuestro artículo anterior sobre [equipos, roles, compartir y transferencias](/es/blog/teams-roles-sharing-transfers).
