---
title: 'Partage, droits et transferts'
nav: 'Partage et transferts'
slug: teams/sharing
description: 'Partagez des profils et des groupes avec vos coéquipiers ou avec n’importe quel compte PassKeel, choisissez les droits (Open, Edit settings, See proxy password, Export data and automate), arrêtez un partage, transférez des profils et déplacez-les entre espaces de travail.'
keywords: 'partager un profil droits ouvrir modifier les réglages voir le mot de passe du proxy exporter les données et automatiser partager un groupe partagés avec moi hors de l’espace de travail transférer déplacer espace de travail arrêter le partage accès share profile permissions open edit settings see proxy password export data and automate group share shared with me outside workspace transfer move workspace stop sharing access tab'
---

## Partager un profil

Vous pouvez partager un profil depuis :

- le menu de la ligne ou un clic droit : **Share…** (partager),
- le bouton **Share** dans l’en-tête de l’éditeur de profil,
- le menu **⋯** des actions groupées, pour de nombreux profils à la fois,
- l’onglet **Access** (accès) de l’éditeur (« Who can use this profile », qui peut utiliser ce profil).

Un profil doit être synchronisé pour être partagé (« Turn on sync for this profile to share it. », activez la synchronisation de ce profil pour le partager).

1. Choisissez **Share…**.
2. Ajoutez un coéquipier, ou une adresse e-mail (voir [Partager hors de l’équipe](#partager-hors-de-léquipe)).
3. Cochez les droits (voir ci-dessous) et enregistrez.

Partager de nouveau avec la même personne modifie ses droits.

![La boîte de dialogue Share listant deux coéquipiers avec leurs droits d’ouverture, de modification, de proxy et d’export, et un champ pour ajouter quelqu’un par e-mail.](../../../../assets/shots/app/share.webp)

## Droits

| Droit | Ce qu’il permet |
|---|---|
| **Open** (ouvrir) | Ouvrir et utiliser le profil. Les nouveaux partages n’ont que ce droit. |
| **Edit settings** (modifier les réglages) | Modifier les réglages du profil, le choix du proxy, les étiquettes et les notes. |
| **See proxy password** (voir le mot de passe du proxy) | Voir le mot de passe du proxy (et modifier un proxy qui en a un). |
| **Export data and automate** (exporter les données et automatiser) | Exporter les cookies et connecter des outils d’automatisation (Puppeteer, Playwright, Selenium). Sans ce droit, le profil n’a pas de connexion d’automatisation et s’ouvre sans outils de développement. |

Comment ils sont appliqués, selon les termes de l’application : « PassKeel checks 'Open' on its server. 'Edit settings', 'See proxy password' and 'Export data and automate' are checked by the member's PassKeel app: someone who opens a profile has its data on their computer. » (PassKeel vérifie « Open » sur son serveur ; les trois autres droits sont vérifiés par l’application PassKeel du membre : quiconque ouvre un profil a ses données sur son ordinateur).

<div class="pk-note pk-warning">

« Anyone who can open a profile can, with effort, copy its cookies. Share only with people you trust. » (quiconque peut ouvrir un profil peut, avec un peu d’effort, copier ses cookies ; ne partagez qu’avec des personnes de confiance). Les droits évitent aux personnes de bonne foi de commettre des erreurs et maintiennent fermées les fonctions d’export et d’automatisation de l’application ; ils ne peuvent pas arrêter une personne déterminée qui a déjà les données sur son ordinateur.

</div>

## Partager un groupe

Au lieu de partager les profils un par un, partagez un **groupe** avec un coéquipier : « Every team profile in the group is shared with the teammate, including profiles that join the group later; a profile that leaves the group stops being shared. » (chaque profil d’équipe du groupe est partagé avec le coéquipier, y compris les profils qui rejoignent le groupe par la suite ; un profil qui quitte le groupe cesse d’être partagé).

Les partages de groupe utilisent des préréglages :

| Préréglage | Droits |
|---|---|
| **Can open** (peut ouvrir) | Open |
| **Can edit** (peut modifier) | Open et Edit settings |
| **Full access** (accès complet) | « Everything: also see proxy passwords, export data and automate. » (tout : également voir les mots de passe des proxys, exporter les données et automatiser) |

Les partages de groupe sont réservés aux coéquipiers. Les viewers n’obtiennent jamais aucun droit.

## Partagés avec moi

Les profils que d’autres ont partagés avec vous apparaissent dans votre liste de profils, y compris dans **My profiles**, même lorsque vous ne faites partie d’aucune équipe. Ils sont aussi listés sous **Team > Shared with me** (partagés avec moi). Pour n’afficher qu’eux, utilisez le filtre **Shared with me** au-dessus de la liste.

Un profil partagé porte un badge **Shared · *permission*** (par exemple « Shared · Can edit ») dans la liste et dans l’en-tête du profil. Survolez le badge pour voir « Shared by *e-mail* · *permission* » (partagé par *e-mail*). Vous n’en êtes pas le propriétaire : **Share…** et **Transfer…** n’apparaissent donc pas, et **Sync…** et **Move to trash** sont désactivés (« Only the owner can … », seul le propriétaire peut…).

## Notifications

Lorsqu’un profil est partagé avec vous ou que quelqu’un veut vous en transférer un, PassKeel vous prévient :

- **Dans l’application :** un compteur sur **Team** dans la barre latérale, et un bandeau sur **Browser profiles** : « *e-mail* shared “*name*” with you — **Open** » (*e-mail* a partagé « *nom* » avec vous) ou « *e-mail* wants to transfer a profile (*size*) to you — **Review** » (*e-mail* veut vous transférer un profil ; **Review** pour l’examiner).
- **Notification Windows :** une notification par partage ou par proposition, tant que PassKeel est ouvert. Cliquez dessus pour accéder au profil ou à **Team > Transfers**.
- **Par e-mail :** un message à l’adresse e-mail de votre compte PassKeel.

Activez ou désactivez ces notifications dans **Settings > Notifications > Shares and transfers** (partages et transferts) : **In the app** (dans l’application : le badge, les bandeaux et les notifications Windows) et **By e-mail** (par e-mail). Les deux sont activées par défaut.

## Arrêter un partage

Retirez la personne dans l’onglet **Access** du profil ou dans **Share…** : « Stop sharing with *name*? The profile's key is replaced, so they can't read anything saved from now on. Copies they already downloaded can't be recalled. » (arrêter le partage avec *nom* ? La clé du profil est remplacée : cette personne ne peut plus rien lire de ce qui sera enregistré à partir de maintenant. Les copies déjà téléchargées ne peuvent pas être récupérées).

## Partager hors de l’équipe

**Share with any PassKeel account** (partager avec n’importe quel compte PassKeel) vous permet de partager un profil avec une personne qui ne fait pas partie de votre équipe, par exemple un client ou un prestataire. Elle a besoin d’un compte PassKeel ; le profil ne compte que dans votre formule.

- Disponible dans chaque formule avec synchronisation (à partir de Solo).
- Le destinataire peut avoir n’importe quelle formule, Free comprise.
- Partager un profil de **My profiles** (votre espace de travail personnel) avec quiconque compte comme un partage hors de l’équipe, car personne d’autre ne fait partie de votre espace de travail personnel.

## Transférer un profil

Un **transfert** cède définitivement un profil à un autre compte : « Permanent: the profile moves to their account and counts against their plan. You lose access once they accept. » (définitif : le profil passe sur son compte et compte dans sa formule ; vous perdez l’accès dès qu’il accepte).

1. Choisissez **Transfer…** (transférer) dans le menu de la ligne (ou dans le menu **⋯** des actions groupées pour plusieurs profils).
2. Saisissez **Their PassKeel e-mail** (son adresse e-mail PassKeel) et envoyez.
3. Le destinataire voit « *your e-mail* wants to transfer a profile (*size*) to you » avec **Accept** (accepter) et **Decline** (refuser) sous **Team > Transfers > Waiting for you** (en attente de votre réponse), et reçoit une notification (voir [Notifications](#notifications)). Vos propositions sont listées sous **Sent by you** (envoyées par vous).
4. Lorsqu’il accepte, il voit « “*name*” is now in your profiles » (« *nom* » fait désormais partie de vos profils) et le profil apparaît dans sa liste.

Tant qu’il n’a pas répondu, **Cancel transfer** (annuler le transfert) retire la proposition ; les propositions expirent au bout de 14 jours. Lorsqu’il accepte, le profil part avec toutes ses versions et ses données, et ses partages, verrous et autres propositions prennent fin. Vos copies sont supprimées de vos ordinateurs. Sa formule doit avoir de la place pour le profil.

Les transferts sont disponibles dans chaque formule avec synchronisation (à partir de Solo). Dans une équipe, les owners et admins peuvent transférer les profils de l’équipe.

![La boîte de dialogue Transfer pour céder un profil à un autre compte.](../../../../assets/shots/app/transfer.webp)

## Déplacer des profils entre espaces de travail

**Move to another workspace** (déplacer vers un autre espace de travail) déplace des profils entre votre espace de travail personnel et une équipe, ou entre équipes : « The profile gets a new key in the workspace you choose and counts against that workspace's plan. It must be closed everywhere; its shares end. » (le profil reçoit une nouvelle clé dans l’espace de travail choisi et compte dans la formule de cet espace ; il doit être fermé partout ; ses partages prennent fin).

Vous pouvez sortir des profils de votre espace de travail personnel, ou d’une équipe dont vous êtes owner ou admin, pour les placer dans votre espace de travail personnel ou dans une équipe dont vous êtes owner, admin ou manager.

## Depuis des scripts

`POST /v1/profiles/{id}/shares` partage un profil (`accountId` pour un coéquipier ou `email` pour n’importe quel compte), `POST /v1/groups/{id}/share` partage un groupe, `POST /v1/profiles/{id}/transfer` propose un transfert et `PUT /v1/profiles/{id}/workspace` déplace un profil. Voir la [référence des points de terminaison](/docs/reference/api#équipes-et-partage).
