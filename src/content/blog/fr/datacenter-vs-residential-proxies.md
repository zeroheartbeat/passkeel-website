---
title: "Proxys datacenter ou résidentiels ? Comment les sites voient votre adresse IP"
description: "Types de proxys : comment les sites et les protections anti-bots jugent une adresse IP, et comment choisir un proxy pour gérer plusieurs comptes en règle."
date: 2026-12-01
tags: ['proxys', 'explications']
---

Demandez à quelqu’un qui gère plusieurs comptes quel proxy acheter, et vous obtiendrez des réponses aussi assurées que contradictoires. « Les proxys datacenter ne servent à rien. » « Seul le résidentiel fonctionne. » « Le mobile est indétectable. » La plupart de ces affirmations sont au mieux à moitié vraies. Cet article expose ce qu’un site peut réellement déduire d’une adresse IP, en quoi diffèrent les types de proxys courants, et comment en choisir un pour un usage légitime.

D’abord, une précision sur le périmètre. PassKeel ne vend pas de proxys, et rien ici n’est un conseil pour contourner les règles d’un site. Si un site a banni un compte ou interdit les comptes multiples, un meilleur proxy n’y change rien ; notre [politique d’utilisation acceptable](/aup) est claire à ce sujet. Il s’agit de donner à chaque compte que vous êtes en droit de gérer une connexion réseau qui lui correspond.

## Ce qu’un site apprend de votre adresse IP

Une adresse IP en dit plus long que la plupart des gens ne l’imaginent. Un site, ou le service anti-bots placé devant lui, peut consulter :

- **La localisation.** Le pays, la région et souvent la ville, d’après des bases de géolocalisation commerciales et gratuites. La précision varie : le pays est généralement juste, la ville souvent non, surtout sur les réseaux mobiles.
- **Le propriétaire du réseau.** Chaque adresse appartient à un réseau (un *système autonome*) exploité par une organisation : un fournisseur d’accès grand public, un opérateur mobile, une université, une entreprise de cloud ou d’hébergement. Les registres publics permettent de le vérifier facilement.
- **Le type de réseau.** À partir du propriétaire, un site peut savoir si une adresse correspond à une connexion grand public ou se trouve dans un datacenter. Certains fournisseurs publient la liste de leurs plages d’adresses cloud, ce qui simplifie encore les choses.
- **La réputation.** Les services anti-bots voient le trafic de nombreux sites. Une adresse qui a récemment envoyé du spam, cumulé les échecs de connexion ou servi au scraping ailleurs peut traîner cet historique avec elle.
- **Le partage.** Combien de comptes ou de sessions un site a vus depuis la même adresse, et à quand cela remonte.

Aucun de ces critères ne décide seul. Les sites les pondèrent avec tout ce qu’ils voient par ailleurs : l’empreinte du navigateur, les cookies, le comportement, l’historique du compte. Mais ils expliquent pourquoi un même profil de navigateur peut être bien accueilli via un proxy et soumis à des vérifications via un autre.

## Les types de proxys courants

**Les proxys datacenter** tournent sur des serveurs hébergés dans des centres de données. Ils sont rapides, stables et bon marché, et de nombreuses adresses peuvent partager un même serveur. Leur propriétaire réseau est un hébergeur, ce qui se voit facilement. Beaucoup de trafic légitime provient de datacenters (VPN d’entreprise, applications cloud, supervision) : une adresse datacenter n’est donc pas suspecte en soi, mais les sites grand public savent que leurs utilisateurs ordinaires naviguent rarement depuis l’une d’elles. Attendez-vous à davantage de vérifications sur les pages d’inscription, de connexion et de paiement.

**Les proxys ISP (résidentiels statiques)** sont des adresses enregistrées auprès de fournisseurs d’accès grand public mais hébergées sur des serveurs. Ils ont l’air résidentiels lors d’une consultation de registre et se comportent comme des proxys datacenter : rapides, stables et toujours la même adresse. Cette stabilité convient aux comptes de longue durée.

**Les proxys résidentiels** font passer votre trafic par de vraies connexions domestiques, généralement celles de personnes ayant installé une application qui partage leur bande passante. Leurs adresses ressemblent à celles de foyers ordinaires, parce que c’en sont. Ils sont plus lents et moins stables, et les pools tournent souvent. Demandez au fournisseur d’où provient la bande passante et si les personnes qui la fournissent ont donné leur consentement ; les fournisseurs sérieux vous répondront.

**Les proxys mobiles** utilisent les réseaux des opérateurs mobiles. Les opérateurs placent de nombreux clients derrière un petit nombre d’adresses partagées (carrier-grade NAT) : les sites ont donc l’habitude de voir beaucoup de personnes différentes sur une même adresse mobile et ont tendance à les traiter avec précaution. Ce sont aussi les plus chers et les moins prévisibles en matière de localisation.

## Sticky ou rotatif

Indépendamment du type, un proxy peut être **statique** (toujours la même adresse), **sticky** (la même adresse pendant une session de quelques minutes ou heures) ou **rotatif** (une nouvelle adresse à chaque requête ou connexion).

La rotation convient aux tâches où chaque requête est indépendante, comme le relevé de prix publics. Elle est mal adaptée aux comptes connectés. Le compte d’une vraie personne n’apparaît pas depuis une nouvelle ville toutes les quelques minutes, et un cookie de session qui saute d’un réseau à l’autre est précisément ce que les protections de connexion sont conçues pour repérer. Pour des comptes, préférez des proxys statiques ou sticky à sessions longues, et gardez chaque compte sur son proxy.

## Accorder le reste du profil

Une adresse IP n’est que la moitié de l’endroit où un profil semble se trouver ; le fuseau horaire, les langues et la position du navigateur en sont l’autre moitié. Une adresse résidentielle allemande avec un navigateur réglé sur l’heure du Pacifique américain est moins cohérente qu’une adresse datacenter dont tout le reste concorde. PassKeel vérifie la localisation de sortie de chaque proxy et règle en conséquence le fuseau horaire, les langues, la géolocalisation et WebRTC du profil. Nous détaillons ce point dans [accorder un profil à son proxy](/blog/matching-profile-to-proxy).

PassKeel veille aussi à ce qu’un profil ne fuie jamais en contournant son proxy : quand un proxy est défini, il n’y a pas de repli sur une connexion directe, les noms d’hôte sont résolus via le proxy, et le trafic UDP qui ne peut pas passer par le proxy est bloqué.

## Choisir, en pratique

Il n’existe pas de meilleur type unique. Une façon raisonnable de choisir :

- **Des comptes connectés que vous gardez des mois** (boutiques, comptes sociaux et publicitaires gérés pour des clients) : un proxy ISP statique ou résidentiel à session longue par compte, dans le pays auquel appartient le compte.
- **La QA et la vérification de l’apparence d’un site depuis une région** : les proxys datacenter suffisent souvent et coûtent bien moins cher. Si un site les traite différemment, c’est de toute façon utile à savoir pour votre test.
- **La collecte de données publiques, sans connexion, autorisée par le site** : proxys datacenter ou rotatifs, à un rythme raisonnable, dans le respect des conditions du site et de son fichier `robots.txt`.
- **Les services pensés pour le mobile** : un proxy mobile est sans doute le choix le plus naturel, à un certain prix.

Quel que soit votre choix :

1. **Un compte, une adresse.** Plusieurs comptes derrière une même adresse paraissent liés, aussi différents que soient leurs profils.
2. **Vérifiez avant d’attribuer.** Ajoutez le proxy dans PassKeel et regardez son pays de sortie, sa ville et son opérateur réseau. L’étiquette donnée par votre fournisseur ne correspond pas toujours à l’endroit où il sort.
3. **Surveillez la vitesse et les échecs.** Un proxy souvent lent ou qui coupe les connexions donne à un profil une image peu fiable et vous fait perdre du temps. PassKeel affiche le temps de réponse de chaque proxy et la raison de l’échec d’une vérification.
4. **Achetez auprès de fournisseurs qui obtiennent leurs adresses de manière éthique** et peuvent vous expliquer comment.

## Ce qu’un proxy ne peut pas corriger

Un bon proxy supprime un type de lien entre comptes. Il ne change pas la façon dont les comptes sont utilisés. De nombreux comptes qui font la même chose au même moment, des comptes qui partagent des moyens de paiement ou des coordonnées, ou un comportement contraire aux règles d’un site seront repérés, quel que soit le réseau d’où ils viennent, et c’est normal.

Le rôle de PassKeel est de garder des comptes distincts réellement séparés : chacun avec son appareil, son stockage et son réseau, de façon cohérente. L’usage que vous en faites vous appartient, dans le respect des règles de chaque site et [des nôtres](/aup).

Le volet pratique se trouve dans la documentation : [ajouter des proxys](/docs/proxies/add), [choisir un proxy](/docs/proxies/choosing) et [problèmes de proxy](/docs/proxies/troubleshooting).
