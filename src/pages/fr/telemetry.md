---
layout: ../../layouts/LegalLayout.astro
title: Télémétrie
description: "L’unique ping de lancement envoyé par PassKeel, ce qu’il contient, ce qu’il ne contient jamais et comment le désactiver."
updated: 7 décembre 2026
---

PassKeel envoie **un seul petit message au démarrage**, pour que nous puissions compter les installations et savoir quelles versions de l’application et de Windows sont utilisées. C’est là toute la télémétrie de l’application.

## Ce que contient le ping de lancement

| Champ | Exemple | Pourquoi |
|---|---|---|
| Identifiant d’installation | un identifiant aléatoire créé lors de l’installation de PassKeel | Compter les installations sans savoir qui vous êtes |
| Version de l’application | `2.1.1` | Savoir quelles versions sont utilisées, et quand une ancienne version peut être retirée |
| Version de Windows | `Windows 11 23H2` | Savoir quelles versions de Windows tester et prendre en charge |

L’identifiant d’installation est aléatoire. Il n’est dérivé ni de votre matériel, ni de votre compte, ni de votre adresse e-mail, et la télémétrie ne le relie pas à votre compte.

## Ce qu’il ne contient jamais

- Noms, notes ou paramètres des profils
- Sites web que vous visitez, adresses des pages ou tout ce que vous saisissez
- Cookies, identifiants enregistrés ou toute autre donnée de profil
- Proxys, leurs adresses ou leurs identifiants
- Durées de session, signaux de présence (heartbeats) ou décomptes de ce que vous faites dans l’application

## Comment la désactiver

- Dans l’application : **Settings**, désactivez l’interrupteur de télémétrie.
- Ou définissez la variable d’environnement **`PASSKEEL_NO_TELEMETRY=1`** pour votre utilisateur Windows avant de démarrer PassKeel (utile pour les installations gérées ou automatisées).

Désactiver la télémétrie ne change rien d’autre dans PassKeel.

## Keel Browser

Keel Browser s’installe depuis le Microsoft Store, et Keel installé depuis le Store n’envoie aucun ping d’installation (le Store compte lui-même ses installations). Le navigateur n’envoie rien de ce type pendant que vous naviguez.

L’ancien **programme d’installation** de Keel Browser, que nous ne proposons plus, envoyait un message après une installation réussie : un identifiant d’installation aléatoire (conservé dans `%LOCALAPPDATA%\Keel\install-id`, pour qu’une réinstallation ne soit pas comptée deux fois), la version de Keel et la version de Windows. Il pouvait être désactivé avec **`/NOTELEMETRY`** ou **`KEEL_NO_TELEMETRY=1`**.

## Ce qui n’est pas de la télémétrie

Certaines données sont envoyées par PassKeel parce qu’elles sont nécessaires au service que vous avez demandé ; elles relèvent de la [politique de confidentialité](/privacy), et non de cette page : la connexion, les vérifications de licence, la synchronisation chiffrée, les actions d’équipe et les registres de sécurité qui y sont décrits. Les rapports de plantage ne sont jamais envoyés sans votre consentement. Les paquets de diagnostic ne sont envoyés que si vous les joignez vous-même à un message.
