---
title: 'Pages de démarrage et sessions'
nav: 'Pages de démarrage'
slug: profiles/start-pages
description: 'Choisissez si un profil reprend là où vous l’aviez laissé ou ouvre des pages de démarrage fixes, et comment les sessions voyagent avec la synchronisation.'
keywords: 'pages de démarrage reprendre là où je m’étais arrêté restaurer la session onglets à l’ouverture start pages continue where I left off restore session tabs when it opens startup urls'
---

Chaque profil décide de ce qu’il affiche à son ouverture. Réglez-le dans l’onglet **General** (général) de l’éditeur, sous **When it opens** (à l’ouverture).

## Continue where I left off (par défaut)

**Continue where I left off** (reprendre là où je m’étais arrêté) rouvre les fenêtres et onglets de la dernière fois. Cela fonctionne que vous ayez fermé vous-même la fenêtre du navigateur ou utilisé **Close** dans PassKeel, et c’est le réglage par défaut de chaque profil.

Comme les fenêtres et onglets ouverts font partie des données synchronisées du profil, la reprise fonctionne aussi sur vos autres ordinateurs : ouvrez le profil sur votre portable et vous retrouvez les onglets laissés sur votre ordinateur fixe.

## Ouvrir des pages de démarrage

Choisissez **Open start pages** (ouvrir des pages de démarrage), puis listez les adresses sous **Start pages**, une par ligne :

```
https://sellercentral.amazon.de
https://mail.example.com
```

À chaque ouverture, le profil ouvre ces pages, quel que soit ce qui était ouvert auparavant.

<div class="pk-note pk-tip">

Avec **Continue where I left off**, les pages de démarrage que vous avez saisies sont tout de même utilisées une fois : à la toute première ouverture du profil, lorsqu’il n’y a pas encore de session à restaurer. C’est pratique pour les profils créés à partir d’un modèle ou d’un import.

</div>

## La première ouverture d’un nouveau profil <span id="the-first-open-of-a-new-profile"></span>

Un nouveau profil de navigateur sans pages de démarrage propres ouvre la première fois la [vérification d’empreinte de PassKeel](/fingerprint-check), pour que vous voyiez ce que voient les sites web (son appareil, sa localisation, son fuseau horaire et ses langues) avant de vous connecter où que ce soit. À partir de la deuxième ouverture, le profil suit comme d’habitude son réglage **When it opens** (à l’ouverture). Les exécutions d’automatisation n’ouvrent jamais cette vérification.

## Conseils

- Les profils importés conservent les pages de démarrage du fichier d’import.
- Les modèles conservent les pages de démarrage : chaque profil créé à partir d’un modèle démarre donc sur les mêmes pages.
- Depuis des scripts : le champ `onOpen` du profil vaut `restore` ou `startPages`, et `startUrls` contient la liste. Voir la [référence des points de terminaison](/docs/reference/api#profils).
