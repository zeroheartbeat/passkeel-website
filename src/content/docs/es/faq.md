---
title: 'Preguntas frecuentes'
nav: 'Preguntas frecuentes'
slug: faq
description: 'Respuestas breves sobre qué es PassKeel, huellas digitales, proxies, sincronización y cifrado, equipos, automatización, planes y plataformas.'
keywords: 'faq questions antidetect browser multiple accounts fingerprint proxy sync encryption mac linux price free automation selenium puppeteer adspower multilogin gologin import preguntas frecuentes navegador antidetección cuentas múltiples huella digital sincronización cifrado precio gratis automatización importar'
---

## General

### ¿Qué es PassKeel?

Una app de escritorio para ejecutar muchos perfiles de navegador independientes. Cada perfil tiene sus propias cookies, su almacenamiento, sus extensiones, su proxy y su identidad del dispositivo (huella digital), así que las cuentas que usa en él se mantienen separadas. Los perfiles se sincronizan entre sus computadoras y se pueden compartir con un equipo. Consulte [Primeros pasos](/docs/getting-started).

### ¿Para qué sirve?

Para gestionar varias cuentas que tiene derecho a usar: agencias que llevan las cuentas sociales y de anuncios de sus clientes, equipos de comercio electrónico con varias tiendas, QA y pruebas desde distintas ubicaciones y dispositivos, y para mantener separadas las identidades del trabajo y personales. No debe usarse para fraude, spam, eludir bloqueos ni incumplir las condiciones de los sitios; consulte la [política de uso aceptable](/aup).

### ¿Qué navegador usa?

Cada perfil se ejecuta en Keel Engine, nuestra propia compilación de Chromium 160. Consulte [Keel Browser](/docs/keel-browser#the-engine-inside-passkeel).

### ¿En qué sistemas funciona?

Windows 10 y 11, de 64 bits. PassKeel se instala desde Microsoft Store (o con winget; consulte [Instalar PassKeel](/docs/getting-started/install)), que lo mantiene actualizado. macOS y Linux están previstos.

### ¿Es gratis?

Sí, con 5 perfiles, el navegador antidetección, los proxies, las extensiones y Mails, y sin límites diarios de apertura. Los planes de pago (Solo 7 US$, Pro 19 US$, Team 49 US$ y Scale 129 US$ al mes, alrededor de un 30 % menos con facturación anual) añaden perfiles, miembros y sincronización cifrada, además de la API local (Solo), la grabadora, las programaciones y Outreach (Pro); el proceso de pago abrirá pronto. Consulte [Planes y límites](/docs/account/plans).

### ¿Puedo crear mi cuenta en el sitio web?

No. Su cuenta se crea dentro de la app PassKeel; el sitio web no tiene inicio de sesión ni registro. Puede comprar antes un plan en [Precios](/pricing): introduzca en el proceso de pago la dirección de correo que usa (o usará) para PassKeel. El plan sigue a ese correo; si aún no hay ninguna cuenta con él, cree una en la app con el mismo correo y el plan se aplicará en cuanto lo confirme. Consulte [Crear su cuenta](/docs/getting-started/account) y [Comprar un plan](/docs/account/plans#buy-a-plan).

## Perfiles y huellas digitales

### ¿Cada perfil recibe una huella digital distinta?

Sí. Un perfil nuevo recibe un dispositivo completo y coherente: versión del navegador, sistema operativo, pantalla, tarjeta gráfica, fuentes, idiomas, zona horaria y el resto, elegidos juntos para que coincidan. Puede cambiar cualquier ajuste. Consulte [Ajustes de la huella digital](/docs/profiles/fingerprint).

### ¿Puede un sitio saber que uso PassKeel?

Los ajustes se aplican dentro del motor del navegador antes de que carguen las páginas, no mediante una extensión ni un script inyectado, y `navigator.webdriver` sigue siendo false incluso con herramientas de automatización conectadas. No prometemos que ningún sitio pueda notarlo nunca; los sitios combinan muchas señales, incluido su comportamiento y la reputación de su dirección IP. Mantenga cada perfil coherente y use un proxy adecuado.

### ¿Puedo abrir un perfil en una computadora con otra tarjeta gráfica?

Sí. Un perfil conserva la tarjeta gráfica que declara en cualquier computadora. Consulte [Usar un perfil en otras computadoras](/docs/profiles/other-computers).

### ¿Puedo importar perfiles de otra app?

Sí, desde una hoja de cálculo de perfiles y proxies, y cookies en los formatos habituales. Consulte [Crear perfiles](/docs/profiles/create) y [Cookies](/docs/profiles/cookies).

## Proxies

### ¿Necesito un proxy?

No para usar PassKeel, pero sin proxy todos los perfiles comparten la dirección IP de su computadora. Para mantener las cuentas separadas, dé a cada perfil su propio proxy en la ubicación adecuada. Consulte [Elegir un proxy](/docs/proxies/choosing).

### ¿Qué proxies funcionan?

Proxies HTTP, HTTPS y SOCKS5, con o sin credenciales. PassKeel no vende proxies. Consulte [Añadir proxies](/docs/proxies/add).

### ¿PassKeel ajusta la zona horaria y el idioma al proxy?

Sí. La zona horaria, los idiomas, la geolocalización y WebRTC siguen la ubicación de salida del proxy, salvo que los defina a mano. Consulte [Ubicación a partir del proxy](/docs/proxies/location).

## Sincronización y seguridad

### ¿La sincronización está cifrada?

Sí: cada perfil se cifra en su computadora (AES-256-GCM) antes de subirse. PassKeel también guarda una copia de recuperación sellada de la clave de su cuenta para que pueda restablecer una contraseña olvidada sin perder perfiles, lo que significa que técnicamente podríamos descifrar los perfiles sincronizados. Los perfiles configurados como «Solo en esta computadora» (**Only on this computer**) nunca salen de ella. Consulte [Cómo se cifra](/docs/sync/how-it-works#how-its-encrypted).

### ¿Puedo usar el mismo perfil en dos computadoras a la vez?

No: un perfil sincronizado está abierto en una sola computadora a la vez, y PassKeel lo traspasa. Consulte [Traspaso](/docs/sync/hand-over).

### ¿Dónde se guardan mis datos?

En la UE (Alemania). Consulte la [Política de privacidad](/privacy).

### ¿Y si olvido mi contraseña?

Restablézcala por correo; sus perfiles sincronizados se conservan. Consulte [Restablecer una contraseña olvidada](/docs/account/security#reset-a-forgotten-password).

## Equipos

### ¿Cómo funcionan los equipos?

Un espacio de trabajo de equipo tiene sus propios perfiles y miembros con roles (owner, admin, manager, member, viewer). Comparta perfiles con permisos o transfiéralos. Consulte [Espacios de trabajo y roles](/docs/teams/workspaces).

### ¿Puede alguien con quien comparto un perfil copiar sus cookies?

Con esfuerzo, sí: tiene los datos del perfil en su computadora cuando lo abre. Comparta solo con personas de confianza. Consulte [Permisos](/docs/teams/sharing#permissions).

## Automatización

### ¿Puedo automatizar perfiles?

Sí, de tres maneras: la [grabadora](/docs/automation) sin código, el [sincronizador de ventanas](/docs/automation/synchronizer) y la [API local](/docs/local-api) con Puppeteer, Playwright o Selenium.

### ¿Están los SDK en npm y PyPI?

Todavía no. Consulte [SDK](/docs/sdks) para saber cómo instalarlos.

### ¿PassKeel resuelve CAPTCHA?

No.

## Ayuda

### Algo no funciona. ¿Qué les envío?

Un [paquete de diagnóstico](/docs/troubleshooting/support-bundle). Empiece por [Solución de problemas](/docs/troubleshooting).
