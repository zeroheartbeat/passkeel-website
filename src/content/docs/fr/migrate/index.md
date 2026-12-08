---
title: 'Passer à PassKeel depuis un autre navigateur antidétection'
nav: 'Vue d’ensemble'
slug: migrate
description: 'Passez à PassKeel depuis AdsPower, GoLogin, Multilogin, Dolphin Anty ou Octo Browser : quoi exporter, comment fonctionne l’import et ce qui suit vos profils.'
keywords: 'migrer migration changer importer alternative exporter profils cookies proxys transfert navigateur antidétection migrate move switch import adspower alternative gologin alternative multilogin dolphin anty octo browser export profiles cookies proxies transfer'
---

Quitter un autre navigateur multiprofil se fait en trois étapes : exporter depuis l’ancien outil, importer dans PassKeel, puis vérifier quelques profils. Les noms, groupes, étiquettes, notes, proxys et cookies de vos profils vous suivent. Les empreintes, non : chaque profil importé reçoit une identité PassKeel neuve et cohérente, construite pour votre ordinateur.

Choisissez votre outil actuel :

| Vous venez de | Ce que vous pouvez apporter |
|---|---|
| [AdsPower](/docs/migrate/adspower) | Les profils de son export TXT ou Excel, avec groupes, notes, proxys et cookies |
| [GoLogin](/docs/migrate/gologin) | Son CSV de profils (colonnes reconnues par leur nom), les cookies par profil, les proxys |
| [Multilogin](/docs/migrate/multilogin) | Les cookies par profil (JSON ou Netscape), les proxys, les noms de profils depuis un tableur |
| [Dolphin Anty](/docs/migrate/dolphin-anty) | Sa feuille Mass import, les cookies (JSON), les proxys |
| [Octo Browser](/docs/migrate/octo-browser) | Sa feuille Bulk Create, les cookies (JSON), les proxys |


## L’import, en bref

Sur l’écran **Profiles**, choisissez **Import**. L’assistant **Import profiles** (importer des profils) s’ouvre avec deux sources :

- **From a file** (depuis un fichier) : CSV, TSV, XLSX, TXT d’AdsPower, JSON, cookies (JSON ou `cookies.txt` au format Netscape), ou une liste de proxys. Jusqu’à 24 Mo et 5 000 lignes à la fois.
- **From a Chrome or Chromium folder** (depuis un dossier Chrome ou Chromium) : collez le chemin d’un dossier `User Data` de Chrome ou d’un dossier de profil qu’il contient.

Lancez la prévisualisation. Rien ne change encore : la prévisualisation indique le format détecté, chaque colonne et la façon dont elle est importée (**Imported as**), ainsi que chaque ligne avec ses problèmes. Si une colonne n’a pas été reconnue, choisissez son champ dans la liste **Imported as** et la prévisualisation se met à jour. Choisissez ensuite comment traiter les **Groups** (groupes) et les **Proxies** (proxys), ajoutez éventuellement une étiquette avec **Add a tag to every profile** (ajouter une étiquette à chaque profil), par exemple `from-adspower`, puis choisissez **Import**.

La référence complète se trouve dans [Créer, cloner, modèles et import](/docs/profiles/create#importer-des-profils).

## Ce qui suit vos profils, et ce qui reste

| Passe dans PassKeel | Reste dans l’ancien outil |
|---|---|
| Les noms des profils | Les réglages d’empreinte de l’autre outil (user agent, système, écran, WebGL, canvas, polices, fuseau horaire, langue, processeur, mémoire) |
| Les groupes ou dossiers | Les identifiants de sites, mots de passe et secrets 2FA saisis dans l’autre outil |
| Les étiquettes et les notes | Les identifiants et dates de profils de l’autre outil |
| Les proxys (HTTP, HTTPS, SOCKS5), ajoutés une seule fois chacun à votre bibliothèque de proxys | Les proxys SOCKS4, SSH et Tor (non pris en charge) |
| Les cookies (JSON ou Netscape), pour rester connecté là où les cookies le permettent | Les extensions : réinstallez-les dans le profil, voir [Extensions](/docs/profiles/extensions) |
| Les pages de démarrage | Le stockage local, l’historique et les mots de passe enregistrés dans les profils de l’autre outil |

### Pourquoi les empreintes ne sont pas copiées

Une empreinte ne fonctionne que si toutes ses parties concordent : la version du navigateur, le user agent, la carte graphique, l’écran et la localisation du proxy. Des valeurs conçues pour le moteur de navigateur d’un autre outil, sur un autre ordinateur, concordent rarement avec le navigateur qu’exécute réellement PassKeel. Un site qui les compare entre elles voit l’incohérence, et une incohérence est plus suspecte qu’un appareil ordinaire.

Chaque profil importé passe donc par le même générateur qu’un nouveau profil : un appareil crédible, construit sur la famille graphique réelle de votre ordinateur et sur la version réelle du navigateur Keel, avec le fuseau horaire, la langue et la position tirés du proxy du profil lui-même. Pour en savoir plus : [Réglages de l’empreinte](/docs/profiles/fingerprint) et [Empreintes de navigateur : pourquoi la cohérence l’emporte sur l’aléatoire](/blog/fingerprint-consistency).

<div class="pk-note pk-info">

Les sites peuvent remarquer qu’un compte se connecte désormais depuis un autre appareil, comme si vous aviez acheté un nouvel ordinateur portable. Les cookies aident à rester connecté ; pour les comptes importants, connectez-vous une fois à la main dans le nouveau profil et continuez à l’utiliser depuis le même proxy.

</div>

## Place dans votre formule

L’import entier doit tenir dans votre formule. Si ce n’est pas le cas, l’assistant indique combien de profils tiennent et propose de n’importer que les premiers. Free accueille 5 profils, Solo 50, Pro 200 ; voir [Tarifs](/pricing). Chaque formule comprend toutes les fonctions, import compris.

## Après l’import

1. Ouvrez deux ou trois profils importés et vérifiez que le proxy fonctionne (la liste des profils affiche le pays du proxy) et que vous êtes toujours connecté à vos sites.
2. Vérifiez l’empreinte de vos profils sur un site de test d’empreinte de votre choix : le user agent doit indiquer la version Chromium de Keel, et le fuseau horaire doit correspondre au proxy.
3. Conservez le fichier d’export de l’ancien outil jusqu’à ce que vous ayez tout vérifié, puis supprimez-le : il contient des mots de passe de proxys et des cookies en clair.

Vous découvrez PassKeel ? Commencez par le [Démarrage rapide](/docs/getting-started), puis [téléchargez PassKeel](/download).
