---
title: 'SDK para Python y Node.js'
nav: 'SDK'
slug: sdks
description: 'Clientes de Python y Node.js para la API local de PassKeel, cómo instalarlos hoy y cómo encuentran la API, abren perfiles e informan de errores.'
keywords: 'sdk python node javascript typescript client asyncio pip npm cliente instalar biblioteca errores'
---

PassKeel tiene dos bibliotecas cliente para la [API local](/docs/local-api), una para Python y otra para Node.js. Ambas se generan a partir de la descripción OpenAPI de la API, así que cada endpoint es un método, y los más habituales tienen además nombres cortos.

| | Python (paquete `passkeel`) | Node.js (paquete `passkeel`) |
|---|---|---|
| Entorno de ejecución | Python 3.9 o posterior, solo la biblioteca estándar | Node.js 18 o posterior, sin dependencias en tiempo de ejecución |
| Estilos | `PassKeel` (síncrono) y `AsyncPassKeel` (asyncio) | `PassKeel` (promesas); compilaciones como módulo ES y CommonJS con tipos de TypeScript |
| Tipado | Tipado (`py.typed`); cuerpos de solicitud como `TypedDict` | Interfaces de TypeScript para los cuerpos de solicitud y las consultas |

## Instalación <span id="installing"></span>

<div class="pk-note pk-info">

Los SDK **aún no están publicados en PyPI ni en npm**. Hasta que lo estén, [contáctenos](/contact) y le enviaremos los archivos del paquete, o llame directamente a la API HTTP: está descrita por completo en `http://127.0.0.1:50325/openapi.json`.

</div>

Con los archivos del paquete:

```bash
# Python: install the source folder or the wheel you received
pip install ./passkeel-python

# Node.js: install the packed tarball you received
npm install ./passkeel-0.1.0.tgz
```

No necesita descargar un navegador para Playwright ni para Puppeteer: PassKeel trae su propio navegador y los SDK se conectan a él. Instale `playwright-core` (Node.js) o `puppeteer-core` en lugar de los paquetes completos si quiere evitar la descarga del navegador.

## Encontrar la API y autenticarse

Los SDK buscan la API en este orden:

1. la `base_url` (Python) o `baseUrl` (Node.js) que usted pase,
2. la variable de entorno `PASSKEEL_API_URL`,
3. el `port` que usted pase,
4. la variable de entorno `PASSKEEL_PORT`,
5. el puerto predeterminado, `50325`.

La clave de API procede de `api_key` / `apiKey`, o de la variable de entorno `PASSKEEL_API_KEY`. Cree una clave en **Settings > API keys** (ajustes > claves de API) en la app.

```bash
# Windows (Command Prompt)
set PASSKEEL_API_KEY=pk_...your key...
# PowerShell
$env:PASSKEEL_API_KEY = "pk_...your key..."
```

## Nombres de los métodos

Cada operación es un método con el nombre del ID de operación de la API, por ejemplo `post_profiles_id_open` en Python y `postProfilesIdOpen` en Node.js. Los de uso diario también tienen nombres cortos:

| Python | Node.js | Endpoint |
|---|---|---|
| `list_profiles` | `listProfiles` | `GET /v1/profiles` |
| `create_profile` | `createProfile` | `POST /v1/profiles` |
| `get_profile` | `getProfile` | `GET /v1/profiles/{id}` |
| `update_profile` | `updateProfile` | `PATCH /v1/profiles/{id}` |
| `delete_profile` | `deleteProfile` | `DELETE /v1/profiles/{id}` (a la papelera) |
| `open_profile` | `openProfile` | `POST /v1/profiles/{id}/open` |
| `close_profile` | `closeProfile` | `POST /v1/profiles/{id}/close` |
| `profile_status` | `profileStatus` | `GET /v1/profiles/{id}/status` |
| `list_proxies` | `listProxies` | `GET /v1/proxies` |
| `list_windows`, `arrange_windows` | `listWindows`, `arrangeWindows` | `/v1/windows` |

## Abrir un perfil

El patrón más seguro abre un perfil, le da sus datos de conexión y lo vuelve a cerrar (guardado y sincronizado) cuando su código termina, incluso después de un error.

### Python

```python
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()
profile = pk.create_profile({"name": "Shop DE 0042"})

with pk.session(profile["id"], headless=True) as s, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**s.playwright_connect_args())
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()   # only disconnects; leaving the block closes the profile
```

El objeto de sesión proporciona los datos de conexión para cada herramienta:

- `s.playwright_connect_args()` para `chromium.connect_over_cdp(**...)`,
- `s.puppeteer_connect_options()` para clientes al estilo de pyppeteer (`browserWSEndpoint`, `defaultViewport`),
- `s.selenium_remote_url()` para `webdriver.Remote(command_executor=...)`.

Con asyncio, use `AsyncPassKeel` y `async with pk.session(...)`.

### Node.js

```js
import { PassKeel } from 'passkeel';
import { chromium } from 'playwright-core';

const pk = new PassKeel();
await pk.withProfile(profileId, { headless: true }, async (s) => {
  const browser = await chromium.connectOverCDP(s.playwright.endpointURL);
  const page = await browser.contexts()[0].newPage();
  await page.goto('https://example.com');
  console.log(await page.title());
  await browser.close(); // only disconnects; withProfile closes the profile
});
```

`s.puppeteer` está listo para `puppeteer.connect(s.puppeteer)` y `s.selenium.serverUrl` para `new Builder().usingServer(...)` de Selenium.

`openProfile` / `open_profile` devuelve el mismo objeto sin cerrar después el perfil; `automation(id)` lo devuelve para un perfil que ya está abierto. Las opciones de apertura son las de la API: en Node.js `headless`, `skipProxyCheck`, `offline`, `keepVisibleWhenCovered` y `pin`; en Python, las mismas como argumentos con nombre en snake_case (`headless=`, `skip_proxy_check=`, `offline=`, `keep_visible_when_covered=`, `pin=`).

Encontrará ejemplos completos para cada herramienta, en ambos lenguajes, en [Conectar Puppeteer, Playwright o Selenium](/docs/automation/connect).

## Organizar ventanas

```python
pk.arrange_windows(ids, "grid", monitor=0, columns=3, gap=8)
pk.arrange_windows(ids, "cascade", step=40)
pk.arrange_windows(ids, "resize", width=1280, height=800)
```

`grid` dispone las ventanas en mosaico en un monitor, `cascade` las desplaza en cascada y `resize` les da a todas el mismo tamaño sin moverlas.

## Errores

Las respuestas de error lanzan excepciones tipadas. Todas son subclases de `PassKeelError` y llevan `status`, `code`, `message`, `body` y `details` (el objeto `error` completo).

| Estado | Excepción | Causa típica |
|---|---|---|
| 400, 422 | `ValidationError` | Solicitud no válida; para `422 keel_exited`, `details["exit"]` contiene el código de salida del navegador, el mensaje y la solución |
| 401 | `AuthError` | Falta la clave de API o es incorrecta |
| 403 | `ForbiddenError` | Límite del plan, licencia o rol de equipo; un perfil bloqueado sin su PIN |
| 404 | `NotFoundError` | Perfil, proxy u otro objeto desconocido |
| 409 | `ConflictError` | `already_open`, `not_open`, `busy`, `sync_locked` |
| 429 | `RateLimitError` | Demasiadas solicitudes; espere `retry_after` (Python) o `retryAfter` (Node.js) segundos |
| 5xx | `ServerError` | Un error dentro de PassKeel; un paquete de diagnóstico nos ayuda |
| ninguno | `PassKeelConnectionError` | PassKeel no está en ejecución o escucha en otro puerto |

```python
from passkeel import PassKeel, ConflictError

try:
    pk.open_profile(profile_id)
except ConflictError as e:
    if e.code == "already_open":
        print("Already open; reusing it")
```

## Eventos

Los SDK no envuelven el WebSocket de eventos, para seguir sin dependencias. Conéctese a `ws://127.0.0.1:<port>/v1/events?key=<api key>` con cualquier cliente WebSocket; cada mensaje es un evento JSON. Consulte [Eventos](/docs/local-api#events).
