---
title: "Accorder un profil à son proxy"
description: "Pourquoi fuseau horaire, langue et localisation doivent concorder avec l’adresse IP, comment PassKeel lit la sortie d’un proxy, et que faire en cas d’écart."
date: 2026-11-14
tags: ['proxys', 'guides']
---

Un profil de navigateur raconte à un site deux histoires sur l’endroit où il se trouve. La première vient du réseau : l’adresse IP d’où arrive la requête, et ce que les bases de données publiques disent du pays et de la ville de cette adresse. La seconde vient du navigateur : le fuseau horaire derrière chaque horloge et chaque date de la page, les langues de l’en-tête `Accept-Language`, les paramètres régionaux et, si vous l’autorisez, la position fournie par l’API de géolocalisation.

Sur un vrai ordinateur, les deux histoires concordent presque toujours. Quelqu’un qui navigue depuis une connexion domestique à Paris a le fuseau horaire de Paris et sans doute le français en tête de ses langues. Quand l’adresse IP d’un profil dit Paris et que son horloge dit Chicago, l’incohérence saute aux yeux, et c’est l’une des raisons les plus courantes pour lesquelles un profil soigneusement préparé paraît malgré tout étrange.

Cet article explique comment PassKeel garde les deux histoires en accord, et ce que vous pouvez faire quand elles divergent.

## Où le proxy sort réellement

La première question est simple à poser, et étonnamment facile à mal trancher : où ce proxy sort-il réellement ?

Le nom d’hôte d’un proxy en dit peu. La passerelle d’un fournisseur à Amsterdam peut vous attribuer une sortie à Francfort. Un pool résidentiel « US » peut sortir dans n’importe quel État, et certains changent beaucoup. PassKeel ne se fie donc pas à l’étiquette. Lorsque vous ajoutez ou modifiez un proxy, il le **vérifie** : il se connecte à travers lui, demande à un service public de quelle adresse IP provient la requête, puis recherche cette adresse dans une base de géolocalisation pour obtenir le pays, la région, la ville et le fuseau horaire.

La base de géolocalisation (les bases gratuites City et réseau de DB-IP, environ 140 Mo, mises à jour chaque mois) est téléchargée une seule fois et conservée sur votre ordinateur : la recherche elle-même n’envoie donc les adresses de vos proxys à personne. La page **Proxies** affiche pour chaque proxy l’adresse IP de sortie, la localisation, l’opérateur réseau et la vitesse, ainsi que la date de la dernière vérification ; **Check** lance une nouvelle vérification à tout moment, et PassKeel revérifie avant d’ouvrir un profil si la dernière vérification date de plus de cinq minutes.

## Ce qui suit le proxy

Une fois la localisation de sortie d’un proxy connue, un profil qui l’utilise reprend ses paramètres de localisation de cet endroit :

- **Fuseau horaire** : celui de la région, pour que `Date`, `Intl` et chaque horloge de la page concordent avec l’adresse IP.
- **Langues** : la langue du pays en premier dans `Accept-Language` et `navigator.languages`.
- **Paramètres régionaux du navigateur** : la première langue, si Chrome la prend en charge.
- **Géolocalisation** : un point situé à environ 5 km de la ville du proxy, fourni uniquement aux sites que vous autorisez, comme dans Chrome.
- **WebRTC** : limité au proxy, pour que le code des appels vidéo ne puisse pas révéler vos propres adresses.
- **DNS-over-HTTPS** : un fournisseur courant dans ce pays, utilisé à travers le proxy.

Cela se produit quand vous créez un profil, quand vous lui attribuez ou changez son proxy, et quand l’adresse d’un proxy change et que la nouvelle vérification trouve une localisation. Le navigateur lit ses paramètres au démarrage : une modification s’applique donc à la prochaine ouverture. Les valeurs que vous avez définies à la main ne sont jamais écrasées.

Sans proxy, ou tant qu’aucune localisation n’est connue, le profil utilise le fuseau horaire, les langues et la position de votre propre ordinateur. C’est cohérent aussi : c’est tout simplement votre vraie localisation.

## Quand les histoires divergent

Il arrive que les deux s’écartent. L’éditeur affiche alors un **avertissement de localisation** qui indique ce qui ne concorde pas, par exemple un fuseau horaire d’un autre pays que celui du proxy. Causes fréquentes :

- **Un proxy rotatif a changé de place.** Certains fournisseurs changent le pays de sortie d’une même adresse d’une session à l’autre. PassKeel ne réécrit pas un profil en silence parce que son proxy a bougé une fois : il vous avertit. Choisissez **Match the proxy** pour aligner le profil, ou optez pour un proxy qui reste au même endroit.
- **Vous avez modifié une valeur à la main.** Parfois volontairement ; voir plus bas.
- **Vous êtes passé à un proxy dans un autre pays** alors que le profil avait des valeurs définies à la main.

Certaines configurations changent l’adresse IP *à l’intérieur* du navigateur, par exemple une extension VPN, que la vérification du proxy ne peut pas voir. Pour ces profils, activez **Match time zone, language and location to the IP address** dans l’onglet Proxy de l’éditeur : PassKeel vérifie l’adresse que voient les sites depuis le profil en cours d’exécution et s’y conforme.

## Quand un écart est justifié

Une concordance parfaite ne reflète pas toujours la réalité. Une francophone qui vit en Allemagne a un fuseau horaire allemand et le français en tête de ses langues. Le portable d’un voyageur garde sa langue d’origine à l’étranger. Si vous connaissez la vraie personne derrière un compte, accordez le profil à *elle*, pas à un tableau de moyennes.

La règle générale :

- **Gardez le fuseau horaire aligné sur l’adresse IP.** Une horloge en désaccord avec la localisation réseau est l’incohérence la plus flagrante, et les vraies personnes en ont rarement une longtemps.
- **Adaptez les langues à la personne.** Les listes de langues sont personnelles : beaucoup de gens en ont deux ou trois, dans un ordre qui en dit long sur eux.
- **Conservez une valeur voulue.** Quand un écart est délibéré, choisissez **Keep** dans l’avertissement : la valeur est marquée « Kept on purpose » et l’avertissement disparaît.

## Un compte, un lieu

L’accord est automatique ; le choix du proxy, non. Quelques habitudes font la différence :

1. **Donnez à chaque compte son propre proxy**, dans le pays (et idéalement la région) auquel appartient le compte. Deux comptes derrière une même adresse IP paraissent liés, aussi différents que soient leurs appareils.
2. **Gardez le même proxy.** Un compte qui apparaît depuis un nouveau pays tous les deux ou trois jours est inhabituel. Les proxys sticky ou statiques conviennent mieux aux comptes de longue durée que des adresses qui changent à chaque requête.
3. **Choisissez le bon type de réseau.** De nombreux sites traitent les adresses de datacenter différemment des connexions domestiques et mobiles. Nous avons consacré un article à part aux [proxys datacenter et résidentiels](/blog/datacenter-vs-residential-proxies).
4. **Vérifiez avant de vous y fier.** Ajoutez le proxy, laissez PassKeel le vérifier et regardez la localisation de sortie avant de l’attribuer.

## Les proxys qui ne se connectent pas

Quand un proxy échoue à la vérification, PassKeel indique pourquoi : l’hôte n’a pas répondu, le port a refusé la connexion, l’identifiant a été rejeté, ou le proxy a répondu mais aucun trafic n’est revenu. À l’ouverture d’un profil dont le proxy échoue, PassKeel propose **Edit proxy** ou **Open anyway** ; quand un proxy est défini, le profil ne bascule jamais sur une connexion directe, et les pages ne se chargent tout simplement pas tant que le proxy ne fonctionne pas. C’est voulu : un profil qui utiliserait discrètement votre vraie adresse IP en cas de panne du proxy réduirait à néant tout ce qui précède.

## À vous de jouer

Ajoutez un proxy dans **Proxies > Add proxy** : collez-le sous n’importe quelle forme courante (`host:port:user:pass`, une URL, etc.) et PassKeel remplit les champs. Après la vérification, attribuez-le à un profil et ouvrez l’onglet Fingerprint de ce profil : la ligne de résumé se termine par « Time zone and language follow the proxy ».

Les détails se trouvent dans la documentation : [ajouter des proxys](/docs/proxies/add), [localisation issue du proxy](/docs/proxies/location), [choisir un proxy](/docs/proxies/choosing) et [problèmes de proxy](/docs/proxies/troubleshooting).
