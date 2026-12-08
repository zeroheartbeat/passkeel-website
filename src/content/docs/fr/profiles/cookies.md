---
title: 'Cookies'
slug: profiles/cookies
description: 'Exportez et importez les cookies d’un profil au format JSON (Cookie-Editor, EditThisCookie) ou cookies.txt Netscape, et gérez les autorisations de localisation.'
keywords: 'cookies importer exporter fusionner remplacer autorisation de localisation géolocalisation cookies import export json netscape cookies.txt cookie-editor editthiscookie merge replace location permission geolocation'
---

Chaque profil conserve ses propres cookies. L’onglet **Cookies** de l’éditeur de profil permet de les exporter et de les importer, que le profil soit ouvert ou fermé.

## Formats

| Format | Utilisé par |
|---|---|
| **JSON** (« Cookie-Editor or EditThisCookie ») | Les extensions Cookie-Editor et EditThisCookie, et la plupart des applications multiprofils |
| **Netscape cookies.txt** | `curl`, `wget`, `yt-dlp` et de nombreux scripts |

À l’import, **Detect** (détecter) reconnaît le format de lui-même.

## Exporter les cookies

1. Ouvrez l’éditeur du profil et choisissez l’onglet **Cookies**.
2. Sous **Export**, choisissez le format.
3. Choisissez **Save file** (enregistrer le fichier : `cookies-<profile name>.json` ou `.txt`) ou **Copy** (copier).

<div class="pk-note pk-warning">

Des cookies exportés valent une connexion : toute personne qui possède le fichier peut utiliser les sessions qu’il contient. Gardez vos exports privés et supprimez-les une fois terminé.

</div>

## Importer des cookies

1. Choisissez **Import…** dans l’onglet **Cookies**.
2. **Choose a file…** (choisir un fichier .json ou .txt), ou collez les cookies dans **Or paste cookies here** (ou collez les cookies ici).
3. Choisissez ce qu’il advient des **Existing cookies** (cookies existants) du profil :
   - **Keep (merge)** (conserver, fusionner) : les cookies importés sont ajoutés et remplacent ceux qui ont le même nom, le même domaine et le même chemin.
   - **Delete first (replace)** (supprimer d’abord, remplacer) : tous les cookies du profil sont supprimés, puis ceux-ci sont importés. PassKeel vous demande de confirmer.
4. Laissez **Skip cookies the browser would reject** (ignorer les cookies que le navigateur refuserait) coché pour écarter les cookies non valides.
5. Choisissez **Import**. Le résultat indique par exemple « 214 cookies imported, 3 expired skipped » (214 cookies importés, 3 expirés ignorés).

## Bon à savoir

- Les cookies d’un profil synchronisé **fermé** sont modifiés dans sa copie locale ; si le profil est encore en cours de synchronisation, PassKeel attend d’abord la fin de celle-ci (jusqu’à deux minutes).
- Un profil [verrouillé par votre PIN](/docs/profiles/protection) a des cookies chiffrés ; ouvrez-le pour les manipuler.
- Pour importer des cookies pour **de nombreux profils à la fois**, utilisez l’[assistant d’import](/docs/profiles/create#importer-des-profils) : un tableur avec une colonne de cookies, ou un fichier de cookies par profil.
- Depuis des scripts : `GET` et `POST /v1/profiles/{id}/cookies` (JSON ou Netscape). Voir la [référence des points de terminaison](/docs/reference/api#profiles).
- Dans une équipe, l’export des cookies d’un profil partagé nécessite le droit **Export data and automate** (exporter les données et automatiser).

## Autorisation de localisation

La section **Location permission** (autorisation de localisation) du même onglet liste les sites autorisés à lire, sans demander, la position annoncée par le profil : « Sites allowed to read the location the profile claims, without asking. »

- Ajoutez un site par son origine (par exemple `https://example.com`) et choisissez **Allow** (autoriser) ou **Block** (bloquer) ; **Remove** (retirer) supprime l’entrée.
- Ces autorisations se modifient pendant que le profil est fermé. Si le profil est ouvert, vous verrez « Close the profile to change site permissions. » (fermez le profil pour modifier les autorisations des sites).

La position annoncée par le profil est décrite dans [Réglages de l’empreinte](/docs/profiles/fingerprint#géolocalisation).
