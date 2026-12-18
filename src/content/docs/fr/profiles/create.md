---
title: 'Créer, cloner, modèles et import'
nav: 'Créer et importer'
slug: profiles/create
description: 'Toutes les façons de créer des profils : un par un, par clonage, en nombre à partir d’un modèle, ou par import depuis un tableur, une autre application ou un dossier Chrome.'
keywords: 'créer un profil cloner dupliquer modèle création en masse importer exporter migrer dossier chrome create profile clone duplicate template bulk create import csv excel xlsx adspower octo dolphin gologin multilogin morelogin chrome folder migrate export'
---

## Un seul profil

**New browser profile** (nouveau profil de navigateur), ou <kbd>N</kbd>, crée un profil. Seul le nom est obligatoire ; tout le reste peut être réglé plus tard. Voir [Votre premier profil](/docs/getting-started/first-profile).

À sa première ouverture, un nouveau profil affiche la [vérification d’empreinte de PassKeel](/fingerprint-check) (sauf si vous lui avez donné des pages de démarrage), pour que vous voyiez ce que voient les sites web avant de vous connecter où que ce soit. Voir [La première ouverture d’un nouveau profil](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Cloner un profil

Sélectionnez un profil et choisissez **Clone** (cloner) dans le menu de sa ligne ou dans le menu **⋯** des actions groupées, ou **Duplicate** (dupliquer) dans le menu **⋯** de l’éditeur. La copie est nommée « *nom* (copy) ».

| Copié | Non copié |
|---|---|
| Les réglages modifiés à la main, les notes, les étiquettes, le groupe, le proxy, les pages de démarrage, les avertissements que vous avez choisi de conserver, et les extensions propres au profil | Les cookies, l’historique, les identifiants enregistrés et les autres données de navigation |

Le clone est un **nouvel appareil** : il reçoit sa propre graine d’empreinte et sa propre clé de stockage ; les sites le voient donc comme un autre ordinateur, et non comme une copie du premier.

## Modèles

Un modèle est une configuration de profil enregistrée que vous pouvez reproduire autant de fois que nécessaire.

### Enregistrer un modèle

Sélectionnez un profil et choisissez **Save as template** (enregistrer comme modèle) dans le menu de sa ligne ou dans le menu **⋯** des actions groupées. Donnez-lui un **Template name** (nom du modèle) et choisissez **Save template**.

Un modèle conserve le groupe, les étiquettes, les notes, le proxy, les pages de démarrage du profil et les réglages que vous avez modifiés à la main. La boîte de dialogue les liste sous « Settings kept » (réglages conservés). Chaque profil créé à partir d’un modèle reçoit malgré tout **sa propre empreinte** : les profils ne partagent donc pas une même identité d’appareil.

Les modèles peuvent aussi porter des [extensions et des stratégies de navigateur](/docs/profiles/extensions) (**Extensions and policies…** dans la liste des modèles) ; les nouveaux profils en reçoivent des copies.

### Créer des profils à partir d’un modèle

1. Choisissez **New browser profile ▾ > From template…** (à partir d’un modèle), ou **⋯ > Templates…**.
2. Choisissez le modèle.
3. Indiquez **How many** (combien : de 1 à 1 000 ; 10 par défaut), le début des noms avec **Names start with** (les profils sont numérotés : « Shop 1 », « Shop 2 »…) et un **Group** (groupe).
4. Choisissez **Create *n* profiles** (créer *n* profils).

Les profils comptent comme d’habitude dans la limite de profils de votre formule. Supprimer un modèle n’a aucun effet sur les profils créés à partir de lui. Les modèles sont conservés par ordinateur ; ils ne se synchronisent pas.

<div class="pk-note pk-tip">

Si le modèle a un proxy, tous les profils créés à partir de lui partagent ce proxy. Pour donner à chaque profil le sien, sélectionnez ensuite les nouveaux profils et utilisez **Proxy > One each from a list** (un chacun depuis une liste ; voir [Attribuer des proxys](/docs/proxies/add#attribuer-des-proxys-aux-profils)).

</div>

## Importer des profils

**Import**, sur l’écran Browser profiles, ouvre l’assistant **Import profiles** (importer des profils). Il lit ce qu’exportent les autres outils et crée un profil PassKeel par ligne.

### Sources

**From a file** (depuis un fichier) : CSV, TSV, XLSX, TXT d’AdsPower, JSON, cookies (JSON ou `cookies.txt` au format Netscape), ou une liste de proxys. Jusqu’à 24 Mo et 5 000 lignes par import. Les fichiers Excel protégés par mot de passe ne peuvent pas être lus.

**From a Chrome or Chromium folder** (depuis un dossier Chrome ou Chromium) : collez le chemin du dossier `User Data` de Chrome ou d’un dossier de profil qu’il contient. **Fermez d’abord Chrome.** Options : **Copy bookmarks** (copier les favoris, activé) et **Also copy browsing history** (copier aussi l’historique de navigation, désactivé). Les cookies sont aussi copiés, à l’exception des cookies liés à l’application les plus récents de Google Chrome, qu’aucun autre programme ne peut lire ; exportez-les au format JSON avec une extension de cookies et importez plutôt ce fichier.

### Autres applications

| Application | Mode de lecture |
|---|---|
| AdsPower | Son format TXT groupé, et les tableurs qui utilisent ses noms de colonnes |
| Octo Browser | Export tableur : nom du profil, description, cookies, proxy, dossier |
| Dolphin Anty, MoreLogin, GoLogin | Leurs exports CSV ou Excel, via l’association des colonnes |
| Multilogin | Cookies (JSON ou Netscape) par profil ; son archive `.zip` propriétaire n’est pas prise en charge |

Pas à pas pour chaque application : [Passer à PassKeel](/docs/migrate).

### Ce qui est importé

| Importé | Jamais importé |
|---|---|
| Nom, groupe, notes, étiquettes, proxy (une seule chaîne, ou des colonnes distinctes pour le type, l’hôte, le port, l’utilisateur et le mot de passe), cookies, pages de démarrage | Les colonnes d’empreinte de l’autre outil (user agent, système, écran, fuseau horaire, langue, WebGL, canvas, processeur, mémoire, position), les noms de comptes de sites, les mots de passe et les secrets 2FA, les identifiants et dates de l’autre outil |

<div class="pk-note pk-info">

Les empreintes ne sont pas copiées depuis l’autre outil. Chaque profil importé reçoit des réglages PassKeel générés pour cet ordinateur, cohérents avec son proxy. Copier les valeurs d’un autre outil produirait souvent des combinaisons qui ne correspondent pas au navigateur qu’exécute réellement PassKeel, et c’est précisément ce que remarquent les sites.

</div>

Les noms de colonnes sont reconnus de façon souple, en anglais et en chinois (par exemple `proxy`, `代理`, `proxy_host`, `proxy_port`). Les colonnes que PassKeel n’utilise pas sont indiquées comme « Not imported » (non importées) dans la prévisualisation.

### Choix dans l’assistant

- **Groups** (groupes) : From the file (depuis le fichier ; les groupes manquants sont créés), All in one group (tous dans un même groupe) ou No group (aucun groupe).
- **Proxies** (proxys) : From the file (depuis le fichier ; ajoutés à la bibliothèque de proxys), Proxies from the library, in turn (proxys de la bibliothèque, à tour de rôle) ou No proxy (aucun proxy). Un proxy déjà présent dans votre bibliothèque est réutilisé, et son mot de passe enregistré n’est pas remplacé.
- **Add a tag to every profile** (ajouter une étiquette à chaque profil), pratique pour retrouver ce lot plus tard (par exemple `import-2026-12`).

Une ligne dont le proxy est inutilisable (SOCKS4, SSH ou Tor, port incorrect) est en erreur et n’est pas importée, sauf si vous choisissez une option de proxy qui n’utilise pas les proxys du fichier. Les URL « Change IP » des fichiers AdsPower sont ignorées.

### Prévisualisation, place dans la formule et exécution

La prévisualisation indique le format détecté, les colonnes et les lignes qui posent problème, par exemple « no name: one is made up » (pas de nom : un nom est inventé). Rien ne change tant que vous n’avez pas lancé l’import.

Si votre formule n’a pas de place pour toutes les lignes, l’assistant l’indique (« Your plan has room for 2 of these 40 profiles… », votre formule a de la place pour 2 de ces 40 profils) et propose **Import the first 2 only** (n’importer que les 2 premiers). Un seul import s’exécute à la fois ; la progression et le résultat (« 38 imported, 2 failed », 38 importés, 2 en échec) s’affichent à la fin.

## Exporter

- **La liste des profils** : **⋯ > Export the list as CSV** (exporter la liste en CSV) : noms, groupes, étiquettes, proxys, statut, appareil, notes et dates. Ni cookies ni mots de passe.
- Les **cookies** d’un profil : l’onglet **Cookies** du profil. Voir [Cookies](/docs/profiles/cookies).
- Les proxys : **Proxies > Export as CSV** (les mots de passe ne sont pas inclus).

<div class="pk-note pk-planned">

Un export chiffré d’un profil entier (toutes ses données de navigateur dans un seul fichier) est prévu. Aujourd’hui, utilisez la [synchronisation cloud](/docs/sync/how-it-works) ou un [transfert](/docs/teams/sharing#transférer-un-profil) pour déplacer un profil avec ses données.

</div>

## Depuis vos propres scripts

Tout ce qui figure sur cette page existe aussi dans l’[API locale](/docs/local-api) : `POST /v1/profiles`, `POST /v1/profiles/{id}/clone`, `POST /v1/templates/{id}/profiles` et `POST /v1/import`. Voir la [référence des points de terminaison](/docs/reference/api).
