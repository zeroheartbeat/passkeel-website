---
layout: ../../layouts/LegalLayout.astro
title: Telemetría
description: El único ping de inicio que envía PassKeel, qué contiene, qué no contiene nunca y cómo desactivarlo.
updated: 7 de diciembre de 2026
---

PassKeel envía **un pequeño mensaje al iniciarse**, para que podamos contar las instalaciones y ver qué versiones de la aplicación y de Windows se utilizan. Esa es toda la telemetría de la aplicación.

## Qué contiene el ping de inicio

| Campo | Ejemplo | Para qué |
|---|---|---|
| Identificador de instalación | un identificador aleatorio que se crea al instalar PassKeel | Contar las instalaciones sin saber quién es usted |
| Versión de la aplicación | `2.1.1` | Saber qué versiones se utilizan y cuándo se puede retirar una antigua |
| Versión de Windows | `Windows 11 23H2` | Saber con qué versiones de Windows hay que probar y cuáles hay que admitir |

El identificador de instalación es aleatorio. No se deriva de su hardware, de su cuenta ni de su dirección de correo electrónico, y la telemetría no lo vincula con su cuenta.

## Qué no contiene nunca

- Nombres, notas o ajustes de los perfiles
- Los sitios web que usted visita, las direcciones de las páginas ni nada de lo que escribe
- Cookies, inicios de sesión guardados ni ningún dato de los perfiles
- Proxies, sus direcciones ni sus credenciales
- Duración de las sesiones, señales de actividad ni recuentos de lo que usted hace en la aplicación

## Cómo desactivarla

- En la aplicación: en **Settings**, desactive el interruptor de telemetría.
- O defina la variable de entorno **`PASSKEEL_NO_TELEMETRY=1`** para su usuario de Windows antes de iniciar PassKeel (útil en instalaciones gestionadas o automatizadas).

Desactivar la telemetría no cambia nada más en PassKeel.

## Keel Browser

Keel Browser se obtiene de Microsoft Store, y el Keel de la Store no envía ningún ping de instalación (la Store cuenta sus propias instalaciones). El navegador no envía nada de este tipo mientras usted navega.

El antiguo **programa de instalación** de Keel Browser, que ya no ofrecemos, enviaba un mensaje tras una instalación correcta: un identificador de instalación aleatorio (guardado en `%LOCALAPPDATA%\Keel\install-id`, para que una reinstalación no se contara dos veces), la versión de Keel y la versión de Windows. Podía desactivarse con **`/NOTELEMETRY`** o **`KEEL_NO_TELEMETRY=1`**.

## Qué no es telemetría

Algunas cosas las envía PassKeel porque son necesarias para el servicio que usted ha solicitado, y se rigen por la [Política de privacidad](/privacy), no por esta página: el inicio de sesión, las comprobaciones de licencia, la sincronización cifrada, las acciones de equipo y los registros de seguridad que allí se describen. Los informes de errores nunca se envían sin su consentimiento. Los paquetes de diagnóstico solo se envían si usted mismo los adjunta a un mensaje.
