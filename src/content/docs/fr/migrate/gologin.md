---
title: 'Passer de GoLogin à PassKeel'
nav: 'Depuis GoLogin'
slug: migrate/gologin
description: 'Comment migrer de GoLogin vers PassKeel : exportez vos profils, proxys et cookies GoLogin, importez-les dans PassKeel, et ce qui est repris avec eux.'
keywords: 'migrer depuis gologin alternative à gologin quitter gologin exporter les profils gologin csv cookies proxys importer migrate from gologin gologin alternative switch from gologin export gologin profiles csv cookies proxies import'
---

GoLogin permet d’exporter les profils dans un fichier CSV et les cookies profil par profil, et vous pouvez copier les proxys sous forme de texte. PassKeel 2.1.3 et versions ultérieures lisent ces trois sources. Les empreintes ne sont pas reprises : chaque profil reçoit une identité PassKeel neuve et cohérente (voir [pourquoi](/docs/migrate#pourquoi-les-empreintes-ne-sont-pas-copiées)).

## 1. Exporter depuis GoLogin

### Profils (CSV)

Sur la page **All profiles** de GoLogin, sélectionnez les profils, choisissez **Export profiles** et enregistrez le fichier CSV. GoLogin le documente dans [Profile export and import](https://gologin.com/docs/profile-export-and-import).

Le CSV de GoLogin contient les noms des profils, les notes, les réglages de proxy avec leur identifiant et leur mot de passe, les cookies et les URL de démarrage (ainsi que les réglages d’empreinte, que PassKeel ne copie pas). Selon GoLogin, les dossiers et les étiquettes n’y figurent pas : recréez-les dans PassKeel avec **Groups** et **Add a tag to every profile** (ajouter une étiquette à chaque profil), ou importez un dossier à la fois.

**Vous utilisez l’API de GoLogin ?** Sa liste de profils (`GET https://api.gologin.com/browser/v2`) enregistrée dans un fichier `.json` s’importe aussi, dossiers et étiquettes compris : PassKeel la reconnaît comme provenant de GoLogin et associe `name`, `notes`, `folders`, `tags` et les réglages `proxy`. L’API renvoie 30 profils par page ; enregistrez chaque page dans son propre fichier.

### Cookies (par profil)

Pour un profil, ouvrez son menu **⋯**, choisissez **Cookies**, puis **Export**. GoLogin exporte un profil à la fois ; voir [Cookies import and export](https://gologin.com/docs/browser-profiles/profile-features/browser-cookies/cookies-import-and-export). L’import d’un fichier de cookies dans PassKeel crée un profil avec ces cookies.

### Proxys

GoLogin ne documente pas d’export des proxys (les proxys voyagent toutefois dans le CSV des profils). Pour importer des proxys seuls, copiez vos lignes de proxys depuis l’endroit où vous les conservez (ou depuis votre fournisseur de proxys) dans un fichier texte, une par ligne. PassKeel lit les formes qu’utilise GoLogin, y compris un nom à la fin :

```
203.0.113.1:8000:login:password
socks5://login:password@203.0.113.2:8000:Office
socks5://login:password@203.0.113.3:8000[https://change-ip.example]:Mobile
```

Le lien de changement d’IP et le nom sont laissés de côté. Une forme doit d’abord être modifiée : `http://host:port:login:password:name` (avec un nom après le mot de passe), car un mot de passe peut contenir `:` ; retirez la partie `:name`.

Les proxys intégrés de GoLogin ne peuvent pas être transférés : leur adresse et leur identifiant restent chez GoLogin. Les lignes qui en utilisent un affichent une erreur dans la prévisualisation ; choisissez **Proxies from the library, in turn** (proxys de la bibliothèque, à tour de rôle) ou **No proxy** (aucun proxy), puis attribuez à ces profils un proxy à vous.

## 2. Importer dans PassKeel

1. Dans **Browser profiles**, choisissez **Import**, puis **From a file** (depuis un fichier), et sélectionnez le fichier CSV, JSON, de cookies ou de proxys.
2. Lancez la prévisualisation. Vérifiez les colonnes : chacune indique la façon dont elle est importée (**Imported as**). Si une colonne GoLogin n’a pas été reconnue, choisissez son champ dans la liste.
3. Choisissez vos options **Groups** et **Proxies**, et ajoutez éventuellement une étiquette avec **Add a tag to every profile** (par exemple `from-gologin`).
4. Choisissez **Import**.

Une liste de proxys crée un profil par proxy ; vous pouvez les renommer ensuite, ou attribuer les proxys à des profils importés depuis la [bibliothèque de proxys](/docs/proxies/add#attribuer-des-proxys-aux-profils).

## Ce qui est repris

| Depuis GoLogin | Dans PassKeel |
|---|---|
| Nom du profil, notes | Nom, notes |
| Dossiers (liste de l’API uniquement ; le premier dossier) | Groupe |
| Étiquettes (liste de l’API uniquement) | Étiquettes |
| Proxy (HTTP, HTTPS, SOCKS5 avec identifiant et mot de passe) | Proxy, ajouté une seule fois à votre bibliothèque |
| Cookies (JSON ou Netscape) | Cookies |
| URL de démarrage | Pages de démarrage |
| User agent, système, WebGL, canvas, polices, résolution, fuseau horaire, langue, géolocalisation, WebRTC | Non copiés : générés à neuf par PassKeel |
| Proxys intégrés de GoLogin, favoris, extensions | Non repris ; réinstallez les extensions dans le profil |

## 3. Vérifier le résultat

Ouvrez quelques profils, vérifiez que chaque proxy fonctionne (son pays s’affiche dans la liste des profils) et que vos sites vous reconnaissent toujours. Vérifiez l’empreinte de vos profils sur un site de test d’empreinte : le user agent doit indiquer la version Chromium de Keel et le fuseau horaire doit correspondre au proxy. Supprimez ensuite les fichiers d’export : ils contiennent des mots de passe de proxys et des cookies en clair.

Vous comparez les formules ? Voir [PassKeel vs GoLogin](/blog/passkeel-vs-gologin) et [Tarifs](/pricing). [Télécharger PassKeel](/download).
