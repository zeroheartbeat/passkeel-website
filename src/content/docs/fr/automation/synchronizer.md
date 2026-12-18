---
title: 'Synchroniseur de fenêtres'
slug: automation/synchronizer
description: 'Reproduisez dans de nombreuses autres fenêtres ce que vous faites dans celle d’un profil : clics, saisie, défilement, pages et onglets. Mise en route, options, texte différent par fenêtre et disposition des fenêtres.'
keywords: 'synchroniseur de fenêtres reproduire les actions fenêtre principale fenêtre suiveuse diffusion saisie disposer mosaïque cascade texte par fenêtre window synchronizer mirror actions across windows leader main window follower broadcast input sync windows arrange tile cascade type text per window'
---

Le synchroniseur de fenêtres reproduit dans les fenêtres d’autres profils ce que vous faites dans la fenêtre d’un profil. Dans l’application, il s’appelle **Mirror actions across windows** (reproduire les actions dans les fenêtres) : « Do something in one window and it happens in the others. » (faites quelque chose dans une fenêtre et cela se produit dans les autres).

Il utilise la capture et la relecture des saisies propres au navigateur Keel : les fenêtres suiveuses reçoivent ainsi de véritables saisies, avec peu de délai, et non des événements scriptés.

## Lancer la reproduction

1. Sélectionnez deux profils ou plus dans la liste.
2. Choisissez **⋯ > Mirror actions across windows…** dans la barre d’actions groupées.
3. Choisissez la **Main window** (fenêtre principale) ; les autres la **Follow** (suivent). Les profils fermés sont d’abord ouverts.
4. Réglez les options (voir ci-dessous) et choisissez **Start mirroring** (lancer la reproduction).

Jusqu’à 50 fenêtres peuvent suivre une même fenêtre principale.

![La boîte de dialogue du synchroniseur avec trois profils sélectionnés, l’un choisi comme fenêtre principale, et les options de reproduction.](../../../../assets/shots/app/synchronizer-setup-detail.webp)

« What you do in the main window (clicks, scrolling, typing, pages and tabs) happens in the other windows too. The address bar, menus and pop-ups stay in the main window. » (ce que vous faites dans la fenêtre principale, clics, défilement, saisie, pages et onglets, se produit aussi dans les autres fenêtres ; la barre d’adresse, les menus et les fenêtres contextuelles restent dans la fenêtre principale). Pour aller à une adresse dans toutes les fenêtres, utilisez un lien ou le champ de recherche de la page, ou activez la reproduction des pages et naviguez dans la fenêtre principale.

## Options

| Option | Effet |
|---|---|
| **Make the other windows the same size as the main one** (donner aux autres fenêtres la taille de la fenêtre principale) | Redimensionne les fenêtres suiveuses au lancement de la reproduction, pour que les positions concordent |
| **Adjust clicks to each window's size (when sizes differ)** (adapter les clics à la taille de chaque fenêtre) | Met à l’échelle la position des clics pour chaque fenêtre |
| **Go to the same pages as the main window** (aller aux mêmes pages que la fenêtre principale) | Les fenêtres suiveuses naviguent quand la fenêtre principale navigue |
| **Open, close and switch tabs like the main window** (ouvrir, fermer et changer d’onglet comme la fenêtre principale) | Reproduit les actions sur les onglets |
| **Typing delay per window** (délai de saisie par fenêtre) | Chaque touche atteint chaque fenêtre après un délai aléatoire, entre le délai le plus court et le plus long (de 0 à 5 000 ms) |

Modifiez-les en cours de route avec **Settings** dans la barre de reproduction, puis **Save settings** (enregistrer les réglages).

## Pendant la reproduction

Une barre en haut indique « Mirroring *Shop DE 01* to 3 windows » (reproduction de *Shop DE 01* vers 3 fenêtres), avec le délai entre la fenêtre principale et les autres, et :

- **Pause** et **Resume** (reprendre) : pendant la pause, ce que vous faites reste dans la fenêtre principale.
- **Type text…** (saisir du texte) : un texte différent dans chaque fenêtre (voir ci-dessous).
- **Settings**, et **Stop** (arrêter).

La reproduction s’arrête lorsque vous choisissez **Stop**, lorsque la fenêtre principale se ferme, ou lorsqu’il ne reste plus aucune fenêtre suiveuse. Une fenêtre suiveuse qui se ferme quitte la session (« *name* stopped mirroring (closed) », *nom* a cessé la reproduction, fermée).

![La liste « Browser profiles » avec une barre de synchroniseur : un profil reproduit vers trois fenêtres, avec pause, texte par fenêtre, réglages et arrêt.](../../../../assets/shots/app/synchronizer-running.webp)

## Un texte différent dans chaque fenêtre

La saisie reproduite place le même texte partout. Pour remplir des valeurs différentes (noms, adresses, commentaires), cliquez dans le champ de chaque fenêtre, puis choisissez **Type text…** :

- Saisissez un texte par ligne. « Each window types one into its selected field: the main window the first, the others the next ones, in order or at random. » (chaque fenêtre en saisit un dans son champ sélectionné : la fenêtre principale le premier, les autres les suivants, dans l’ordre ou au hasard).
- **Order** (ordre) : **In order** (dans l’ordre) ou **At random** (au hasard). Cochez **The main window types one too** (la fenêtre principale en saisit un aussi) si nécessaire.
- **Delay between characters (ms)** (délai entre les caractères) saisit un caractère à la fois.
- Choisissez **Type in windows** (saisir dans les fenêtres).

## Disposer les fenêtres

Sélectionnez des profils et choisissez **⋯ > Arrange windows…** (disposer les fenêtres) pour ranger leurs fenêtres sur un moniteur :

- **Tile** (mosaïque) : une grille sur la zone de travail du moniteur (choisissez les colonnes, les lignes et l’espacement),
- **Cascade** : empilées avec un décalage,
- **Resize** (redimensionner) : la même taille pour toutes, positions conservées.

PassKeel vous avertit lorsqu’une fenêtre se trouverait en dehors de l’écran annoncé par son profil, ce que les sites peuvent remarquer, et maintient les fenêtres normales à l’intérieur de celui-ci.

## Conseils

- Les fenêtres entièrement recouvertes par d’autres peuvent manquer des saisies si elles ont été ouvertes avant le lancement de la reproduction ; PassKeel vous indique lesquelles. Fermez-les et recommencez, pour que PassKeel les ouvre prêtes pour la reproduction.
- Les sites voient de véritables saisies dans chaque fenêtre. Malgré tout, de nombreuses actions identiques sur plusieurs comptes au même instant forment un motif reconnaissable ; ajoutez un délai de saisie et variez ce que vous faites.

## Formules

Le synchroniseur est inclus dans chaque formule, Free comprise, avec jusqu’à 50 fenêtres suiveuses.

Depuis des scripts : `/v1/synchronizer/start`, `/pause`, `/resume`, `/text` et `/stop`, ainsi que `POST /v1/windows/arrange`. Voir la [référence des points de terminaison](/docs/reference/api#synchroniseur-de-fenêtres).
