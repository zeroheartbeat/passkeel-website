---
title: "Automatiser ses profils avec l’API locale"
description: "Trois façons d’automatiser vos profils PassKeel, de l’enregistreur sans code à Playwright, et comment l’API locale préserve l’identité de chaque profil."
date: 2026-11-21
tags: ['automatisation', 'développeurs', 'guides']
---

Dès que vous avez plus d’une poignée de profils, le travail qu’ils contiennent devient répétitif. Vérifier les commandes de douze boutiques chaque matin. Publier la même annonce sur cinq comptes clients. Lancer une suite de tests depuis huit localisations. PassKeel vous offre trois façons d’automatiser ce travail, qui partagent une même idée : quel que soit ce qui pilote un profil, le profil reste lui-même. Même empreinte, même proxy, mêmes cookies, mêmes extensions.

Cet article passe en revue ces trois méthodes, en commençant par celle qui ne demande aucun code, et s’attarde surtout sur l’API locale, car c’est sur elle que repose tout le reste.

## Trois portes d’entrée

1. **L’enregistreur.** Enregistrez ce que vous faites dans un profil, modifiez les étapes, puis exécutez-les dans de nombreux profils, en injectant si besoin des valeurs différentes depuis un fichier CSV. Planifiez des exécutions répétées. Sans code.
2. **Le synchroniseur de fenêtres.** Travaillez dans la fenêtre d’un profil, et chaque clic, frappe au clavier, défilement et action sur les onglets se reproduit en même temps dans jusqu’à 50 autres.
3. **L’API locale.** Une API HTTP sur votre propre ordinateur, avec des SDK Python et Node.js et des connexions pour Puppeteer, Playwright et Selenium.

Ce ne sont pas des systèmes distincts. L’application de bureau est elle-même un client de l’API locale : chaque écran sur lequel vous cliquez appelle les mêmes points de terminaison qu’un script. C’est pourquoi l’API couvre tout ce que fait l’application, et pourquoi la référence recense plus de deux cents points de terminaison.

## L’enregistreur, en bref

Ouvrez **Automation**, choisissez **Record in a profile**, sélectionnez le profil et choisissez **Open and record**. Travaillez normalement : clics, saisie, touches, défilement et changements d’onglet deviennent des étapes, affichées en direct dans la barre d’enregistrement. Cliquez sur **Stop and save** quand vous avez terminé.

L’éditeur d’étapes présente chaque étape comme une phrase : *Go to* (ouvrir une page), *Type* (saisir du texte dans un champ), *Click* (cliquer sur un bouton), *Wait for an element*, *Take a screenshot*, *Read text* (lire du texte dans une variable), *If an element exists*, *Repeat*. Écrivez `{{email}}` ou `{{orderId}}` dans une étape, et la valeur proviendra d’une colonne CSV au moment de l’exécution, une ligne par profil.

Lorsque vous choisissez **Run**, vous sélectionnez les profils, chargez le CSV et fixez le nombre d’exécutions simultanées, avec des pauses aléatoires entre les étapes et les touches, et une option pour déplacer la souris comme le ferait une personne. Les exécutions utilisent de vraies saisies de navigateur. Le résultat, l’étape en échec, le journal et les captures d’écran de chaque profil sont conservés. Une **planification** répète une exécution à intervalle régulier ou à des horaires de type cron, tant que PassKeel est ouvert.

L’enregistreur convient aux tâches identiques à chaque fois et qu’une personne qui ne code pas doit pouvoir modifier.

## L’API locale

Le service d’arrière-plan de PassKeel écoute sur `http://127.0.0.1:50325`, uniquement sur l’adresse de bouclage : rien d’autre sur votre réseau ne peut l’atteindre. Chaque requête porte une clé d’API que vous créez dans **Settings > API keys** ; elle n’est affichée qu’une fois et porte un libellé, pour savoir quel outil l’utilise.

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

L’API se décrit elle-même en OpenAPI 3 à l’adresse `/openapi.json` : vous pouvez donc générer un client dans n’importe quel langage ou l’importer dans Postman ou Insomnia. Un WebSocket sur `/v1/events` diffuse en continu ce qui se passe : ouverture et fermeture des profils, vérifications de proxys, avancement de la synchronisation, avancement des exécutions, consommation de ressources.

L’API et les SDK sont inclus dans toutes les formules à partir de Solo, avec une limite de 3 000 requêtes par minute et par clé ; l’enregistreur et les planifications viennent avec Pro et au-delà.

## Ouvrir un profil pour votre outil

L’appel essentiel est `POST /v1/profiles/{id}/open`. Il démarre le profil dans son propre navigateur Keel, avec ses propres paramètres, son proxy et ses données, et renvoie un objet `automation` :

- `browserWSEndpoint` pour `connect` de Puppeteer et `connectOverCDP` de Playwright ;
- `browserURL` pour les autres clients du DevTools Protocol ;
- `webDriverUrl` pour le Remote WebDriver de Selenium. PassKeel exécute le chromedriver correspondant à la version du navigateur du profil : vous n’avez pas à gérer de pilotes.

Avec le SDK Python, l’ensemble tient dans un gestionnaire de contexte qui ferme aussi le profil quand vous avez terminé, même après une erreur :

```python
from playwright.sync_api import sync_playwright
from passkeel import PassKeel

pk = PassKeel()  # reads PASSKEEL_API_KEY
with pk.session(profile_id) as opened, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**opened.playwright_connect_args())
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()  # disconnects; the session closes the profile
```

Deux détails de cet extrait comptent. D’abord, utilisez le contexte de navigation **existant** du profil, `contexts[0]` : un nouveau contexte serait vierge et temporaire, sans les cookies du profil. Ensuite, `browser.close()` ne fait ici que se déconnecter ; le profil est fermé via l’API, et c’est ce qui l’enregistre et envoie ses modifications.

## Pourquoi une passerelle

Vous vous demandez peut-être pourquoi les points de terminaison pointent vers le port de PassKeel plutôt que vers un port de débogage du navigateur. C’est voulu. Keel Engine refuse totalement les ports de débogage à distance lorsqu’il exécute un profil PassKeel. Votre outil communique avec une **passerelle** située dans le service de PassKeel, via une URL contenant un jeton de session, et la passerelle communique avec le navigateur par un pipe privé.

La passerelle laisse passer les commandes standard du DevTools Protocol pour les pages et les cibles. Elle bloque les quelques commandes qui modifieraient les paramètres de lancement d’un profil ou fermeraient le navigateur dans le dos de PassKeel, en répondant « method not found », comme Chrome le fait pour les méthodes inconnues. C’est ainsi qu’un profil conserve son identité sous automatisation : votre script ne peut pas le relancer par mégarde avec d’autres paramètres, et `navigator.webdriver` reste à false puisque rien n’a changé au lancement.

Le jeton contenu dans l’URL étant un identifiant d’accès, traitez-le comme la clé d’API. Dans une équipe, une personne qui n’a pas le droit **Export data and automate** sur un profil partagé n’obtient aucune connexion d’automatisation pour ce profil.

## Plusieurs profils à la fois

Le travail en parallèle n’est que la répétition du même principe : ouvrez plusieurs profils, connectez-vous à chacun, fermez-les chacun via l’API. Les limites pratiques sont la mémoire de votre ordinateur, puisque chaque profil ouvert est un navigateur complet (comptez environ 600 Mo par profil), et la limite de profils de votre formule. `GET /v1/resources` indique ce que consomme chaque profil ouvert.

L’ouverture peut échouer pour des raisons qu’un script doit gérer : le profil est déjà ouvert (`409 already_open` ; connectez-vous plutôt à la session existante), il est ouvert sur un autre de vos ordinateurs (`409 sync_locked`), le proxy a échoué à sa vérification (`502`), ou le profil est verrouillé par PIN (`403`). Les erreurs sont renvoyées en JSON avec un code stable et un message lisible, et les SDK lèvent des exceptions typées correspondantes.

## Headless, quand personne ne regarde

Ajoutez `headless: true` à la requête d’ouverture pour démarrer un profil sans fenêtre. Keel applique chaque paramètre exactement comme avec une fenêtre : l’identité que voient les pages ne change pas. Développez avec une fenêtre, exécutez les tâches sans surveillance en headless.

## Ce à quoi l’API ne sert pas

L’API automatise votre propre travail dans vos propres profils. Elle ne résout pas les CAPTCHA, et nous ne fournissons pas de scripts de création de comptes en masse. Le trafic automatisé doit respecter les règles de chaque site et notre [politique d’utilisation acceptable](/aup).

## Bien démarrer

- Créez une clé dans **Settings > API keys** et appelez `GET /v1/profiles`.
- Lisez le [guide de l’API locale](/docs/local-api) pour les erreurs, les événements et les limites.
- Copiez un exemple fonctionnel pour votre outil depuis [Connecter Puppeteer, Playwright ou Selenium](/docs/automation/connect), en Node.js et en Python.
- Parcourez tous les points de terminaison dans la [référence de l’API](/docs/reference/api).

Les SDK ne sont pas encore publiés sur npm ni sur PyPI ; la [page des SDK](/docs/sdks) explique comment les obtenir en attendant. Si vous préférez ne pas écrire de code du tout, [l’enregistreur et le synchroniseur](/docs/automation) couvrent un champ étonnamment large.
