---
title: 'QA y pruebas web: idiomas, zonas horarias y tamaños de pantalla en perfiles separados'
description: 'Cree una matriz de pruebas de perfiles de navegador, cada uno con su idioma, zona horaria, pantalla y ubicación, y contrólela desde sus scripts con la API local de PassKeel.'
date: 2026-12-13
tags: ['automation', 'developers', 'guides']
---

Un error que solo aparece a usuarios alemanes, en un portátil de 1366×768, a las 23:30 hora de Tokio, es un error real. También es fácil pasarlo por alto cuando todos los testers usan el mismo navegador, el mismo tipo de monitor y la misma zona horaria de la oficina.

Este artículo es para ingenieros de QA, desarrolladores y agencias que prueban aplicaciones web para usuarios de varios países. Explica cómo mantener un perfil de PassKeel por entorno de prueba, cada uno con su idioma, zona horaria, pantalla y, si lo necesita, ubicación, y cómo controlar esos perfiles desde Playwright, Puppeteer o Selenium a través de la API local de PassKeel.

## Por qué los perfiles separados ayudan a probar

La mayoría de los errores de localización viven entre los ajustes: un formato de fecha que sigue al idioma pero no a la zona horaria, un diseño que se rompe con un factor de escala que nadie usa en la oficina, un aviso de cookies que solo aparece desde un país.

Parte de esto se puede simular en un framework de pruebas, por ejemplo fijando un idioma o un viewport en un contexto del navegador. Es útil, pero cambia un solo valor mientras el resto del navegador sigue describiendo su propio equipo. Un perfil de PassKeel es un navegador completo con valores coherentes:

- **Zona horaria, idiomas y configuración regional**: la hora que ven los sitios, la lista `Accept-Language`, `navigator.languages` y el idioma de la interfaz del navegador.
- **Pantalla y escala**: ancho, alto, el área disponible sin la barra de tareas y la relación de píxeles del dispositivo (la escala de pantalla de Windows).
- **Geolocalización**: la posición que recibe un sitio cuando la pide y usted lo permite.
- **Cookies y almacenamiento**: cada perfil tiene los suyos, así que un usuario de prueba con sesión iniciada en un entorno sigue con ella allí y en ningún otro sitio.

Estos valores se aplican dentro del motor del navegador antes de que cargue la primera página, en cada página, frame y worker, y se mantienen iguales cada vez que se abre el perfil. Una prueba que se ejecutó ayer ve hoy el mismo navegador.

## Crear la matriz de pruebas

Decida primero qué necesita cubrir de verdad. Una matriz pequeña es una matriz que se sigue usando. Por ejemplo:

| Perfil | Idioma | Zona horaria | Pantalla |
|---|---|---|---|
| QA de-DE portátil | Alemán | Europe/Berlin | 1366×768, 100 % |
| QA ja-JP escritorio | Japonés | Asia/Tokyo | 1920×1080, 125 % |
| QA pt-BR escritorio | Portugués (Brasil) | America/Sao_Paulo | 1536×864, 125 % |
| QA en-US grande | Inglés (EE. UU.) | America/Los_Angeles | 2560×1440, 150 % |

Cree cada uno en la aplicación con **New browser profile**, o con un script. Póngales etiquetas, por ejemplo `qa` y `locale`, para que los scripts los encuentren todos con una sola consulta. Si necesita muchos perfiles parecidos, una plantilla puede crear hasta 1000 de una vez.

### Ajustar la zona horaria y el idioma

Lo más sencillo: asigne al perfil un proxy en el país que está probando, y PassKeel ajusta la zona horaria, los idiomas, la geolocalización y WebRTC según la ubicación de salida del proxy. Un proxy alemán da una zona horaria alemana y el alemán primero en la lista de idiomas.

Sin proxy, o si quiere una combinación que no siga a la ubicación (por ejemplo, una persona francófona que vive en Alemania), ajuste los valores usted mismo. En la aplicación, abra el editor del perfil y luego **⋯ > Edit as JSON…**. El editor comprueba el documento mientras escribe y bloquea **Save** mientras haya errores.

Una zona horaria o un idioma que no coincide con el proxy es un **aviso**, no un error. Para un perfil de prueba suele ser justo lo que quiere, así que consérvelo a propósito. Consulte [Coincidencia de ubicación](/es/docs/proxies/location).

### Ajustar la pantalla

En la pestaña **Fingerprint**, **Fit this monitor** ajusta la pantalla a su propio monitor. Para otros tamaños, edite la pantalla en el editor JSON. PassKeel comprueba que la escala sea una de las que ofrece Windows (100 %, 125 %, 150 %, etc.) y que el área disponible quepa en la pantalla. Una pantalla mayor que su monitor está permitida y se muestra como aviso.

## Controlarlo desde sus pruebas

El servicio en segundo plano de PassKeel ejecuta una API HTTP en su propio ordenador, en `http://127.0.0.1:50325` por defecto. Cree una clave en **Settings**, en la sección **API keys**, póngale una etiqueta como `qa-scripts` y cópiela: solo se muestra una vez.

Para cambiar los ajustes de un perfil desde un script, lea el perfil, cambie los valores que necesite y envíe de vuelta el documento de ajustes completo. La API lo valida igual que el editor, y `POST /v1/settings/validate` comprueba un documento sin guardarlo.

```python
import os, requests

API = "http://127.0.0.1:50325"
H = {"X-Api-Key": os.environ["PASSKEEL_API_KEY"]}

p = requests.get(f"{API}/v1/profiles/<id>", headers=H).json()
s = p["settings"]
s["timezone"] = "Asia/Tokyo"
s["locale"] = "ja-JP"
s["languages"] = ["ja-JP", "ja", "en-US", "en"]
requests.patch(f"{API}/v1/profiles/<id>", headers=H, json={"settings": s}).raise_for_status()
```

Los cambios se aplican la próxima vez que se abre el perfil.

Después, ejecute la misma prueba en cada perfil de la matriz. Con el SDK de Python y Playwright, cuatro perfiles a la vez:

```python
from concurrent.futures import ThreadPoolExecutor
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()

def check_checkout(profile_id):
    with pk.session(profile_id, headless=True) as s, sync_playwright() as p:
        b = p.chromium.connect_over_cdp(**s.playwright_connect_args())
        page = b.contexts[0].new_page()
        page.goto("https://staging.example.com/checkout")
        page.screenshot(path=f"checkout-{profile_id}.png", full_page=True)
        b.close()
        return profile_id

ids = pk.list_profiles(tag="qa", view="ids")["ids"]
with ThreadPoolExecutor(max_workers=4) as ex:
    for pid in ex.map(check_checkout, ids):
        print("done", pid)
```

Algunas cosas que ahorran tiempo:

- **Use el contexto del perfil.** `browser.contexts[0]` tiene las cookies del perfil; un contexto nuevo empieza vacío.
- **Cierre a través de PassKeel.** El asistente de sesión del SDK cierra el perfil con `POST /v1/profiles/{id}/close`, incluso después de un error, para que se guarde bien.
- **El modo headless conserva la identidad.** `headless: true` abre sin ventana, con todos los ajustes aplicados igual que con ventana. Use una ventana mientras escribe la prueba y headless para las ejecuciones programadas.
- **Prevea la memoria.** Cada perfil abierto es un navegador completo; calcule unos 600 MB por perfil. `GET /v1/resources` indica lo que usa cada uno.

Selenium también funciona: la solicitud de apertura devuelve una `webDriverUrl`, y PassKeel ejecuta el chromedriver que corresponde a la versión del navegador del perfil. Consulte [Conectar Puppeteer, Playwright o Selenium](/es/docs/automation/connect).

## Compartir la matriz con el equipo

Una vez creada la matriz, nadie debería tener que rehacerla. Ponga los perfiles de QA en un espacio de equipo y compártalos con los testers. Todos abren los mismos perfiles con los mismos ajustes, y un perfil sincronizado está abierto en un solo ordenador a la vez, así que dos personas no usan la misma cuenta de prueba al mismo tiempo. Nuestro artículo sobre [equipos, roles, compartir y transferencias](/es/blog/teams-roles-sharing-transfers) explica los permisos.

En un equipo, el permiso **Export data and automate** decide quién obtiene una conexión de automatización a un perfil compartido. Déselo a las personas que ejecutan scripts.

## Lo que un perfil no sustituye

- **Los dispositivos reales.** Un perfil declara Windows o macOS y funciona como navegador de escritorio. No es un emulador de teléfono; pruebe los diseños móviles en dispositivos reales o con la emulación de dispositivos de su framework.
- **Otros motores de navegador.** Cada perfil se ejecuta en Keel Engine, nuestra versión de Chromium 160, presentándose como Chrome o Edge. Safari y Firefox necesitan sus propias pruebas.
- **La red.** El contenido que depende de la dirección IP del visitante (precios por país, bloqueos regionales) sigue a la IP, no a la zona horaria. Use un proxy en ese país, de un proveedor cuyas condiciones lo permitan, y pruebe solo sitios que tenga permiso para probar.

## Primeros pasos

PassKeel es gratis para 5 perfiles; la API local, los SDK y las conexiones con Puppeteer, Playwright y Selenium están incluidos a partir de Solo (7 US$ al mes por 50 perfiles). Instálelo desde Microsoft Store en la [página de descarga](/es/download), cree su primer perfil de prueba y luego lea la [guía de la API local](/es/docs/local-api) y [Automatizar perfiles con la API local](/es/blog/automation-with-the-local-api) para integrarlo en sus pruebas.
