---
title: 'SDK pour Python et Node.js'
nav: 'SDK'
slug: sdks
description: 'Les clients Python et Node.js de l’API locale de PassKeel, comment les installer aujourd’hui, et comment ils trouvent l’API, ouvrent des profils et signalent les erreurs.'
keywords: 'sdk bibliothèque cliente python node javascript typescript installer erreurs sdk python node javascript typescript client asyncio pip npm'
---

PassKeel dispose de deux bibliothèques clientes pour l’[API locale](/docs/local-api), l’une pour Python et l’autre pour Node.js. Toutes deux sont générées à partir de la description OpenAPI de l’API : chaque point de terminaison est une méthode, et les plus courants ont aussi des noms courts.

| | Python (paquet `passkeel`) | Node.js (paquet `passkeel`) |
|---|---|---|
| Environnement d’exécution | Python 3.9 ou ultérieur, bibliothèque standard uniquement | Node.js 18 ou ultérieur, aucune dépendance à l’exécution |
| Styles | `PassKeel` (synchrone) et `AsyncPassKeel` (asyncio) | `PassKeel` (promesses) ; builds module ES et CommonJS avec types TypeScript |
| Typage | Typé (`py.typed`) ; corps de requête sous forme de `TypedDict` | Interfaces TypeScript pour les corps de requête et les paramètres de requête |

## Installation

<div class="pk-note pk-info">

Les SDK **ne sont pas encore publiés sur PyPI ni sur npm**. D’ici là, [contactez-nous](/contact) et nous vous enverrons les fichiers des paquets, ou appelez directement l’API HTTP : elle est entièrement décrite à l’adresse `http://127.0.0.1:50325/openapi.json`.

</div>

Avec les fichiers des paquets :

```bash
# Python: install the source folder or the wheel you received
pip install ./passkeel-python

# Node.js: install the packed tarball you received
npm install ./passkeel-0.1.0.tgz
```

Vous n’avez pas besoin de télécharger un navigateur pour Playwright ou Puppeteer : PassKeel fournit son propre navigateur, et les SDK s’y connectent. Installez `playwright-core` (Node.js) ou `puppeteer-core` plutôt que les paquets complets si vous voulez éviter le téléchargement du navigateur.

## Trouver l’API et s’authentifier

Les SDK cherchent l’API dans cet ordre :

1. le `base_url` (Python) ou le `baseUrl` (Node.js) que vous passez,
2. la variable d’environnement `PASSKEEL_API_URL`,
3. le `port` que vous passez,
4. la variable d’environnement `PASSKEEL_PORT`,
5. le port par défaut, `50325`.

La clé d’API provient de `api_key` / `apiKey`, ou de la variable d’environnement `PASSKEEL_API_KEY`. Créez une clé dans **Settings > API keys** dans l’application.

```bash
# Windows (Command Prompt)
set PASSKEEL_API_KEY=pk_...your key...
# PowerShell
$env:PASSKEEL_API_KEY = "pk_...your key..."
```

## Noms des méthodes

Chaque opération est une méthode nommée d’après l’identifiant d’opération de l’API, par exemple `post_profiles_id_open` en Python et `postProfilesIdOpen` en Node.js. Les plus courantes ont aussi des noms courts :

| Python | Node.js | Point de terminaison |
|---|---|---|
| `list_profiles` | `listProfiles` | `GET /v1/profiles` |
| `create_profile` | `createProfile` | `POST /v1/profiles` |
| `get_profile` | `getProfile` | `GET /v1/profiles/{id}` |
| `update_profile` | `updateProfile` | `PATCH /v1/profiles/{id}` |
| `delete_profile` | `deleteProfile` | `DELETE /v1/profiles/{id}` (vers la corbeille) |
| `open_profile` | `openProfile` | `POST /v1/profiles/{id}/open` |
| `close_profile` | `closeProfile` | `POST /v1/profiles/{id}/close` |
| `profile_status` | `profileStatus` | `GET /v1/profiles/{id}/status` |
| `list_proxies` | `listProxies` | `GET /v1/proxies` |
| `list_windows`, `arrange_windows` | `listWindows`, `arrangeWindows` | `/v1/windows` |

## Ouvrir un profil

La méthode la plus sûre ouvre un profil, vous fournit ses informations de connexion et le referme (enregistré et synchronisé) lorsque votre code se termine, même après une erreur.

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

L’objet session fournit les informations de connexion pour chaque outil :

- `s.playwright_connect_args()` pour `chromium.connect_over_cdp(**...)`,
- `s.puppeteer_connect_options()` pour les clients de type pyppeteer (`browserWSEndpoint`, `defaultViewport`),
- `s.selenium_remote_url()` pour `webdriver.Remote(command_executor=...)`.

Avec asyncio, utilisez `AsyncPassKeel` et `async with pk.session(...)`.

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

`s.puppeteer` est prêt pour `puppeteer.connect(s.puppeteer)` et `s.selenium.serverUrl` pour `new Builder().usingServer(...)` de Selenium.

`openProfile` / `open_profile` renvoie le même objet sans refermer le profil ensuite ; `automation(id)` le renvoie pour un profil déjà ouvert. Les options d’ouverture sont celles de l’API : en Node.js `headless`, `skipProxyCheck`, `offline`, `keepVisibleWhenCovered` et `pin` ; en Python, les mêmes sous forme d’arguments nommés en snake_case (`headless=`, `skip_proxy_check=`, `offline=`, `keep_visible_when_covered=`, `pin=`).

Des exemples complets pour chaque outil, dans les deux langages, figurent dans [Connecter Puppeteer, Playwright ou Selenium](/docs/automation/connect).

## Disposer les fenêtres

```python
pk.arrange_windows(ids, "grid", monitor=0, columns=3, gap=8)
pk.arrange_windows(ids, "cascade", step=40)
pk.arrange_windows(ids, "resize", width=1280, height=800)
```

`grid` dispose les fenêtres en mosaïque sur un moniteur, `cascade` les décale, et `resize` leur donne à toutes la même taille sans les déplacer.

## Erreurs

Les réponses d’erreur lèvent des exceptions typées. Toutes sont des sous-classes de `PassKeelError` et portent `status`, `code`, `message`, `body` et `details` (l’objet `error` complet).

| Statut | Exception | Cause habituelle |
|---|---|---|
| 400, 422 | `ValidationError` | Requête non valide ; pour `422 keel_exited`, `details["exit"]` contient le code de sortie du navigateur, le message et la solution |
| 401 | `AuthError` | Clé d’API manquante ou erronée |
| 403 | `ForbiddenError` | Limite de la formule, licence ou rôle d’équipe ; profil verrouillé sans son PIN |
| 404 | `NotFoundError` | Profil, proxy ou autre objet inconnu |
| 409 | `ConflictError` | `already_open`, `not_open`, `busy`, `sync_locked` |
| 429 | `RateLimitError` | Trop de requêtes ; attendez `retry_after` (Python) ou `retryAfter` (Node.js) secondes |
| 5xx | `ServerError` | Une erreur interne à PassKeel ; un paquet de diagnostic nous aide |
| aucun | `PassKeelConnectionError` | PassKeel n’est pas en cours d’exécution, ou il écoute sur un autre port |

```python
from passkeel import PassKeel, ConflictError

try:
    pk.open_profile(profile_id)
except ConflictError as e:
    if e.code == "already_open":
        print("Already open; reusing it")
```

## Événements

Les SDK n’encapsulent pas le WebSocket des événements, pour rester sans dépendances. Connectez-vous à `ws://127.0.0.1:<port>/v1/events?key=<api key>` avec n’importe quel client WebSocket ; chaque message est un événement JSON. Voir [Événements](/docs/local-api#événements).
