---
title: 'Études de marché et de prix dans plusieurs régions, sans mélanger les cookies'
description: 'Comment les équipes études et pricing voient un site comme les acheteurs de chaque pays : un profil propre par marché, avec un proxy assorti.'
date: 2026-12-23
tags: ['proxies', 'guides']
---

Demandez à deux collègues de vérifier le prix d'un concurrent pour le même produit, et vous pouvez obtenir deux réponses différentes. L'un a ouvert la page depuis le bureau, l'autre depuis un portable qui a visité le site allemand de la boutique la semaine dernière et en garde les cookies. La boutique a retenu le choix du pays, la devise et peut-être un groupe de test, et leur a montré à chacun autre chose. Aucun des deux n'a vu ce que voit un acheteur qui découvre le site depuis la France.

Cet article s'adresse aux chargés d'études, analystes pricing, chefs de produit et équipes e-commerce qui comparent offres, prix et pages d'un pays à l'autre. Il montre comment créer un profil PassKeel par marché, pour que chaque vue reste propre et reproductible, et rappelle les règles qui gardent ce type d'étude loyal.

## Pourquoi votre propre navigateur donne la mauvaise réponse

Beaucoup de sites changent ce qu'ils affichent selon le visiteur qu'ils croient avoir en face. Les critères habituels sont :

- **D'où vient la connexion.** L'adresse IP détermine le pays, et souvent la devise, la langue et les options de livraison.
- **Ce que le navigateur dit de lui-même.** Le fuseau horaire, les langues et la position sont comparés à l'adresse IP. Un navigateur qui annonce « heure de Londres, anglais d'abord » depuis une IP française obtient des résultats mitigés.
- **Ce que le site retient.** Les cookies gardent un pays choisi une fois, un panier, des articles consultés, un choix de consentement et parfois la version d'une page qui vous a été attribuée.

Votre navigateur de tous les jours garde tout cela pour chaque site visité. Effacer les cookies à la main avant chaque vérification est lent, facile à oublier, et vous déconnecte des outils dans lesquels vous travaillez vraiment. Des profils séparés règlent cela plus proprement.

## Un profil par marché

Un profil PassKeel est un navigateur à part, avec ses propres cookies, son historique et son [empreinte](/fr/blog/browser-fingerprint-in-plain-words). Rien de ce qui est enregistré dans le profil « France » n'atteint le profil « Allemagne », et aucun des deux ne touche votre propre navigateur.

Donnez à chaque profil un proxy dans son marché, et PassKeel règle le fuseau horaire, les langues, la locale du navigateur et la géolocalisation du profil **d'après l'emplacement du proxy**. Un profil avec un proxy français annonce l'heure de Paris et le français d'abord. [Accorder un profil à son proxy](/fr/blog/matching-profile-to-proxy) explique pourquoi c'est important.

PassKeel ne vend pas de proxys ; apportez-les depuis le fournisseur de votre choix. Le type de proxy adapté aux études est traité dans [Proxys datacenter ou résidentiels ?](/fr/blog/datacenter-vs-residential-proxies)

## Mettre en place un espace d'étude

Une organisation qui convient à la plupart des équipes :

1. **Ajoutez les proxys.** Sur l'écran **Proxies**, choisissez **Add proxy > One proxy…** ou **Paste a list…**, et nommez-les de façon lisible par tous, par exemple `Research – FR 1`. Laissez **Check it after adding** coché.
2. **Vérifiez où ils sortent.** La vérification indique **IP address**, **Location** et **Network**. Si un proxy n'arrive pas dans le pays voulu, corrigez-le avant d'y bâtir des profils.
3. **Créez un profil par marché**, par exemple « Prix – France », « Prix – Allemagne » et « Prix – Espagne », et choisissez le proxy correspondant dans le champ **Proxy**.
4. **Rangez-les dans un groupe** tel que « Étude de prix », et ajoutez des tags pour le pays ou la catégorie suivie (`fr`, `de`, `electronique`). La couleur du groupe teinte aussi la fenêtre de navigateur de chaque profil, ce qui aide quand plusieurs sont ouverts.
5. **Listez les pages que vous vérifiez.** Dans l'onglet **General**, sous **When it opens**, choisissez **Open start pages** et saisissez les pages produit ou catégorie, une par ligne. Chaque ouverture commence alors sur les mêmes pages, et la vérification de cette semaine reste comparable à celle de la semaine dernière.
6. **Enregistrez-en un comme modèle.** Choisissez **Save as template** sur un profil qui vous convient, puis créez les autres marchés avec **New browser profile ▾ > From template…**. Chaque nouveau profil garde les pages de démarrage, le groupe, les tags et les réglages, et reçoit **sa propre empreinte**. Choisissez ensuite le proxy propre à chaque marché.

À sa première ouverture, un nouveau profil affiche le test d'empreinte PassKeel : vous confirmez son appareil, sa position, son fuseau horaire et ses langues avant de regarder la moindre boutique.

## Garder chaque vue propre

Il existe deux sortes d'études, et elles demandent des habitudes différentes.

**« Que voit un client qui revient ? »** Gardez le profil et ses cookies. Le site retient le consentement et le pays, comme le navigateur d'un vrai habitué, et vos vérifications restent cohérentes de semaine en semaine.

**« Que voit un nouveau visiteur ? »** Utilisez un profil sans historique. **Clone**, dans le menu de la ligne d'un profil, crée une copie avec les mêmes réglages, notes, tags, groupe, proxy et pages de démarrage, mais **sans cookies, historique ni identifiants enregistrés**. Clonez votre profil de marché, servez-vous de la copie pour la vérification, puis mettez-la à la corbeille. Votre profil principal reste intact.

S'il faut montrer à un collègue l'état exact d'un profil, l'onglet **Cookies** permet de les enregistrer avec **Export** en JSON ou en cookies.txt Netscape. Gardez ce fichier pour vous : les cookies d'un site connecté valent une connexion.

## Comparer les marchés côte à côte

En regardant trois pays l'un après l'autre, on manque facilement les petites différences. Deux outils aident :

- **Arrange windows…** (sélectionnez les profils, puis le menu groupé **⋯**) dispose leurs fenêtres en grille sur un écran, pour que les pages française, allemande et espagnole soient côte à côte.
- **Mirror actions across windows…** reproduit dans les autres fenêtres ce que vous faites dans une fenêtre principale : défilement, clics et, avec **Go to the same pages as the main window** activé, la navigation. Faites défiler une fois jusqu'à la section livraison, et les trois fenêtres suivent. Cela marche le mieux quand les sites régionaux ont la même mise en page. Voir le [synchroniseur de fenêtres](/fr/docs/automation/synchronizer).

## Notez ce que vous avez vu, et quand

Les prix changent d'heure en heure, et une capture sans date ne vaut pas grand-chose. Quelques habitudes simples :

- Nommez chaque capture avec le marché, la date et l'heure à laquelle vous l'avez prise.
- Utilisez les notes de chaque profil pour ce qui explique sa vue, par exemple « Déconnecté, consentement : tout refuser ».
- **⋯ > Export the list as CSV** fournit les noms, groupes, tags, proxys et notes de tous les profils : une trace pratique de la façon dont une étude a été montée. Il ne contient ni cookies ni mots de passe.

## Procéder loyalement

Regarder des pages publiques comme le ferait un acheteur d'un autre pays est une étude ordinaire. Quelques règles la gardent ainsi :

- **Respectez les conditions de chaque site.** Si un site interdit l'accès automatisé ou certains usages de ses données, respectez-le. Une étude qui enfreint les conditions d'un site ne devient pas acceptable parce qu'elle se fait depuis un profil propre.
- **Regarder, pas surcharger.** Vérifier quelques dizaines de pages à la main, c'est naviguer normalement. Des milliers de requêtes par minute pèsent sur le site de quelqu'un d'autre. Si vous automatisez des vérifications via la [Local API](/fr/docs/local-api), gardez un rythme lent et limitez-vous aux pages que vous avez le droit de collecter.
- **Uniquement vos propres comptes.** Certains prix n'apparaissent qu'une fois connecté. Utilisez des comptes auxquels vous avez droit, selon les règles du site ; jamais l'identifiant de quelqu'un d'autre, et ne créez pas de faux comptes pour voir les prix réservés aux membres.
- **Pas de faux achats ni de faux avis.** Mettre un article au panier pour voir les frais de livraison, c'est normal ; passer des commandes que vous annulerez, ou laisser des avis, ce n'est pas de l'étude.
- **Utilisez des proxys que vous avez le droit d'utiliser**, chez des fournisseurs qui obtiennent le consentement des personnes dont ils font passer les connexions.

## Ce que PassKeel ne fait pas

- **Il ne montre pas « le » prix.** Les prix peuvent aussi dépendre de l'appareil, du stock, de l'heure et des expériences qu'un site mène. Un profil vous donne une vue réaliste depuis un marché, pas toutes les vues.
- **Ce n'est pas un VPN.** Seul le navigateur du profil passe par son proxy ; le reste de votre ordinateur se connecte comme d'habitude.
- **Les positions IP ne sont pas parfaites.** PassKeel cherche l'emplacement de chaque proxy dans une base de données sur votre ordinateur, et les adresses mobiles ou certaines adresses résidentielles sont parfois placées dans la mauvaise ville. Si un profil affiche un avertissement de position, utilisez **Match the proxy**, ou gardez volontairement une valeur avec **Keep** si vous en savez plus.
- **Il ne collecte ni n'analyse les prix à votre place.** Il vous donne des navigateurs propres et cohérents ; le tableur reste à vous.

## Pour commencer

1. Installez PassKeel depuis le Microsoft Store : [Télécharger](/fr/download).
2. Ajoutez un proxy dans un marché que vous suivez et vérifiez où il sort.
3. Créez un profil avec ce proxy, saisissez vos pages produit sous **Open start pages**, et ouvrez-le.
4. Enregistrez-le comme modèle, ajoutez le marché suivant, et comparez les deux côte à côte avec **Arrange windows…**.

Pour ce qui suit un proxy et le fonctionnement des avertissements de position, voir [Vérification des proxys et correspondance de position](/fr/docs/proxies/location). Les équipes publicité qui vérifient des pages d'atterrissage apprécieront aussi [PPC et ad ops](/fr/blog/ppc-checking-ads-from-a-clients-country).
