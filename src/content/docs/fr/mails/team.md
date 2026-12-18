---
title: 'Messagerie d’équipe'
nav: 'Messagerie d’équipe'
slug: mails/team
description: 'Partagez un compte de messagerie avec des coéquipiers ou n’importe quel compte PassKeel sans partager son mot de passe, choisissez ce que chaque personne peut faire, attribuez des conversations, rédigez des notes internes avec des @mentions, voyez qui est en train de répondre, et partagez des brouillons et des modèles.'
keywords: 'messagerie d’équipe boîte partagée boîte mail partagée partager un compte de messagerie sans mot de passe sa propre connexion attribuer une conversation attribué à moi notes internes mention en train de répondre collision brouillons partagés modèles transfert céder à quelqu’un d’autre team mail shared inbox shared mailbox share mail account without password their own sign-in can open can edit full access assign conversation assigned to me internal notes mention is replying collision shared drafts templates transfer give to someone else'
---

Un compte de messagerie peut être partagé comme un [profil](/docs/teams/sharing) : avec des personnes de votre espace de travail d’équipe, ou avec n’importe quel compte PassKeel par e-mail. Elles lisent et envoient ses e-mails dans PassKeel, par le réseau et le proxy propres au compte.

Les messages lus, marqués d’un drapeau et déplacés sont les mêmes pour tous, car ils se trouvent sur le serveur de messagerie. Les notifications, la synchronisation et le verrouillage par PIN sont propres à chaque personne.

## Partager un compte de messagerie

Choisissez **Share** (partager) à côté du compte dans Mails, choisissez un coéquipier (ou saisissez l’e-mail de n’importe quel compte PassKeel), puis ce qu’il peut faire :

| Niveau | Ce qu’il permet |
|---|---|
| **Their own sign-in** (leur propre connexion) | Lire et envoyer des e-mails en se connectant avec son propre mot de passe pour cette boîte mail (par exemple un mot de passe d’application créé pour cette personne). Votre mot de passe n’est pas partagé, et arrêter le partage met réellement fin à son accès. |
| **Can open** (peut ouvrir) | Lire et envoyer des e-mails avec le mot de passe du compte. La personne ne le voit jamais, mais arrêter le partage ne le change pas. |
| **Can edit** (peut modifier) | Modifier aussi les réglages, les règles, la réponse automatique, les serveurs et les dossiers du compte. |
| **Full access** (accès complet) | Modifier aussi son réseau et son proxy. |

Les **viewers** de l’équipe voient seulement le compte dans la liste et ne peuvent pas l’ouvrir.

**Stop sharing** (arrêter le partage) retire le compte de leurs ordinateurs à leur prochaine synchronisation. S’ils pouvaient utiliser le mot de passe du compte, PassKeel vous rappelle de le changer chez le fournisseur de messagerie et de saisir le nouveau.

Les comptes de messagerie partagés avec vous apparaissent sous **Shared with me** (partagés avec moi) dans la barre latérale de Mails, avec la personne qui les a partagés. Leurs réglages s’ouvrent en lecture seule, sauf ceux propres à cet ordinateur : notifications, synchronisation, masquage et verrouillage par PIN.

### Dans une équipe

Dans les réglages du compte, **Belongs to** (appartient à) le déplace dans un espace de travail d’équipe. Les owners, admins et managers de l’équipe y ont alors accès, et vous pouvez le partager avec des coéquipiers. **Team › Mail accounts** (équipe › comptes de messagerie) liste les comptes de l’équipe, et le journal d’activité de l’équipe enregistre qui en a ajouté, partagé, déplacé ou supprimé un.

### Le céder à quelqu’un d’autre

**Give to someone else** (céder à quelqu’un d’autre) propose le compte à un autre compte PassKeel. Il lui est transféré, avec ses réglages et son mot de passe, quand cette personne accepte ; il quitte alors votre compte et ses partages prennent fin.

Les règles et les réponses automatiques d’un compte partagé s’exécutent sur les ordinateurs d’une seule personne (ceux du propriétaire, sauf réglage contraire) : rien n’est donc transféré ni répondu deux fois.

## Travailler ensemble

Pour les comptes de messagerie d’un espace de travail d’équipe, toute personne qui peut ouvrir le compte peut :

- **Assign a conversation** (attribuer une conversation) à un membre, ou à **Me** (moi). La personne reçoit un avis et un e-mail (sans le contenu du message), et la retrouve sous **Assigned to me** (attribuées à moi). La liste indique à qui chaque conversation est attribuée.
- Rédiger des **Internal notes** (notes internes) à côté d’une conversation. Tapez **@** pour mentionner quelqu’un ; la personne est prévenue une fois. Les notes affichent leur auteur et leur heure, et ne sont jamais envoyées avec l’e-mail.
- Voir qui répond : **Anna is replying** (Anna est en train de répondre) pendant que quelqu’un écrit, et **Anna replied 3 min ago** (Anna a répondu il y a 3 min) ensuite. Si vous appuyez sur **Send** (envoyer) pendant que quelqu’un d’autre répond, PassKeel vous le demande d’abord.
- **Share a draft** (partager un brouillon) pour qu’un coéquipier puisse **Take over** (reprendre) et le terminer. Les pièces jointes restent sur l’ordinateur où elles ont été ajoutées.
- Enregistrer des **templates** (modèles) pour l’équipe. Écrivez `{name}` là où doit figurer le nom du destinataire.

Les notes internes, les brouillons partagés et les modèles sont chiffrés de bout en bout avec la clé du compte de messagerie : le serveur de PassKeel les stocke, mais ne peut pas les lire.

## Partage et vues d’alias

Le partage donne accès à toute la boîte mail, avec toutes ses [vues](/docs/mails/aliases). Pour ne partager qu’un seul alias, faites-en une boîte mail à part, ou un groupe qui distribue vers le propre compte de votre coéquipier.
