---
title: 'Passer de Multilogin à PassKeel'
nav: 'Depuis Multilogin'
slug: migrate/multilogin
description: 'Comment migrer de Multilogin X (et Multilogin 6) vers PassKeel : exportez les cookies de chaque profil, récupérez vos proxys et importez-les dans PassKeel.'
keywords: 'migrer depuis multilogin alternative à multilogin exporter cookies profils proxys importer changer migrate from multilogin multilogin alternative multilogin x multilogin 6 export cookies profiles proxies import switch'
---

L’export de profils propre à Multilogin est une archive `.zip` chiffrée que seul Multilogin peut ouvrir, et Multilogin ne propose pas d’export de la liste des profils sous forme de tableur. Ce que vous pouvez apporter dans PassKeel, ce sont les **cookies** de chaque profil et vos **proxys** ; les noms des profils proviennent des noms des fichiers de cookies ou d’une feuille simple. Les empreintes ne sont pas reprises : chaque profil reçoit une identité PassKeel neuve et cohérente (voir [pourquoi](/docs/migrate#pourquoi-les-empreintes-ne-sont-pas-copiées)).

## 1. Exporter depuis Multilogin

### Cookies (Multilogin X)

1. Dans Multilogin, ouvrez **Profiles › Browser** et arrêtez les profils que vous voulez transférer.
2. Sélectionnez-les, faites un clic droit, choisissez **Cookies**, puis **Export cookies**, et confirmez avec **Export**.

Multilogin enregistre un fichier JSON par profil. Voir [Cookie export](https://multilogin.com/help/cookies/cookie-export) chez Multilogin.

**Multilogin 6**, ou toute version sans ce menu : ouvrez chaque profil et exportez ses cookies avec une extension de cookies qui enregistre au format JSON ou `cookies.txt` Netscape (par exemple EditThisCookie).

### Proxys

Multilogin ne documente pas d’export des proxys. Copiez le proxy de chaque profil dans un fichier texte, un par ligne, par exemple `203.0.113.7:8000:user:pass` ou `socks5://user:pass@203.0.113.7:1080`.

### Noms des profils (facultatif)

Pour recréer d’un coup de nombreux profils avec leurs noms, groupes, notes et proxys, listez-les dans un tableur avec des colonnes telles que `Name`, `Group`, `Notes`, `Tags` et `Proxy`, enregistrez-le au format CSV ou XLSX, et importez-le. PassKeel reconnaît ces noms de colonnes.

<div class="pk-note pk-info">

N’importez pas l’export `.zip` des profils Multilogin : il est chiffré pour Multilogin. PassKeel 2.1.3 et versions ultérieures le signalent et suggèrent plutôt les fichiers ci-dessus.

</div>

## 2. Importer dans PassKeel

1. Dans **Browser profiles**, choisissez **Import**, puis **From a file** (depuis un fichier).
2. Choisissez un fichier de cookies : il devient un profil, nommé d’après le fichier, avec ces cookies. Répétez l’opération pour chaque profil. Vous pouvez aussi choisir votre feuille ou votre liste de proxys pour créer de nombreux profils à la fois.
3. Lancez la prévisualisation, vérifiez ce qui a été trouvé, puis choisissez **Import**.
4. Attribuez son proxy à chaque profil : ouvrez-le dans l’éditeur, ou sélectionnez-en plusieurs dans la liste et utilisez **Proxy** pour attribuer un proxy chacun depuis la [bibliothèque de proxys](/docs/proxies/add#attribuer-des-proxys-aux-profils).

Pour ajouter des cookies à un profil qui existe déjà, utilisez plutôt l’import de cookies du profil ; voir [Cookies](/docs/profiles/cookies).

## Ce qui est repris

| Depuis Multilogin | Dans PassKeel |
|---|---|
| Cookies (JSON ou Netscape) | Cookies, un profil par fichier |
| Proxys que vous copiez (HTTP, HTTPS, SOCKS5) | Proxys dans votre bibliothèque |
| Noms, groupes, notes et étiquettes listés dans une feuille | Nom du profil, groupe, notes, étiquettes |
| Réglages d’empreinte | Non copiés : générés à neuf par PassKeel |
| L’archive `.zip` des profils, le stockage local, les extensions | Non repris |

## 3. Vérifier le résultat

Ouvrez quelques profils et rendez-vous sur vos sites habituels : avec les cookies importés, la plupart des sessions se poursuivent. Vérifiez le proxy de chaque profil dans la liste (son pays y est affiché), et vérifiez l’empreinte de vos profils sur un site de test d’empreinte : le user agent doit indiquer la version Chromium de Keel et le fuseau horaire doit correspondre au proxy. Supprimez ensuite les fichiers exportés ; ils contiennent des cookies en clair.

[Télécharger PassKeel](/download) · [Tarifs](/pricing) · [Tous les guides de migration](/docs/migrate)
