---
title: 'Profils de navigateur, profils Chrome et conteneurs Firefox : ce qui est vraiment séparé'
description: 'Les profils Chrome, les conteneurs Firefox et les profils PassKeel promettent tous la séparation. Voici ce que chacun sépare vraiment, et ce qu’il partage.'
date: 2026-12-13
tags: ['explainer', 'fingerprints']
---

Si vous avez déjà voulu garder séparés, dans un même navigateur, deux comptes Google, le travail et la vie privée, ou votre navigation et celle d’un membre de votre famille, vous avez sans doute croisé au moins l’un de ces outils : les **profils Chrome**, les **conteneurs Firefox** ou un gestionnaire de profils comme PassKeel. Tous trois se disent « séparés ». Ils ne séparent pas les mêmes choses.

Cet article s’adresse à tous ceux qui hésitent entre eux. Il explique simplement ce que chacun sépare, ce qu’il partage encore et lequel convient à quel usage. Souvent, l’outil gratuit que vous avez déjà suffit. Parfois non, et il est utile de savoir pourquoi.

## Les couches qu’un navigateur peut séparer

Voyez votre navigation comme des couches, de la plus visible à la moins visible :

1. **Connexions et cookies** : qui un site pense que vous êtes en ce moment.
2. **Stockage des sites et cache** : les données que les sites gardent dans votre navigateur (local storage, IndexedDB, fichiers en cache).
3. **Historique, favoris et mots de passe enregistrés** : vos propres traces.
4. **Extensions et paramètres** : les outils qui tournent sur chaque page visitée.
5. **Identité de l’appareil (l’empreinte)** : ce que votre navigateur dit aux sites sur l’ordinateur : version du navigateur, système d’exploitation, écran, carte graphique, polices, langues, fuseau horaire, etc.
6. **Identité réseau** : l’adresse IP que voient les sites, et le lieu qu’elle indique.

Chaque outil ci-dessous sépare certaines de ces couches et partage les autres. Toute la différence est là.

## Les profils Chrome

Un profil Chrome est un dossier à part dans les données de Chrome. Chaque profil a ses propres :

- cookies et connexions,
- stockage des sites et cache,
- historique, favoris et mots de passe enregistrés,
- extensions et paramètres.

Cela couvre les couches 1 à 4, et c’est une bonne séparation au quotidien. Vous pouvez être connecté à un compte Google différent dans chaque profil, et une extension installée dans un profil ne tourne pas dans les autres.

Ce que les profils Chrome **partagent** :

- **L’identité de l’appareil.** Chaque profil est le même Chrome sur le même ordinateur : il annonce la même version de navigateur, le même écran, la même carte graphique, les mêmes polices et le même fuseau horaire. Pour un site, deux profils ressemblent au même ordinateur.
- **Le réseau.** Tous les profils utilisent la même connexion internet et le même réglage de proxy, donc les sites voient la même adresse IP pour tous.

Les profils Chrome sont donc bons pour « mes comptes ne doivent pas se mélanger ». Ils ne sont pas conçus pour « ceux-ci doivent ressembler à deux personnes ou deux appareils différents ».

## Les conteneurs Firefox

Les conteneurs de Firefox viennent du module **Multi-Account Containers** de Mozilla. Un conteneur est un type d’onglet coloré à l’intérieur d’un profil Firefox. Chaque conteneur a ses propres :

- cookies et connexions,
- stockage des sites et cache.

Ce sont les couches 1 et 2. Vous pouvez avoir un onglet « Travail » et un onglet « Personnel » côte à côte dans la même fenêtre, chacun connecté à un compte différent. Pour passer vite d’une connexion à l’autre sur le même site, c’est très pratique.

Ce que les conteneurs **partagent**, puisqu’ils vivent tous dans un seul profil Firefox :

- **Historique, favoris et mots de passe enregistrés.** Votre historique mélange tous les conteneurs.
- **Extensions et paramètres.** Chaque extension voit chaque conteneur.
- **L’identité de l’appareil.** Même navigateur, même ordinateur, même empreinte.
- **Le réseau**, par défaut. Le module peut faire passer un conteneur par Mozilla VPN si vous y êtes abonné ; sinon, tous les conteneurs utilisent la même connexion.

Les conteneurs sont la solution la plus légère des trois : parfaits pour séparer quelques connexions, mais ils séparent moins qu’un profil Chrome. (Firefox a aussi de vrais profils, dans `about:profiles`, qui séparent à peu près ce que séparent les profils Chrome.)

## Les profils PassKeel

Un profil PassKeel est un navigateur à part. Chacun s’ouvre dans sa propre fenêtre de Keel Engine, notre version de Chromium 160, et a ses propres :

- cookies et connexions,
- stockage des sites et cache,
- historique et mots de passe enregistrés,
- extensions,
- **identité d’appareil** : une empreinte complète et cohérente (version du navigateur, système d’exploitation, écran, carte graphique, polices, langues, fuseau horaire et le reste, choisis ensemble pour qu’ils concordent),
- **proxy**, si vous lui en donnez un, avec le fuseau horaire, les langues, la géolocalisation et WebRTC réglés sur l’emplacement du proxy.

Cela couvre les six couches. Deux profils PassKeel sur un même portable ressemblent, pour les sites, à deux ordinateurs différents. Les réglages d’empreinte sont appliqués dans le moteur du navigateur avant le chargement de la première page, pas par une extension ni par un script injecté. Toutes les options sont dans [Réglages d’empreinte](/fr/docs/profiles/fingerprint).

PassKeel ajoute aussi ce que les deux autres n’ont pas :

- **Lock with PIN** et **Hide** : sur un ordinateur partagé, un profil demande votre code PIN pour s’ouvrir, ou n’apparaît pas du tout dans la liste. Voir [Verrouiller et masquer des profils](/fr/blog/lock-and-hide-profiles-on-shared-computers).
- **La synchronisation entre vos ordinateurs**, chiffrée sur votre ordinateur avant l’envoi, chaque profil étant ouvert sur un seul ordinateur à la fois. Un profil peut aussi rester **Only on this computer**.
- **Le partage avec une équipe** sans donner de mots de passe.

## Côte à côte

| Couche | Profils Chrome | Conteneurs Firefox | Profils PassKeel |
|---|---|---|---|
| Connexions et cookies | Séparés | Séparés | Séparés |
| Stockage des sites et cache | Séparés | Séparés | Séparés |
| Historique et mots de passe enregistrés | Séparés | Partagés | Séparés |
| Extensions | Séparées | Partagées | Séparées |
| Identité de l’appareil (empreinte) | Partagée | Partagée | Séparée |
| Adresse IP / proxy | Partagée | Partagée (option VPN) | Par profil, si vous ajoutez un proxy |

## Lequel vous faut-il ?

**Vous voulez seulement deux comptes Google sans que le sélecteur de compte s’y perde.** Un profil Chrome ou un conteneur Firefox suffit. Utilisez ce que vous avez déjà.

**Vous voulez séparer complètement travail et vie privée, extensions et historique compris.** Les profils Chrome ou PassKeel. PassKeel ajoute un verrou par code PIN et le masquage, utiles sur un ordinateur que d’autres utilisent. Notre article sur [le travail et la vie privée sur un seul portable](/fr/blog/work-and-personal-on-one-laptop) détaille cette configuration.

**Vous gérez des comptes pour différents clients, ou testez un site depuis différents pays et appareils.** Ici, l’empreinte et l’IP partagées des outils gratuits comptent. Les sites voient un seul ordinateur se connecter à de nombreux comptes, et pour du travail client cela peut déclencher des vérifications de sécurité ou des alertes « nouvel appareil ». Donnez à chaque compte un profil PassKeel avec sa propre empreinte et, quand c’est utile, un proxy au bon endroit. Voir [Accorder un profil à son proxy](/fr/blog/matching-profile-to-proxy).

Quel que soit votre choix, utilisez-le pour des comptes auxquels vous avez droit. Des profils séparés gardent vos propres comptes en ordre et à l’abri les uns des autres. Ce n’est pas un moyen de contourner les règles d’un site sur le nombre de comptes qu’une personne peut avoir ; respectez ces règles.

## Ce qu’aucun d’eux ne fait

Quelques limites honnêtes, pour éviter les surprises :

- **Aucun n’est un VPN.** Sans proxy ni VPN, chaque profil de chaque outil utilise votre propre connexion internet et votre adresse IP. PassKeel ne vend pas de proxys.
- **Aucun ne vous rend anonyme.** Les sites combinent de nombreux signaux, dont votre comportement et la réputation de votre adresse IP. Une empreinte distincte sépare les profils ; elle ne cache pas qui vous êtes si vous vous connectez sous votre nom. Plus de détails dans [Empreintes de navigateur : pourquoi la cohérence vaut mieux que le hasard](/fr/blog/fingerprint-consistency).
- **Se connecter relie les choses.** Si vous vous connectez au même compte dans deux profils, le site sait qu’ils vont ensemble, quel que soit l’outil.

## Pour commencer

PassKeel est gratuit pour 5 profils, avec les proxys et les extensions. Installez-le depuis le Microsoft Store via la [page de téléchargement](/fr/download), choisissez **New browser profile**, donnez-lui un nom et ouvrez-le. Pour voir l’appareil qu’annonce un profil, ouvrez son éditeur et choisissez **Fingerprint** ; pour ajouter un proxy, voir [Ajouter des proxys](/fr/docs/proxies/add).

Si vous utilisez déjà des profils Chrome, inutile d’y renoncer. Beaucoup gardent leur navigation de tous les jours dans Chrome et utilisent PassKeel uniquement pour les comptes qui doivent rester vraiment séparés.
