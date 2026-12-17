---
title: 'Automatizar perfiles con la API local'
description: 'Tres formas de automatizar perfiles de PassKeel, de la grabadora sin código a Playwright, y cómo la API local mantiene intacta la identidad de cada perfil.'
date: 2026-11-21
tags: ['automatización', 'desarrolladores', 'guías']
---

En cuanto usted maneja más de unos pocos perfiles, el trabajo dentro de ellos empieza a repetirse. Revisar los pedidos de doce tiendas cada mañana. Publicar el mismo anuncio en cinco cuentas de clientes. Ejecutar una batería de pruebas desde ocho ubicaciones. PassKeel le ofrece tres formas de automatizar ese trabajo, y las tres comparten una idea: sea lo que sea lo que controle un perfil, el perfil sigue siendo él mismo. La misma huella digital, el mismo proxy, las mismas cookies, las mismas extensiones.

Este artículo recorre las tres, empezando por la que no requiere código, y dedica la mayor parte a la API local, porque sobre ella se construye todo lo demás.

## Tres puntos de entrada

1. **La grabadora.** Grabe lo que hace en un perfil, edite los pasos y ejecútelos en muchos perfiles, con la opción de rellenar valores distintos desde un archivo CSV. Programe las ejecuciones para que se repitan. Sin código.
2. **El sincronizador de ventanas.** Trabaje en la ventana de un perfil y cada clic, pulsación de tecla, desplazamiento y acción sobre pestañas se reproduce a la vez en hasta otros 50.
3. **La API local.** Una API HTTP en su propia computadora, con SDK para Python y Node.js, y conexiones para Puppeteer, Playwright y Selenium.

No son sistemas separados. La propia aplicación de escritorio es un cliente de la API local: cada pantalla por la que usted hace clic llama a los mismos endpoints que puede llamar un script. Por eso la API cubre todo lo que hace la aplicación, y por eso la referencia enumera más de doscientos endpoints.

## La grabadora, en pocas palabras

Abra **Automation**, elija **Record in a profile**, seleccione el perfil y pulse **Open and record**. Trabaje como siempre: los clics, el texto, las teclas, el desplazamiento y los cambios de pestaña se convierten en pasos, que aparecen en directo en la barra de grabación. Pulse **Stop and save** cuando termine.

El editor muestra cada paso como una frase: *Go to* una página, *Type* un texto en un campo, *Click* un botón, *Wait for an element*, *Take a screenshot*, *Read text* en una variable, *If an element exists*, *Repeat*. Escriba `{{email}}` o `{{orderId}}` en un paso y el valor saldrá de una columna del CSV al ejecutarlo, una fila por perfil.

Al elegir **Run**, usted selecciona los perfiles, carga el CSV y decide cuántos se ejecutan a la vez, con esperas aleatorias entre pasos y teclas y la opción de mover el ratón como lo haría una persona. Las ejecuciones usan entrada real del navegador. Se conservan el resultado de cada perfil, el paso que falló, el registro y las capturas de pantalla. Una **programación** repite una ejecución a intervalos o en horarios de estilo cron mientras PassKeel está abierto.

La grabadora es ideal para tareas que son siempre iguales y que alguien que no programa debe poder modificar.

## La API local

El servicio en segundo plano de PassKeel escucha en `http://127.0.0.1:50325`, solo en la dirección de loopback, de modo que nada más en su red puede alcanzarlo. Cada solicitud lleva una clave de API que usted crea en **Settings > API keys**; se muestra una sola vez y lleva una etiqueta para saber qué herramienta la usa.

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

La API se describe a sí misma en OpenAPI 3 en `/openapi.json`, así que puede generar un cliente en cualquier lenguaje o importarla en Postman o Insomnia. Un WebSocket en `/v1/events` transmite lo que ocurre: perfiles que se abren y se cierran, verificaciones de proxy, progreso de la sincronización y de las ejecuciones, uso de recursos.

La API y los SDK están incluidos en todos los planes a partir de Solo, con un límite de 3000 solicitudes por minuto y por clave; la grabadora y las programaciones llegan con Pro y superiores.

## Abrir un perfil para su herramienta

La llamada importante es `POST /v1/profiles/{id}/open`. Inicia el perfil en su propio navegador Keel, con sus propios ajustes, proxy y datos, y devuelve un objeto `automation`:

- `browserWSEndpoint` para `connect` de Puppeteer y `connectOverCDP` de Playwright;
- `browserURL` para otros clientes del DevTools Protocol;
- `webDriverUrl` para el Remote WebDriver de Selenium. PassKeel ejecuta el chromedriver que corresponde a la versión del navegador del perfil, así que usted no tiene que gestionar controladores.

Con el SDK de Python, todo cabe en un gestor de contexto que además cierra el perfil al terminar, incluso después de un error:

```python
from playwright.sync_api import sync_playwright
from passkeel import PassKeel

pk = PassKeel()  # reads PASSKEEL_API_KEY
with pk.session(profile_id) as opened, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**opened.playwright_connect_args())
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()  # disconnects; the session closes the profile
```

Dos detalles de este fragmento son importantes. Primero, use el contexto de navegador **existente** del perfil, `contexts[0]`: un contexto nuevo sería uno vacío y temporal, sin las cookies del perfil. Segundo, aquí `browser.close()` solo desconecta; el perfil se cierra a través de la API, que es lo que lo guarda y sube sus cambios.

## Por qué hay un puente

Quizá se pregunte por qué los endpoints apuntan al puerto de PassKeel y no a un puerto de depuración del navegador. Es intencionado. Keel Engine rechaza por completo los puertos de depuración remota cuando ejecuta un perfil de PassKeel. Su herramienta habla con un **puente** dentro del servicio de PassKeel, mediante una URL que contiene un token de sesión, y el puente habla con el navegador por una canalización privada.

El puente deja pasar los comandos estándar del DevTools Protocol para páginas y destinos. Bloquea los pocos que cambiarían los ajustes de arranque de un perfil o cerrarían el navegador a espaldas de PassKeel, y responde «method not found», como hace Chrome con los métodos desconocidos. Así es como un perfil conserva su identidad bajo automatización: su script no puede relanzarlo por accidente con otros ajustes, y `navigator.webdriver` sigue en false porque nada cambió en el arranque.

Como el token de la URL es una credencial, trátelo igual que la clave de API. En un equipo, quien no tenga el permiso **Export data and automate** sobre un perfil compartido no obtiene ninguna conexión de automatización para él.

## Muchos perfiles a la vez

El trabajo en paralelo es más de lo mismo: abra varios perfiles, conéctese a cada uno y ciérrelos a través de la API. Los límites prácticos son la memoria de su computadora, ya que cada perfil abierto es un navegador completo (calcule unos 600 MB por perfil), y el límite de perfiles de su plan. `GET /v1/resources` informa de lo que usa cada perfil abierto.

La apertura puede fallar por motivos que un script debe contemplar: el perfil ya está abierto (`409 already_open`; conéctese a la sesión existente), está abierto en otra de sus computadoras (`409 sync_locked`), el proxy no superó la verificación (`502`) o está bloqueado con PIN (`403`). Los errores llegan como JSON con un código estable y un mensaje legible, y los SDK los convierten en excepciones tipadas.

## Headless, cuando nadie está mirando

Añada `headless: true` a la solicitud de apertura para iniciar un perfil sin ventana. Keel aplica cada ajuste exactamente igual que con ventana, así que la identidad que ven las páginas no cambia. Desarrolle con ventana y ejecute en modo headless las tareas desatendidas.

## Para qué no sirve la API

La API automatiza su propio trabajo en sus propios perfiles. No resuelve CAPTCHA, y no distribuimos scripts para crear cuentas en masa. El tráfico automatizado debe respetar las reglas de cada sitio y nuestra [política de uso aceptable](/aup).

## Primeros pasos

- Cree una clave en **Settings > API keys** y llame a `GET /v1/profiles`.
- Lea la [guía de la API local](/docs/local-api) sobre errores, eventos y límites.
- Copie un ejemplo funcional para su herramienta desde [Conectar Puppeteer, Playwright o Selenium](/docs/automation/connect), en Node.js y Python.
- Consulte todos los endpoints en la [referencia de la API](/docs/reference/api).

Los SDK aún no están en npm ni en PyPI; la [página de los SDK](/docs/sdks) explica cómo obtenerlos mientras tanto. Si prefiere no escribir nada de código, [la grabadora y el sincronizador](/docs/automation) cubren muchísimo más de lo que cabría esperar.
