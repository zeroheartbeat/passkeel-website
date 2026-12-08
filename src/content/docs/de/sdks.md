---
title: 'SDKs für Python und Node.js'
nav: 'SDKs'
slug: sdks
description: 'Python- und Node.js-Clients für die lokale API von PassKeel: wie Sie sie heute installieren und wie sie die API finden, Profile öffnen und Fehler melden.'
keywords: 'sdk python node javascript typescript client asyncio pip npm bibliothek installieren fehlerbehandlung'
---

PassKeel hat zwei Client-Bibliotheken für die [lokale API](/docs/local-api), eine für Python und eine für Node.js. Beide werden aus der OpenAPI-Beschreibung der API erzeugt; jeder Endpunkt ist also eine Methode, und die gängigen haben zusätzlich kurze Namen.

| | Python (Paket `passkeel`) | Node.js (Paket `passkeel`) |
|---|---|---|
| Laufzeitumgebung | Python 3.9 oder neuer, nur Standardbibliothek | Node.js 18 oder neuer, keine Laufzeitabhängigkeiten |
| Stile | `PassKeel` (synchron) und `AsyncPassKeel` (asyncio) | `PassKeel` (Promises); Builds als ES-Modul und CommonJS mit TypeScript-Typen |
| Typisierung | Typisiert (`py.typed`); Anfragetexte als `TypedDict`s | TypeScript-Interfaces für Anfragetexte und Abfragen |

## Installation <span id="installing"></span>

<div class="pk-note pk-info">

Die SDKs sind **noch nicht auf PyPI oder npm veröffentlicht**. Bis dahin [kontaktieren Sie uns](/contact), und wir senden Ihnen die Paketdateien, oder rufen Sie die HTTP-API direkt auf: Sie ist unter `http://127.0.0.1:50325/openapi.json` vollständig beschrieben.

</div>

Mit den Paketdateien:

```bash
# Python: install the source folder or the wheel you received
pip install ./passkeel-python

# Node.js: install the packed tarball you received
npm install ./passkeel-0.1.0.tgz
```

Sie müssen für Playwright oder Puppeteer keinen Browser herunterladen: PassKeel bringt seinen eigenen Browser mit, und die SDKs verbinden sich mit ihm. Installieren Sie `playwright-core` (Node.js) oder `puppeteer-core` statt der vollständigen Pakete, wenn Sie den Browser-Download überspringen möchten.

## API finden und authentifizieren

Die SDKs suchen die API in dieser Reihenfolge:

1. die `base_url` (Python) oder `baseUrl` (Node.js), die Sie übergeben,
2. die Umgebungsvariable `PASSKEEL_API_URL`,
3. den `port`, den Sie übergeben,
4. die Umgebungsvariable `PASSKEEL_PORT`,
5. den Standardport `50325`.

Der API-Schlüssel stammt aus `api_key` / `apiKey` oder aus der Umgebungsvariablen `PASSKEEL_API_KEY`. Erstellen Sie einen Schlüssel in der App unter **Settings > API keys** (Einstellungen > API-Schlüssel).

```bash
# Windows (Command Prompt)
set PASSKEEL_API_KEY=pk_...your key...
# PowerShell
$env:PASSKEEL_API_KEY = "pk_...your key..."
```

## Methodennamen

Jede Operation ist eine Methode, benannt nach der Operations-ID der API, zum Beispiel `post_profiles_id_open` in Python und `postProfilesIdOpen` in Node.js. Die alltäglichen haben zusätzlich kurze Namen:

| Python | Node.js | Endpunkt |
|---|---|---|
| `list_profiles` | `listProfiles` | `GET /v1/profiles` |
| `create_profile` | `createProfile` | `POST /v1/profiles` |
| `get_profile` | `getProfile` | `GET /v1/profiles/{id}` |
| `update_profile` | `updateProfile` | `PATCH /v1/profiles/{id}` |
| `delete_profile` | `deleteProfile` | `DELETE /v1/profiles/{id}` (in den Papierkorb) |
| `open_profile` | `openProfile` | `POST /v1/profiles/{id}/open` |
| `close_profile` | `closeProfile` | `POST /v1/profiles/{id}/close` |
| `profile_status` | `profileStatus` | `GET /v1/profiles/{id}/status` |
| `list_proxies` | `listProxies` | `GET /v1/proxies` |
| `list_windows`, `arrange_windows` | `listWindows`, `arrangeWindows` | `/v1/windows` |

## Ein Profil öffnen

Das sicherste Muster öffnet ein Profil, gibt Ihnen seine Verbindungsdaten und schließt es wieder (gespeichert und synchronisiert), wenn Ihr Code fertig ist, auch nach einem Fehler.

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

Das Sitzungsobjekt liefert die Verbindungsdaten für jedes Werkzeug:

- `s.playwright_connect_args()` für `chromium.connect_over_cdp(**...)`,
- `s.puppeteer_connect_options()` für Clients im Stil von pyppeteer (`browserWSEndpoint`, `defaultViewport`),
- `s.selenium_remote_url()` für `webdriver.Remote(command_executor=...)`.

Mit asyncio nutzen Sie `AsyncPassKeel` und `async with pk.session(...)`.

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

`s.puppeteer` ist bereit für `puppeteer.connect(s.puppeteer)` und `s.selenium.serverUrl` für Seleniums `new Builder().usingServer(...)`.

`openProfile` / `open_profile` liefert dasselbe Objekt, ohne das Profil danach zu schließen; `automation(id)` liefert es für ein bereits geöffnetes Profil. Die Optionen zum Öffnen sind die der API: in Node.js `headless`, `skipProxyCheck`, `offline`, `keepVisibleWhenCovered` und `pin`; in Python dieselben als Schlüsselwortargumente in snake_case (`headless=`, `skip_proxy_check=`, `offline=`, `keep_visible_when_covered=`, `pin=`).

Vollständige Beispiele für jedes Werkzeug in beiden Sprachen finden Sie unter [Puppeteer, Playwright oder Selenium verbinden](/docs/automation/connect).

## Fenster anordnen

```python
pk.arrange_windows(ids, "grid", monitor=0, columns=3, gap=8)
pk.arrange_windows(ids, "cascade", step=40)
pk.arrange_windows(ids, "resize", width=1280, height=800)
```

`grid` kachelt die Fenster auf einem Monitor, `cascade` ordnet sie versetzt an, und `resize` gibt allen dieselbe Größe, ohne sie zu verschieben.

## Fehler

Fehlerantworten lösen typisierte Ausnahmen aus. Alle sind Unterklassen von `PassKeelError` und enthalten `status`, `code`, `message`, `body` und `details` (das ganze `error`-Objekt).

| Status | Ausnahme | Typische Ursache |
|---|---|---|
| 400, 422 | `ValidationError` | Ungültige Anfrage; bei `422 keel_exited` enthält `details["exit"]` den Exit-Code des Browsers, die Meldung und die Lösung |
| 401 | `AuthError` | Fehlender oder falscher API-Schlüssel |
| 403 | `ForbiddenError` | Tarifgrenze, Lizenz oder Team-Rolle; ein gesperrtes Profil ohne seine PIN |
| 404 | `NotFoundError` | Unbekanntes Profil, unbekannter Proxy oder anderes Objekt |
| 409 | `ConflictError` | `already_open`, `not_open`, `busy`, `sync_locked` |
| 429 | `RateLimitError` | Zu viele Anfragen; warten Sie `retry_after` (Python) bzw. `retryAfter` (Node.js) Sekunden |
| 5xx | `ServerError` | Ein Fehler in PassKeel; ein Support-Paket hilft uns |
| keiner | `PassKeelConnectionError` | PassKeel läuft nicht oder lauscht auf einem anderen Port |

```python
from passkeel import PassKeel, ConflictError

try:
    pk.open_profile(profile_id)
except ConflictError as e:
    if e.code == "already_open":
        print("Already open; reusing it")
```

## Ereignisse

Die SDKs kapseln den Ereignis-WebSocket nicht, damit sie frei von Abhängigkeiten bleiben. Verbinden Sie sich mit einem beliebigen WebSocket-Client mit `ws://127.0.0.1:<port>/v1/events?key=<api key>`; jede Nachricht ist ein JSON-Ereignis. Siehe [Ereignisse](/docs/local-api#events).
