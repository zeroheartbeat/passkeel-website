---
title: 'Equipos de soporte: muchas consolas de clientes, un perfil para cada una'
description: 'Para equipos de soporte que inician sesión a diario en las consolas de administración de sus clientes: un perfil de navegador por cliente, compartido con las personas adecuadas, sin pasar contraseñas.'
date: 2026-12-21
tags: ['teams', 'sharing', 'guides']
---

Si su equipo da soporte a otras empresas, su jornada probablemente pasa por las consolas de administración de otros. Un panel de hosting para un cliente, la trastienda de una tienda en línea para otro, un helpdesk, un panel de pagos, una cuenta en la nube. Cada cliente le dio acceso, y cada uno espera que lo use con cuidado.

Este artículo es para responsables de soporte, proveedores de servicios gestionados y helpdesks externalizados que trabajan en las consolas de muchos clientes. Muestra cómo dar a cada cliente su propio perfil de navegador en PassKeel, cómo compartir esos perfiles con los agentes que los necesitan y cómo saber quién puede abrir qué.

## El problema de cada día

El soporte en un navegador normal suele caer en alguno de estos hábitos:

- **Un navegador, muchos inicios de sesión.** Los agentes cierran sesión en la consola de un cliente e inician sesión en la siguiente. Tarde o temprano alguien actúa en la cuenta del cliente equivocado porque la pestaña parecía la misma.
- **Una hoja de contraseñas compartida.** Los accesos viven en una hoja de cálculo o en un mensaje de chat. Nadie sabe quién tiene una copia, y cuando alguien se va, habría que cambiar todas las contraseñas.
- **Sesiones atadas a un puesto.** Quien inició sesión la semana pasada tiene la sesión activa en su portátil. Si está de baja, la siguiente persona tiene que volver a iniciar sesión, a menudo con un código de verificación que llega a un teléfono que no tiene.

## Un perfil por cliente

En PassKeel, un **perfil de navegador** es un navegador aparte, con sus propias cookies, inicios de sesión guardados, pestañas y extensiones. Nada pasa de un perfil a otro, así que una sesión del cliente A no puede acabar en la consola del cliente B.

Una organización sencilla para un equipo de soporte:

- **Un perfil por cliente**, con el nombre del cliente: «Cliente - Northwind», «Cliente - Bluebird Retail».
- Un **grupo** por nivel de servicio o por región, y **etiquetas** para los sistemas del cliente («hosting», «shop», «billing»), para filtrar la lista rápido.
- Las **notas** del perfil para lo que el agente necesita saber: el contacto de escalado del cliente, su horario, qué consola es cuál. No guarde contraseñas en las notas: para eso están los inicios de sesión guardados en el perfil y los controles de acceso del propio cliente.

Por defecto, un perfil continúa donde lo dejó (**Continue where I left off**). En soporte, unas pestañas fijas suelen ser mejores. En la pestaña **General** del editor, bajo **When it opens**, elija **Open start pages** (abrir páginas de inicio) y escriba las consolas del cliente, una por línea. Así cada agente empieza en las mismas páginas y en el mismo orden. Vea [Páginas de inicio y sesiones](/es/docs/profiles/start-pages).

## Pida primero a cada cliente accesos con nombre

Antes de configurar nada, pregunte a cada cliente cómo quiere que inicie sesión. Muchas consolas permiten al cliente crear un usuario distinto para cada uno de sus agentes, con su propio rol y su propio inicio de sesión en dos pasos. Suele ser la mejor opción: el cliente ve quién hizo qué y puede retirar a una persona sin tocar a las demás.

Donde una consola lo permita, dé a cada agente su propio perfil para ese cliente, o un perfil común del cliente en el que cada uno guarde su propio inicio de sesión. Donde el cliente le dé a propósito un único acceso de soporte, comparta el perfil que lo contiene, como se explica más abajo. En cualquier caso, siga las reglas del cliente y su contrato con él. PassKeel mantiene las sesiones separadas; no cambia lo que el cliente ha permitido.

## Ponga los perfiles de clientes en un espacio de trabajo de equipo

Los perfiles de clientes deben pertenecer a su empresa, no a quien los creó. En PassKeel, eso significa un **espacio de trabajo de equipo**. Los perfiles de un equipo se cifran con la clave del equipo y se quedan en el equipo cuando las personas llegan y se van. Los espacios de equipo necesitan un plan con sincronización; cuántas personas puede invitar depende de los miembros de su plan. Los detalles están en [Espacios de trabajo y roles](/es/docs/teams/workspaces).

Después, dé a cada persona el rol más pequeño que le permita trabajar:

| Rol | Para quién, en un equipo de soporte |
|---|---|
| **Owner** | La persona responsable de la cuenta y la facturación |
| **Admin** | Responsables de soporte que invitan a personas y cambian roles |
| **Manager** | Jefes de equipo que crean y comparten perfiles de clientes |
| **Member** | Agentes: solo ven los perfiles compartidos con ellos |
| **Viewer** | Personas que necesitan ver quién tiene abierto cada perfil, sin abrir ninguno |

La mayoría de los agentes deberían ser **members**. Un member solo ve los perfiles de clientes compartidos con él, así que un agente nuevo del soporte de comercio ni siquiera ve a los clientes del sector financiero.

## Comparta por grupo de clientes, no por contraseña

En lugar de compartir perfiles uno a uno, comparta un **grupo** con un agente. Cada perfil del equipo que está en el grupo se comparte con él, también los perfiles de clientes que se añadan después; un perfil que sale del grupo deja de compartirse. Cuando entra un cliente nuevo, añada su perfil al grupo correcto y todos los agentes de ese grupo lo tienen.

Los grupos compartidos tienen tres opciones predefinidas: **Can open**, **Can edit** y **Full access**. Para la mayoría de los agentes basta con **Can open** (puede abrir). Con ella abren el perfil y trabajan en la consola del cliente, y nada más:

- No pueden cambiar los ajustes ni el proxy del perfil (eso es **Edit settings**).
- No ven la contraseña del proxy (**See proxy password**).
- No pueden exportar cookies ni conectar herramientas de automatización, y el perfil se abre sin herramientas de desarrollo (**Export data and automate**).

El agente nunca ve la contraseña del cliente: la consola ya tiene la sesión iniciada.

Sea realista con los límites. En palabras de la app: «Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust.» (Quien puede abrir un perfil puede, con algo de esfuerzo, copiar sus cookies. Comparta solo con personas de confianza.) Los permisos evitan errores a las personas honestas. No sustituyen la confianza en su equipo. La lista completa está en [Uso compartido, permisos y transferencias](/es/docs/teams/sharing).

## Una persona por consola de cliente

Un perfil sincronizado solo está abierto en una computadora a la vez. Eso encaja con el soporte: dos agentes no pueden trabajar sin saberlo en la misma sesión de un cliente.

Cuando un agente abre un perfil que un compañero tiene abierto, PassKeel indica en qué computadora está abierto y desde cuándo. El agente elige **Ask to close it there** (pedir que se cierre allí). En la computadora del compañero, un aviso ofrece **Keep it open** o **Close and hand over**. Si nadie responde y el perfil no se está usando, se traspasa tras el tiempo de inactividad configurado en **Settings > Sync > Let another computer take a profile** (10 minutos por defecto). Nadie pierde la sesión en mitad de una llamada. Vea [Traspaso entre computadoras](/es/docs/sync/hand-over).

En los cambios de turno, el turno de tarde retoma la misma sesión iniciada que usó el de mañana, en su propia computadora, normalmente sin volver a iniciar sesión ni esperar un código de verificación.

## Proteja las consolas sensibles

Algunas consolas de clientes pueden causar daños reales: facturación, ajustes de dominio, paneles de pagos. En la pestaña **Security** del perfil:

- **Lock with PIN**: las cookies y los inicios de sesión guardados del perfil se cifran, y abrirlo pide su PIN, en cada computadora.
- **Close when idle**: el perfil se cierra tras un tiempo sin uso del ratón ni del teclado en su ventana (15 minutos por defecto). Si tiene bloqueo, vuelve a quedar bloqueado. Útil cuando un agente se aleja de un puesto compartido.

Los detalles están en [Perfiles bloqueados con PIN y ocultos](/es/docs/profiles/protection). Pida también a cada agente que active el inicio de sesión en dos pasos en su propia cuenta de PassKeel.

## Saber quién hizo qué

Los clientes suelen preguntar: «¿Quién entró en nuestra cuenta el martes?». Sus propios registros deberían ayudar a responder.

- **Team > Audit log** (owners y admins) lista invitaciones, cambios de rol, perfiles compartidos, cambios de permisos y transferencias. Puede buscar en él y usar **Export as CSV**.
- **Settings > Activity log** lista, en cada computadora, los perfiles abiertos y cerrados en ella, por una persona o por un script. Se queda en esa computadora.

Los registros de la propia consola del cliente siguen siendo la referencia principal de lo que ocurre dentro de su cuenta.

## Cuando se va un agente, o un cliente

Cuando un agente deja el equipo, un admin elige **Remove** en la pestaña **Members**. Su acceso termina, todas las claves que tenía se sustituyen y sus computadoras borran sus copias de los perfiles del equipo en la siguiente comprobación periódica. Las copias ya descargadas no se pueden recuperar, así que, con los clientes donde importe, pida también al cliente que cierre esa sesión y cambie la contraseña. Nuestro artículo [Cuando un empleado se va](/es/blog/when-an-employee-leaves) repasa la lista completa.

Cuando termina la relación con un cliente, quite su perfil de sus grupos para que nadie lo abra por costumbre, pida al cliente que retire su acceso por su lado y después mueva el perfil a la papelera.

## Lo que PassKeel no hace

PassKeel mantiene separadas las sesiones de cada cliente y le permite compartirlas sin compartir contraseñas. No gestiona los usuarios del cliente, no graba lo que hacen los agentes dentro de una consola y no es una VPN. Si un cliente solo permite el acceso desde ciertas direcciones IP, asigne a su perfil un proxy con una dirección fija que el cliente haya aprobado.

## Primeros pasos

Instale PassKeel desde Microsoft Store en la [página de descarga](/es/download). Cree un espacio de trabajo de equipo, cree un perfil para su cliente más grande con sus consolas como páginas de inicio y compártalo con dos agentes, solo con el permiso **Open**. Después, añada al resto de sus clientes de la misma manera.
