---
title: 'QA et tests web : langues, fuseaux horaires et tailles d’écran dans des profils séparés'
description: 'Construisez une matrice de test de profils de navigateur, chacun avec sa langue, son fuseau horaire, son écran et sa localisation, pilotée par vos scripts via l’API locale de PassKeel.'
date: 2026-12-13
tags: ['automation', 'developers', 'guides']
---

Un bug qui n’apparaît que pour les utilisateurs allemands, sur un portable en 1366×768, à 23 h 30 heure de Tokyo, est un vrai bug. C’est aussi un bug facile à manquer quand tous les testeurs utilisent le même navigateur, le même type d’écran et le même fuseau horaire de bureau.

Cet article s’adresse aux ingénieurs QA, aux développeurs et aux agences qui testent des applications web pour des utilisateurs de plusieurs pays. Il montre comment garder un profil PassKeel par environnement de test, chacun avec sa langue, son fuseau horaire, son écran et, si besoin, sa localisation, et comment piloter ces profils depuis Playwright, Puppeteer ou Selenium via l’API locale de PassKeel.

## Pourquoi des profils séparés aident à tester

La plupart des bugs de localisation se cachent entre les réglages : un format de date qui suit la langue mais pas le fuseau horaire, une mise en page qui casse à un facteur d’échelle que personne n’utilise au bureau, un bandeau de cookies qui n’apparaît que depuis un pays.

On peut simuler une partie de cela dans un framework de test, par exemple en fixant une langue ou un viewport sur un contexte de navigateur. C’est utile, mais cela change une seule valeur, tandis que le reste du navigateur décrit toujours votre propre machine. Un profil PassKeel est un navigateur complet aux valeurs cohérentes :

- **Fuseau horaire, langues et paramètres régionaux** : l’heure que voient les sites, la liste `Accept-Language`, `navigator.languages` et la langue de l’interface du navigateur.
- **Écran et échelle** : largeur, hauteur, zone disponible sans la barre des tâches, et rapport de pixels de l’appareil (la mise à l’échelle de Windows).
- **Géolocalisation** : la position qu’un site reçoit quand il la demande et que vous l’autorisez.
- **Cookies et stockage** : chaque profil a les siens, si bien qu’un utilisateur de test connecté dans un environnement le reste là, et nulle part ailleurs.

Ces valeurs sont appliquées dans le moteur du navigateur avant le chargement de la première page, dans chaque page, frame et worker, et restent identiques à chaque ouverture. Un test lancé hier voit le même navigateur aujourd’hui.

## Construire la matrice de test

Décidez d’abord ce que vous devez vraiment couvrir. Une matrice qui reste petite est une matrice qu’on continue d’utiliser. Par exemple :

| Profil | Langue | Fuseau horaire | Écran |
|---|---|---|---|
| QA de-DE portable | Allemand | Europe/Berlin | 1366×768, 100 % |
| QA ja-JP bureau | Japonais | Asia/Tokyo | 1920×1080, 125 % |
| QA pt-BR bureau | Portugais (Brésil) | America/Sao_Paulo | 1536×864, 125 % |
| QA en-US grand | Anglais (États-Unis) | America/Los_Angeles | 2560×1440, 150 % |

Créez chacun dans l’application avec **New browser profile**, ou par script. Ajoutez des tags, par exemple `qa` et `locale`, pour que les scripts les trouvent tous d’une seule requête. Pour beaucoup de profils similaires, un modèle peut en créer jusqu’à 1 000 d’un coup.

### Régler le fuseau horaire et la langue

Le plus simple : donnez au profil un proxy dans le pays testé, et PassKeel règle le fuseau horaire, les langues, la géolocalisation et WebRTC d’après l’emplacement de sortie du proxy. Un proxy allemand donne un fuseau horaire allemand et l’allemand en tête de la liste des langues.

Sans proxy, ou si vous voulez une combinaison qui ne suit pas l’emplacement (par exemple une personne francophone vivant en Allemagne), réglez les valeurs vous-même. Dans l’application, ouvrez l’éditeur du profil, puis **⋯ > Edit as JSON…**. L’éditeur vérifie le document pendant la saisie et bloque **Save** tant qu’il y a des erreurs.

Un fuseau horaire ou une langue qui ne correspond pas au proxy est un **avertissement**, pas une erreur. Pour un profil de test, c’est souvent exactement ce que vous voulez : gardez-le volontairement. Voir [Correspondance de l’emplacement](/fr/docs/proxies/location).

### Régler l’écran

Dans l’onglet **Fingerprint**, **Fit this monitor** règle l’écran sur votre propre moniteur. Pour d’autres tailles, modifiez l’écran dans l’éditeur JSON. PassKeel vérifie que l’échelle fait partie de celles que propose Windows (100 %, 125 %, 150 %, etc.) et que la zone disponible tient dans l’écran. Un écran plus grand que votre moniteur est permis et signalé par un avertissement.

## Piloter depuis vos tests

Le service d’arrière-plan de PassKeel fait tourner une API HTTP sur votre propre ordinateur, à `http://127.0.0.1:50325` par défaut. Créez une clé dans **Settings**, section **API keys**, donnez-lui un libellé comme `qa-scripts` et copiez-la : elle n’est affichée qu’une fois.

Pour modifier les réglages d’un profil par script, lisez le profil, changez les valeurs voulues et renvoyez le document de réglages complet. L’API le valide comme l’éditeur, et `POST /v1/settings/validate` vérifie un document sans l’enregistrer.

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

Les changements s’appliquent à la prochaine ouverture du profil.

Lancez ensuite le même test dans chaque profil de la matrice. Avec le SDK Python et Playwright, quatre profils à la fois :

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

Quelques points qui font gagner du temps :

- **Utilisez le contexte du profil.** `browser.contexts[0]` contient les cookies du profil ; un nouveau contexte démarre vide.
- **Fermez via PassKeel.** L’assistant de session du SDK ferme le profil avec `POST /v1/profiles/{id}/close`, même après une erreur, pour qu’il soit bien enregistré.
- **Le mode headless garde l’identité.** `headless: true` ouvre sans fenêtre, avec tous les réglages appliqués comme avec une fenêtre. Gardez une fenêtre pendant l’écriture du test et le mode headless pour les exécutions planifiées.
- **Prévoyez la mémoire.** Chaque profil ouvert est un navigateur complet ; comptez environ 600 Mo chacun. `GET /v1/resources` indique ce que chacun utilise.

Selenium fonctionne aussi : la requête d’ouverture renvoie une `webDriverUrl`, et PassKeel lance le chromedriver adapté à la version du navigateur du profil. Voir [Connecter Puppeteer, Playwright ou Selenium](/fr/docs/automation/connect).

## Partager la matrice avec l’équipe

Une fois la matrice en place, personne ne devrait avoir à la refaire. Placez les profils QA dans un espace d’équipe et partagez-les avec les testeurs. Chacun ouvre les mêmes profils avec les mêmes réglages, et un profil synchronisé n’est ouvert que sur un ordinateur à la fois : deux personnes n’utilisent pas le même compte de test en même temps. Notre article sur [les équipes, les rôles, le partage et les transferts](/fr/blog/teams-roles-sharing-transfers) détaille les permissions.

En équipe, la permission **Export data and automate** décide qui obtient une connexion d’automatisation vers un profil partagé. Donnez-la aux personnes qui lancent les scripts.

## Ce qu’un profil ne remplace pas

- **Les vrais appareils.** Un profil annonce Windows ou macOS et fonctionne comme un navigateur de bureau. Ce n’est pas un émulateur de téléphone ; testez les mises en page mobiles sur de vrais appareils ou avec l’émulation d’appareils de votre framework.
- **Les autres moteurs de navigateur.** Chaque profil tourne sur Keel Engine, notre version de Chromium 160, présenté comme Chrome ou Edge. Safari et Firefox demandent leurs propres tests.
- **Le réseau.** Le contenu qui dépend de l’adresse IP du visiteur (prix par pays, blocages régionaux) suit l’IP, pas le fuseau horaire. Utilisez un proxy dans ce pays, chez un fournisseur dont les conditions le permettent, et ne testez que des sites que vous avez le droit de tester.

## Pour commencer

PassKeel est gratuit pour 5 profils ; l’API locale, les SDK et les connexions Puppeteer, Playwright et Selenium sont inclus à partir de Solo (7 $ par mois pour 50 profils). Installez-le depuis le Microsoft Store via la [page de téléchargement](/fr/download), créez votre premier profil de test, puis lisez le [guide de l’API locale](/fr/docs/local-api) et [Automatiser les profils avec l’API locale](/fr/blog/automation-with-the-local-api) pour l’intégrer à vos tests.
