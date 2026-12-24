---
title: 'Tus primeros 10 minutos con PassKeel: instalación desde la Store, primer perfil, primer proxy'
description: '¿Nuevo en PassKeel? Un recorrido tranquilo desde Microsoft Store hasta tu primer perfil abierto, con un proxy, y qué revisar por el camino.'
date: 2026-12-24
tags: ['proxies', 'guides']
---

Has oído que PassKeel mantiene las cuentas separadas en perfiles de navegador distintos y quieres probarlo en tu propio ordenador. Este artículo es para particulares que empiezan desde cero: sin cuenta, sin proxies y sin saber todavía qué botones importan. En unos diez minutos tendrás PassKeel instalado, una cuenta, un proxy en tu biblioteca y un primer perfil abierto en su propia ventana.

Necesitas tres cosas: un ordenador con Windows 10 (versión 2004 o posterior) o Windows 11, de 64 bits; una dirección de correo que puedas leer ahora mismo; y, si quieres, un proxy del proveedor que elijas. El proxy es opcional. PassKeel no vende proxies, y un perfil funciona sin él.

## Minutos 1-2: instalar desde Microsoft Store

Ve a la [página de descarga](/es/download) y elige la insignia **Download from the Microsoft Store**, y luego **Get** (o **Install**) en la Store. También puedes buscar **PassKeel** en la aplicación de la Store. Si prefieres un terminal, esto hace lo mismo:

```powershell
winget install --id 9NVJFL3XC41F --source msstore
```

Algunas cosas que conviene saber, porque ahorran preguntas después:

- **Sin derechos de administrador.** PassKeel se instala solo para tu usuario de Windows.
- **Una instalación lo incluye todo.** La aplicación, su servicio en segundo plano y el navegador Keel vienen juntos. No instalas Chrome, ni un entorno de ejecución, ni nada más.
- **Las actualizaciones son automáticas.** La Store mantiene PassKeel al día en segundo plano.

Abre **PassKeel** desde el menú Inicio. La primera vez prepara su navegador en segundo plano. Si ves "Getting the browser ready… You can create profiles in a moment.", espera unos segundos.

## Minutos 2-4: crear tu cuenta

Todo el que usa PassKeel tiene una cuenta, también en el plan Free. La creas dentro de la aplicación; en el sitio web no hay registro.

1. En la página de inicio de sesión, bajo "New to PassKeel?", elige **Create a free account**.
2. Escribe tu **E-mail** y una **Password**. Un medidor muestra la fortaleza, y necesitas al menos **Good**. Varias palabras sin relación entre sí, o una contraseña creada por tu gestor de contraseñas, lo consiguen fácilmente.
3. Marca **I agree to the Usage policy** (**Read** la muestra ahí mismo) y elige **Create account**.

Verás **Check your inbox**. Abre el correo de PassKeel, elige el enlace y luego **Confirm my e-mail address**. Deja abierta la ventana de PassKeel: detecta la confirmación en pocos segundos, muestra "E-mail confirmed. Signing you in…" e inicia la sesión por sí sola.

Si no llega nada, mira en la carpeta de spam y luego usa **Resend e-mail**. Si lees el correo en el móvil, **Link won't open on this computer?** te permite pegar el enlace en la aplicación.

El plan Free no pide tarjeta. Incluye 5 perfiles de navegador, con el navegador antidetección, proxies, extensiones y Mails. Es más que suficiente para una primera prueba.

<div class="pk-note pk-tip">

Ya que estás en las pantallas de la cuenta: merece la pena activar ahora el inicio de sesión en dos pasos. Abre **Account**, busca **Two-step sign-in** en **Security**, elige **Set up** y escanea el código QR con tu aplicación de autenticación. Guarda los 10 códigos de recuperación que aparecen; solo se muestran una vez.

</div>

## Minutos 4-6: añadir tu primer proxy

Un proxy da a un perfil su propia dirección IP: los sitios que visitas en ese perfil ven la dirección del proxy en lugar de tu conexión de casa. Si solo quieres separar, por ejemplo, tus cuentas personales de las de tus aficiones en tu propia red, puedes saltarte este paso y volver más tarde.

Para añadir uno:

1. Abre **Proxies** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) y elige **Add proxy** y luego **One proxy…**.
2. Pega el proxy en **Paste a proxy (optional)**. Funcionan las formas más comunes, por ejemplo `203.0.113.7:1080:user:pass` o `socks5://user:pass@203.0.113.7:1080`. Los campos de abajo se rellenan solos.
3. Dale un **Name (optional)** que reconozcas, como `Mi país` o `Londres`.
4. Deja marcada **Check it after adding** y elige **Add proxy**.

La comprobación se conecta a través del proxy y muestra su **IP address**, **Location**, **Network** y **Speed**. La ubicación sale de una base de datos en tu ordenador, así que consultarla no envía nada a ninguna parte. Si la base de datos aún se está descargando, la ubicación aparece como Unknown durante un rato.

Si la comprobación falla, dice por qué con palabras sencillas: "wrong password", "can't connect", "wrong type", etc. La mayoría de los problemas de la primera vez son una contraseña mal escrita o el tipo equivocado (HTTP en lugar de SOCKS5). PassKeel admite HTTP, HTTPS y SOCKS5.

¿No sabes qué tipo de proxy comprar? [Elegir proxies](/es/docs/proxies/choosing) compara proxies de centro de datos, residenciales, ISP y móviles sin recomendar ningún proveedor. Para las cuentas en las que inicias sesión a diario, suele funcionar mejor una dirección estable (o una sesión «sticky»).

## Minutos 6-8: crear tu primer perfil

Vuelve a **Browser profiles** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) y elige **New browser profile**, o pulsa <kbd>N</kbd>. Solo el nombre es obligatorio.

- **Name**: algo que puedas buscar después, como `Compras personales` o `Foro de aficiones`.
- **Device**: **Windows** o **macOS**, el sistema que ven los sitios. Por defecto es el de tu ordenador y no se puede cambiar después. En un PC con Windows, déjalo en Windows para obtener el resultado más coherente.
- **Proxy**: elige el que acabas de añadir. El diálogo lo recuerda: "Time zone, language and location follow the proxy." Si te saltaste el paso del proxy, deja el campo vacío; el perfil usará tu propia conexión. También puedes elegir **Paste a new proxy** aquí mismo.
- **Group** y **Tags** son opcionales. Ignóralos por ahora.

Elige **Create and open** o pulsa <kbd>Intro</kbd>.

No has configurado ninguna huella digital, y no hace falta. Para cada perfil nuevo, PassKeel genera un conjunto de ajustes coherente que parece un ordenador real: una identidad de navegador que coincide con su versión de Keel, el tamaño y la escala de tu pantalla, una tarjeta gráfica de la misma familia que la tuya, las fuentes que trae la versión de Windows declarada, y una zona horaria, idiomas y ubicación tomados del proxy. Si quieres saber qué es una huella digital, lee [Qué es la huella digital del navegador, con palabras sencillas](/es/blog/browser-fingerprint-in-plain-words).

## Minutos 8-10: trabajar en él y cerrarlo

Antes de abrir la ventana, PassKeel comprueba el proxy si no se ha comprobado en los últimos cinco minutos. Si el proxy no funciona, el perfil **no se abre**, para que tu dirección IP real no quede expuesta por accidente. La fila muestra entonces una insignia roja **Didn't open**; haz clic en ella para ver el motivo y la solución.

Cuando se abre la ventana, su título muestra el nombre del perfil entre corchetes. Es una ventana normal de Chromium: inicia sesión en tus sitios, abre pestañas, añade extensiones desde Chrome Web Store. Todo se queda dentro de este perfil. Crea un segundo perfil, inicia sesión allí con otra cuenta, y los dos nunca verán las cookies del otro.

Cuando termines, cierra la ventana o elige **Close** en la fila. PassKeel guarda el perfil, y la próxima vez seguirás donde lo dejaste, con las mismas pestañas.

## Lo que PassKeel no hace

Es mejor conocer los límites desde el primer día:

- **No es una VPN.** Tus otras aplicaciones y tu navegador habitual siguen usando tu propia conexión. Solo los perfiles con proxy usan ese proxy.
- **No te hace anónimo.** Una huella coherente y una IP distinta mantienen los perfiles separados, pero en cuanto inicias sesión en una cuenta, el sitio sabe que eres tú.
- **No cambia las reglas de un sitio.** Si un sitio limita cuántas cuentas puede tener una persona, sigue sus reglas. PassKeel es para las cuentas a las que tienes derecho.

## Qué hacer después

Algunos pasos siguientes, cuando el primer perfil ya te resulte normal:

- Si usas más de un ordenador, un plan con sincronización (a partir de Solo) cifra cada perfil y lo pone a tu disposición en tus otros ordenadores. Con el plan Free, los perfiles se quedan en este ordenador.
- Separar trabajo y vida personal es el primer uso más habitual: consulta [Trabajo y vida personal en un solo portátil, sin que se mezclen nunca](/es/blog/work-and-personal-on-one-laptop).
- Si la zona horaria o el idioma no parecen correctos, [Cómo hacer que un perfil concuerde con su proxy](/es/blog/matching-profile-to-proxy) explica la **Location warning** y **Match the proxy**.
- La versión completa, paso a paso, de este artículo está en el [Inicio rápido](/es/docs/getting-started).

## Primeros pasos

Consigue PassKeel en Microsoft Store desde la [página de descarga](/es/download), crea tu cuenta gratuita en la aplicación y abre tu primer perfil. Dentro de diez minutos tendrás tu primer navegador separado.
