---
title: 'L’empreinte de navigateur expliquée simplement, et ce que des profils séparés peuvent y changer'
description: 'L’empreinte de navigateur en mots simples : ce que voient les sites, pourquoi effacer les cookies n’y change rien, et où des profils séparés aident.'
date: 2026-12-14
tags: ['explainer', 'fingerprints']
---

Vous effacez vos cookies, ouvrez une fenêtre privée et visitez un site que vous connaissez. Il semble pourtant reconnaître votre ordinateur. L’une des raisons possibles est votre **empreinte de navigateur** (« fingerprint » en anglais).

Cet article s’adresse à tous ceux qui ont entendu ce terme et veulent le comprendre sans diplôme d’informatique. Il explique ce qu’est une empreinte, ce qu’elle n’est pas et, tout aussi important, ce que des profils séparés peuvent faire pour votre vie privée, et ce qu’ils ne peuvent pas faire.

## Reconnaître une voiture sans sa plaque

Imaginez un gardien de parking qui ne note jamais les plaques. Il reconnaît quand même votre voiture : c’est le break bleu avec la galerie de toit, le pare-chocs cabossé et le siège enfant à l’arrière. Beaucoup de voitures sont bleues. Beaucoup ont une galerie. Très peu réunissent les quatre.

Une empreinte de navigateur fonctionne de la même façon. Quand vous ouvrez une page, votre navigateur répond à une foule de petites questions pour que la page fonctionne bien :

- Quel est ce navigateur, et dans quelle version ?
- Windows ou macOS ?
- Quelle est la taille de l’écran, et quel est son niveau de mise à l’échelle ?
- Quelle carte graphique dessine la page ?
- Quelles polices sont installées ?
- Quelles langues lisez-vous, et dans quel fuseau horaire êtes-vous ?

Chaque réponse est anodine et commune à des millions de personnes. Ensemble, elles décrivent votre appareil d’assez près. Cette description, c’est l’empreinte.

## La différence avec un cookie

Un **cookie** est un petit mot qu’un site laisse dans votre navigateur. À la visite suivante, le navigateur rend ce mot, et le site sait que c’est vous. Vous pouvez voir les cookies, les supprimer et les bloquer.

Une **empreinte** n’est pas enregistrée sur votre ordinateur. Il n’y a rien à supprimer, car le site la recalcule à chaque visite à partir des réponses de votre navigateur.

Cela explique deux surprises fréquentes :

- **Effacer les cookies ne la change pas.** Vous êtes déconnecté partout, mais votre écran, vos polices et votre carte graphique sont les mêmes qu’avant.
- **Une fenêtre privée n’y change en général pas grand-chose.** Les fenêtres privées oublient l’historique et les cookies quand vous les fermez. Elles tournent sur le même ordinateur, avec le même navigateur. Certains navigateurs limitent ce que les sites peuvent lire, mais une fenêtre privée n’est pas un nouvel appareil.

Votre **adresse IP** est encore autre chose. Elle appartient à votre connexion Internet, pas à votre navigateur. Les sites la voient à côté de l’empreinte, et elle leur indique à peu près où vous êtes.

## Elle ne sert pas qu’au pistage

Les empreintes ont mauvaise réputation, en partie à juste titre : elles peuvent servir à suivre les gens d’un site à l’autre pour la publicité, sans le demander clairement. Mais elles ont aussi des usages ordinaires :

- **Protéger votre compte.** Quand votre banque ou votre messagerie signale une « connexion depuis un appareil inconnu », elle a souvent comparé l’appareil avec ceux que vous utilisez d’habitude.
- **Tenir les robots à l’écart** des formulaires d’inscription et des commentaires.
- **Adapter les pages**, car un site a besoin de la taille de votre écran et de votre langue pour afficher la bonne version.

Le but n’est donc pas de ne pas avoir d’empreinte. Tout navigateur en a une. La question utile est : **lesquelles de vos activités partagent la même ?**

## Ce que des profils séparés peuvent faire

Un profil PassKeel est un navigateur à part, avec ses propres cookies, son historique, ses identifiants enregistrés, ses extensions et sa propre identité d’appareil. L’empreinte est créée avec le profil, comme un ensemble crédible de valeurs qui vont ensemble, et elle reste la même à chaque ouverture du profil.

Pour la vie privée au quotidien, cela apporte trois choses.

**Les parties de votre vie restent séparées.** Supposons que vous utilisiez un profil pour vos comptes personnels, un pour le travail et un pour une petite boutique de loisirs. Un site visité dans le profil de la boutique n’y trouve pas vos cookies personnels, et l’appareil qu’il voit n’est pas celui que montre votre profil personnel.

**Les liens accidentels disparaissent.** Avec un seul navigateur pour tout, des cookies communs et un appareil commun relient discrètement des choses que vous n’avez jamais voulu relier. Des profils séparés suppriment ces liens.

**L’empreinte reste stable.** Certains outils changent l’empreinte à chaque visite. Cela paraît plus privé, mais un appareil différent à chaque fois est inhabituel, et les sites qui protègent votre compte risquent de vous demander sans cesse de confirmer votre identité. Un profil stable ressemble à ce qu’il est censé être : le même appareil, qui revient. Nous en expliquons les raisons dans [Empreintes de navigateur : pourquoi la cohérence l’emporte sur l’aléatoire](/fr/blog/fingerprint-consistency).

## Ce que des profils séparés ne peuvent pas faire

Cette partie compte plus que la publicité de n’importe quel outil de confidentialité, le nôtre compris.

- **Ils ne vous rendent pas anonyme.** Si vous vous connectez avec votre nom, le site connaît votre nom. Aucun réglage d’empreinte n’y change rien.
- **Seuls, ils ne cachent pas votre adresse IP.** Sans proxy ni VPN, chaque profil utilise votre propre connexion Internet, et les sites voient la même adresse IP pour tous. PassKeel n’est pas un VPN et ne vend pas de proxys. Vous pouvez donner à un profil un proxy que vous avez déjà.
- **Ils ne séparent pas ce que vous reliez vous-même.** Si vous utilisez la même adresse e-mail, le même numéro de téléphone ou la même carte de paiement dans deux profils, ou si vous vous connectez au même compte dans les deux, le site peut les relier.
- **Ils n’effacent pas le passé.** Ce qu’un site sait déjà de vous reste chez ce site.
- **Ils ne bloquent ni la publicité ni les traqueurs.** Un profil tient ses traqueurs à l’écart de vos autres profils. Pour bloquer, ajoutez un bloqueur de contenu à ce profil, sous forme d’extension.
- **Ils ne servent pas à contourner les règles.** Si un site autorise un seul compte par personne, cela vaut toujours pour vous. Les profils sont faits pour les comptes auxquels vous avez droit.

Méfiez-vous de tout produit qui promet que vous serez « 100 % indétectable » ou « totalement anonyme ». Personne ne peut honnêtement le promettre.

## De petites habitudes plus utiles que les réglages

Vous n’avez pas à modifier un seul réglage d’empreinte pour en profiter. La plupart des gens ne le font jamais. Ces habitudes comptent davantage :

1. **Décidez de ce qui va ensemble**, et donnez un profil à chaque groupe. Deux ou trois suffisent à la plupart des gens.
2. **Restez dans le bon profil.** Ouvrez vos e-mails personnels dans le profil personnel, à chaque fois. Une seule connexion au mauvais endroit relie de nouveau deux groupes.
3. **N’installez que les extensions nécessaires** dans chaque profil. Une extension peut souvent lire les pages que vous visitez.
4. **Laissez l’empreinte générée telle quelle.** Les valeurs ont été choisies pour aller ensemble ; en changer une à la main peut créer des contradictions.
5. **Utilisez des mots de passe solides et la connexion en deux étapes.** Ils protègent vos comptes bien mieux que n’importe quelle empreinte.

Si vous voulez voir votre propre empreinte, la page gratuite « Cover Your Tracks » de l’Electronic Frontier Foundation montre ce que révèle votre navigateur de tous les jours.

## Quand vous n’en avez pas besoin

Si vous n’avez qu’un seul groupe de comptes et souhaitez simplement moins de publicités qui vous suivent, un bon bloqueur de contenu et la protection contre le pistage de votre navigateur sont un meilleur premier pas. Si vous voulez seulement deux connexions côte à côte, les profils gratuits de votre navigateur actuel suffisent peut-être. Notre comparaison entre [profils de navigateur, profils Chrome et conteneurs Firefox](/fr/blog/profiles-vs-chrome-profiles-vs-firefox-containers) montre ce que chacun sépare vraiment.

Une identité d’appareil distincte vaut la peine quand vos comptes relèvent de différentes parties de votre vie, ou de différentes personnes, et que vous voulez que cela reste ainsi.

## Pour commencer

PassKeel est gratuit pour 5 profils, avec les proxys et les extensions. Installez-le depuis le Microsoft Store via la [page de téléchargement](/fr/download), choisissez **New browser profile**, donnez-lui un nom et ouvrez-le. Il n’y a rien à configurer pour l’empreinte.

Si vous êtes curieux, ouvrez l’éditeur du profil et choisissez **Fingerprint**. La ligne du haut décrit l’appareil que ce profil montre aux sites. La signification de chaque valeur se trouve dans les [paramètres d’empreinte](/fr/docs/profiles/fingerprint), et [Votre premier profil](/fr/docs/getting-started/first-profile) vous guide pour le reste.
