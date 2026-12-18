---
title: 'Votre premier profil'
slug: getting-started/first-profile
description: 'Créer un profil, l’ouvrir, y travailler et le fermer. Ce que PassKeel configure pour vous, et quoi vérifier quand un profil ne s’ouvre pas.'
keywords: 'nouveau profil créer ouvrir fermer premier profil fenêtre appareil new profile create open close first profile window create and open device windows macos'
---

Un **profil** est un navigateur distinct, avec ses propres cookies, son historique, ses identifiants enregistrés, ses extensions, son proxy et son identité d’appareil. Ce que vous faites dans un profil n’apparaît jamais dans un autre.

## Créer un profil

1. Dans **Browser profiles**, choisissez **New browser profile** (nouveau profil de navigateur), ou appuyez sur <kbd>N</kbd>.
2. Remplissez la boîte de dialogue. Seul le nom est obligatoire :

| Champ | Rôle |
|---|---|
| **Name** (nom) | La façon dont le profil apparaît dans la liste et sur sa fenêtre. Utilisez un schéma facile à rechercher, comme `Shop DE 01`. |
| **Device** (appareil) | **Windows** ou **macOS** : le système d’exploitation que voient les sites web. Par défaut, c’est le système de cet ordinateur, et il **ne peut plus être modifié ensuite**. |
| **Proxy** | Un proxy de votre bibliothèque, ou **Paste a new proxy** (coller un nouveau proxy) pour en ajouter un ici. « Time zone, language and location follow the proxy. » (le fuseau horaire, la langue et la position suivent le proxy). Sans proxy, le profil utilise votre propre connexion. |
| **Group** (groupe, facultatif) | Un groupe par profil, pour trier et filtrer. |
| **Tags** (étiquettes, facultatif) | Autant que vous le souhaitez, par exemple `amazon, vip`. |

3. Choisissez comment terminer :
   - **Create and open** (créer et ouvrir), ou <kbd>Enter</kbd>, crée le profil et l’ouvre.
   - **Create** (créer), ou <kbd>Ctrl</kbd>+<kbd>S</kbd>, le crée sans l’ouvrir.
   - **Create and edit settings** (créer et modifier les réglages) le crée et ouvre l’éditeur.

<div class="pk-note pk-info">

Un profil macOS fonctionne sur un ordinateur Windows, mais certains sites peuvent tout de même remarquer les polices et les graphismes de Windows. Pour un résultat aussi cohérent que possible, créez des profils Windows sous Windows.

</div>

## Ce que PassKeel configure pour vous

Vous n’avez pas besoin de configurer une empreinte. Pour chaque nouveau profil, PassKeel génère un ensemble cohérent de réglages qui ressemble à un vrai ordinateur :

- une identité de navigateur (user agent et Client Hints) qui correspond à la version de Keel utilisée,
- la taille et l’échelle de l’écran de cet ordinateur, pour qu’une fenêtre agrandie remplisse votre moniteur,
- une carte graphique de la même famille que la vôtre, un nombre de cœurs de processeur et une taille de mémoire,
- les polices livrées avec la version de Windows annoncée,
- le fuseau horaire, les langues et la position d’après la localisation du proxy, et WebRTC limité au proxy.

La plupart des gens ne modifient jamais ces réglages. Le rôle de chacun : [Réglages de l’empreinte](/docs/profiles/fingerprint).

Si les réglages du profil ne correspondent pas à son proxy (par exemple un fuseau horaire d’un autre pays), l’éditeur affiche un **Location warning** (avertissement de localisation) avec **Match the proxy** (s’aligner sur le proxy). Voir [Accord avec la localisation](/docs/proxies/location).

## Ouvrir un profil

Choisissez **Open** (ouvrir) sur la ligne du profil, sélectionnez-le et appuyez sur <kbd>O</kbd>, ou utilisez le menu de la ligne.

1. Si le proxy n’a pas été vérifié au cours des cinq dernières minutes, PassKeel le vérifie d’abord. S’il ne fonctionne pas, le profil **ne s’ouvre pas**, pour que votre véritable adresse IP ne soit pas exposée. Voir [Dépannage des proxys](/docs/proxies/troubleshooting).
2. Si le profil est synchronisé et ouvert sur un autre de vos ordinateurs, PassKeel demande d’abord à cet ordinateur de le fermer. Voir [Passage de relais](/docs/sync/hand-over).
3. La fenêtre du navigateur s’ouvre. Son titre affiche le nom du profil entre crochets, et son cadre prend la couleur du groupe : vous distinguez ainsi les fenêtres.

La colonne **Status** affiche **Opening…** (ouverture en cours), puis **Open · 2 min** avec la mémoire et le processeur utilisés par le profil.

## Travailler dans le profil

La fenêtre est une fenêtre de navigateur Chromium normale : connectez-vous à des sites, ouvrez des onglets, installez des extensions depuis le Chrome Web Store, utilisez les DevTools. Tout reste à l’intérieur de ce profil.

<div class="pk-note pk-tip">

Pour donner les mêmes extensions à de nombreux profils, ajoutez-les une fois à la bibliothèque **Extensions** et attribuez-les en masse, au lieu de les installer dans chaque fenêtre. Voir [Extensions](/docs/profiles/extensions).

</div>

## Fermer le profil

Fermez la fenêtre du navigateur, choisissez **Close** (fermer) sur la ligne, ou appuyez de nouveau sur <kbd>O</kbd>. PassKeel arrête proprement le navigateur, enregistre le profil et, si vous êtes connecté, envoie ses modifications.

La prochaine fois que vous l’ouvrirez, il **reprendra là où vous l’aviez laissé**, avec les mêmes fenêtres et onglets. Pour ouvrir plutôt des pages fixes, voir [Pages de démarrage](/docs/profiles/start-pages).

## Si un profil ne s’ouvre pas

La ligne affiche un badge rouge **Didn't open** (ne s’est pas ouvert). Cliquez dessus pour voir la raison et la marche à suivre :

- **The proxy isn't working** (le proxy ne fonctionne pas) : **Edit proxy** (modifier le proxy), ou **Open anyway** (ouvrir quand même ; le navigateur reste alors hors ligne si le proxy est hors service).
- **A fingerprint setting isn't valid** (un réglage de l’empreinte n’est pas valide) : **Fix it for me** (le corriger pour moi) reconstruit les réglages et ouvre le profil. Les cookies, le proxy et les pages de démarrage restent inchangés.
- **The browser closed while starting** (le navigateur s’est fermé au démarrage) : **Try again** (réessayer) ; **Show log** (afficher le journal) donne les détails.

Tous les messages et leurs solutions : [Dépannage](/docs/troubleshooting).

## Étape suivante

Découvrez [la liste des profils](/docs/getting-started/profile-list).
