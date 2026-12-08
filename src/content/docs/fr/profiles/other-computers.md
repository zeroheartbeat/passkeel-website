---
title: 'Profils sur d’autres ordinateurs'
nav: 'Sur d’autres ordinateurs'
slug: profiles/other-computers
description: 'Un profil conserve son identité, y compris sa carte graphique, lorsqu’il s’ouvre sur un autre de vos ordinateurs ou sur celui d’un coéquipier. Ce qui change, ce qui ne change pas, et quoi vérifier.'
keywords: 'autre ordinateur matériel différent carte graphique GPU identité portable fixe machine virtuelle bureau à distance coéquipier écran système d’exploitation other computer different hardware gpu graphics card identity laptop desktop vm remote desktop teammate move profile fit this monitor screen operating system'
---

Avec la [synchronisation cloud](/docs/sync/how-it-works), un même profil peut s’ouvrir sur votre ordinateur fixe, votre portable ou l’ordinateur d’un coéquipier. Les sites doivent voir **le même appareil** à chaque fois : un profil conserve donc son identité, où qu’il s’ouvre.

## Ce qui reste identique

Tout ce qui compose l’[empreinte](/docs/profiles/fingerprint) du profil voyage avec lui et ne change pas sur un autre ordinateur : l’identité du navigateur, l’écran, les valeurs matérielles, les polices, le fuseau horaire, les langues, la position et la **carte graphique** annoncée. Ses cookies, ses identifiants, ses onglets et ses données d’extension suivent également.

## Une autre carte graphique

Lorsque l’autre ordinateur a une carte graphique d’un autre fabricant (par exemple NVIDIA au lieu d’Intel), ou aucun pilote graphique (machine virtuelle ou session Bureau à distance), le profil s’ouvre quand même et **annonce toujours sa propre carte graphique**. PassKeel vous l’indique :

> This profile was made on a computer with Intel GPU and this one has NVIDIA GPU. The profile still shows its Intel GPU to websites, but canvas, WebGL and WebGPU drawings come from this computer's GPU and come out a little different from before.

(Ce profil a été créé sur un ordinateur doté d’un GPU Intel, et celui-ci a un GPU NVIDIA. Le profil présente toujours son GPU Intel aux sites web, mais les rendus canvas, WebGL et WebGPU proviennent du GPU de cet ordinateur et diffèrent un peu de ceux d’avant.)

Concrètement :

- Les noms et identifiants restent les mêmes ; les sites qui lisent le nom de la carte graphique voient celui d’habitude.
- Les pixels des rendus hors écran proviennent du matériel réel : un site qui compare le résultat exact d’un rendu avec celui de la semaine précédente peut constater une petite différence, comme après une mise à jour de pilote.
- Sans pilote graphique, les pages s’affichent aussi plus lentement.

<div class="pk-note pk-tip">

Pour les profils les plus importants, ouvrez-les la plupart du temps sur le même type d’ordinateur, et n’utilisez d’autres ordinateurs qu’occasionnellement. Si vous travaillez via le Bureau à distance, ouvrez les profils directement sur l’ordinateur lui-même quand c’est possible, pour que la vraie carte graphique soit utilisée.

</div>

Cela nécessite le navigateur Keel r4 ou ultérieur, inclus dans les versions actuelles de PassKeel. Avec une version plus ancienne du navigateur, PassKeel refuse d’ouvrir le profil sur un matériel graphique différent et vous demande de mettre à jour le navigateur (**Settings > Browser**).

## Un autre système d’exploitation

Un profil ne s’ouvre que sur un ordinateur doté du système pour lequel il a été créé : un profil Windows ne peut pas s’ouvrir sur un Mac, où les polices, les graphismes et les barres de défilement le trahiraient. PassKeel indique ceux de vos ordinateurs qui peuvent l’ouvrir : « Computers of yours that can open it: … » (vos ordinateurs qui peuvent l’ouvrir).

Les profils macOS peuvent s’ouvrir sous Windows (avec les réserves sur les polices et les graphismes indiquées dans [Réglages de l’empreinte](/docs/profiles/fingerprint#système-dexploitation-device)).

## Un autre moniteur

Le profil conserve sa taille d’écran. Si le moniteur du nouvel ordinateur est plus petit, une fenêtre agrandie peut ne pas remplir l’écran annoncé par le profil, ou le dépasser. Si vous comptez utiliser le profil surtout sur le nouvel ordinateur, choisissez **Fit this monitor** (s’adapter à ce moniteur) dans l’onglet Fingerprint : il adopte la taille et l’échelle de ce moniteur et ne change rien d’autre.

## Ordinateurs à deux cartes graphiques

Les portables dotés d’un processeur graphique intégré et d’un processeur graphique dédié peuvent choisir celui qu’utilise le navigateur : **Settings > Browser > Graphics processor**, **High performance** (hautes performances) ou **Power saving** (économie d’énergie). Ce réglage s’applique aux profils ouverts à partir de ce moment. Gardez le même que lors de la création de vos profils.

## Ouvrir un profil sur un autre ordinateur

Voir [Passage de relais entre ordinateurs](/docs/sync/hand-over) pour savoir ce qui se passe lorsque le profil est encore ouvert sur le premier ordinateur.
