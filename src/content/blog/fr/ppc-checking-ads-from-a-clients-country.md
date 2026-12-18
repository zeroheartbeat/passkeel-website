---
title: 'PPC et ad ops : voir les annonces comme les clients de votre client'
description: 'Comment les équipes publicitaires vérifient pages de destination, résultats et annonces depuis le pays d''un client, avec un profil assorti à son proxy et dans les règles des régies.'
date: 2026-12-15
tags: ['proxies', 'teams', 'guides']
---

Si vous gérez des campagnes search ou social pour des clients dans d'autres pays, vous avez sans doute déjà eu cette conversation. Le client à Madrid dit que la page de destination affiche les mauvais prix. Quelqu'un dans votre bureau à Lyon ouvre la page, et tout semble correct. Vous avez raison tous les deux : la page, les résultats de recherche et les annonces changent selon l'endroit où le visiteur semble se trouver.

Cet article s'adresse aux spécialistes PPC, aux équipes ad ops et aux responsables d'agence. Il montre comment configurer des profils PassKeel qui regardent le web depuis le marché d'un client, pour vérifier les pages de destination, les offres locales et le contexte dans lequel vos annonces apparaissent. Il montre aussi où se trouve la limite : ce que les régies proposent elles-mêmes, et ce que vous ne devez jamais faire avec vos propres annonces.

## Commencez par les outils des régies

La plupart des plateformes publicitaires permettent de voir comment une annonce s'afficherait pour un lieu et une langue donnés, sans lancer de vraie recherche : un outil d'aperçu des annonces, une page de diagnostic ou un aperçu dans l'éditeur de campagne. Utilisez-les d'abord. Ils ne comptent pas comme des impressions, ils ne touchent pas au budget de votre client, et ce sont les réponses de la plateforme elle-même à la question « mon annonce s'afficherait-elle ici ? ».

Ce qu'ils montrent moins bien, c'est tout ce qui entoure l'annonce :

- la page de destination telle qu'un visiteur de ce pays la reçoit, avec la devise, la langue, la bannière de cookies et les règles de livraison locales ;
- les redirections qui envoient les visiteurs d'un pays vers une autre version du site ;
- les résultats naturels et les concurrents autour de votre annonce sur une page de résultats normale ;
- les formulaires, moyens de paiement et numéros de téléphone qui changent selon la région.

C'est là qu'un profil qui se connecte vraiment depuis le pays du client est utile.

## Ce qu'est un profil assorti

Un profil PassKeel est un navigateur à part, avec ses propres cookies, son historique et son [empreinte](/fr/blog/browser-fingerprint-in-plain-words). Donnez-lui un proxy dans le pays du client, et PassKeel règle le fuseau horaire, les langues, les paramètres régionaux du navigateur et la géolocalisation du profil **d'après l'emplacement du proxy**. Un profil avec un proxy espagnol indique donc l'heure de Madrid et l'espagnol en premier, au lieu de se connecter depuis l'Espagne en prétendant être à Lyon avec le français en premier.

C'est important, car les sites comparent ce qu'un navigateur dit de lui-même avec l'emplacement de son adresse IP. Une incohérence peut changer ce qu'un site affiche, ou l'amener à traiter la visite comme inhabituelle. [Assortir un profil à son proxy](/fr/blog/matching-profile-to-proxy) explique les détails.

PassKeel ne vend pas de proxys. Apportez-les de n'importe quel fournisseur et choisissez le type adapté : [Proxys de centre de données ou résidentiels ?](/fr/blog/datacenter-vs-residential-proxies) compare les deux.

## La mise en place pour un client

Une organisation qui convient à la plupart des équipes :

1. **Ajoutez les proxys du client.** Sur l'écran **Proxies**, choisissez **Add proxy > One proxy…** ou **Paste a list…**. Nommez-les de façon lisible pour tous, par exemple `Client A – ES 1`. Laissez **Check it after adding** coché.
2. **Vérifiez l'emplacement.** La vérification indique l'**IP address** de sortie, sa **Location** et le **Network**. Si l'emplacement n'est pas le bon, corrigez le proxy avant de construire quoi que ce soit dessus.
3. **Créez un profil par client et par marché.** Par exemple « Client A – Espagne » et « Client A – Mexique ». Choisissez le proxy dans le champ **Proxy**. Le fuseau horaire, les langues et l'emplacement suivent.
4. **Utilisez un groupe par client** et des tags pour le marché ou le canal (`es`, `search`, `social`). La couleur d'un groupe teinte aussi le cadre de la fenêtre du navigateur, ce qui aide quand trois marchés sont ouverts côte à côte.
5. **Définissez des pages de démarrage.** Dans l'onglet **General**, sous **When it opens**, choisissez **Open start pages** et listez les pages de destination que vous vérifiez le plus. Chaque ouverture commence alors sur les mêmes pages, ce qui rend vos vérifications reproductibles.
6. **Enregistrez-en un comme modèle.** Quand le premier profil vous convient, choisissez **Save as template**, puis créez les autres marchés avec **New browser profile ▾ > From template…**, chacun avec son propre proxy.

## Lire les avertissements

Si les réglages d'un profil ne correspondent pas à son proxy, sa ligne affiche un triangle d'avertissement (« Location doesn't match the proxy ») et l'éditeur liste des **Location warnings**, par exemple « Time zone doesn't match the proxy. » Pour vérifier des annonces, vous voudrez presque toujours **Match the proxy**.

Il y a de bonnes raisons de choisir plutôt **Keep** *valeur*, par exemple pour voir une page en espagnol depuis les États-Unis, parce que le client cible les hispanophones là-bas. Une valeur conservée est notée « Kept on purpose », pour qu'un collègue qui ouvre le profil plus tard sache que ce n'était pas une erreur.

Deux points encore :

- Si la dernière vérification réussie d'un proxy date de plus de cinq minutes, PassKeel le vérifie à nouveau avant d'ouvrir le profil. Si elle échoue, le profil ne s'ouvre pas : vous ne regardez donc pas votre propre pays par erreur.
- Certains fournisseurs font tourner leurs sorties d'un pays à l'autre. La liste **Proxies** montre le dernier emplacement de chaque proxy ; **Check all** rafraîchit toute la bibliothèque avant une série de vérifications.

## Des règles qui vous protègent, vous et votre client

Vérifier l'aspect d'une page, c'est bien. Interagir avec de vraies annonces comme si vous étiez un client, non. Quelques règles à inscrire dans la checklist de votre équipe :

- **Ne cliquez jamais sur vos annonces ou celles de votre client pour les « vérifier ».** Les clics coûtent de l'argent, et les régies traitent les clics répétés qui ne viennent pas de vrais prospects comme du trafic non valide. Utilisez les outils d'aperçu de la plateforme pour voir l'annonce, et ouvrez la page de destination directement par son adresse.
- **Ne lancez pas de recherches répétées sur les mots-clés de votre client juste pour voir l'annonce.** Cela ajoute des impressions sans intérêt réel et peut fausser les chiffres du client. Un coup d'œil pour confirmer le contexte suffit ; les outils d'aperçu couvrent le reste.
- **Respectez les règles de chaque plateforme sur les comptes.** Si vous gérez des comptes publicitaires de clients, utilisez l'accès agence ou gestionnaire de la plateforme quand il existe. Les profils PassKeel séparent le travail ; ils ne servent pas à contourner les limites d'une plateforme.
- **Utilisez des proxys que vous avez le droit d'utiliser**, chez des fournisseurs qui obtiennent le consentement des personnes dont ils font passer les connexions.

## Travailler en équipe

La plupart des équipes publicitaires se partagent ce travail. Dans un espace d'équipe, vous pouvez partager le groupe d'un client pour que chacun ait les bons profils :

- **Can open** permet à un analyste d'ouvrir les profils et de vérifier les pages.
- **Can edit** permet aussi de modifier les réglages, le choix du proxy, les tags et les notes.
- **Full access** ajoute **See proxy password**, l'export et l'automatisation.

La plupart des personnes n'ont besoin que de **Can open**. Les mots de passe des proxys restent cachés, et quand quelqu'un part, vous arrêtez le partage au lieu de changer chaque mot de passe. Voir [Partage, autorisations et transferts](/fr/docs/teams/sharing).

## Ce que PassKeel ne fait pas

- Ce n'est pas un VPN pour tout votre ordinateur. Seul le navigateur du profil utilise son proxy.
- Il ne vous montre pas « l' » annonce. Les annonces dépendent de bien plus que l'emplacement : appareil, historique, enchères et heure de la journée. Un profil montre une vue réaliste depuis un marché, pas toutes les vues.
- Les bases de géolocalisation IP ne sont pas parfaites. Les adresses mobiles et certaines adresses résidentielles sont parfois placées dans la mauvaise ville. PassKeel cherche les emplacements dans une base sur votre ordinateur et indique où il pense que se trouve le proxy ; si vous savez mieux, conservez vos propres valeurs.
- Il ne remplace pas les rapports des plateformes. Utilisez-les pour savoir ce qui a tourné, où et à quel coût.

## Pour commencer

1. Installez PassKeel depuis le Microsoft Store : [Télécharger](/fr/download).
2. Ajoutez un proxy dans le pays de votre client et vérifiez-le.
3. Créez un profil avec ce proxy, ajoutez les pages de destination comme pages de démarrage, et ouvrez-le.
4. Comparez ce que vous voyez avec l'aperçu d'annonce de la plateforme pour le même pays et la même langue.

Pour la liste complète de ce qui suit un proxy, voir [Vérifications de proxy et correspondance de l'emplacement](/fr/docs/proxies/location).
