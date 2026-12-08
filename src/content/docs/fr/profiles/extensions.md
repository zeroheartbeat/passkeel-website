---
title: 'Extensions'
slug: profiles/extensions
description: 'Ajoutez des extensions à la bibliothèque depuis le Chrome Web Store, un fichier .crx ou un dossier, attribuez-les en masse à des profils, des groupes et des modèles, et définissez des stratégies de navigateur.'
keywords: 'extensions bibliothèque attribuer en masse groupe modèle stratégies dossier non empaqueté extensions chrome web store crx unpacked folder library assign bulk group template policies metamask'
---

Vous pouvez installer des extensions dans la fenêtre d’un profil comme dans Chrome. Pour gérer les extensions sur de nombreux profils, utilisez plutôt la bibliothèque **Extensions** : ajoutez une extension une seule fois, puis attribuez-la à des profils, des groupes ou des modèles.

## Ajouter une extension à la bibliothèque

Ouvrez **Extensions** (<kbd>Ctrl</kbd>+<kbd>3</kbd>) et choisissez **Add extension** (ajouter une extension) :

| Option | Usage |
|---|---|
| **From Chrome Web Store…** (depuis le Chrome Web Store) | Collez le lien de la boutique ou l’identifiant de l’extension. Elle est installée depuis la boutique à l’ouverture d’un profil, ce qui nécessite une connexion internet. |
| **From a file (.crx)…** (depuis un fichier) | Une extension empaquetée que vous avez téléchargée ou construite. |
| **From a folder…** (depuis un dossier) | Une extension non empaquetée (un dossier contenant `manifest.json`). |
| **From a path on this computer…** (depuis un chemin sur cet ordinateur) | Une extension non empaquetée qui reste à son emplacement, par exemple une extension que vous développez. |

Les extensions qui demandent à lire tous les sites sont signalées par **Can read all sites** (peut lire tous les sites), et PassKeel vous demande de confirmer.

Pour les extensions ajoutées depuis un fichier, vous pouvez ajouter des versions plus récentes avec **Add a new version (.crx)…** (ajouter une nouvelle version) et choisir celle que chargent les profils avec **Use this version** (utiliser cette version). Les extensions du Chrome Web Store utilisent toujours la version actuelle de la boutique.

La bibliothèque est conservée par ordinateur. Sur un autre ordinateur, ajoutez-y aussi les extensions ; les *données* d’extension d’un profil synchronisé (par exemple les réglages d’un portefeuille) voyagent avec le profil.

## Attribuer des extensions

- **Un profil** : l’onglet **Extensions** de l’éditeur indique « What this profile loads the next time it opens: its own extensions and its group's. » (ce que ce profil chargera à sa prochaine ouverture : ses propres extensions et celles de son groupe).
- **Plusieurs profils** : sélectionnez-les, choisissez **Extensions** dans la barre d’actions groupées, puis **Add to selected** (ajouter à la sélection) ou **Remove from selected** (retirer de la sélection).
- **Un groupe** : **Groups… > Extensions…**. Chaque profil du groupe les charge, y compris les profils ajoutés au groupe par la suite.
- **Un modèle** : **Templates… > Extensions and policies…**. Les profils créés à partir du modèle en reçoivent des copies.

Les modifications s’appliquent à la prochaine ouverture de chaque profil. Un profil peut charger au maximum 100 extensions.

<div class="pk-note pk-tip">

Placez sur le groupe d’un client les extensions dont chacun de ses profils a besoin. Les nouveaux profils du groupe les reçoivent automatiquement, et en retirer une du groupe la retire partout à l’ouverture suivante.

</div>

## Stratégies de navigateur

L’onglet **Extensions** comporte aussi **Advanced: browser policies** (avancé : stratégies de navigateur) : des stratégies d’entreprise Chrome pour ce profil, comme une page d’accueil ou des fonctions désactivées. PassKeel les vérifie par rapport aux stratégies que prend en charge le navigateur avant d’enregistrer. Les modèles peuvent aussi porter des stratégies.

## Bon à savoir

- Le code des extensions n’est pas synchronisé ; leurs données, si. Voir [Ce qui est synchronisé](/docs/sync/how-it-works#ce-qui-est-synchronisé).
- Les extensions font partie de ce qu’un site peut remarquer. Installez dans chaque profil ce dont vous avez besoin, pas tout partout.
- Depuis des scripts : `/v1/extensions`, `/v1/extensions/assign` et `/v1/{kind}/{id}/extensions`. Voir la [référence des points de terminaison](/docs/reference/api#extensions-et-stratégies).
