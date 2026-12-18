---
title: 'E-commerce avec plusieurs marques ou régions : garder les connexions de chaque boutique séparées'
description: 'Comment une entreprise qui gère plusieurs marques ou boutiques régionales sépare ses espaces d''administration, connexions d''équipe et vérifications, en suivant les règles de chaque marketplace.'
date: 2026-12-17
tags: ['teams', 'sharing', 'guides']
---

Beaucoup d'entreprises en ligne ne gèrent pas une seule boutique. Une société peut vendre deux marques depuis deux boutiques Shopify, avoir un site WooCommerce pour l'Allemagne et un autre pour la France, et vendre aussi sur une ou deux marketplaces. Chacune a son propre espace d'administration, ses propres connexions pour l'équipe et les agences, ses propres applications et réglages de paiement.

Cet article s'adresse aux fondateurs, aux responsables e-commerce et aux agences qui les accompagnent. Il montre comment donner à chaque marque ou région son propre profil de navigateur dans PassKeel, pour que les connexions, les cookies et les accès de l'équipe restent à leur place. Il dit aussi clairement où sont les limites, surtout sur les marketplaces.

## Le problème de tous les jours

Dans un seul navigateur, tout se mélange. Vous êtes connecté à l'administration de la boutique britannique, et un lien de la boîte support ouvre l'administration de la boutique allemande avec le mauvais compte. Une application liée à une marque veut s'installer sur l'autre, parce que c'est la boutique dont le navigateur se souvient. Une collègue vérifie la boutique française et voit des prix britanniques, parce que son navigateur est à Londres.

Rien de dramatique, mais cela fait perdre du temps et provoque des erreurs : une remise créée dans la mauvaise boutique, un changement de thème publié sur la mauvaise marque, un compte d'employé resté connecté sur un ordinateur partagé.

## Un profil par boutique

Un profil PassKeel est un navigateur séparé, avec ses propres cookies, son historique, ses identifiants enregistrés et ses réglages. Ce à quoi vous vous connectez dans un profil n'est pas visible dans un autre. Une organisation qui convient à la plupart des entreprises multimarques :

1. **Un profil par administration de boutique.** Par exemple « Marque A – UK admin », « Marque A – DE admin » et « Marque B – admin ». Connectez-vous à l'administration de cette boutique, et aux applications et tableaux de bord de paiement qui lui appartiennent, uniquement dans ce profil.
2. **Un groupe par marque.** Chaque groupe a une couleur, qui teinte aussi le cadre de la fenêtre du navigateur. Avec deux marques ouvertes côte à côte, vous les distinguez d'un coup d'œil.
3. **Des tags pour ce qui est transversal,** comme la région (`uk`, `de`, `fr`), la plateforme (`shopify`, `woocommerce`) ou la tâche (`admin`, `storefront-check`). Les filtres au-dessus de la liste combinent groupes et tags.
4. **Des pages de démarrage pour chaque profil.** Dans l'onglet **General**, sous **When it opens**, choisissez **Open start pages** et listez les pages d'administration que la personne utilise chaque jour : commandes, produits, support. Ou gardez le réglage par défaut, **Continue where I left off**, pour rouvrir les onglets de la veille. Voir [Pages de démarrage et sessions](/fr/docs/profiles/start-pages).
5. **Des notes pour le contexte.** Survolez le nom d'un profil dans la liste pour lire ses notes. C'est le bon endroit pour « Responsable : la cheffe de marque. Demander avant de modifier les paiements. »

Quand le premier profil est prêt, **Save as template** garde son groupe, ses tags, ses notes, son proxy et ses pages de démarrage. **New browser profile ▾ > From template…** crée ensuite le suivant en quelques secondes.

## Vérifier les boutiques régionales

Les boutiques changent selon la position du visiteur : devise, langue, affichage des taxes, options de livraison, bandeaux cookies et redirections vers la boutique d'un autre pays. Pour voir ce que voit un client d'une région, donnez à un profil de vérification un proxy dans cette région.

Quand un profil a un proxy, PassKeel règle son fuseau horaire, ses langues, sa locale de navigateur et sa géolocalisation d'après la position du proxy. Un profil avec un proxy français indique donc l'heure de Paris et le français en premier. Si quelque chose ne correspond pas, la liste affiche un triangle d'avertissement et l'éditeur liste des **Location warnings**. [Accorder un profil à son proxy](/fr/blog/matching-profile-to-proxy) explique pourquoi c'est important et quand garder une valeur volontairement.

Quelques habitudes rendent ces vérifications utiles :

- **Séparez vérifications et administration.** Un profil de vérification jamais connecté à l'administration voit la boutique comme un nouveau visiteur.
- **Vérifiez les changements non publiés dans l'administration de la boutique.** Une vérification montre ce qui est en ligne, pas ce qui est en brouillon.
- **Utilisez des proxys que vous avez le droit d'utiliser.** PassKeel ne vend pas de proxys. Choisissez un fournisseur qui obtient le consentement des personnes dont il fait passer les connexions.

## Accès pour l'équipe et les agences sans partager de mots de passe

La plupart des plateformes de boutique permettent d'inviter employés et partenaires avec leurs propres identifiants et droits. Utilisez cela d'abord. Chaque personne doit avoir son propre accès à la boutique, pour que les journaux de la boutique montrent qui a changé quoi.

PassKeel aide côté navigateur. Dans un espace d'équipe, vous pouvez partager le groupe d'une marque avec les personnes qui y travaillent :

- **Can open** permet d'ouvrir les profils et d'y travailler.
- **Can edit** permet aussi de modifier les réglages, le choix du proxy, les tags et les notes.
- **Full access** ajoute la vue des mots de passe des proxys, l'export des données et l'automatisation.

Un partage de groupe couvre chaque profil d'équipe du groupe, y compris ceux ajoutés plus tard. La plupart des gens n'ont besoin que de **Can open**. Les rôles aident aussi : une cheffe de marque peut être **Manager**, voir chaque profil et les partager ; un assistant peut être **Member** et ne voir que ce qui lui est partagé. [Partage, permissions et transferts](/fr/docs/teams/sharing) donne les tableaux complets.

Soyons clairs sur un point : quiconque peut ouvrir un profil peut, avec un peu d'effort, copier ses cookies. Ne partagez qu'avec des personnes de confiance, et donnez à chacun son propre accès à la boutique plutôt qu'un compte admin commun.

Quand la mission d'une agence se termine, arrêtez le partage du groupe. La clé du profil est remplacée, donc elle ne peut plus lire ce qui est enregistré ensuite. Les copies déjà téléchargées ne peuvent pas être récupérées ; retirez donc aussi son accès dans la plateforme de la boutique. [Quand un employé s'en va](/fr/blog/when-an-employee-leaves) décrit les mêmes étapes pour l'équipe.

## Marketplaces : respectez leurs règles de comptes

Les marketplaces comme Amazon, eBay et Etsy ont leurs propres règles sur le nombre de comptes vendeur qu'une entreprise peut avoir, et dans quels cas. Ces règles diffèrent d'une marketplace à l'autre et peuvent changer. Certaines n'autorisent aucun second compte ; d'autres en autorisent plusieurs seulement pour une raison commerciale claire, et certaines exigent de demander d'abord et d'obtenir une approbation.

La règle de cet article est donc simple :

- **Lisez et suivez les règles de chaque marketplace** sur les comptes vendeur.
- **N'ouvrez un compte vendeur supplémentaire que là où la marketplace l'autorise,** et seulement avec son approbation là où elle l'exige.
- **Si une marketplace suspend ou ferme un compte, utilisez sa procédure de recours.** N'ouvrez pas un autre compte pour la contourner.

Dans ce cadre, PassKeel est utile comme pour vos propres boutiques. Si vous avez un compte vendeur que la marketplace a approuvé pour une marque ou une région, garder sa connexion dans son propre profil évite qu'elle se mélange au reste de votre travail. Beaucoup de marketplaces permettent aussi d'ajouter des utilisateurs avec leurs propres identifiants et droits à un compte vendeur ; utilisez cela plutôt que de partager un mot de passe.

PassKeel n'est pas un moyen de contourner les limites d'une marketplace, et rien dans le produit n'est prévu pour cela.

## Protéger les profils sensibles

Les administrations de boutique et les tableaux de bord de versements méritent plus de soin qu'une vérification. Dans l'onglet **Security** d'un profil, vous pouvez activer **Lock with PIN** : ses cookies et identifiants enregistrés sont chiffrés, et l'ouvrir demande votre PIN de compte à 6 chiffres sur chaque ordinateur. **Hide** retire un profil de la liste jusqu'à ce que vous affichiez les profils masqués, et **Close when idle** ferme un profil que personne n'utilise. Voir [Profils verrouillés par PIN et masqués](/fr/docs/profiles/protection).

La connexion en deux étapes pour votre compte PassKeel, et pour chaque compte de boutique et de marketplace, vaut aussi la peine.

## Limites honnêtes

- **PassKeel ne rend pas autorisé un compte interdit.** Si les règles d'une marketplace n'autorisent pas un compte, un profil séparé n'y change rien.
- **Ce n'est pas un VPN.** Seul le navigateur du profil utilise son proxy, pas le reste de votre ordinateur.
- **Un proxy ne change que la position réseau.** Il change d'où la visite semble venir. Il ne change ni qui vous êtes, ni les comptes que vous détenez, ni ce que les règles d'une plateforme en disent.
- **Les permissions n'effacent pas ce que quelqu'un a déjà vu.** Le partage évite les erreurs aux personnes honnêtes ; il ne protège pas contre quelqu'un à qui vous n'auriez pas dû faire confiance.
- **Il ne remplace pas les comptes d'équipe de la plateforme de boutique.** Utilisez-les pour définir qui peut faire quoi dans la boutique, et PassKeel pour garder les navigateurs séparés.

## Pour commencer

1. Installez PassKeel depuis le Microsoft Store : [Télécharger](/fr/download).
2. Créez un groupe par marque et un profil par administration de boutique.
3. Ajoutez un profil de vérification avec un proxy dans l'une de vos régions, et comparez avec ce que vous voyez chez vous.
4. Quand un collègue ou une agence a besoin d'accès, créez une équipe, invitez-les et partagez le groupe de la marque avec **Can open**.
