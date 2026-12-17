---
title: 'API locale'
nav: 'Guide de l’API locale'
slug: local-api
description: 'L’API HTTP que le service d’arrière-plan de PassKeel exécute sur votre ordinateur : la trouver, les clés d’API, un premier script, les erreurs, les événements et les limites.'
keywords: 'API locale clé d’API point de terminaison port événements erreurs limites api key x-api-key bearer openapi endpoint port 50325 websocket events rest http curl'
---

Le service d’arrière-plan de PassKeel exécute une API HTTP sur votre propre ordinateur. L’application de bureau utilise la même API : tout ce que vous pouvez faire dans l’application, un script peut donc le faire aussi. Créer et modifier des profils, les ouvrir et les fermer, gérer les proxys, exécuter des enregistrements, et connecter Puppeteer, Playwright ou Selenium à un profil ouvert.

Cette page explique les notions. Pour chaque point de terminaison et ses paramètres, voir la [référence des points de terminaison](/docs/reference/api). Si vous travaillez en Python ou en Node.js, les [SDK](/docs/sdks) encapsulent tout cela pour vous.

## Où l’API écoute

- **Adresse :** `http://127.0.0.1:50325` par défaut. L’API n’écoute que sur l’adresse de bouclage : les autres ordinateurs de votre réseau ne peuvent donc pas la joindre.
- **Trouver le port :** ouvrez **Settings** dans l’application. La section **API keys** affiche l’adresse, par exemple `Local API: http://127.0.0.1:50325`. Les scripts peuvent aussi la lire avec `GET /v1/config`.
- **Quand elle est disponible :** dès que le service d’arrière-plan de PassKeel est en cours d’exécution. Le service continue de fonctionner quand vous fermez la fenêtre de PassKeel ; il s’arrête lorsque vous choisissez **Quit PassKeel completely** (quitter complètement PassKeel) depuis l’icône de la zone de notification.

<div class="pk-note pk-tip">

Si vos scripts s’exécutent selon une planification ou démarrent avant que vous ouvriez l’application, laissez le service d’arrière-plan démarrer avec Windows : c’est le cas par défaut, sous **Paramètres > Applications > Démarrage** dans Windows (**PassKeel background service**). Au repos, le service consomme peu de mémoire.

</div>

## Clés d’API

Chaque requête nécessite une clé d’API.

1. Ouvrez **Settings** et repérez **API keys** (« For your scripts and automation tools (Puppeteer, Playwright, Selenium) on this computer », pour vos scripts et outils d’automatisation sur cet ordinateur).
2. Choisissez **New key** (nouvelle clé) et donnez-lui un **Label** (libellé) que vous reconnaîtrez, comme `scraper` ou `qa-scripts`.
3. Copiez la clé. Elle n’est affichée qu’une fois : « Copy this key now. It is shown only once. » (copiez cette clé maintenant ; elle n’est affichée qu’une seule fois).

Envoyez la clé avec chaque requête, dans l’un ou l’autre de ces en-têtes :

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
curl -H "Authorization: Bearer $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

Pour révoquer une clé, choisissez **Delete key** (supprimer la clé) à côté d’elle. Les outils qui l’utilisent cessent immédiatement de fonctionner.

<div class="pk-note pk-warning">

Une clé d’API peut ouvrir, modifier et supprimer chaque profil auquel votre compte a accès sur cet ordinateur. Tenez les clés à l’écart de votre gestion de versions, donnez à chaque outil sa propre clé pour pouvoir en révoquer une sans casser les autres, et supprimez les clés que vous n’utilisez plus. PassKeel stocke les clés sous forme hachée : une clé perdue ne peut donc pas être réaffichée ; créez-en une nouvelle.

</div>

Les requêtes provenant de pages web sont refusées si elles ne portent pas une clé valide, et les requêtes dont l’en-tête `Host` n’est pas `127.0.0.1:<port>` ou `localhost:<port>` sont refusées aussi. Cela empêche les sites que vous visitez de dialoguer avec l’API à votre insu.

## Un premier script

Les quatre appels ci-dessous listent les profils, en créent un, l’ouvrent et le referment.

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

## Ouvrir un profil pour l’automatisation

`POST /v1/profiles/{id}/open` démarre le profil dans son propre navigateur et répond avec son identifiant de processus, les éventuels avertissements, des mesures de temps et un objet `automation` :

```json
{
  "automation": {
    "browserWSEndpoint": "ws://127.0.0.1:50325/cdp/<session-token>/devtools/browser/<id>",
    "browserURL": "http://127.0.0.1:50325/cdp/<session-token>",
    "webDriverUrl": "http://127.0.0.1:50325/wd/<session-token>"
  }
}
```

| Champ | À utiliser avec |
|---|---|
| `browserWSEndpoint` | Puppeteer (`puppeteer.connect`) et Playwright (`chromium.connectOverCDP`) |
| `browserURL` | Les autres clients du Chrome DevTools Protocol. Il sert `/json/version`, `/json/list`, `/json/protocol`, `/json/new`, `/json/activate/<id>` et `/json/close/<id>` comme le fait Chrome |
| `webDriverUrl` | Selenium Remote WebDriver. PassKeel exécute pour vous le chromedriver qui correspond à la version du navigateur du profil |

Tant que le profil reste ouvert, `GET /v1/profiles/{id}/automation` renvoie le même objet. Des exemples pas à pas pour chaque outil figurent dans [Connecter Puppeteer, Playwright ou Selenium](/docs/automation/connect).

<div class="pk-note pk-warning">

Le jeton de session contenu dans ces URL est un identifiant secret : toute personne qui possède l’URL peut piloter le profil jusqu’à sa fermeture. Traitez-le comme la clé d’API.

</div>

### Options d’ouverture

Envoyez-les dans le corps JSON de la requête d’ouverture :

| Option | Effet |
|---|---|
| `headless` | Ouvre sans fenêtre. Le profil présente les mêmes réglages qu’avec une fenêtre. |
| `skipProxyCheck` | Saute la vérification du proxy qui s’exécute normalement avant l’ouverture du profil. |
| `offline` | Ouvre la copie présente sur cet ordinateur lorsque le serveur de synchronisation est injoignable. Ne l’utilisez que si aucun autre ordinateur n’utilise le profil. |
| `keepVisibleWhenCovered` | Les pages continuent d’être rendues lorsque la fenêtre est recouverte par d’autres fenêtres (le synchroniseur de fenêtres s’en sert). |
| `pin` | Le PIN à 6 chiffres du compte, requis à chaque ouverture d’un [profil verrouillé par PIN](/docs/profiles/protection). |

### Ce que permet le pont d’automatisation

Les commandes standard du Chrome DevTools Protocol pour les pages et les cibles fonctionnent normalement. Les commandes qui modifieraient les réglages de lancement d’un profil ou fermeraient le navigateur à l’insu de PassKeel (comme `Browser.close`) répondent « method not found », comme le fait Chrome pour les méthodes inconnues. Fermez toujours les profils avec `POST /v1/profiles/{id}/close` pour qu’ils soient enregistrés et synchronisés.

Dans une équipe, une personne qui n’a pas le droit **Export data and automate** (exporter les données et automatiser) sur un profil partagé n’obtient aucune connexion d’automatisation pour celui-ci, et le profil s’ouvre sans outils de développement. Voir [Partage](/docs/teams/sharing).

## Erreurs

Les erreurs répondent avec un statut HTTP et un corps JSON :

```json
{ "error": { "code": "already_open", "message": "The profile is already open." } }
```

| Statut | Signification | Codes courants |
|---|---|---|
| 400, 422 | La requête n’est pas valide | `bad_request` ; `422 keel_exited` signifie que le navigateur s’est arrêté, avec son code de sortie, son message et la solution suggérée |
| 401 | Clé d’API manquante ou erronée | |
| 403 | Non autorisé par votre formule, votre licence ou votre rôle d’équipe, ou le profil est verrouillé | `plan_limit`, `profile_locked`, `wrong_pin`, `team_permission` |
| 404 | Introuvable | |
| 409 | Conflit avec l’état actuel | `already_open`, `not_open`, `busy`, `sync_locked` (un autre ordinateur a ouvert le profil) |
| 429 | Trop de requêtes | Réessayez après le nombre de secondes indiqué |
| 502 | La vérification du proxy a échoué avant l’ouverture | |
| 503 | Le serveur de synchronisation n’a pas pu être joint pour ouvrir un profil synchronisé | `sync_unreachable` |

`GET /v1/exit-codes` liste chaque code de sortie du navigateur avec son explication et sa solution. Les codes possibles de chaque point de terminaison sont listés dans la [référence des points de terminaison](/docs/reference/api).

## Événements

`GET /v1/events` est un WebSocket qui diffuse un événement JSON par message : changements de statut des profils, erreurs de proxy et progression des vérifications, synchronisation, progression du synchroniseur et de l’automatisation, utilisation des ressources toutes les quelques secondes, et plus encore. Les écrans de l’application utilisent ce même flux.

```
ws://127.0.0.1:50325/v1/events?key=<api key>
```

Les navigateurs ne peuvent pas définir d’en-têtes lors de la négociation d’un WebSocket : la clé passe donc dans le paramètre de requête `key`. Utilisez n’importe quel client WebSocket (Node.js 22 et versions ultérieures en intègrent un ; en Python, le paquet `websockets`).

## Limites

- **Limite de débit :** 3 000 requêtes par minute et par clé, avec des pointes jusqu’à 200. Au-delà de la limite, les requêtes répondent `429` avec le nombre de secondes à attendre.
- **Les limites des formules** s’appliquent comme dans l’application : le nombre de profils, d’exécutions d’automatisation simultanées, de planifications (à partir de Pro) et le synchroniseur de fenêtres. Voir [Formules et limites](/docs/account/plans).
- L’API locale avec une clé d’API, les SDK et les connexions Puppeteer, Playwright et Selenium sont inclus à partir de Solo ; avec Free, les requêtes avec une clé d’API répondent `403 plan_not_allowed`. Les appels de l’application PassKeel elle-même ne sont jamais refusés.

## La description OpenAPI

L’API se décrit elle-même en OpenAPI 3 à l’adresse `http://127.0.0.1:50325/openapi.json`. Utilisez-la pour générer un client dans un autre langage, ou importez-la dans un outil comme Postman ou Insomnia (ajoutez l’en-tête `X-Api-Key`). La description de votre version installée est toujours la bonne pour cette version ; la [référence des points de terminaison](/docs/reference/api) de ce site est générée à partir de la version actuelle.
