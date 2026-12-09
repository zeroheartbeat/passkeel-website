---
title: 'Conectar Puppeteer, Playwright o Selenium'
nav: 'Puppeteer, Playwright, Selenium'
slug: automation/connect
description: 'Ejemplos paso a paso en Node.js y Python para controlar perfiles de PassKeel con Puppeteer, Playwright y Selenium, con o sin los SDK.'
keywords: 'puppeteer playwright selenium webdriver cdp connectOverCDP connect_over_cdp browserWSEndpoint remote webdriver node python example script headless ejemplo conectar controlar perfiles automatizar'
---

Cualquier herramienta que hable Chrome DevTools Protocol (CDP) o WebDriver puede controlar un perfil de PassKeel. Abre el perfil a través de la [API local](/docs/local-api), conecta su herramienta a la dirección que devuelve, hace su trabajo y cierra el perfil a través de la API para que se guarde y se sincronice.

El perfil conserva su huella digital, su proxy, sus cookies y sus extensiones mientras su herramienta está conectada. Conectar una herramienta no cambia lo que presenta el perfil; `navigator.webdriver` sigue siendo `false`.

## Antes de empezar

1. Cree una clave de API: **Settings > API keys > New key** (ajustes > claves de API > nueva clave) y defínala como `PASSKEEL_API_KEY`.
2. Busque el ID de un perfil: **⋯ > Copy profile ID** (copiar ID del perfil) en el editor, o `GET /v1/profiles`.
3. Instale su herramienta **sin su navegador incluido**: PassKeel trae Keel. Use `puppeteer-core` y `playwright-core` en Node.js. En Python basta con `pip install playwright`; no necesita `playwright install`.

Los ejemplos usan los [SDK](/docs/sdks) donde ahorran código, y HTTP simple donde quizá no los tenga. Los SDK aún no están en npm ni en PyPI; la [página de los SDK](/docs/sdks#installing) explica cómo obtenerlos.

## Playwright

### Node.js (con el SDK)

```js
// npm i playwright-core   (plus the passkeel SDK package, see /docs/sdks)
import { chromium } from 'playwright-core';
import { PassKeel } from 'passkeel';

const pk = new PassKeel(); // reads PASSKEEL_API_KEY
await pk.withProfile(process.argv[2], { headless: false }, async (opened) => {
  const browser = await chromium.connectOverCDP(opened.playwright.endpointURL);
  try {
    const context = browser.contexts()[0];   // the profile's own context: its cookies and storage
    const page = await context.newPage();
    await page.goto('https://example.com');
    console.log(await page.title());
    await page.close();
  } finally {
    await browser.close(); // only disconnects; withProfile closes the profile
  }
});
```

### Python (con el SDK)

```python
# pip install playwright   (plus the passkeel SDK package, see /docs/sdks)
import sys
from playwright.sync_api import sync_playwright
from passkeel import PassKeel

pk = PassKeel()
with pk.session(sys.argv[1], headless=False) as opened, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**opened.playwright_connect_args())
    try:
        page = browser.contexts[0].new_page()
        page.goto("https://example.com")
        print(page.title())
        page.close()
    finally:
        browser.close()  # only disconnects; the session closes the profile
```

<div class="pk-note pk-warning">

Use el contexto **existente** (`browser.contexts[0]`). `browser.newContext()` crea un contexto temporal sin las cookies ni el almacenamiento del perfil.

</div>

## Puppeteer (Node.js)

### Con el SDK

```js
// npm i puppeteer-core   (plus the passkeel SDK package, see /docs/sdks)
import puppeteer from 'puppeteer-core';
import { PassKeel } from 'passkeel';

const pk = new PassKeel();
await pk.withProfile(process.argv[2], {}, async (opened) => {
  const browser = await puppeteer.connect(opened.puppeteer); // { browserWSEndpoint, defaultViewport: null }
  const page = await browser.newPage();
  await page.goto('https://example.com');
  console.log(await page.title());
  await page.close();
  await browser.disconnect();
});
```

### Sin el SDK

```js
// npm i puppeteer-core   (Node.js 18+ has fetch built in)
import puppeteer from 'puppeteer-core';

const API = 'http://127.0.0.1:50325';
const headers = { 'X-Api-Key': process.env.PASSKEEL_API_KEY, 'Content-Type': 'application/json' };
const id = process.argv[2];

const res = await fetch(`${API}/v1/profiles/${id}/open`, { method: 'POST', headers, body: '{}' });
if (!res.ok) throw new Error(`open failed: ${res.status} ${await res.text()}`);
const { automation } = await res.json();

const browser = await puppeteer.connect({ browserWSEndpoint: automation.browserWSEndpoint, defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.goto('https://example.com');
  console.log(await page.title());
} finally {
  await browser.disconnect();
  await fetch(`${API}/v1/profiles/${id}/close`, { method: 'POST', headers });
}
```

Mantenga `defaultViewport: null`: de lo contrario, Puppeteer impone un viewport de 800×600 que no coincide con la ventana ni con la pantalla del perfil.

## Selenium

PassKeel ejecuta por usted el chromedriver que corresponde a la versión del navegador del perfil. Apunte el Remote WebDriver de Selenium a la `webDriverUrl` del perfil; las opciones que lanzarían un navegador se ignoran.

### Python

```python
# pip install selenium   (plus the passkeel SDK package, see /docs/sdks)
import sys
from selenium import webdriver
from passkeel import PassKeel

pk = PassKeel()
with pk.session(sys.argv[1]) as opened:
    driver = webdriver.Remote(command_executor=opened.selenium_remote_url(),
                              options=webdriver.ChromeOptions())
    try:
        driver.switch_to.new_window("tab")
        driver.get("https://example.com")
        print(driver.title)
    finally:
        driver.quit()  # ends the WebDriver session; the session closes the profile
```

### Node.js

```js
// npm i selenium-webdriver   (plus the passkeel SDK package, see /docs/sdks)
import { Builder, Browser } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { PassKeel } from 'passkeel';

const pk = new PassKeel();
await pk.withProfile(process.argv[2], {}, async (opened) => {
  const driver = await new Builder()
    .usingServer(opened.selenium.serverUrl)
    .forBrowser(Browser.CHROME)
    .setChromeOptions(new chrome.Options())
    .build();
  try {
    await driver.switchTo().newWindow('tab');
    await driver.get('https://example.com');
    console.log(await driver.getTitle());
  } finally {
    await driver.quit();
  }
});
```

### Python sin el SDK

```python
import os, sys, requests
from selenium import webdriver

API = "http://127.0.0.1:50325"
H = {"X-Api-Key": os.environ["PASSKEEL_API_KEY"]}
pid = sys.argv[1]

auto = requests.post(f"{API}/v1/profiles/{pid}/open", json={}, headers=H).json()["automation"]
driver = webdriver.Remote(command_executor=auto["webDriverUrl"], options=webdriver.ChromeOptions())
try:
    driver.get("https://example.com")
    print(driver.title)
finally:
    driver.quit()
    requests.post(f"{API}/v1/profiles/{pid}/close", headers=H)
```

## Muchos perfiles

Ejecute perfiles en paralelo abriendo varios y conectándose a cada uno. Tenga en cuenta lo siguiente:

- **Memoria**: cada perfil abierto es un navegador completo; calcule unos 600 MB por perfil. `GET /v1/resources` indica cuánto usa cada uno.
- **Límite de frecuencia**: 3000 solicitudes a la API por minuto y por clave; el tráfico del propio navegador no cuenta.
- **Cierre siempre** los perfiles con `POST /v1/profiles/{id}/close` (las funciones auxiliares del SDK lo hacen, incluso después de un error). No está permitido cerrar el navegador desde su herramienta (`browser.close()` en un navegador lanzado, `Browser.close` por CDP): se saltaría el guardado y la sincronización.

```python
# Python: run a task on several profiles, four at a time
from concurrent.futures import ThreadPoolExecutor
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()

def task(profile_id):
    with pk.session(profile_id, headless=True) as s, sync_playwright() as p:
        b = p.chromium.connect_over_cdp(**s.playwright_connect_args())
        page = b.contexts[0].new_page()
        page.goto("https://example.com/account")
        result = page.title()
        b.close()
        return profile_id, result

ids = pk.list_profiles(tag="daily-check", view="ids")["ids"]   # {"ids": [...]}
with ThreadPoolExecutor(max_workers=4) as ex:
    for pid, title in ex.map(task, ids):
        print(pid, title)
```

<div class="pk-note pk-info">

`view=ids` devuelve solo los ID que coinciden (`{"ids": [...]}`); `view=summary` y `view=full` devuelven objetos de perfil. Los parámetros de consulta son argumentos con nombre en Python (`tag=`, `status=`, `groupId=`) y un objeto de opciones en Node.js. Consulte [Listar y buscar perfiles](/docs/reference/api#get-v1profiles).

</div>

## Headless

`headless: true` abre el perfil sin ventana. Keel aplica todos los ajustes igual que con ventana, así que las páginas ven la misma identidad. Úselo para tareas programadas en una computadora que no está mirando; use una ventana mientras desarrolla un script.

## Solución de problemas

| Problema | Causa y solución |
|---|---|
| `PassKeelConnectionError` / conexión rechazada | El servicio en segundo plano de PassKeel no está en ejecución o usa otro puerto. Inicie PassKeel; compruebe el puerto en Settings (ajustes). |
| `401` | Falta la clave de API o es incorrecta. |
| `403` con un perfil bloqueado | Envíe el PIN de la cuenta en la solicitud de apertura (`pin`). |
| `409 already_open` | El perfil ya está abierto. Use `GET /v1/profiles/{id}/automation` para conectarse a él. |
| `409 sync_locked` | Está abierto en otra computadora. Consulte [Traspaso](/docs/sync/hand-over). |
| No hay conexión de automatización para un perfil compartido | Necesita el permiso **Export data and automate** (exportar datos y automatizar) en ese perfil. |
| Un comando CDP responde «method not found» | Es uno de los comandos que PassKeel bloquea (como `Browser.close`). Use la API en su lugar. |
| Las páginas cargan sin las cookies del perfil | Ha creado un contexto nuevo; use `browser.contexts[0]`. |
