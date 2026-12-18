---
title: 'Passer de Dolphin Anty à PassKeel'
nav: 'Depuis Dolphin Anty'
slug: migrate/dolphin-anty
description: 'Comment migrer de Dolphin Anty vers PassKeel : exportez les cookies en masse, récupérez vos profils et vos proxys, et importez-les dans PassKeel.'
keywords: 'migrer depuis dolphin anty alternative à dolphin anty changer exporter cookies profils proxys import en masse modèle migrate from dolphin anty dolphin anty alternative switch export cookies profiles proxies mass import template'
---

Dolphin Anty exporte les cookies en masse, et vos profils peuvent être repris sous forme de feuille de calcul (le modèle Mass import que vous avez peut-être déjà rempli) ou, si vous utilisez l’API de Dolphin, sous forme de sa liste de profils. Les empreintes ne sont pas reprises : chaque profil reçoit une identité PassKeel neuve et cohérente (voir [pourquoi](/docs/migrate#pourquoi-les-empreintes-ne-sont-pas-copiées)).

## 1. Exporter depuis Dolphin Anty

### Cookies

Dans la liste des profils, cochez les profils et choisissez **Export cookies**. Les fichiers sont enregistrés au format JSON dans votre dossier Téléchargements. Voir le [guide de gestion des profils](https://dolphin-anty.com/blog/en/profile-management-in-dolphin-anty/) de Dolphin.

### Profils

Dolphin Anty ne propose pas d’export de la liste des profils sous forme de tableur. Vous avez trois possibilités :

- **Le modèle Mass import que vous avez déjà utilisé.** Si vous avez créé des profils dans Dolphin à partir de son modèle Excel (**Profiles › + › Mass import › Download the template**), importez ce même fichier dans PassKeel. Ses colonnes (nom, cookies, type de proxy, proxy, user agent, notes) sont reconnues par leur nom.
- **La liste de profils de l’API de Dolphin** (pour les utilisateurs techniques, avec les formules qui incluent l’API) : enregistrez la réponse de `GET https://dolphin-anty-api.com/browser_profiles` dans un fichier `.json`. PassKeel 2.1.3 et versions ultérieures lisent ses champs `name`, `tags`, `notes` et `proxy` (type, hôte, port, identifiant, mot de passe).
- **Une feuille simple** que vous créez vous-même, avec des colonnes telles que `Name`, `Group`, `Notes`, `Tags`, `Proxy`.

### Proxys

Copiez vos proxys dans un fichier texte, un par ligne, sous n’importe quelle forme courante : `host:port`, `host:port:login:password`, `login:password@host:port`, avec ou sans type comme `socks5://`.

## 2. Importer dans PassKeel

1. Dans **Browser profiles**, choisissez **Import**, puis **From a file** (depuis un fichier), et sélectionnez la feuille, le JSON ou le fichier de proxys.
2. Lancez la prévisualisation. Vérifiez la façon dont chaque colonne est importée (**Imported as**) ; choisissez un champ pour toute colonne non reconnue.
3. Choisissez vos options **Groups** et **Proxies**, et ajoutez éventuellement une étiquette avec **Add a tag to every profile** (par exemple `from-dolphin`).
4. Choisissez **Import**.
5. Pour les cookies exportés séparément, importez le fichier de cookies de chaque profil dans l’onglet **Cookies** de ce profil (**Import…**), ou importez le fichier de cookies depuis **Browser profiles › Import** pour créer un nouveau profil avec ces cookies. Voir [Cookies](/docs/profiles/cookies).

## Ce qui est repris

| Depuis Dolphin Anty | Dans PassKeel |
|---|---|
| Nom, notes, étiquettes | Nom, notes, étiquettes |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, ajouté une seule fois à votre bibliothèque |
| Cookies (JSON) | Cookies |
| User agent et autres réglages d’empreinte | Non copiés : générés à neuf par PassKeel |
| Proxys SSH | Non pris en charge : la ligne affiche une erreur ; importez-la avec une autre option de proxy |
| Liens de changement d’IP de Dolphin, noms de proxys, stockage local, extensions | Non repris |

## 3. Vérifier le résultat

Ouvrez quelques profils, vérifiez chaque proxy dans la liste (son pays y est affiché) et que vos sites vous reconnaissent toujours. Vérifiez l’empreinte de vos profils sur un site de test d’empreinte : le user agent doit indiquer la version Chromium de Keel et le fuseau horaire doit correspondre au proxy. Supprimez ensuite les fichiers d’export : ils contiennent des cookies et des mots de passe de proxys en clair.

[Télécharger PassKeel](/download) · [Tarifs](/pricing) · [Tous les guides de migration](/docs/migrate)
