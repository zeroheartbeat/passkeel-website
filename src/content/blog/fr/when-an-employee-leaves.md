---
title: 'Quand un salarié s’en va : garder les comptes, pas le risque'
description: 'Comment faire en sorte que les profils de navigateur d’une personne restent dans l’entreprise quand elle part, et comment couper son accès proprement dans PassKeel.'
date: 2026-12-13
tags: ['teams', 'sharing', 'guides']
---

Quelqu’un de votre équipe pose sa démission. Pendant deux ans, cette personne a géré vos boutiques sur les places de marché, les comptes sociaux de vos clients ou vos comptes publicitaires. Chacun de ces comptes vit dans un profil de navigateur qu’elle ouvre tous les jours. La question que personne n’a posée à son arrivée devient soudain importante : **à qui sont ces profils ?**

Cet article s’adresse aux dirigeants, responsables d’équipe et responsables des opérations qui utilisent PassKeel en équipe. Il explique comment tout organiser pour qu’un départ soit une formalité, et quoi faire le jour J.

## Le problème : des comptes dans le navigateur d’une seule personne

Quand chacun travaille dans son propre navigateur, les comptes de l’entreprise finissent là où l’entreprise n’a pas la main : un profil Chrome personnel, un ordinateur qui rentre à la maison, un gestionnaire de mots de passe lié à une adresse privée. Au départ de la personne, deux issues sont possibles. Soit tout est transmis avec soin et rien ne se perd, soit une boutique ou un compte publicitaire reste bloqué derrière une session qui n’existe plus et un appareil 2FA qui vient de passer la porte.

Aucune des deux ne devrait dépendre de la façon dont se passe l’au revoir. La solution : décider dès le premier jour où vivent les profils de travail.

## Étape 1 : les profils de travail vivent dans un espace d’équipe

PassKeel range les profils dans des **espaces de travail** (workspaces). Chaque compte a **My profiles**, son espace personnel. Un **espace d’équipe** est partagé avec les personnes avec qui vous travaillez, et il est inclus dans toutes les offres avec synchronisation ; le nombre de personnes que vous pouvez inviter dépend des places de votre offre (Pro en a 3, Team 10, Scale 30, avec des places supplémentaires sur Team et Scale).

Au moment d’un départ, la différence compte :

- Les profils d’une **équipe** appartiennent à l’équipe. Ils sont chiffrés avec la clé de l’équipe, pas avec celle d’une personne. Quand quelqu’un part, les profils restent ; seul son accès prend fin.
- Les profils de **My profiles** appartiennent au compte de cette personne.

La règle la plus utile est donc simple : **les comptes de l’entreprise s’ouvrent dans des profils d’équipe.** Si quelqu’un a créé des profils dans son espace personnel avant la création de l’équipe, il peut les sélectionner et choisir **Move to another workspace** pour les placer dans une équipe où il est owner, admin ou manager. Le profil doit être fermé partout, et ses partages prennent fin ; vous le partagez à nouveau depuis l’équipe. Un member ne peut pas déplacer de profils dans l’équipe, mais peut les transférer à un collègue (voir plus bas).

## Étape 2 : le plus petit rôle qui permet de travailler

Les rôles déterminent ce qu’un départ peut emporter. PassKeel en a cinq :

| Rôle | Ce qu’il permet |
|---|---|
| **Owner** | Tout, y compris la facturation et la cession de l’équipe |
| **Admin** | Tous les profils ; invitations, rôles et retraits (sauf les autres admins) |
| **Manager** | Tous les profils ; crée et partage des profils |
| **Member** | Seulement les profils partagés avec lui, avec les permissions données |
| **Viewer** | Voit les noms et qui a ouvert un profil ; ne peut pas ouvrir de profils |

La plupart des opérateurs peuvent être **members**, avec seulement les profils dont ils ont besoin. En partageant, vous choisissez ce qu’ils peuvent faire : **Open**, **Edit settings**, **See proxy password**, **Export data and automate**. Quelqu’un qui n’a jamais pu exporter de cookies ni voir un mot de passe de proxy a bien moins à emporter. Partager un **groupe** plutôt que des profils isolés garde les choses en ordre : les nouveaux profils du groupe sont partagés automatiquement, et un profil qui quitte le groupe n’est plus partagé.

## Le jour du départ

### 1. Voir à quoi la personne avait accès

Les owners et admins peuvent ouvrir **Team > Audit log**. On y trouve les partages et changements de permissions, les transferts, les profils entrés dans l’équipe ou sortis, les changements de rôle et les arrivées et départs, chacun avec l’ordinateur et l’heure. **Export as CSV** vous en donne une copie pour vos archives. L’onglet **Browser profiles** de l’équipe et l’onglet **Access** de chaque profil montrent qui a accès à quoi.

### 2. Récupérer les profils de travail de l’espace personnel, s’il y en a

Si la personne gardait des profils de travail dans **My profiles**, demandez-lui avant son départ soit de les déplacer dans l’équipe avec **Move to another workspace** (si son rôle le permet), soit de les confier à un collègue par un **transfert** : **Transfer…** dans le menu de la ligne, puis l’e-mail PassKeel du collègue. Un transfert est définitif : le profil passe à l’autre compte avec toutes ses versions et données, et compte dans l’offre de ce compte. Le collègue l’accepte dans PassKeel.

Cette étape demande la coopération de la personne qui part, et c’est précisément pour cela que l’étape 1 compte : les profils qui étaient dans l’équipe dès le départ n’en ont pas besoin.

### 3. Fermer ce qui est encore ouvert

Si un profil est encore ouvert sur son ordinateur, les règles de passage de main de PassKeel s’appliquent. Si cet ordinateur ne répond plus depuis plus de 10 minutes, un **owner ou admin** de l’équipe peut choisir **Take over…** et ouvrir le profil depuis sa dernière version envoyée. Les modifications que l’autre ordinateur n’avait pas encore synchronisées sont conservées comme version en conflit s’il revient ; rien ne se perd sans prévenir.

### 4. Retirer la personne de l’équipe

Dans **Members**, choisissez **Remove**. Son accès prend fin immédiatement et chaque clé qu’elle détenait est remplacée ; les copies qu’elle a déjà téléchargées ne peuvent pas être récupérées. Ses ordinateurs suppriment leurs copies des profils de l’équipe à leur prochaine connexion, environ une minute plus tard.

Si la personne est admin, seul l’owner peut la retirer. Si elle est owner, elle cède d’abord l’équipe à un admin avec **Make owner…**.

### 5. Terminer sur les sites eux-mêmes

Retirer quelqu’un l’empêche d’ouvrir les profils de l’équipe et de lire ce qui sera enregistré ensuite. Cela n’efface pas ce qu’il a déjà vu. Une personne qui pouvait ouvrir un profil aurait pu, avec un peu d’effort, en copier les cookies. Pour les comptes importants :

- déconnectez les autres sessions du compte sur le site lui-même, s’il le propose,
- changez le mot de passe et déplacez la 2FA qui était sur son téléphone,
- vérifiez la liste des utilisateurs ou administrateurs du site et retirez la sienne.

PassKeel ne peut pas faire ces étapes à votre place : elles se passent sur le site d’une autre entreprise.

## Pourquoi c’est mieux qu’un tableur de mots de passe

L’alternative habituelle est un document partagé avec les identifiants. Quand quelqu’un part, vous changez chaque mot de passe, espérez que personne n’en a gardé une copie et reconnectez chaque compte. Avec des profils d’équipe, vos collègues continuent dans les mêmes profils déjà connectés, la personne qui part perd son accès en une étape, et le journal d’audit montre ce qui s’est passé. Vous changez quand même les mots de passe là où c’est nécessaire, mais à votre rythme, pas dans l’urgence.

## Ce que PassKeel ne fait pas

Soyons clairs sur les limites : PassKeel n’est ni un gestionnaire de mots de passe ni un outil RH. Il ne récupère pas les données que quelqu’un a déjà téléchargées, et il ne change pas les règles des sites que votre équipe utilise. Si une plateforme exige un identifiant par personne plutôt qu’un compte partagé, respectez ses règles ; PassKeel fonctionne tout aussi bien avec un profil par personne et par compte.

## Pour commencer

Si votre équipe utilise déjà PassKeel, ouvrez **Team** (<kbd>Ctrl</kbd>+<kbd>5</kbd>) et vérifiez où vivent aujourd’hui vos profils professionnels. Sinon, [téléchargez PassKeel](/fr/download) depuis le Microsoft Store et lisez [Espaces, rôles et invitations](/fr/docs/teams/workspaces) ainsi que [Partage, permissions et transferts](/fr/docs/teams/sharing). Pour une vue d’ensemble des équipes, voir [Les équipes dans PassKeel : rôles, partage et transferts](/fr/blog/teams-roles-sharing-transfers).
