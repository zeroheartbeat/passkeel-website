---
title: 'Espaces de travail, rôles et invitations'
nav: 'Espaces de travail et rôles'
slug: teams/workspaces
description: 'Créez un espace de travail d’équipe, invitez des personnes, choisissez les rôles (owner, admin, manager, member, viewer), gérez les membres et les sièges, retirez des membres et cédez une équipe.'
keywords: 'équipe espace de travail rôles propriétaire inviter invitation sièges retirer un membre quitter l’équipe céder clé de sécurité team workspace roles owner admin manager member viewer invite invitation seats remove member leave team make owner security key fingerprint'
---

PassKeel organise les profils en **espaces de travail** :

- **My profiles** (mes profils), votre espace de travail personnel. Chaque compte en a un. Les profils que d’autres ont partagés avec vous y sont aussi listés.
- Les **espaces de travail d’équipe**, partagés avec les personnes avec qui vous travaillez, chacune avec un rôle.

Le sélecteur d’espace de travail propose aussi **All profiles** (tous les profils), qui affiche dans une seule liste tout ce que vous pouvez voir.

Les espaces de travail d’équipe passent par la synchronisation : ils sont donc disponibles à partir de Solo. Le nombre de personnes que vous pouvez inviter dépend des membres de votre formule : Solo en a un (vous) ; vous pouvez donc créer une équipe, mais pas encore inviter qui que ce soit ; Pro en a 3, Team 10 et Scale 30, et vous pouvez ajouter des membres jusqu’à 100 au total sur Team et jusqu’à 200 au total sur Scale.

## Créer une équipe

1. Ouvrez **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) et choisissez **New team** (nouvelle équipe).
2. Donnez-lui un nom (de 1 à 80 caractères).

« A team has its own key, made on this computer and given to each member encrypted to their account. » (une équipe a sa propre clé, créée sur cet ordinateur et remise à chaque membre, chiffrée pour son compte). Les profils de l’équipe sont chiffrés avec la clé de l’équipe, et non avec la vôtre. La page de l’équipe comporte les onglets **Members** (membres), **Browser profiles** (profils de navigateur), **Shared with me** (partagés avec moi), **Transfers** (transferts) et **Audit log** (journal d’audit).

Pour placer des profils existants dans l’équipe, sélectionnez-les et choisissez **Move to another workspace** (déplacer vers un autre espace de travail) ; voir [Déplacer des profils entre espaces de travail](/docs/teams/sharing#déplacer-des-profils-entre-espaces-de-travail).

## Rôles

Les noms des rôles restent en anglais, comme dans l’application.

| Rôle | Selon les termes de l’application |
|---|---|
| **Owner** | Tout, y compris la facturation et la cession de l’équipe |
| **Admin** | Tous les profils ; invitations, rôles et retraits (sauf pour les autres admins) |
| **Manager** | Tous les profils ; crée et partage des profils |
| **Member** | Uniquement les profils partagés avec lui, avec les droits accordés |
| **Viewer** | Voit les noms et qui a un profil ouvert ; ne peut pas ouvrir de profils |

En détail :

| Action | Owner | Admin | Manager | Member | Viewer |
|---|:-:|:-:|:-:|:-:|:-:|
| Voir tous les profils de l’équipe | Oui | Oui | Oui | Ceux qui sont partagés | Noms et statut uniquement |
| Ouvrir des profils | Tous | Tous | Tous | S’ils sont partagés avec **Open** | Non |
| Partager des profils et des groupes avec des coéquipiers | Oui | Oui | Oui | Non | Non |
| Partager avec des comptes hors de l’équipe | Oui | Oui | Oui | Non | Non |
| Transférer un profil à un autre compte | Oui | Oui | Non | Non | Non |
| Inviter des personnes | Tout rôle sauf owner | Manager, member, viewer | Non | Non | Non |
| Changer les rôles et retirer des personnes | Tout le monde | Managers, members, viewers | Non | Non | Non |
| Renommer l’équipe, voir les invitations et le journal d’audit | Oui | Oui | Non | Non | Non |
| Reprendre un profil à un ordinateur qui ne répond pas | Oui | Oui | Non | Non | Non |
| Quitter l’équipe | Après l’avoir cédée | Oui | Oui | Oui | Oui |

Seul l’owner peut nommer quelqu’un admin.

<div class="pk-note pk-tip">

Donnez à chacun le rôle le plus restreint qui lui permette de travailler. La plupart des opérateurs sont des **members** avec lesquels sont partagés les profils dont ils ont besoin ; les chefs d’équipe sont **managers** ; seules les personnes qui gèrent l’équipe elle-même ont besoin du rôle **admin**.

</div>

## Inviter des personnes

1. Dans **Members**, choisissez **Invite people** (inviter des personnes).
2. Saisissez leur adresse e-mail et choisissez un rôle. Le sélecteur de rôle explique ce que chaque rôle peut faire.
3. Choisissez **Send invitation** (envoyer l’invitation).

« They get an e-mail. They need a PassKeel account to join. » (elles reçoivent un e-mail ; il leur faut un compte PassKeel pour rejoindre l’équipe). L’invitation s’affiche comme « Invited as *role* » (invité en tant que *rôle*) jusqu’à son acceptation ; **Cancel invitation** (annuler l’invitation) la retire. Les invitations expirent au bout de 7 jours.

La personne invitée voit **Invitations for you** (invitations pour vous) dans PassKeel (« *Alex* invited you as member »), avec **Accept** (accepter) et **Decline** (refuser), et peut définir **Your name in this team** (votre nom dans cette équipe).

Les owners, admins et managers qui rejoignent l’équipe ont besoin de la clé de l’équipe, que l’ordinateur d’un owner ou d’un admin leur transmet automatiquement en une minute environ. D’ici là, leur adhésion affiche « Waiting for key » (en attente de la clé).

## Membres (sièges)

Un **membre** (l’application parle de siège, « seat ») est une personne. Les membres d’une formule couvrent toutes les personnes de toutes les équipes dont l’owner est propriétaire, owner compris, plus les invitations en attente adressées à des personnes qui ne sont pas encore membres. L’onglet **Members** affiche « *n* of 10 seats used » (*n* sièges utilisés sur 10).

| Formule | Membres |
|---|---|
| Free | 1 (pas d’espaces de travail d’équipe : Free n’a pas de synchronisation) |
| Solo | 1 |
| Pro | 3 |
| Team | 10 inclus ; membres supplémentaires à 2 $ par mois chacun, jusqu’à 100 au total |
| Scale | 30 inclus ; membres supplémentaires à 2,50 $ par mois chacun, jusqu’à 200 au total |

Besoin de plus de membres (au-delà de 100 sur Team, de 200 sur Scale) ? Écrivez à [sales@passkeel.com](mailto:sales@passkeel.com) pour une formule sur mesure.

Avec Team et Scale, l’owner de l’équipe ajoute ou retire des membres dans l’application : **Add members** (ajouter des membres) dans l’onglet **Members**, ou dans la fenêtre **Invite people** (inviter des personnes) quand l’équipe est pleine, ouvre la fenêtre **Team members** (membres de l’équipe). Voir [Ajouter ou retirer des membres](/docs/account/plans#add-or-remove-members). Avec les autres formules, la fenêtre indique quelles formules permettent d’ajouter des membres, avec **See plans** (voir les formules).

Si une invitation dépasse la limite : « The Team plan has 10 seats and 10 are in use (members and pending invitations); upgrade for more » (la formule Team a 10 sièges, tous utilisés ; passez à une formule supérieure pour en avoir plus). Annulez les invitations en attente dont vous n’avez plus besoin pour libérer des sièges.

Les ordinateurs ne sont pas limités : chaque personne peut utiliser PassKeel sur autant de ses ordinateurs qu’elle le souhaite.

## Changer un rôle ou retirer quelqu’un

Dans **Members**, changez le rôle d’un membre depuis le menu des rôles à côté de son nom.

**Remove** (retirer) met fin à son accès : « Their access ends now and every key they had is replaced. Copies they already downloaded can't be recalled. » (son accès prend fin maintenant et chaque clé dont il disposait est remplacée ; les copies déjà téléchargées ne peuvent pas être récupérées). Ses ordinateurs suppriment leurs copies des profils de l’équipe lors de leur prochaine vérification, environ une minute plus tard.

<div class="pk-note pk-warning">

Retirer quelqu’un l’empêche d’ouvrir les profils de l’équipe et de lire tout ce qui sera enregistré ensuite. Cela ne peut pas effacer ce qu’il a déjà vu : une personne qui pouvait ouvrir un profil a pu, avec un peu d’effort, copier ses cookies. Si c’est important, déconnectez aussi les comptes concernés de leurs sites et changez leurs mots de passe.

</div>

## Quitter une équipe

**Leave** (quitter) met fin immédiatement à votre accès et supprime les copies des profils de l’équipe présentes sur cet ordinateur. L’owner ne peut pas quitter l’équipe : « As the owner, hand the team over to an admin before leaving. » (en tant que propriétaire, cédez l’équipe à un admin avant de la quitter).

## Céder une équipe

L’owner peut choisir **Make owner…** (nommer propriétaire) sur un admin : « You become an admin. Their plan must have room for the team. » (vous devenez admin ; sa formule doit avoir de la place pour l’équipe). Les limites de profils et de membres de sa formule s’appliquent alors à l’équipe.

## Clés de sécurité

Chaque compte possède une clé de sécurité que les ordinateurs des coéquipiers utilisent pour lui transmettre les clés d’équipe. **Your security key…** (votre clé de sécurité) affiche la vôtre, et **Verify security key…** (vérifier la clé de sécurité) sur un membre affiche la sienne : vous pouvez ainsi les comparer par un autre canal (un appel, une messagerie) si vous voulez être sûr que personne ne s’est interposé. Si la clé d’un membre change, PassKeel la marque **Key changed** (clé modifiée) et attend qu’une personne qui l’a vérifiée choisisse **Trust new key** (faire confiance à la nouvelle clé).

![La page de l’équipe listant quatre membres avec les rôles owner, admin, manager et member, les sièges utilisés et une invitation en attente.](../../../../assets/shots/app/team-members.webp)

## Authentification unique

<div class="pk-note pk-planned">

L’authentification unique (SAML) pour les formules d’équipe. En attendant qu’elle soit disponible, activez la [connexion en deux étapes](/docs/account/security#connexion-en-deux-étapes) pour chaque membre.

</div>
