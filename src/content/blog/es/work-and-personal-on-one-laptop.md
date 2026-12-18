---
title: 'Trabajo y vida personal en un solo portátil, sin que se mezclen nunca'
description: 'Un portátil, dos vidas: cómo mantener la navegación del trabajo y la personal en perfiles de PassKeel separados, para que sesiones, cookies, historial y extensiones nunca se crucen.'
date: 2026-12-12
tags: ['guides', 'security']
---

Casi todos lo hacemos: un portátil para todo. El correo del trabajo en una pestaña, el suyo en la siguiente. La cuenta de Google de la empresa y la personal peleándose por ser la «predeterminada». Anuncios de compras que le siguen hasta una presentación en el trabajo. Un historial que mezcla investigación para clientes con planes de vacaciones.

Los navegadores han intentado arreglarlo con perfiles y selectores de cuentas, y ayudan un poco. Pero en el día a día las cosas siguen filtrándose: hace clic en un enlace en la ventana equivocada, una extensión que instaló para el trabajo lee cada sitio que visita en casa y las páginas de inicio de sesión siguen adivinando qué cuenta quería usar.

Este artículo es para quien quiera una línea clara entre el trabajo y el resto de su vida en una sola computadora. Muestra una configuración sencilla de PassKeel que los mantiene totalmente separados, y es gratuita hasta 5 perfiles.

## Qué debería significar realmente «separado»

Cuando separa el trabajo de lo personal, quiere algo más que dos ventanas. Cada lado debe tener sus propios:

- **inicios de sesión y cookies**, para que iniciar sesión en un lado nunca le haga entrar, ni salir, en el otro,
- **historial y contraseñas guardadas**,
- **extensiones**, para que una herramienta del trabajo no vea su navegación personal ni al revés,
- **ajustes y páginas de inicio**, para que cada lado se abra directamente en lo que necesita.

Un perfil de PassKeel es justo eso: un navegador aparte con sus propias cookies, inicios de sesión guardados, historial y extensiones. Dos perfiles en el mismo portátil no saben nada el uno del otro. Cada uno tiene además su propia [huella digital del navegador](/es/blog/fingerprint-consistency), así que para los sitios web parecen dos computadoras distintas y no una persona cambiando de cuenta.

## La configuración sencilla: dos perfiles, quizá tres

Instale PassKeel, elija **New browser profile** (o pulse <kbd>N</kbd>) y póngale un nombre. Solo hace falta el nombre; lo demás puede esperar.

Una configuración que sirve a la mayoría:

1. **Trabajo**: su correo del trabajo, calendario, chat y las herramientas de su empleo.
2. **Personal**: su propio correo, banca, compras y redes sociales.
3. Opcionalmente, **Proyecto personal** o **Freelance**, si tiene uno. Mantenerlo separado de su trabajo principal suele ser sensato de todos modos.

Inicie sesión en las cuentas de cada lado dentro de su propio perfil. A partir de ahí, abrir el perfil Trabajo abre su mundo laboral, con la sesión ya iniciada; abrir Personal abre el suyo.

### Las páginas de inicio ahorran unos clics cada día

Cada perfil puede tener páginas de inicio: Trabajo se abre en su bandeja de entrada y calendario, y Personal en lo que usted quiera. Es un detalle, pero hace que cambiar de contexto sea algo deliberado y no un lío.

### Tráigase su navegador actual

No tiene que empezar de cero. PassKeel puede importar una carpeta de perfil de Chrome o Chromium: cierre Chrome primero, pegue la ruta de la carpeta del perfil y elija si copiar marcadores (activado por defecto) e historial (desactivado por defecto). También se copian las cookies, con una excepción que PassKeel explica claramente: las cookies más recientes de Google Chrome vinculadas a la aplicación no las puede leer ningún otro programa, así que tendrá que volver a iniciar sesión en algunos sitios. Los detalles están en [Crear, clonar, plantillas e importar](/es/docs/profiles/create).

## Extensiones: la parte que se olvida

Las extensiones son por donde más se filtra el trabajo en lo personal. Un buscador de cupones, un corrector gramatical o un asistente de IA que pide leer todos los sitios ve todo lo que hace en ese navegador.

En PassKeel, las extensiones pertenecen a un perfil. Instale su gestor de contraseñas y las extensiones de compras en Personal, y solo las herramientas que necesita su trabajo en Trabajo. Cuando una extensión pide leer todos los sitios, PassKeel la marca como **Can read all sites** y le pide confirmación al añadirla a la biblioteca: un buen momento para preguntarse si debe estar en ese lado.

## Mantenga privado lo privado

Si otras personas usan su portátil de vez en cuando (su pareja, un hijo haciendo deberes, un compañero mirando por encima del hombro), algunas protecciones de PassKeel encajan bien con esta configuración:

- **Lock with PIN**, en la pestaña **Security** del perfil, cifra sus cookies e inicios de sesión guardados, y abrirlo requiere su PIN. Ideal para el perfil donde está su banco.
- **Hide** quita un perfil de la lista hasta que elige **Show hidden profiles…** e introduce su PIN. Ocultar no es cifrar, solo lo saca de la vista: úselo junto con el bloqueo para todo lo importante.
- **Close when idle** cierra al cabo de un rato un perfil que olvidó cerrar.

Desde PassKeel 2.1.4, una vez introducido su PIN no se lo vuelve a pedir durante 5 minutos, y bloquear Windows termina ese tiempo antes. Más en [Introduzca su PIN una vez y trabaje 5 minutos](/es/blog/pin-once-for-five-minutes) y [Bloquear, ocultar y cerrar sesión](/es/blog/lock-and-hide-profiles-on-shared-computers).

## ¿Un portátil de la empresa? Revise primero las normas

Si el portátil es de su empleador, siga la política informática de su empresa antes de instalar software o usarlo para navegar por motivos personales. Muchas empresas permiten cierto uso personal y otras no. Y en un portátil personal que también usa para trabajar, pregunte si a su empleador le parece bien tener las cuentas de la empresa en un perfil de navegador aparte. A la mayoría sí; algunas exigen un navegador gestionado.

PassKeel está hecho para mantener ordenadas y separadas las cuentas que usted tiene derecho a usar. No es una forma de saltarse las normas de una empresa o de un sitio web.

## Solo en esta computadora, o en todas

A partir de Solo, PassKeel puede sincronizar los perfiles, cifrados, con su cuenta, para que estén también en sus otras computadoras y vuelvan si pierde o cambia el portátil. Para separar trabajo y vida personal, puede elegir perfil por perfil:

- Sincronice Personal para que le siga a la computadora de casa.
- Ponga Trabajo en **Only on this computer** si su empresa prefiere que los datos de trabajo se queden en el equipo del trabajo. La sincronización nunca lo sube.

Vea [Oficina y casa: los mismos perfiles en cada computadora](/es/blog/office-and-home-profiles-everywhere) para saber cómo funciona la sincronización en el día a día.

## Lo que esto no hace

Para dejar claros los límites:

- **No es una VPN.** Ambos perfiles usan su conexión a internet normal, salvo que dé un proxy a un perfil. Los sitios siguen viendo la dirección IP de su red.
- **No le hace anónimo.** Los perfiles separados evitan que sus dos vidas se mezclen en el navegador. No ocultan lo que hace a la red de su empleador, a su proveedor de internet ni a los sitios en los que inicia sesión.
- **No cambia sus cuentas.** Su cuenta de Google del trabajo sigue siendo su cuenta del trabajo; solo que ahora vive en su propio navegador.

## Para empezar

1. [Obtenga PassKeel en Microsoft Store](/es/download) y cree una cuenta gratuita. El plan Free incluye hasta 5 perfiles.
2. Cree un perfil **Trabajo** y un perfil **Personal**, e inicie sesión en las cuentas de cada lado dentro de su propio perfil.
3. Añada páginas de inicio, mueva cada extensión al lado que le corresponde y bloquee el perfil que menos querría que abriera otra persona.

¿Nuevo en PassKeel? [Su primer perfil](/es/docs/getting-started/first-profile) le guía en los primeros minutos.
