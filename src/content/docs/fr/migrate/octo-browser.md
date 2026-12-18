---
title: 'Passer d’Octo Browser à PassKeel'
nav: 'Depuis Octo Browser'
slug: migrate/octo-browser
description: 'Comment migrer d’Octo Browser vers PassKeel : récupérez votre feuille Bulk Create, vos proxys et vos cookies, et importez-les dans PassKeel.'
keywords: 'migrer depuis octo browser alternative à octo browser changer exporter cookies modèle création en masse proxys importer migrate from octo browser octo browser alternative switch export cookies bulk create template proxies import'
---

L’export de profils d’Octo Browser (fichiers `.octo`) ne s’ouvre que dans Octo Browser, mais sa feuille **Bulk Create**, ses formats de proxys et son export de cookies fonctionnent tous avec PassKeel. Les empreintes ne sont pas reprises : chaque profil reçoit une identité PassKeel neuve et cohérente (voir [pourquoi](/docs/migrate#pourquoi-les-empreintes-ne-sont-pas-copiées)).

## 1. Exporter depuis Octo Browser

### Profils : la feuille Bulk Create

Si vous avez créé des profils dans Octo à partir d’une feuille (le **⋯** à côté de **Create Profile** › **Bulk Create**, modèle dans le coin inférieur gauche de la fenêtre), importez ce même fichier CSV, TXT ou XLSX dans PassKeel. PassKeel reconnaît les champs d’Octo : **Profile Name**, **Description**, **Cookies**, **Proxy**, **User Agent**, **OS** et **Folder**. Voir [Profiles in bulk](https://docs.octobrowser.net/en/profiles/profiles-in-bulk/) chez Octo.

Vous n’en avez pas ? Octo ne propose pas d’export de la liste des profils sous forme de tableur ; remplissez le même modèle avec les noms, dossiers et proxys de vos profils, ou créez une feuille simple avec les colonnes `Name`, `Group`, `Notes`, `Proxy`.

<div class="pk-note pk-info">

Les fichiers d’export `.octo` sont conçus pour Octo Browser uniquement. PassKeel 2.1.3 et versions ultérieures le signalent si vous en choisissez un, et suggèrent plutôt les fichiers décrits sur cette page.

</div>

### Cookies

Dans un profil Octo en cours d’exécution, choisissez l’icône **Export cookies** en haut à droite (ou appuyez sur <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>). Octo enregistre les cookies au format JSON, un profil à la fois. Voir [Export cookies](https://docs.octobrowser.net/en/cookies/export-cookies/) chez Octo.

### Proxys

Copiez vos proxys dans un fichier texte, un par ligne. PassKeel lit toutes les formes documentées par Octo :

```
http://203.0.113.20:3128
socks5://login:password:203.0.113.21:1080
socks5://login:password@203.0.113.22:1080
http://203.0.113.23:3128:login:password
```

## 2. Importer dans PassKeel

1. Dans **Browser profiles**, choisissez **Import**, puis **From a file** (depuis un fichier), et sélectionnez la feuille ou la liste de proxys.
2. Lancez la prévisualisation. Pour une feuille Octo, la prévisualisation l’identifie comme Octo Browser. Vérifiez la façon dont chaque colonne est importée (**Imported as**).
3. Sous **Groups**, choisissez **From the file (missing groups are created)** (depuis le fichier ; les groupes manquants sont créés) pour transformer les dossiers Octo en groupes. Choisissez votre option **Proxies**, et ajoutez éventuellement une étiquette avec **Add a tag to every profile** (par exemple `from-octo`).
4. Choisissez **Import**.
5. Pour le fichier de cookies de chaque profil : importez-le dans l’onglet **Cookies** de ce profil (**Import…**), ou importez-le depuis **Browser profiles › Import** pour créer un nouveau profil avec ces cookies. Voir [Cookies](/docs/profiles/cookies).

## Ce qui est repris

| Depuis Octo Browser | Dans PassKeel |
|---|---|
| Profile Name | Nom |
| Description | Notes |
| Folder | Groupe |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, ajouté une seule fois à votre bibliothèque |
| Cookies (JSON ou Netscape) | Cookies |
| User Agent, OS | Non copiés : générés à neuf par PassKeel |
| Proxys SSH | Non pris en charge : la ligne affiche une erreur ; importez-la avec une autre option de proxy |
| Fichiers de profil `.octo`, extensions | Non repris |

## 3. Vérifier le résultat

Ouvrez quelques profils, vérifiez chaque proxy dans la liste (son pays y est affiché) et que vos sites vous reconnaissent toujours. Vérifiez l’empreinte de vos profils sur un site de test d’empreinte : le user agent doit indiquer la version Chromium de Keel et le fuseau horaire doit correspondre au proxy. Supprimez ensuite les fichiers d’export : ils contiennent des cookies et des mots de passe de proxys en clair.

[Télécharger PassKeel](/download) · [Tarifs](/pricing) · [Tous les guides de migration](/docs/migrate)
