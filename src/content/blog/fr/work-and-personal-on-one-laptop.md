---
title: 'Travail et vie privée sur un seul ordinateur portable, sans jamais les mélanger'
description: 'Un ordinateur, deux vies : comment garder la navigation pro et perso dans des profils PassKeel séparés, pour que connexions, cookies, historique et extensions ne se croisent jamais.'
date: 2026-12-12
tags: ['guides', 'security']
---

La plupart d’entre nous font pareil : un seul ordinateur portable pour tout. La messagerie du travail dans un onglet, la vôtre dans le suivant. Le compte Google de l’entreprise et le vôtre qui se disputent la place « par défaut ». Des publicités d’achats qui vous suivent jusque dans une présentation au travail. Un historique qui mélange recherches pour un client et projets de vacances.

Les navigateurs ont tenté de régler cela avec des profils et des sélecteurs de comptes, et cela aide un peu. Mais au quotidien, des choses fuient encore : vous cliquez sur un lien dans la mauvaise fenêtre, une extension installée pour le travail lit chaque site que vous visitez chez vous, et les pages de connexion continuent de deviner quel compte vous vouliez.

Cet article s’adresse à toute personne qui veut une frontière nette entre le travail et le reste de sa vie sur un même ordinateur. Il présente une configuration PassKeel simple qui les sépare complètement, et elle est gratuite jusqu’à 5 profils.

## Ce que « séparé » devrait vraiment vouloir dire

Quand vous séparez le travail et le personnel, vous voulez plus que deux fenêtres. Chaque côté doit avoir ses propres :

- **connexions et cookies**, pour que se connecter d’un côté ne vous connecte ni ne vous déconnecte jamais de l’autre,
- **historique et mots de passe enregistrés**,
- **extensions**, pour qu’un outil de travail ne voie pas votre navigation personnelle, et inversement,
- **réglages et pages de démarrage**, pour que chaque côté s’ouvre directement sur ce dont vous avez besoin.

Un profil PassKeel, c’est exactement cela : un navigateur séparé avec ses propres cookies, identifiants enregistrés, historique et extensions. Deux profils sur le même ordinateur ne savent rien l’un de l’autre. Chacun a aussi sa propre [empreinte de navigateur](/fr/blog/fingerprint-consistency) : pour les sites, ils ressemblent à deux ordinateurs différents plutôt qu’à une personne qui change de compte.

## La configuration simple : deux profils, peut-être trois

Installez PassKeel, choisissez **New browser profile** (ou appuyez sur <kbd>N</kbd>) et donnez-lui un nom. Seul le nom est requis ; le reste peut attendre.

Une configuration qui convient à la plupart des gens :

1. **Travail** : votre messagerie pro, votre agenda, votre chat et les outils de votre métier.
2. **Perso** : votre propre messagerie, la banque, les achats et les réseaux sociaux.
3. En option, **Projet perso** ou **Freelance**, si vous en avez un. Le garder séparé de votre emploi principal est de toute façon souvent sage.

Connectez-vous aux comptes de chaque côté dans son propre profil. Ensuite, ouvrir le profil Travail ouvre votre univers professionnel, déjà connecté ; ouvrir Perso ouvre le vôtre.

### Les pages de démarrage font gagner quelques clics chaque jour

Chaque profil peut avoir des pages de démarrage : Travail s’ouvre sur votre messagerie et votre agenda, Perso sur ce que vous voulez. C’est un détail, mais changer de contexte devient un geste volontaire plutôt qu’un désordre.

### Emportez votre navigateur actuel

Inutile de repartir de zéro. PassKeel peut importer un dossier de profil Chrome ou Chromium : fermez d’abord Chrome, collez le chemin du dossier du profil, et choisissez de copier ou non les favoris (activé par défaut) et l’historique (désactivé par défaut). Les cookies sont copiés aussi, avec une exception que PassKeel signale clairement : les cookies les plus récents de Google Chrome liés à l’application ne peuvent être lus par aucun autre programme, vous vous reconnecterez donc à certains sites. Les détails sont dans [Créer, cloner, modèles et import](/fr/docs/profiles/create).

## Les extensions : la partie qu’on oublie

C’est par les extensions que travail et vie privée fuient le plus. Un chercheur de codes promo, un correcteur de grammaire ou un assistant IA qui demande à lire tous les sites voit tout ce que vous faites dans ce navigateur.

Dans PassKeel, les extensions appartiennent à un profil. Installez votre gestionnaire de mots de passe et vos extensions d’achat dans Perso, et seulement les outils dont votre travail a besoin dans Travail. Quand une extension demande à lire tous les sites, PassKeel la marque **Can read all sites** et vous demande de confirmer lorsque vous l’ajoutez à la bibliothèque : un bon moment pour vous demander si elle a sa place de ce côté-là.

## Gardez le côté privé privé

Si d’autres personnes utilisent parfois votre ordinateur (un conjoint, un enfant qui fait ses devoirs, un collègue qui regarde par-dessus votre épaule), quelques protections de PassKeel s’accordent bien avec cette configuration :

- **Lock with PIN**, dans l’onglet **Security** du profil, chiffre ses cookies et identifiants enregistrés, et son ouverture demande votre PIN. Idéal pour le profil où se trouve votre banque.
- **Hide** retire un profil de la liste jusqu’à ce que vous choisissiez **Show hidden profiles…** et saisissiez votre PIN. Masquer n’est pas chiffrer, c’est seulement hors de vue : utilisez-le avec le verrou pour tout ce qui compte.
- **Close when idle** ferme au bout d’un moment un profil que vous avez oublié de fermer.

Depuis PassKeel 2.1.4, une fois votre PIN saisi, il n’est plus redemandé pendant 5 minutes, et verrouiller Windows y met fin plus tôt. Plus de détails dans [Saisissez votre PIN une fois, travaillez 5 minutes](/fr/blog/pin-once-for-five-minutes) et [Verrouiller, masquer et se déconnecter](/fr/blog/lock-and-hide-profiles-on-shared-computers).

## Un ordinateur professionnel ? Vérifiez d’abord les règles

Si l’ordinateur appartient à votre employeur, suivez la politique informatique de votre entreprise avant d’installer un logiciel ou de l’utiliser pour une navigation personnelle. Beaucoup d’entreprises autorisent un usage personnel limité, d’autres non. Et sur un ordinateur personnel que vous utilisez aussi pour le travail, demandez si votre employeur accepte des comptes professionnels dans un profil de navigateur séparé. La plupart l’acceptent ; certaines exigent un navigateur géré.

PassKeel est conçu pour garder ordonnés et séparés les comptes que vous avez le droit d’utiliser. Ce n’est pas un moyen de contourner les règles d’une entreprise ou d’un site.

## Seulement sur cet ordinateur, ou partout

À partir de Solo, PassKeel peut synchroniser les profils, chiffrés, avec votre compte : ils sont alors aussi sur vos autres ordinateurs et reviennent si votre portable est perdu ou remplacé. Pour séparer travail et vie privée, vous choisissez profil par profil :

- Synchronisez Perso pour qu’il vous suive sur l’ordinateur de la maison.
- Réglez Travail sur **Only on this computer** si votre entreprise préfère que les données de travail restent sur la machine de travail. La synchronisation ne l’envoie jamais.

Voir [Bureau et maison : les mêmes profils sur chaque ordinateur](/fr/blog/office-and-home-profiles-everywhere) pour le fonctionnement quotidien de la synchronisation.

## Ce que cela ne fait pas

Pour être clair sur les limites :

- **Ce n’est pas un VPN.** Les deux profils utilisent votre connexion internet habituelle, sauf si vous donnez un proxy à un profil. Les sites voient toujours l’adresse IP de votre réseau.
- **Cela ne vous rend pas anonyme.** Des profils séparés empêchent vos deux vies de se mélanger dans le navigateur. Ils ne cachent pas ce que vous faites au réseau de votre employeur, à votre fournisseur d’accès ni aux sites auxquels vous vous connectez.
- **Cela ne change pas vos comptes.** Votre compte Google professionnel reste votre compte professionnel ; il vit simplement dans son propre navigateur.

## Pour commencer

1. [Obtenez PassKeel dans le Microsoft Store](/fr/download) et créez un compte gratuit. L’offre Free comprend jusqu’à 5 profils.
2. Créez un profil **Travail** et un profil **Perso**, et connectez-vous aux comptes de chaque côté dans son propre profil.
3. Ajoutez des pages de démarrage, placez chaque extension du bon côté et verrouillez le profil que vous voudriez le moins voir ouvert par quelqu’un d’autre.

Nouveau sur PassKeel ? [Votre premier profil](/fr/docs/getting-started/first-profile) vous guide pendant les premières minutes.
