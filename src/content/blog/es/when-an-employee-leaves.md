---
title: 'Cuando un empleado se va: quedarse con las cuentas, no con el riesgo'
description: 'Cómo asegurarse de que los perfiles de navegador en los que trabajaba alguien se quedan en la empresa cuando se va, y cómo cerrar su acceso limpiamente en PassKeel.'
date: 2026-12-13
tags: ['teams', 'sharing', 'guides']
---

Alguien de su equipo presenta su renuncia. Durante dos años ha llevado sus tiendas en marketplaces, las redes sociales de sus clientes o sus cuentas de publicidad. Cada una de esas cuentas vive en un perfil de navegador que abre todos los días. La pregunta que nadie hizo cuando entró se vuelve importante de repente: **¿de quién son esos perfiles?**

Este artículo es para propietarios de negocios, responsables de equipo y de operaciones que usan PassKeel en equipo. Explica cómo organizarlo todo para que una salida sea rutina, y qué hacer el día en que alguien se va.

## El problema: cuentas que viven en el navegador de una sola persona

Cuando cada cual trabaja en su propio navegador, las cuentas de la empresa acaban en sitios que la empresa no controla: un perfil personal de Chrome, un portátil que se va a casa, un gestor de contraseñas ligado a un correo privado. Cuando la persona se va, hay dos desenlaces. O lo entrega todo con cuidado y no se pierde nada, o una tienda o una cuenta de publicidad queda bloqueada tras una sesión que ya no existe y un dispositivo de 2FA que acaba de salir por la puerta.

Ninguno de los dos debería depender de cómo vaya la despedida. La solución es decidir desde el primer día dónde viven los perfiles de trabajo.

## Paso uno: los perfiles de trabajo viven en un espacio de equipo

PassKeel organiza los perfiles en **espacios de trabajo** (workspaces). Cada cuenta tiene **My profiles**, su espacio personal. Un **espacio de equipo** se comparte con las personas con las que trabaja y está incluido en todos los planes con sincronización; cuántas personas puede invitar depende de las plazas de su plan (Pro tiene 3, Team 10, Scale 30, con plazas adicionales en Team y Scale).

En una salida, la diferencia importa:

- Los perfiles de un **equipo** pertenecen al equipo. Están cifrados con la clave del equipo, no con la de una persona. Cuando alguien se va, los perfiles se quedan; solo termina su acceso.
- Los perfiles de **My profiles** pertenecen a la cuenta de esa persona.

Así que la regla más útil es sencilla: **las cuentas de la empresa se abren en perfiles del equipo.** Si alguien creó perfiles en su espacio personal antes de que existiera el equipo, puede seleccionarlos y elegir **Move to another workspace** para llevarlos a un equipo en el que sea owner, admin o manager. El perfil debe estar cerrado en todas partes y sus comparticiones terminan; después lo vuelve a compartir desde el equipo. Un member no puede mover perfiles al equipo, pero sí transferirlos a un compañero (más abajo).

## Paso dos: el rol más pequeño que permita trabajar

Los roles deciden lo que una salida puede llevarse. PassKeel tiene cinco:

| Rol | Qué permite |
|---|---|
| **Owner** | Todo, incluida la facturación y ceder el equipo |
| **Admin** | Todos los perfiles; invitaciones, roles y bajas (no de otros admins) |
| **Manager** | Todos los perfiles; crea y comparte perfiles |
| **Member** | Solo los perfiles compartidos con él, con los permisos dados |
| **Viewer** | Ve los nombres y quién tiene un perfil abierto; no puede abrir perfiles |

La mayoría del personal operativo puede ser **member**, con solo los perfiles que necesita. Al compartir, usted elige qué puede hacer cada uno: **Open**, **Edit settings**, **See proxy password**, **Export data and automate**. Quien nunca pudo exportar cookies ni ver una contraseña de proxy tiene mucho menos que llevarse. Compartir un **grupo** en lugar de perfiles sueltos lo mantiene ordenado: los perfiles nuevos del grupo se comparten solos, y un perfil que sale del grupo deja de compartirse.

## El día de la salida

### 1. Ver a qué tenía acceso

Los owners y admins pueden abrir **Team > Audit log**. Registra comparticiones y cambios de permisos, transferencias, perfiles que entraron o salieron del equipo, cambios de rol y altas y bajas, cada uno con el ordenador y la hora. Con **Export as CSV** obtiene una copia para sus registros. La pestaña **Browser profiles** del equipo y la pestaña **Access** de cada perfil muestran quién tiene acceso a qué.

### 2. Traer los perfiles de trabajo de su espacio personal, si los hay

Si la persona guardaba perfiles de trabajo en **My profiles**, pídale antes de que se vaya que los mueva al equipo con **Move to another workspace** (si su rol lo permite) o que se los dé a un compañero con una **transferencia**: **Transfer…** en el menú de la fila y después el correo de PassKeel del compañero. Una transferencia es definitiva: el perfil pasa a la otra cuenta con todas sus versiones y datos, y cuenta en el plan de esa cuenta. El compañero la acepta en PassKeel.

Este paso necesita la colaboración de quien se va, y justo por eso importa el paso uno: los perfiles que estuvieron en el equipo desde el principio no lo necesitan.

### 3. Cerrar lo que siga abierto

Si un perfil sigue abierto en su ordenador, se aplican las reglas de traspaso de PassKeel. Si ese ordenador lleva más de 10 minutos sin responder, un **owner o admin** del equipo puede elegir **Take over…** y abrir el perfil desde su última versión subida. Los cambios que el otro ordenador no había sincronizado se conservan como versión en conflicto si vuelve; nada se pierde sin aviso.

### 4. Quitarle del equipo

En **Members**, elija **Remove**. Su acceso termina en ese momento y se sustituye cada clave que tenía; las copias que ya descargó no se pueden recuperar. Sus ordenadores borran sus copias de los perfiles del equipo en su siguiente conexión, alrededor de un minuto después.

Si la persona es admin, solo el owner puede quitarla. Si es owner, primero cede el equipo a un admin con **Make owner…**.

### 5. Cerrar el círculo en los propios sitios

Quitar a alguien le impide abrir los perfiles del equipo y leer lo que se guarde desde ese momento. No deshace lo que ya vio. Quien podía abrir un perfil podría, con algo de esfuerzo, haber copiado sus cookies. Para las cuentas importantes:

- cierre las demás sesiones de la cuenta en el propio sitio, si lo permite,
- cambie la contraseña y traslade la 2FA que estaba en su teléfono,
- revise la lista de usuarios o administradores del sitio y quite la suya.

PassKeel no puede hacer esas partes por usted, porque ocurren en el sitio de otra empresa.

## Por qué es mejor que una hoja de contraseñas

La alternativa habitual es un documento compartido con los accesos. Cuando alguien se va, se cambia cada contraseña, se espera que nadie guardara una copia y se vuelve a iniciar sesión en cada cuenta. Con perfiles de equipo, los compañeros siguen trabajando en los mismos perfiles con la sesión iniciada, quien se va pierde el acceso en un paso, y el registro de auditoría muestra lo que pasó. Sigue cambiando contraseñas donde importa, pero a su ritmo, no con prisas.

## Lo que PassKeel no hace

Para que los límites queden claros: PassKeel no es un gestor de contraseñas ni un sistema de RR. HH. No recupera datos que alguien ya descargó y no cambia las reglas de los sitios que usa su equipo. Si una plataforma exige que cada persona tenga su propio acceso en lugar de uno compartido, cumpla sus reglas; PassKeel funciona igual de bien con un perfil por persona y por cuenta.

## Para empezar

Si su equipo ya usa PassKeel, abra **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) y compruebe dónde viven hoy sus perfiles de empresa. Si no, [descargue PassKeel](/es/download) desde Microsoft Store y lea [Espacios de trabajo, roles e invitaciones](/es/docs/teams/workspaces) y [Compartir, permisos y transferencias](/es/docs/teams/sharing). Para la visión de conjunto, consulte [Equipos en PassKeel: roles, uso compartido y transferencias](/es/blog/teams-roles-sharing-transfers).
