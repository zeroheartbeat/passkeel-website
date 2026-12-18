---
title: 'Questions fréquentes'
nav: 'FAQ'
slug: faq
description: 'Des réponses courtes sur ce qu’est PassKeel, les empreintes, les proxys, Mails, Outreach, la synchronisation et le chiffrement, les notifications, les équipes, l’automatisation, les formules et les plateformes.'
keywords: 'faq questions mails outreach prospection e-mail à froid notifications dernière utilisation last used navigateur antidétection comptes multiples empreinte proxy synchronisation chiffrement mac linux prix gratuit automatisation importer faq questions antidetect browser multiple accounts fingerprint proxy sync encryption mac linux price free automation selenium puppeteer adspower multilogin gologin import'
---

## Généralités

### Qu’est-ce que PassKeel ?

Un espace de travail pour les personnes et les équipes qui gèrent de nombreux comptes, clients ou boutiques. Il réunit des profils de navigateur distincts, les e-mails de toutes vos activités ([Mails](/docs/mails)) et la prospection par e-mail ([Outreach](/docs/outreach)), avec une synchronisation chiffrée de bout en bout. Chaque profil de navigateur a ses propres cookies, son stockage, ses extensions, son proxy et son identité d’appareil (empreinte) : les comptes que vous y utilisez restent ainsi séparés. Voir [Bien démarrer](/docs/getting-started).

### À quoi sert-il ?

À gérer plusieurs comptes que vous avez le droit d’utiliser : agences qui gèrent les comptes de réseaux sociaux et publicitaires de leurs clients, équipes e-commerce avec plusieurs boutiques, tests QA depuis différentes localisations et différents appareils, ou séparation des identités professionnelle et personnelle. Il ne doit pas servir à la fraude, au spam, au contournement de bannissements ni à la violation des conditions des sites ; voir la [politique d’utilisation acceptable](/aup).

### Quel navigateur utilise-t-il ?

Chaque profil s’exécute dans Keel Engine, notre propre build de Chromium 160. Voir [Keel Browser](/docs/keel-browser#le-moteur-de-passkeel).

### Sur quels systèmes fonctionne-t-il ?

Windows 10 et 11, 64 bits. PassKeel s’installe depuis le Microsoft Store (ou avec winget ; voir [Installer PassKeel](/docs/getting-started/install)), qui le tient à jour. macOS et Linux sont prévus.

### Est-il gratuit ?

Oui, avec 5 profils, le navigateur anti-détection, les proxys, les extensions et Mails, et aucune limite quotidienne de lancement. Les formules payantes (Solo à 7 $, Pro à 19 $, Team à 49 $ et Scale à 129 $ par mois, environ 30 % de moins en facturation annuelle) ajoutent des profils, des membres et la synchronisation chiffrée, puis l’API locale (Solo), l’enregistreur, les planifications et Outreach (Pro) ; le paiement en ligne ouvre bientôt. Voir [Formules et limites](/docs/account/plans).

### Puis-je créer mon compte sur le site web ?

Non. Vous créez votre compte dans l’application PassKeel ; le site web ne propose ni connexion ni inscription. Vous pouvez d’abord acheter une formule sur la page [Tarifs](/pricing) : lors du paiement, saisissez l’adresse e-mail que vous utilisez (ou utiliserez) pour PassKeel. La formule suit cette adresse ; s’il n’existe pas encore de compte associé, créez-en un dans l’application avec la même adresse, et la formule s’applique dès que vous la confirmez. Voir [Créer votre compte](/docs/getting-started/account) et [Acheter une formule](/docs/account/plans#acheter-une-formule).

### Qu’est-ce qu’Outreach ?

La prospection par e-mail intégrée à PassKeel, dans les formules Pro, Team et Scale. Vous rédigez un seul e-mail ; PassKeel envoie une copie personnelle à chaque prospect depuis votre compte de messagerie sur votre propre domaine, à un rythme régulier pendant les heures de travail de chaque prospect, et s’arrête pour toute personne qui répond ou se désinscrit. Les réponses reviennent dans Outreach. Voir [Outreach](/docs/outreach).

### Où voir ce qui demande mon attention ?

Dans le centre de notifications, derrière la cloche de la barre supérieure : problèmes de synchronisation, profils de navigateur qui ne se sont pas ouverts, planifications échouées, comptes de messagerie qui demandent une connexion, changements de formule et de paiement, nouveaux membres de l’équipe et connexions depuis un nouvel ordinateur. Lu sur un ordinateur, lu sur tous. Voir [Le centre de notifications](/docs/account/notifications).

## Profils et empreintes

### Chaque profil reçoit-il une empreinte différente ?

Oui. Un nouveau profil reçoit un appareil complet et cohérent : version du navigateur, système d’exploitation, écran, carte graphique, polices, langues, fuseau horaire et le reste, choisis ensemble pour concorder. Vous pouvez modifier n’importe quel réglage. Voir [Réglages de l’empreinte](/docs/profiles/fingerprint).

### Un site peut-il savoir que j’utilise PassKeel ?

Les réglages sont appliqués dans le moteur du navigateur avant le chargement des pages, et non par une extension ou un script injecté, et `navigator.webdriver` reste à false même lorsque des outils d’automatisation sont connectés. Nous ne promettons pas qu’aucun site ne pourra jamais le savoir ; les sites combinent de nombreux signaux, dont votre comportement et la réputation de votre adresse IP. Gardez chaque profil cohérent et utilisez un proxy adapté.

### Puis-je ouvrir un profil sur un ordinateur doté d’une autre carte graphique ?

Oui. Un profil conserve sur n’importe quel ordinateur la carte graphique qu’il annonce. Voir [Utiliser un profil sur d’autres ordinateurs](/docs/profiles/other-computers).

### Puis-je importer des profils depuis une autre application ?

Oui, depuis un tableur de profils et de proxys, ainsi que des cookies dans les formats courants. Voir [Créer des profils](/docs/profiles/create) et [Cookies](/docs/profiles/cookies).

### Pourquoi un nouveau profil de navigateur ouvre-t-il la vérification d’empreinte ?

Pour que vous voyiez ce que voient les sites web (l’appareil, la localisation, le fuseau horaire et les langues que présente le profil) avant de vous connecter où que ce soit. Cela ne se produit qu’à la première ouverture d’un nouveau profil, et seulement si vous ne lui avez pas donné de pages de démarrage. Voir [Pages de démarrage](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Proxys

### Ai-je besoin d’un proxy ?

Pas pour utiliser PassKeel, mais sans proxy, tous les profils partagent l’adresse IP de votre ordinateur. Pour garder vos comptes séparés, donnez à chaque profil son propre proxy, dans la bonne localisation. Voir [Choisir ses proxys](/docs/proxies/choosing).

### Quels proxys fonctionnent ?

Les proxys HTTP, HTTPS et SOCKS5, avec ou sans identifiant. PassKeel ne vend pas de proxys. Voir [Ajouter des proxys](/docs/proxies/add).

### PassKeel accorde-t-il le fuseau horaire et la langue au proxy ?

Oui. Le fuseau horaire, les langues, la géolocalisation et WebRTC suivent la localisation de sortie du proxy, sauf si vous les réglez à la main. Voir [Localisation d’après le proxy](/docs/proxies/location).

## Synchronisation et sécurité

### La synchronisation est-elle chiffrée ?

Oui : chaque profil est chiffré sur votre ordinateur (AES-256-GCM) avant l’envoi. PassKeel conserve aussi une copie de récupération scellée de la clé de votre compte pour que vous puissiez réinitialiser un mot de passe oublié sans perdre vos profils, ce qui signifie que nous pourrions techniquement déchiffrer les profils synchronisés. Les profils réglés sur **Only on this computer** (« Uniquement sur cet ordinateur ») ne le quittent jamais. Voir [Comment c’est chiffré](/docs/sync/how-it-works#comment-cest-chiffré).

### Puis-je utiliser le même profil sur deux ordinateurs en même temps ?

Non : un profil synchronisé n’est ouvert que sur un ordinateur à la fois, et PassKeel se charge du passage de relais. Voir [Passage de relais](/docs/sync/hand-over).

### Où sont stockées mes données ?

Dans l’UE (Allemagne). Voir la [politique de confidentialité](/privacy).

### Et si j’oublie mon mot de passe ?

Réinitialisez-le par e-mail ; vos profils synchronisés sont conservés. Voir [Réinitialiser un mot de passe oublié](/docs/account/security#réinitialiser-un-mot-de-passe-oublié).

## Équipes

### Comment fonctionnent les équipes ?

Un espace de travail d’équipe a ses propres profils et ses membres, dotés de rôles (owner, admin, manager, member, viewer). Partagez des profils avec des droits, ou transférez-les. Voir [Espaces de travail et rôles](/docs/teams/workspaces).

### Une personne avec qui je partage un profil peut-elle copier ses cookies ?

Avec un peu d’effort, oui : elle a les données du profil sur son ordinateur lorsqu’elle l’ouvre. Ne partagez qu’avec des personnes de confiance. Voir [Droits](/docs/teams/sharing#droits).

## Automatisation

### Puis-je automatiser des profils ?

Oui, de trois façons : l’[enregistreur](/docs/automation) sans code, le [synchroniseur de fenêtres](/docs/automation/synchronizer), et l’[API locale](/docs/local-api) avec Puppeteer, Playwright ou Selenium.

### Les SDK sont-ils sur npm et PyPI ?

Pas encore. Voir [SDK](/docs/sdks) pour savoir comment les installer.

### PassKeel résout-il les CAPTCHA ?

Non.

## Aide

### Quelque chose ne fonctionne pas. Que dois-je vous envoyer ?

Un [paquet de diagnostic](/docs/troubleshooting/support-bundle). Commencez par la page [Dépannage](/docs/troubleshooting).
