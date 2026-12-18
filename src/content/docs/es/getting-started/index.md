---
title: 'Inicio rápido'
slug: getting-started
description: 'De la descarga a su primer perfil abierto en unos diez minutos. Instale PassKeel, cree su cuenta, añada un proxy y abra un perfil.'
keywords: 'quick start install sign up first profile proxy setup begin tutorial inicio rápido instalar registrarse primer perfil proxy configuración empezar tutorial primeros pasos'
---

PassKeel ejecuta muchos perfiles de navegador independientes en paralelo en Windows. Cada perfil tiene sus propias cookies, su almacenamiento, sus extensiones, su proxy y una identidad del dispositivo coherente (su *huella digital*), y se abre en su propia ventana de Keel, nuestro navegador basado en Chromium. Junto a sus perfiles de navegador, [Mails](/docs/mails) lee el correo de todos sus negocios, cada cuenta por su propia red, y [Outreach](/docs/outreach) (Pro y superiores) escribe a sus leads desde su propio dominio.

Esta página es la versión corta. Cada paso enlaza con una página con los detalles.

## Antes de empezar

- Una computadora con **Windows 10 u 11 de 64 bits**.
- Una dirección de correo electrónico que pueda leer ahora: confirmará su cuenta por correo.
- Opcional: uno o varios **proxies** (HTTP, HTTPS o SOCKS5) del proveedor que prefiera. PassKeel no vende proxies. Un perfil funciona sin proxy, pero entonces usa su propia conexión a internet y su dirección IP.

## 1. Instalar PassKeel

Obtenga PassKeel en Microsoft Store: use la insignia **Download from the Microsoft Store** de la [página de descarga](/download) o ejecute `winget install --id 9NVJFL3XC41F --source msstore`. Se instala solo para su usuario de Windows, así que no pide derechos de administrador, y el navegador viene incluido. Microsoft Store mantiene PassKeel actualizado.

Detalles: [Instalar PassKeel](/docs/getting-started/install).

## 2. Crear su cuenta

PassKeel se abre en la página de inicio de sesión. Elija **Create a free account** (crear una cuenta gratuita), introduzca su dirección de correo y una contraseña, marque **I agree to the Usage policy** (acepto la política de uso) y elija **Create account** (crear cuenta). Abra el enlace de confirmación que le enviamos por correo; la app inicia sesión por sí sola. ¿Compró antes un plan en [Precios](/pricing)? Cree la cuenta con la misma dirección de correo que introdujo en el proceso de pago; el plan se aplica en cuanto la confirme.

Todos los usuarios tienen una cuenta, también en Free. El plan Free admite 5 perfiles, con el navegador antidetección, los proxies, las extensiones y Mails, y no requiere tarjeta.

Detalles: [Crear su cuenta e iniciar sesión](/docs/getting-started/account).

## 3. Añadir proxies <span id="3-add-proxies"></span>

Este paso es opcional, pero cada cuenta debería tener su propia dirección IP. Abra **Proxies**, elija **Add proxy** (añadir proxy) y luego **One proxy…** (un proxy). Pegue el proxy en cualquier formato habitual, por ejemplo:

```
203.0.113.7:1080:user:pass
socks5://user:pass@203.0.113.7:1080
```

Los campos se rellenan solos. Dé al proxy un nombre que reconozca, deje marcado **Check it after adding** (comprobarlo después de añadirlo) y elija **Add proxy**. La comprobación muestra si funciona, su dirección IP, su ubicación, su red y su velocidad.

Detalles: [Añadir y gestionar proxies](/docs/proxies/add).

## 4. Crear y abrir un perfil

Vuelva a **Browser profiles** (perfiles de navegador) y elija **New browser profile** (nuevo perfil de navegador), o pulse <kbd>N</kbd>. Solo el nombre es obligatorio. Elija el proxy que acaba de añadir y luego **Create and open** (crear y abrir), o pulse <kbd>Enter</kbd>.

PassKeel genera una huella digital completa y coherente para el perfil, y ajusta su zona horaria, su idioma y su ubicación a partir de la ubicación del proxy. El perfil se abre en su propia ventana, con el nombre del perfil como título.

Detalles: [Su primer perfil](/docs/getting-started/first-profile).

## 5. Trabajar y cerrar

Use la ventana como cualquier ventana de Chrome: inicie sesión en sus sitios, instale extensiones, abra pestañas. Cuando termine, cierre la ventana o elija **Close** (cerrar) en la lista. La próxima vez, el perfil continúa donde lo dejó, con sus pestañas.

Mientras tenga la sesión iniciada, el perfil se cifra y se sube para que también esté disponible en sus otras computadoras. Consulte [Cómo funciona la sincronización en la nube](/docs/sync/how-it-works).

## Qué hacer a continuación

- Conozca la [lista de perfiles](/docs/getting-started/profile-list) y sus [atajos de teclado](/docs/getting-started/keyboard-shortcuts).
- Cree muchos perfiles a la vez a partir de una [plantilla o una importación](/docs/profiles/create).
- Entienda cada [ajuste de la huella digital](/docs/profiles/fingerprint) y cómo un perfil [se ajusta a su proxy](/docs/proxies/location).
- Comparta perfiles con su equipo: [Espacios de trabajo y roles](/docs/teams/workspaces).
- Automatice: la [API local](/docs/local-api) y [Puppeteer, Playwright y Selenium](/docs/automation/connect).

<div class="pk-note pk-info">

PassKeel mantiene los perfiles separados y hace que cada uno parezca una computadora corriente y coherente. No hace a nadie «indetectable», y cada sitio fija sus propias reglas sobre las cuentas múltiples. Úselo para trabajo legítimo, dentro de las condiciones de cada sitio y de nuestra [política de uso aceptable](/aup).

</div>
