---
title: 'Confidentialité et suppression de votre compte'
nav: 'Confidentialité et suppression'
slug: account/privacy
description: 'Le réglage des statistiques d’utilisation anonymes et comment le désactiver, ce que PassKeel enregistre pour la sécurité, et comment supprimer votre compte (avec un délai de grâce de 7 jours).'
keywords: 'confidentialité statistiques d’utilisation télémétrie désactiver supprimer le compte suppression effacer les données RGPD privacy usage statistics telemetry opt out PASSKEEL_NO_TELEMETRY delete account deletion erase data accountability records gdpr'
---

## Statistiques d’utilisation anonymes

Lorsque le service d’arrière-plan de PassKeel démarre, il envoie un unique événement anonyme de « lancement », pour que nous sachions combien d’installations sont utilisées et dans quelles versions. Selon les termes de l’application : « When PassKeel starts, it sends only a random install ID, the app version and the Windows version. Never your profiles, sites, proxies, account or anything you type. » (au démarrage, PassKeel n’envoie qu’un identifiant d’installation aléatoire, la version de l’application et la version de Windows ; jamais vos profils, vos sites, vos proxys, votre compte ni rien de ce que vous tapez).

L’événement contient aussi un identifiant aléatoire propre à ce démarrage, l’heure, et indique si PassKeel s’exécute dans un système de test automatisé. Tous les détails : [Télémétrie](/telemetry).

### Le désactiver

**Settings > Privacy > Send anonymous usage statistics** (envoyer des statistiques d’utilisation anonymes) : désactivez l’interrupteur. Il est activé par défaut, et PassKeel vous en informe une fois, par un bandeau, la première fois.

Le désactiver arrête immédiatement l’envoi et supprime tout événement en attente d’envoi.

Pour les installations gérées, définissez la variable d’environnement `PASSKEEL_NO_TELEMETRY=1`. L’interrupteur affiche alors « Turned off on this computer (PASSKEEL_NO_TELEMETRY=1) » (désactivé sur cet ordinateur) et ne peut pas être activé.

![La section Privacy des réglages, avec l’interrupteur des statistiques d’utilisation anonymes et ce qui est collecté ou non.](../../../../assets/shots/app/settings-privacy.webp)

## Ce que PassKeel enregistre pour la sécurité

Indépendamment des statistiques d’utilisation, et parce que c’est nécessaire au fonctionnement du service, les serveurs de PassKeel enregistrent « which computer and network address use your account, and when profiles open. Never your browsing or what's in your profiles. » (quel ordinateur et quelle adresse réseau utilisent votre compte, et quand les profils s’ouvrent ; jamais votre navigation ni le contenu de vos profils). Pour les ouvertures de profils, cela comprend le type, l’adresse et le port du proxy (jamais son nom d’utilisateur ni son mot de passe). Cela s’applique à tous les profils, y compris ceux conservés sur un seul ordinateur.

Ces enregistrements servent à la sécurité et à la prévention des abus du service, et sont conservés 12 mois. La [politique de confidentialité](/privacy) les explique en détail.

Les rapports de plantage restent sur votre ordinateur : « Kept on this computer; PassKeel never uploads them. » (conservés sur cet ordinateur ; PassKeel ne les envoie jamais). Ils ne figurent dans un paquet de diagnostic que sous forme de noms et de tailles.

## Supprimer votre compte

**Account > Delete account…** (supprimer le compte) :

> Permanently deletes your PassKeel account, its encryption keys and every profile stored in the cloud, 7 days after you confirm. Profiles on this computer are kept but stop syncing. Until then you can cancel here.

(Supprime définitivement votre compte PassKeel, ses clés de chiffrement et chaque profil stocké dans le cloud, 7 jours après votre confirmation. Les profils présents sur cet ordinateur sont conservés mais cessent de se synchroniser. D’ici là, vous pouvez annuler ici.)

1. Saisissez votre mot de passe, et un code de connexion en deux étapes si celle-ci est activée.
2. Tapez **DELETE** pour confirmer.
3. Confirmez : « Your other computers are signed out now, and in 7 days your account and all cloud profiles are erased for good. » (vos autres ordinateurs sont déconnectés maintenant, et dans 7 jours votre compte et tous les profils cloud seront définitivement effacés).

Pendant les 7 jours, PassKeel affiche « This account will be deleted on *date*, with every synced profile. Syncing is paused. » (ce compte sera supprimé le *date*, avec chaque profil synchronisé ; la synchronisation est suspendue). **Keep my account** (conserver mon compte) annule la suppression. Nous vous envoyons aussi un e-mail.

Au bout de 7 jours, votre compte, ses clés, les espaces de travail dont vous êtes propriétaire, chaque profil et chaque version dans le cloud, vos ordinateurs, vos sessions et le journal d’audit d’équipe sont effacés. L’adresse peut être réutilisée pour un nouveau compte.

**Ce qui subsiste après la suppression :** les factures (une fois les formules payantes disponibles), et les enregistrements de sécurité décrits plus haut jusqu’à la fin de leur durée de conservation de 12 mois (plus longtemps uniquement en cas d’obligation légale). Les sauvegardes chiffrées sont renouvelées sous 30 jours.

<div class="pk-note pk-warning">

Avant de supprimer votre compte : cédez ou transférez les espaces de travail d’équipe et les profils dont d’autres personnes dépendent. Les profils présents sur vos ordinateurs y restent, mais ne peuvent plus être ouverts une fois votre compte supprimé, car l’ouverture exige un compte connecté ; [transférez](/docs/teams/sharing#transférer-un-profil) d’abord vers un autre compte ceux que vous voulez garder.

</div>
