---
title: 'La liste des profils'
slug: getting-started/profile-list
description: 'Colonnes (dont Last used), statut, filtres, groupes, étiquettes, recherche, tri, sélection et actions groupées dans la liste des profils de navigateur de PassKeel.'
keywords: 'dernière utilisation utilisés récemment last used recently used tout fermer ouvrir fermer chaque profil en un clic close all open close every profile one click liste des profils colonnes filtre groupe étiquette recherche tri actions groupées sélection menu de ligne processeur mémoire statut export csv densité profile list columns filter group tag search sort bulk actions select row menu cpu memory status export csv view options density'
---

L’écran **Browser profiles** est celui où vous passez le plus de temps. Il reste rapide avec des milliers de profils : la liste charge les lignes au fil du défilement, et la recherche s’exécute dans la propre base de données de PassKeel.

## L’en-tête

- **Browser profiles** avec le nombre de profils.
- **Import** ouvre l’[assistant d’import](/docs/profiles/create#importer-des-profils).
- **New browser profile** (nouveau profil de navigateur), avec **▾ From template…** (à partir d’un modèle) pour créer de nombreux profils à partir d’un [modèle](/docs/profiles/create#modèles).
- **⋯ More actions** (plus d’actions) : **Groups…** (groupes), **Templates…** (modèles), **Export the list as CSV** (exporter la liste en CSV), **Check for new profiles** (rechercher de nouveaux profils) et **Sync all** (tout synchroniser), lorsque vous êtes connecté, ainsi que **Show hidden profiles…** (afficher les profils masqués).
- Les totaux des profils ouverts, par exemple « 3 open · 6% CPU · 1.8 GB », et « Computer: 9.1 GB of 16 GB in use » (mémoire de l’ordinateur utilisée). Quand la mémoire vient à manquer, un bandeau suggère de fermer les profils dont vous n’avez pas besoin.

## Ouvrir, fermer et Close all

Chaque ligne de profil a un bouton **Open** (ouvrir) ou **Close** (fermer) toujours visible : inutile de survoler la ligne ou d’ouvrir un menu.

Tant qu’un profil est ouvert, la barre latérale affiche « *n* profiles open » (*n* profils ouverts) avec **Close all** (tout fermer) en dessous. **Close all** ferme d’un coup tous les profils ouverts ; chacun est enregistré (et envoyé, s’il se synchronise) à sa fermeture. Ensuite, le prochain profil verrouillé redemande votre PIN (voir [Verrouiller et masquer](/docs/profiles/protection#lock-a-profile-with-your-pin)).

## Colonnes

| Colonne | Contenu |
|---|---|
| **Name** (nom) | Le nom, une icône de cadenas pour les profils [verrouillés par PIN](/docs/profiles/protection), un triangle d’avertissement quand la localisation ne correspond pas au proxy, un badge **Hidden** (masqué), un badge d’équipe et jusqu’à deux étiquettes. Survolez pour lire les notes du profil. |
| **Group** (groupe) | Le groupe et sa couleur. |
| **Status** (statut) | **Closed** (fermé), **Opening…** (ouverture), **Open · 12 min** (ouvert), **Closing…** (fermeture), **Not responding** (ne répond pas) ou **Open outside PassKeel** (ouvert en dehors de PassKeel), avec la mémoire et le processeur tant qu’il est ouvert, plus le [statut de synchronisation](/docs/sync/how-it-works#statut-de-synchronisation). Un badge rouge **Didn't open** (ne s’est pas ouvert) affiche la raison. |
| **CPU and memory** (processeur et mémoire) | Facultative : l’utilisation du profil ouvert. Le processeur est exprimé en part de l’ordinateur entier, comme dans le Gestionnaire des tâches. |
| **Location and proxy** (localisation et proxy) | Pays, nom du proxy ou ville, et adresse. Une marque rouge signifie que le proxy a échoué à sa dernière vérification ; « Direct connection » (connexion directe) signifie que le profil utilise votre propre connexion. |
| **Mail** | Facultative : les e-mails non lus des [comptes de messagerie](/docs/mails/accounts#network-and-time-zone) qui utilisent la connexion de ce profil. |
| **Computer** (ordinateur) | Facultative : l’appareil que présente le profil (icône Windows ou macOS). Survolez pour voir sa carte graphique et sa version de navigateur. |
| **Last used** (dernière utilisation) | La dernière fois que le profil a été ouvert sur cet ordinateur, par exemple « 2 h ago » (il y a 2 h). Un profil jamais ouvert ici affiche la date de dernière modification de ses réglages. Survolez pour voir les deux : « Last used … » (dernière utilisation) et « Settings changed … » (réglages modifiés). Dans la corbeille, la colonne devient **Deleted** (supprimé). |

Les fenêtres étroites masquent d’abord les colonnes les moins importantes. Choisissez **View options** (options d’affichage) pour régler la **Row height** (hauteur des lignes : Comfortable ou Compact) et choisir les **Columns** (colonnes) facultatives à afficher.

## Filtrer, rechercher et trier

- **Show profiles** (afficher les profils) : **All** (tous), **Open** (ouverts) ou **Closed** (fermés), chacun avec un compteur.
- **Group** : tous les groupes, aucun groupe, ou un groupe. **Groups…** permet de les gérer.
- **Tags** : une étiquette à la fois.
- **Clear filters** (effacer les filtres) réinitialise tout.

**Search profiles** (rechercher des profils ; appuyez sur <kbd>/</kbd> ou <kbd>Ctrl</kbd>+<kbd>F</kbd>) trouve les profils par nom, notes ou étiquettes au fil de la saisie. Appuyez sur <kbd>↓</kbd> pour passer du champ de recherche aux résultats.

Triez avec le menu de tri : **Newest** (les plus récents, par défaut ; **Best match**, meilleure correspondance, pendant une recherche), **Oldest** (les plus anciens), **Recently used** (utilisés récemment), **Name A–Z**, **Name Z–A** ou **Status (open first)** (statut, ouverts d’abord). Vous pouvez aussi cliquer sur l’en-tête de la colonne **Name** ou **Last used** ; cliquez à nouveau pour inverser l’ordre.

**Recently used** place en tête les profils dans lesquels vous avez travaillé en dernier. La date de dernière utilisation est conservée sur chaque ordinateur et n’est pas synchronisée : un profil que vous utilisez sur votre portable remonte dans la liste du portable, pas dans celle de votre ordinateur de bureau.

## Groupes et étiquettes

Les **groupes** classent vos profils ; un profil appartient à un groupe ou à aucun. Chaque groupe a une couleur (Blue, Green, Orange, Red, Purple, Teal, Pink, Grey ou une couleur personnalisée). La couleur teinte aussi le cadre de la fenêtre de navigateur du profil, pour distinguer les fenêtres d’un coup d’œil. Un groupe peut porter des [extensions](/docs/profiles/extensions) que chacun de ses profils charge. Supprimer un groupe conserve ses profils ; ils se retrouvent sans groupe.

Les **étiquettes** sont des libellés libres ; un profil peut en avoir beaucoup. Utilisez-les pour tout ce qui recoupe les groupes : une place de marché, un client, un statut.

<div class="pk-note pk-tip">

Une organisation courante : un groupe par client ou par boutique, et des étiquettes pour la plateforme (`amazon`, `ebay`) et le statut (`warming`, `vip`). Les filtres combinent ensuite les deux.

</div>

## Sélectionner des profils

- Cliquez sur une ligne pour vous y placer ; <kbd>Ctrl</kbd>+clic ajoute une ligne à la sélection ou l’en retire ; <kbd>Shift</kbd>+clic sélectionne une plage.
- <kbd>Space</kbd> sélectionne la ligne courante ; <kbd>Ctrl</kbd>+<kbd>A</kbd> sélectionne tous les profils qui correspondent aux filtres.
- Un double-clic (ou <kbd>Enter</kbd>) ouvre l’éditeur.
- Faites un clic droit, ou appuyez sur la touche Menu ou <kbd>Shift</kbd>+<kbd>F10</kbd>, pour afficher le menu de la ligne.

## Actions groupées

Lorsque des profils sont sélectionnés, la barre de filtres devient la barre d’actions groupées : « *n* selected » (*n* sélectionnés) et

- **Open** (ouvrir) et **Close** (fermer),
- **Move to group** (déplacer vers un groupe), ou **New group…** (nouveau groupe),
- **Tags** : ajouter ou retirer des étiquettes sur tous les profils,
- **Proxy** : un même proxy pour tous, un proxy chacun pris dans une liste, ou retirer le proxy (voir [Attribuer des proxys](/docs/proxies/add#attribuer-des-proxys-aux-profils)),
- **Extensions** : ajouter ou retirer des extensions de la bibliothèque,
- **⋯ More bulk actions** (plus d’actions groupées) : **Mirror actions across windows…** (reproduire les actions dans les fenêtres ; le [synchroniseur de fenêtres](/docs/automation/synchronizer)), **Arrange windows…** (disposer les fenêtres), **Clone** (cloner) et **Save as template** (enregistrer comme modèle), avec un seul profil sélectionné, **Share…** (partager) et **Transfer…** (transférer), si votre rôle le permet, **Select all** (tout sélectionner),
- **Move to trash** (placer dans la corbeille),
- **✕** pour effacer la sélection.

## Le menu de la ligne

Le bouton **⋯** de chaque ligne (ou un clic droit) propose : **Edit** (modifier), **Share…**, **Transfer…**, **Open**/**Close**, **Sync…** (synchroniser), **Show log** (afficher le journal), **Tags…**, **Proxy…**, **Clone**, **Save as template** et **Move to trash**. Certains éléments n’apparaissent que lorsque vous êtes connecté ou que votre rôle les autorise. Sur un profil que quelqu’un a partagé avec vous, **Share…** et **Transfer…** n’apparaissent pas, et **Sync…** et **Move to trash** sont désactivés : seul le propriétaire peut les utiliser.

## Exporter la liste

**⋯ > Export the list as CSV** enregistre `passkeel-profiles-<date>.csv` dans votre dossier Téléchargements, avec pour chaque profil son nom, son groupe, ses étiquettes, son statut, son proxy, son appareil, ses notes et ses dates. Le fichier ne contient ni cookies ni mots de passe.

## La corbeille

Les profils que vous supprimez vont dans la **Trash** (corbeille, sous Profiles dans le menu) pendant 30 jours. Voir [Corbeille et restauration](/docs/profiles/trash).
