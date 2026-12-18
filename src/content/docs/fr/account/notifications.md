---
title: 'Le centre de notifications'
nav: 'Notifications'
slug: account/notifications
description: 'Le centre de notifications derrière la cloche : problèmes de synchronisation, profils de navigateur qui ne se sont pas ouverts, planifications échouées, problèmes de connexion à la messagerie, changements de formule et de paiement, nouveaux membres et nouvelles connexions, chacun avec un bouton pour agir. Lu sur un ordinateur, lu sur tous.'
keywords: 'centre de notifications notifications cloche non lues tout marquer comme lu problème de synchronisation profil non ouvert problème de proxy planification échouée compte de messagerie connexion campagne en pause terminée formule modifiée paiement nouveau membre nouvel ordinateur mot de passe modifié message de passkeel notification center bell unread mark all as read sync problem profile didn''t open schedule failed mail account needs signing in campaign paused finished plan changed payment new team member signed in on a new computer password changed message from passkeel'
---

La cloche de la barre supérieure de PassKeel ouvre le panneau **Notifications** : un seul endroit pour tout ce qui demande votre attention, sur cet ordinateur et dans votre compte. La cloche indique combien de notifications sont non lues (jusqu’à « 99+ »).

![Le panneau Notifications ouvert sous la cloche, avec des notifications pour un problème de synchronisation, un profil de navigateur qui ne s’est pas ouvert, une planification échouée, un compte de messagerie qui demande une connexion, un changement de formule et un nouveau membre de l’équipe.](../../../../assets/shots/app/notification-center.webp)

## Ce qui s’y affiche

| Domaine | Notifications |
|---|---|
| **Sharing** (partage) | Un profil de navigateur ou un compte de messagerie partagé avec vous, ou qui vous attend sous forme de transfert ; une conversation qui vous est attribuée ; une mention dans une note d’équipe |
| **Team** (équipe) | Une invitation à une équipe ; un nouveau membre de l’équipe (pour l’owner et les admins de l’équipe) ; votre rôle a changé ; vous avez été retiré d’une équipe |
| **Sync** (synchronisation) | Un profil de navigateur n’a pas pu se synchroniser (« Its changes stay on this computer until it syncs. », ses modifications restent sur cet ordinateur jusqu’à sa synchronisation) ; votre stockage cloud est presque plein (90 %) |
| **Browser profiles** (profils de navigateur) | Un profil ne s’est pas ouvert (il s’est fermé sur une erreur), ou n’a pas pu joindre son proxy |
| **Automation** (automatisation) | Une exécution planifiée a échoué, par exemple « on 1 of 5 browser profiles » (sur 1 profil de navigateur sur 5) |
| **Mails** | Un compte de messagerie ne parvient pas à se connecter : « Sign in again to get new mail. » (reconnectez-vous pour recevoir les nouveaux e-mails) |
| **Outreach** | Une campagne s’est mise d’elle-même en pause, ou a terminé ses envois |
| **Billing** (facturation) | Votre formule a changé ; un paiement n’est pas passé |
| **Security** (sécurité) | Votre compte a été utilisé sur un nouvel ordinateur ; votre mot de passe a été modifié ; la connexion en deux étapes a été activée ou désactivée |
| **Updates** (mises à jour) | Une nouvelle version de PassKeel est prête à être installée |
| **Message from PassKeel** (message de PassKeel) | Des nouvelles de notre part, comme une maintenance prévue, avec **Open link** (ouvrir le lien) quand il y a plus à lire |

## Agir sur une notification

Chaque notification a un bouton qui vous mène directement à la solution :

| Notification | Boutons |
|---|---|
| Profil partagé avec vous | **Open** (ouvrir) |
| Transfert en attente | **Review** (examiner) |
| E-mail partagé, attribué ou mention | **Open in Mails** (ouvrir dans Mails) |
| Invitation à une équipe, nouveau membre | **Team** |
| Problème de synchronisation | **Show** (afficher) et **Retry** (retenter) |
| Profil qui ne s’est pas ouvert | **Open again** (rouvrir) et **Details** (détails) |
| Exécution planifiée échouée | **View run** (voir l’exécution) et **Retry** |
| Compte de messagerie qui demande une connexion | **Sign in** (se connecter) |
| Campagne en pause ou terminée | **Open campaign** (ouvrir la campagne) |
| Formule modifiée | **Billing** |
| Paiement non passé | **Update payment** (mettre à jour le paiement ; ouvre la page du prestataire de paiement) |
| Connexion depuis un nouvel ordinateur | **Review computers** (examiner les ordinateurs) et **Change password** (changer le mot de passe) |
| Mot de passe modifié, connexion en deux étapes modifiée | **Security** |
| Mise à jour disponible | **Install** (installer) |
| Stockage presque plein | **See storage** (voir le stockage) |

Quand le problème disparaît de lui-même (le profil se synchronise de nouveau, le compte de messagerie se reconnecte), la notification affiche **Resolved** (résolu) et ne propose plus **Retry**. Un problème qui se reproduit n’ajoute pas de nouvelle ligne : la même notification remonte en tête avec un compteur, comme « ×3 ».

## Lues et non lues

Les notifications sont classées sous **Today** (aujourd’hui) et **Earlier** (plus tôt), les plus récentes en premier ; les non lues ont un point et un titre en gras. Cliquer sur une notification la marque comme lue. **Mark all as read** (tout marquer comme lu) marque l’ensemble. **Show older** (afficher les plus anciennes) charge les notifications antérieures ; elles sont conservées 90 jours.

**Lu sur un ordinateur, lu sur tous** : les notifications qui concernent votre compte (partage, équipe, facturation, sécurité, messages de PassKeel) sont marquées comme lues sur tous vos ordinateurs dès que vous les lisez sur l’un d’eux. Les notifications qui concernent cet ordinateur, comme un profil qui ne s’est pas ouvert ici, restent sur cet ordinateur.

Quand il n’y a rien de nouveau, le panneau affiche « You’re all caught up » (vous êtes à jour).

## Clavier

À l’ouverture du panneau, la première notification non lue a le focus. <kbd>↑</kbd> et <kbd>↓</kbd> passent d’une notification à l’autre, <kbd>Tab</kbd> atteint leurs boutons, et <kbd>Esc</kbd> ferme le panneau et revient à la cloche.

## Autres signaux

Les compteurs rouges sur **Team**, **Mails** et **Outreach** dans le menu de gauche, le point sur l’icône PassKeel de la barre des tâches pour les nouveaux e-mails et les notifications Windows restent inchangés. Activez ou désactivez les notifications Windows pour les partages et les transferts dans **Settings › Notifications** (réglages › notifications).
