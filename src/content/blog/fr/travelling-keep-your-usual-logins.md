---
title: 'En voyage : garder vos connexions habituelles sans alerte de nouvel appareil chaque jour'
description: 'En déplacement avec un ordinateur portable ? Comment PassKeel garde vos profils comme le même appareil, ce que change un proxy dans votre pays et les limites.'
date: 2026-12-22
tags: ['guides', 'sync', 'multiple computers']
---

Vous atterrissez dans un autre pays, ouvrez votre portable à l'hôtel et vous connectez à votre messagerie. Une minute plus tard, votre téléphone vibre : « Nouvelle connexion à votre compte ». Le lendemain, c'est l'administration de votre boutique, puis l'outil de projet de votre client. Certains sites demandent une confirmation par e-mail, d'autres un code.

Ces vérifications existent pour de bonnes raisons, et il ne faut pas chercher à les désactiver. Mais beaucoup se déclenchent parce que, vu du site, *vous* ressemblez à un nouvel appareil dans un nouvel endroit. Cet article s'adresse aux particuliers qui voyagent avec un portable, pour le travail ou les loisirs, et veulent que leurs propres comptes continuent de les reconnaître. Il explique ce que les sites regardent en général, ce que PassKeel peut garder stable et ce qu'il ne peut pas faire.

## Pourquoi les sites croient voir un nouvel appareil

Les sites ne disent pas exactement comment ils décident, mais quelques signaux sont courants :

- **Les cookies.** Un site reconnaît votre navigateur grâce à un cookie. Pas de cookie, pas de mémoire : vous êtes un nouvel appareil.
- **Le navigateur et l'ordinateur.** Les sites peuvent lire beaucoup de choses sur le navigateur : sa version, l'écran, la carte graphique, les polices, le fuseau horaire et les langues. L'ensemble forme l'[empreinte du navigateur](/fr/blog/browser-fingerprint-in-plain-words).
- **L'adresse IP et sa localisation.** Le réseau d'un hôtel, d'un café ou d'un aéroport a une adresse IP dans une nouvelle ville ou un nouveau pays.

Quand les trois changent en même temps, un site a toutes les raisons de vous demander qui vous êtes. Quand un seul change, beaucoup de sites sont plus tranquilles.

## L'appareil : PassKeel le garde stable

Chaque profil PassKeel est un navigateur à part, avec ses propres cookies, identifiants enregistrés et sa propre empreinte. Cette empreinte reste la même à chaque ouverture. En voyage, le côté appareil est donc déjà réglé, tant que vous utilisez les mêmes profils qu'à la maison.

C'est vrai aussi si vous voyagez avec un autre ordinateur. Avec la synchronisation cloud (dans chaque formule à partir de Solo), vous vous connectez sur le portable de voyage et vos profils apparaissent dans la liste. Chacun se télécharge à sa première ouverture, avec ses cookies, identifiants enregistrés, onglets ouverts, empreinte et proxy. Un profil [garde son identité sur un autre ordinateur](/fr/docs/profiles/other-computers), y compris la carte graphique qu'il annonce. Si la carte graphique du portable de voyage vient d'un autre fabricant, PassKeel vous le signale, et les dessins sortent un peu différents, comme après une mise à jour de pilote.

Deux points à vérifier avec un autre portable :

- **L'écran.** Un profil garde sa taille d'écran. Si vous l'utilisez un moment sur le portable de voyage, choisissez **Fit this monitor** dans l'onglet **Fingerprint** du profil. Il adopte la taille et l'échelle de cet écran et ne change rien d'autre.
- **Les profils encore ouverts à la maison.** Un profil synchronisé n'est ouvert que sur un ordinateur à la fois. Si vous l'avez laissé ouvert sur votre ordinateur de bureau, PassKeel l'indique et propose **Ask to close it there**. Vos propres ordinateurs le transmettent en une minute environ, avec tout ce que vous y avez fait. Le [guide du transfert](/fr/docs/sync/hand-over) couvre le cas d'un ordinateur de bureau éteint.

Avant de partir, fermez vos profils à la maison et vérifiez que ceux dont vous aurez besoin affichent **Synced** dans la colonne **Status**. Les profils réglés sur **Only on this computer** restent où ils sont.

## La localisation : à vous de choisir

C'est là que le voyage change les choses. Votre portable se connecte désormais depuis le réseau d'un hôtel, et la localisation de cette adresse IP est l'endroit où vous vous trouvez.

Ce que PassKeel fait de la localisation dépend de la présence d'un proxy dans le profil.

### Sans proxy

Un profil sans proxy utilise le fuseau horaire, les langues et la position de cet ordinateur. Si Windows passe votre horloge à l'heure locale, l'horloge du profil suit, et les sites voient votre localisation réelle et actuelle. C'est honnête et souvent le choix le plus simple : le site voit le même appareil et les mêmes cookies, simplement depuis un nouvel endroit. Beaucoup de sites vous le demandent une fois, puis s'en souviennent.

Si un site propose un réglage de voyage, par exemple un avis de voyage auprès de votre banque, utilisez-le. Il informe le site mieux que tout ce que vous pourriez faire de votre côté.

### Avec un proxy dans votre pays

Certaines personnes préfèrent que leurs comptes de tous les jours continuent de voir un lieu familier pendant leur absence, par exemple pour un profil qu'elles utilisent toujours depuis chez elles. Un proxy le permet : le site voit l'adresse IP du proxy, pas celle de l'hôtel.

Avec un proxy, PassKeel règle le fuseau horaire, les langues et la localisation du profil **d'après la localisation du proxy**, pas d'après votre portable. Quand vous changez de fuseau horaire, un profil avec un proxy dans votre pays garde l'heure et les langues de chez vous, et sa localisation reste près de la ville du proxy. Vous n'avez rien à changer en voyage. Un effet à garder en tête : les applications web de ce profil affichent l'heure de chez vous, et un agenda peut donc montrer vos rendez-vous dans votre fuseau habituel.

Quelques conseils si vous choisissez cette voie :

- **Choisissez une adresse stable.** Pour des comptes connectés, un proxy statique ou « sticky » convient mieux qu'un proxy qui tourne, car le compte ne saute pas d'une adresse à l'autre. Voir [Choisir des proxys](/fr/docs/proxies/choosing).
- **Préparez tout avant de partir.** Ajoutez le proxy, attribuez-le au profil et ouvrez le profil une fois à la maison, pour qu'il l'utilise déjà avant le voyage.
- **Surveillez les avertissements de localisation.** Si le fuseau horaire ou la langue d'un profil ne correspond plus à son proxy, sa ligne affiche un triangle d'avertissement et l'éditeur propose **Match the proxy** ou **Keep** pour la valeur actuelle. [Correspondance de localisation](/fr/docs/proxies/location) explique chaque avertissement.
- **Le Wi-Fi d'hôtel peut être lent.** Si la dernière vérification réussie d'un proxy date de plus de cinq minutes, PassKeel le vérifie à nouveau avant d'ouvrir le profil, et ne l'ouvre pas si la vérification échoue. Sur un Wi-Fi avec page de connexion, connectez-vous d'abord au réseau, puis ouvrez vos profils.

Si vous utilisez une extension VPN dans un profil au lieu d'un proxy, activez **Match time zone, language and location to the IP address** dans l'onglet **Proxy** du profil. PassKeel vérifie alors l'adresse IP que les sites voient depuis le profil et y aligne le fuseau horaire, les langues et la localisation.

### Respectez les règles de chaque site

Un proxy sert à garder vos propres comptes cohérents, pas à contourner les règles d'un service. Certains services ne peuvent vous servir que dans certains pays, et d'autres, comme les banques ou les services publics, vous demandent de signaler vos voyages. Si les conditions d'un site disent d'où vous pouvez l'utiliser, respectez-les, et servez-vous de ses propres réglages de voyage quand il en a. Notre [politique d'utilisation acceptable](/fr/aup) exclut l'usage de PassKeel pour contourner les restrictions d'un site.

## Longs vols et connexions intermittentes

PassKeel fonctionne hors ligne avec les profils déjà présents sur votre portable, tant qu'il a joint son service dans les 72 dernières heures. Il vous prévient pendant les 24 dernières heures de ce délai. Après 72 heures sans connexion, il n'ouvre ni ne crée plus de profils jusqu'à votre retour en ligne ; rien n'est supprimé. Pour une semaine dans un chalet sans réseau, ouvrez PassKeel une fois en ligne en chemin.

Si PassKeel ne peut pas joindre le serveur de synchronisation à l'ouverture d'un profil synchronisé, il le dit et propose **Open offline**. Ne le faites que si aucun autre ordinateur n'utilise le profil, sinon vous aurez plus tard deux versions entre lesquelles choisir.

## Protégez le portable lui-même

En voyage, un portable se perd plus facilement. Dix minutes avant de partir :

- **Verrouillez les profils importants** avec votre code PIN : banque, paiements, comptes clients. Un profil verrouillé par PIN a ses cookies et identifiants enregistrés chiffrés. Voir [Profils verrouillés par PIN et masqués](/fr/docs/profiles/protection).
- **Activez la connexion en deux étapes** pour votre compte PassKeel et gardez les codes de récupération dans votre gestionnaire de mots de passe, pas seulement sur le portable.
- **Sachez où déconnecter.** Si le portable disparaît, **Account > Computers** sur n'importe quel autre ordinateur vous permet de choisir **Sign out** pour lui. Notre article sur un [portable perdu ou remplacé](/fr/blog/lost-or-replaced-laptop) détaille la première heure.

## Ce que PassKeel ne peut pas faire

PassKeel n'est pas un VPN. Il fait passer le trafic d'un profil par le proxy que vous indiquez, mais ne protège pas le reste du trafic de votre portable sur un Wi-Fi public. Il ne peut pas promettre qu'un site ne vous demandera pas de confirmer une connexion : ce sont les sites qui décident, et certains vérifient chaque nouveau lieu, aussi stable que paraisse l'appareil. Et il ne peut pas empêcher les alertes des comptes que vous utilisez en dehors de PassKeel. Ce qu'il peut faire : empêcher que *votre appareil* paraisse nouveau chaque jour.

## Pour commencer

Installez PassKeel depuis le Microsoft Store via la [page de téléchargement](/fr/download), créez un profil pour les comptes que vous utilisez le plus et connectez-vous-y une fois à la maison. Si vous voyagez avec un second portable, la [page des tarifs](/fr/pricing) indique quelles formules incluent la synchronisation cloud. Pour comprendre comment un profil suit son proxy, lisez [Faire correspondre un profil à son proxy](/fr/blog/matching-profile-to-proxy).
