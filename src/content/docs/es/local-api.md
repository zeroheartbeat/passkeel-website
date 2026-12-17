---
title: 'API local'
nav: 'Guía de la API local'
slug: local-api
description: 'La API HTTP que el servicio en segundo plano de PassKeel ejecuta en su computadora: cómo encontrarla, claves de API, un primer script, errores, eventos y límites.'
keywords: 'api key x-api-key bearer openapi endpoint port 50325 websocket events rest http curl clave de api puerto eventos errores límites script'
---

El servicio en segundo plano de PassKeel ejecuta una API HTTP en su propia computadora. La app de escritorio usa la misma API, así que todo lo que puede hacer en la app también lo puede hacer un script: crear y cambiar perfiles, abrirlos y cerrarlos, gestionar proxies, ejecutar grabaciones y conectar Puppeteer, Playwright o Selenium a un perfil abierto.

Esta página explica los conceptos. Para cada endpoint con sus parámetros, consulte la [referencia de endpoints](/docs/reference/api). Si trabaja en Python o Node.js, los [SDK](/docs/sdks) lo envuelven todo por usted.

## Dónde escucha la API

- **Dirección:** `http://127.0.0.1:50325` de forma predeterminada. La API solo escucha en la dirección de bucle invertido (loopback), así que otras computadoras de su red no pueden acceder a ella.
- **Encontrar el puerto:** abra **Settings** (ajustes) en la app. La sección **API keys** (claves de API) muestra la dirección, por ejemplo `Local API: http://127.0.0.1:50325`. Los scripts también pueden leerla en `GET /v1/config`.
- **Cuándo está disponible:** siempre que el servicio en segundo plano de PassKeel esté en ejecución. El servicio sigue funcionando cuando cierra la ventana de PassKeel; se detiene cuando elige **Quit PassKeel completely** (salir de PassKeel por completo) desde el icono de la bandeja.

<div class="pk-note pk-tip">

Si sus scripts se ejecutan de forma programada o se inician antes de que abra la app, mantenga el servicio en segundo plano iniciándose con Windows: está activado de forma predeterminada, en **Configuración > Aplicaciones > Inicio** de Windows (**PassKeel background service**). El servicio usa poca memoria mientras está inactivo.

</div>

## Claves de API <span id="api-keys"></span>

Cada solicitud necesita una clave de API.

1. Abra **Settings** y busque **API keys** («For your scripts and automation tools (Puppeteer, Playwright, Selenium) on this computer»: para sus scripts y herramientas de automatización en esta computadora).
2. Elija **New key** (nueva clave) y dele una **Label** (etiqueta) que reconozca, como `scraper` o `qa-scripts`.
3. Copie la clave. Se muestra una sola vez: «Copy this key now. It is shown only once.» (Copie esta clave ahora. Solo se muestra una vez.)

Envíe la clave con cada solicitud, en cualquiera de estos encabezados:

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
curl -H "Authorization: Bearer $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

Para revocar una clave, elija **Delete key** (eliminar clave) junto a ella. Las herramientas que la usan dejan de funcionar de inmediato.

<div class="pk-note pk-warning">

Una clave de API puede abrir, cambiar y eliminar todos los perfiles a los que su cuenta tiene acceso en esta computadora. Mantenga las claves fuera del control de versiones, dé a cada herramienta su propia clave para poder revocar una sin romper las demás, y elimine las claves que ya no use. PassKeel guarda las claves como hash, así que una clave perdida no se puede volver a mostrar: cree una nueva.

</div>

Las solicitudes desde páginas web se rechazan salvo que lleven una clave válida, y también se rechazan las solicitudes cuyo encabezado `Host` no sea `127.0.0.1:<port>` ni `localhost:<port>`. Así se impide que los sitios web que visita hablen con la API a sus espaldas.

## Un primer script

Las cuatro llamadas siguientes listan perfiles, crean uno, lo abren y lo vuelven a cerrar.

```bash
# 1. List profiles (search with ?q=, filter with ?status=open, ?groupId=, ?tag=)
curl -H "X-Api-Key: $KEY" "http://127.0.0.1:50325/v1/profiles?view=summary"

# 2. Create a profile. Only the name is required: PassKeel generates a consistent fingerprint.
curl -X POST -H "X-Api-Key: $KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop DE 0042", "tags": ["shop", "de"]}' \
  http://127.0.0.1:50325/v1/profiles

# 3. Open it
curl -X POST -H "X-Api-Key: $KEY" -H "Content-Type: application/json" \
  -d '{}' http://127.0.0.1:50325/v1/profiles/<id>/open

# 4. Close it (saved, then synced if sync is on)
curl -X POST -H "X-Api-Key: $KEY" http://127.0.0.1:50325/v1/profiles/<id>/close
```

## Abrir un perfil para automatizarlo

`POST /v1/profiles/{id}/open` inicia el perfil en su propio navegador y responde con su ID de proceso, las advertencias que haya, los tiempos y un objeto `automation`:

```json
{
  "automation": {
    "browserWSEndpoint": "ws://127.0.0.1:50325/cdp/<session-token>/devtools/browser/<id>",
    "browserURL": "http://127.0.0.1:50325/cdp/<session-token>",
    "webDriverUrl": "http://127.0.0.1:50325/wd/<session-token>"
  }
}
```

| Campo | Úselo con |
|---|---|
| `browserWSEndpoint` | Puppeteer (`puppeteer.connect`) y Playwright (`chromium.connectOverCDP`) |
| `browserURL` | Otros clientes de Chrome DevTools Protocol. Sirve `/json/version`, `/json/list`, `/json/protocol`, `/json/new`, `/json/activate/<id>` y `/json/close/<id>` como lo hace Chrome |
| `webDriverUrl` | Selenium Remote WebDriver. PassKeel ejecuta por usted el chromedriver que corresponde a la versión del navegador del perfil |

Mientras el perfil siga abierto, `GET /v1/profiles/{id}/automation` devuelve el mismo objeto. Encontrará ejemplos paso a paso para cada herramienta en [Conectar Puppeteer, Playwright o Selenium](/docs/automation/connect).

<div class="pk-note pk-warning">

El token de sesión que contienen estas URL es una credencial: cualquiera que tenga la URL puede controlar el perfil hasta que se cierre. Trátelo como la clave de API.

</div>

### Opciones de apertura <span id="open-options"></span>

Envíelas en el cuerpo JSON de la solicitud de apertura:

| Opción | Qué hace |
|---|---|
| `headless` | Abre sin ventana. El perfil presenta los mismos ajustes que con ventana. |
| `skipProxyCheck` | Omite la comprobación del proxy que normalmente se ejecuta antes de abrir el perfil. |
| `offline` | Abre la copia de esta computadora cuando no se puede contactar con el servidor de sincronización. Úselo solo si ninguna otra computadora está usando el perfil. |
| `keepVisibleWhenCovered` | Las páginas siguen renderizándose mientras otras ventanas tapan la ventana (el sincronizador de ventanas lo usa). |
| `pin` | El PIN de 6 dígitos de la cuenta, obligatorio en cada apertura de un [perfil bloqueado con PIN](/docs/profiles/protection). |

### Qué permite el puente de automatización

Los comandos estándar de Chrome DevTools Protocol para páginas y destinos funcionan como siempre. Los comandos que cambiarían los ajustes de inicio de un perfil o cerrarían el navegador a espaldas de PassKeel (como `Browser.close`) responden «method not found» (método no encontrado), como hace Chrome con los métodos desconocidos. Cierre siempre los perfiles con `POST /v1/profiles/{id}/close` para que se guarden y se sincronicen.

En un equipo, quien no tiene el permiso **Export data and automate** (exportar datos y automatizar) en un perfil compartido no obtiene conexión de automatización para él, y el perfil se abre sin herramientas para desarrolladores. Consulte [Uso compartido](/docs/teams/sharing).

## Errores

Los errores responden con un estado HTTP y un cuerpo JSON:

```json
{ "error": { "code": "already_open", "message": "The profile is already open." } }
```

| Estado | Significado | Códigos habituales |
|---|---|---|
| 400, 422 | La solicitud no es válida | `bad_request`; `422 keel_exited` significa que el navegador terminó, con su código de salida, el mensaje y la solución sugerida |
| 401 | Falta la clave de API o es incorrecta | |
| 403 | No lo permite su plan, su licencia o su rol en el equipo, o el perfil está bloqueado | `plan_limit`, `profile_locked`, `wrong_pin`, `team_permission` |
| 404 | No encontrado | |
| 409 | Conflicto con el estado actual | `already_open`, `not_open`, `busy`, `sync_locked` (otra computadora tiene el perfil abierto) |
| 429 | Demasiadas solicitudes | Reintente después del número de segundos indicado |
| 502 | La comprobación del proxy falló antes de abrir | |
| 503 | No se pudo contactar con el servidor de sincronización para abrir un perfil sincronizado | `sync_unreachable` |

`GET /v1/exit-codes` lista todos los códigos de salida del navegador con su explicación y su solución. Los códigos posibles de cada endpoint figuran en la [referencia de endpoints](/docs/reference/api).

## Eventos <span id="events"></span>

`GET /v1/events` es un WebSocket que transmite un evento JSON por mensaje: cambios de estado de los perfiles, errores de proxy y progreso de las comprobaciones, sincronización, progreso del sincronizador y de la automatización, uso de recursos cada pocos segundos y más. Las propias pantallas de la app usan el mismo flujo.

```
ws://127.0.0.1:50325/v1/events?key=<api key>
```

Los navegadores no pueden definir encabezados en el handshake de un WebSocket, así que la clave va en el parámetro de consulta `key`. Use cualquier cliente WebSocket (Node.js 22 y posteriores lo incluyen; en Python, el paquete `websockets`).

## Límites

- **Límite de frecuencia:** 3000 solicitudes por minuto y por clave, con ráfagas de hasta 200. Por encima del límite, las solicitudes responden `429` con los segundos que hay que esperar.
- **Los límites del plan** se aplican como en la app: el número de perfiles, de ejecuciones de automatización a la vez, de programaciones (desde Pro) y el sincronizador de ventanas. Consulte [Planes y límites](/docs/account/plans).
- La API local con una clave de API, los SDK y las conexiones de Puppeteer, Playwright y Selenium están incluidos desde Solo; en Free, las solicitudes con una clave de API responden `403 plan_not_allowed`. Las llamadas de la propia app de PassKeel nunca se rechazan.

## La descripción OpenAPI

La API se describe a sí misma en OpenAPI 3 en `http://127.0.0.1:50325/openapi.json`. Úsela para generar un cliente en otro lenguaje o impórtela en una herramienta como Postman o Insomnia (añada el encabezado `X-Api-Key`). La descripción de su versión instalada es siempre la correcta para esa versión; la [referencia de endpoints](/docs/reference/api) de este sitio se genera a partir de la versión actual.
