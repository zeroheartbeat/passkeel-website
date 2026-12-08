---
title: 'Connecter Puppeteer, Playwright ou Selenium'
nav: 'Puppeteer, Playwright, Selenium'
slug: automation/connect
description: 'Exemples pas à pas en Node.js et en Python pour piloter des profils PassKeel avec Puppeteer, Playwright et Selenium, avec ou sans les SDK.'
keywords: 'exemple script piloter navigateur automatisation puppeteer playwright selenium webdriver cdp connectOverCDP connect_over_cdp browserWSEndpoint remote webdriver node python example script headless'
---

Tout outil qui parle le Chrome DevTools Protocol (CDP) ou WebDriver peut piloter un profil PassKeel. Vous ouvrez le profil via l’[API locale](/docs/local-api), connectez votre outil à l’adresse qu’elle renvoie, effectuez votre travail, puis fermez le profil via l’API pour qu’il soit enregistré et synchronisé.

Le profil conserve son empreinte, son proxy, ses cookies et ses extensions pendant que votre outil est connecté. Attacher un outil ne change pas ce que présente le profil ; `navigator.webdriver` reste à `false`.

## Avant de commencer

1. Créez une clé d’API : **Settings > API keys > New key** (nouvelle clé), et placez-la dans `PASSKEEL_API_KEY`.
2. Trouvez l’identifiant d’un profil : **⋯ > Copy profile ID** (copier l’identifiant du profil) dans l’éditeur, ou `GET /v1/profiles`.
3. Installez votre outil **sans son navigateur intégré** : PassKeel fournit Keel. Utilisez `puppeteer-core` et `playwright-core` en Node.js. En Python, `pip install playwright` suffit ; vous n’avez pas besoin de `playwright install`.

Les exemples utilisent les [SDK](/docs/sdks) lorsqu’ils économisent du code, et du HTTP simple lorsque vous ne les avez peut-être pas. Les SDK ne sont pas encore sur npm ni sur PyPI ; la [page des SDK](/docs/sdks#installation) explique comment les obtenir.

## Playwright

### Node.js (avec le SDK)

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

### Python (avec le SDK)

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

Utilisez le contexte **existant** (`browser.contexts[0]`). `browser.newContext()` crée un contexte temporaire sans les cookies ni le stockage du profil.

</div>

## Puppeteer (Node.js)

### Avec le SDK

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

### Sans le SDK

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

Gardez `defaultViewport: null` : sinon, Puppeteer impose une zone d’affichage de 800×600 qui ne correspond ni à la fenêtre ni à l’écran du profil.

## Selenium

PassKeel exécute pour vous le chromedriver qui correspond à la version du navigateur du profil. Faites pointer le Remote WebDriver de Selenium vers le `webDriverUrl` du profil ; les options qui lanceraient un navigateur sont ignorées.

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

### Python sans le SDK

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

## Plusieurs profils

Exécutez des profils en parallèle en en ouvrant plusieurs et en vous connectant à chacun. Gardez à l’esprit les points suivants :

- **Mémoire** : chaque profil ouvert est un navigateur complet ; prévoyez environ 600 Mo par profil. `GET /v1/resources` indique ce que chacun utilise.
- **Limite de débit** : 3 000 requêtes d’API par minute et par clé ; le trafic du navigateur lui-même ne compte pas.
- **Fermez toujours** les profils via `POST /v1/profiles/{id}/close` (les fonctions utilitaires des SDK le font, même après une erreur). Fermer le navigateur depuis votre outil (`browser.close()` sur un navigateur lancé, `Browser.close` via CDP) n’est pas autorisé : cela sauterait l’enregistrement et la synchronisation.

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

`view=ids` renvoie uniquement les identifiants correspondants (`{"ids": [...]}`) ; `view=summary` et `view=full` renvoient des objets profil. Les paramètres de requête sont des arguments nommés en Python (`tag=`, `status=`, `groupId=`) et un objet d’options en Node.js. Voir [Lister et rechercher des profils](/docs/reference/api#get-v1profiles).

</div>

## Headless

`headless: true` ouvre le profil sans fenêtre. Keel applique chaque réglage exactement comme avec une fenêtre : les pages voient donc la même identité. Utilisez ce mode pour les tâches planifiées sur un ordinateur que vous ne surveillez pas ; utilisez une fenêtre pendant que vous développez un script.

## Dépannage

| Problème | Cause et solution |
|---|---|
| `PassKeelConnectionError` / connexion refusée | Le service d’arrière-plan de PassKeel n’est pas en cours d’exécution, ou il utilise un autre port. Lancez PassKeel ; vérifiez le port dans Settings. |
| `401` | Clé d’API manquante ou erronée. |
| `403` avec un profil verrouillé | Envoyez le PIN du compte dans la requête d’ouverture (`pin`). |
| `409 already_open` | Le profil est déjà ouvert. Utilisez `GET /v1/profiles/{id}/automation` pour vous y connecter. |
| `409 sync_locked` | Il est ouvert sur un autre ordinateur. Voir [Passage de relais](/docs/sync/hand-over). |
| Pas de connexion d’automatisation pour un profil partagé | Il vous faut le droit **Export data and automate** (exporter les données et automatiser) sur ce profil. |
| Une commande CDP répond « method not found » | C’est l’une des commandes que PassKeel bloque (comme `Browser.close`). Utilisez plutôt l’API. |
| Les pages se chargent sans les cookies du profil | Vous avez créé un nouveau contexte ; utilisez `browser.contexts[0]`. |
