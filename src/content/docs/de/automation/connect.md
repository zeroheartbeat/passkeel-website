---
title: 'Puppeteer, Playwright oder Selenium verbinden'
nav: 'Puppeteer, Playwright, Selenium'
slug: automation/connect
description: 'Schritt-für-Schritt-Beispiele in Node.js und Python, mit denen Sie PassKeel-Profile mit Puppeteer, Playwright und Selenium steuern, mit oder ohne die SDKs.'
keywords: 'puppeteer playwright selenium webdriver cdp connectOverCDP connect_over_cdp browserWSEndpoint remote webdriver node python example script headless beispiel skript verbinden steuern automatisieren'
---

Jedes Werkzeug, das das Chrome DevTools Protocol (CDP) oder WebDriver spricht, kann ein PassKeel-Profil steuern. Sie öffnen das Profil über die [lokale API](/docs/local-api), verbinden Ihr Werkzeug mit der zurückgegebenen Adresse, erledigen Ihre Arbeit und schließen das Profil über die API, damit es gespeichert und synchronisiert wird.

Das Profil behält seinen Fingerprint, Proxy, seine Cookies und Erweiterungen, während Ihr Werkzeug verbunden ist. Das Anbinden eines Werkzeugs ändert nicht, wie sich das Profil darstellt; `navigator.webdriver` bleibt `false`.

## Bevor Sie beginnen

1. Erstellen Sie einen API-Schlüssel: **Settings > API keys > New key** (Einstellungen > API-Schlüssel > Neuer Schlüssel), und setzen Sie ihn als `PASSKEEL_API_KEY`.
2. Ermitteln Sie die ID eines Profils: im Editor **⋯ > Copy profile ID** (Profil-ID kopieren) oder mit `GET /v1/profiles`.
3. Installieren Sie Ihr Werkzeug **ohne den mitgelieferten Browser**: PassKeel bringt Keel mit. Nutzen Sie in Node.js `puppeteer-core` und `playwright-core`. In Python genügt `pip install playwright`; `playwright install` brauchen Sie nicht.

Die Beispiele nutzen die [SDKs](/docs/sdks), wo sie Code sparen, und reines HTTP, wo Sie die SDKs vielleicht nicht haben. Die SDKs sind noch nicht auf npm oder PyPI; wie Sie sie bekommen, erklärt die [SDK-Seite](/docs/sdks#installing).

## Playwright

### Node.js (mit dem SDK)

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

### Python (mit dem SDK)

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

Nutzen Sie den **vorhandenen** Kontext (`browser.contexts[0]`). `browser.newContext()` erzeugt einen temporären Kontext ohne die Cookies und den Speicher des Profils.

</div>

## Puppeteer (Node.js)

### Mit dem SDK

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

### Ohne das SDK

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

Behalten Sie `defaultViewport: null` bei: Andernfalls erzwingt Puppeteer einen Viewport von 800×600, der nicht zum Fenster und Bildschirm des Profils passt.

## Selenium

PassKeel startet für Sie den chromedriver, der zur Browserversion des Profils passt. Richten Sie Seleniums Remote WebDriver auf die `webDriverUrl` des Profils; Optionen, die einen Browser starten würden, werden ignoriert.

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

### Python ohne das SDK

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

## Viele Profile

Führen Sie Profile parallel aus, indem Sie mehrere öffnen und sich mit jedem verbinden. Beachten Sie dabei:

- **Arbeitsspeicher**: Jedes geöffnete Profil ist ein vollständiger Browser; rechnen Sie mit etwa 600 MB pro Profil. `GET /v1/resources` meldet, was jedes einzelne verbraucht.
- **Ratenbegrenzung**: 3.000 API-Anfragen pro Minute und Schlüssel; der Browserverkehr selbst zählt nicht.
- **Schließen Sie Profile immer** über `POST /v1/profiles/{id}/close` (die SDK-Hilfsfunktionen tun das, auch nach einem Fehler). Den Browser aus Ihrem Werkzeug heraus zu schließen (`browser.close()` bei einem gestarteten Browser, `Browser.close` über CDP), ist nicht erlaubt: Speichern und Sync würden dann übersprungen.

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

`view=ids` liefert nur die passenden IDs (`{"ids": [...]}`); `view=summary` und `view=full` liefern Profilobjekte. Abfrageparameter sind in Python Schlüsselwortargumente (`tag=`, `status=`, `groupId=`) und in Node.js ein Optionsobjekt. Siehe [Profile auflisten und durchsuchen](/docs/reference/api#get-v1profiles).

</div>

## Headless

`headless: true` öffnet das Profil ohne Fenster. Keel wendet jede Einstellung genauso an wie mit Fenster, sodass Seiten dieselbe Identität sehen. Nutzen Sie es für geplante Aufgaben auf einem Computer, den Sie nicht beobachten; während Sie ein Skript entwickeln, arbeiten Sie mit Fenster.

## Fehlerbehebung

| Problem | Ursache und Lösung |
|---|---|
| `PassKeelConnectionError` / Verbindung abgelehnt | Der Hintergrunddienst von PassKeel läuft nicht oder nutzt einen anderen Port. Starten Sie PassKeel; prüfen Sie den Port in den Einstellungen. |
| `401` | Fehlender oder falscher API-Schlüssel. |
| `403` bei einem gesperrten Profil | Senden Sie die Konto-PIN in der Anfrage zum Öffnen mit (`pin`). |
| `409 already_open` | Das Profil ist bereits geöffnet. Nutzen Sie `GET /v1/profiles/{id}/automation`, um sich damit zu verbinden. |
| `409 sync_locked` | Es ist auf einem anderen Computer geöffnet. Siehe [Übergabe](/docs/sync/hand-over). |
| Keine Automatisierungsverbindung für ein geteiltes Profil | Sie brauchen dafür das Recht **Export data and automate** (Daten exportieren und automatisieren). |
| Ein CDP-Befehl antwortet mit „method not found“ | Es ist einer der Befehle, die PassKeel sperrt (etwa `Browser.close`). Nutzen Sie stattdessen die API. |
| Seiten laden ohne die Cookies des Profils | Sie haben einen neuen Kontext erzeugt; nutzen Sie `browser.contexts[0]`. |
