---
title: 'Diriger une agence social media : un profil par client, aucun mot de passe partagé'
description: 'Comment une agence peut garder les accès de chaque client dans son propre profil PassKeel, donner l’accès à l’équipe selon les rôles et garder le contrôle quand les personnes ou les clients changent.'
date: 2026-12-12
tags: ['teams', 'sharing', 'guides']
---

Si vous dirigez une agence social media ou marketing, vous connaissez la routine. Chaque client a une poignée d’accès : une page entreprise, un outil de planification, un compte publicitaire, parfois l’administration d’une boutique et une boîte mail partagée. Votre équipe doit s’y connecter tous les jours. Et quelque part, il y a un tableur, un fil de discussion ou un dossier de gestionnaire de mots de passe intitulé « Accès clients » que plus de monde peut lire qu’il ne faudrait.

Cet article s’adresse aux dirigeants d’agence et aux chefs d’équipe. Il montre comment organiser le travail client dans PassKeel pour que les accès de chaque client vivent dans leur propre profil de navigateur, que votre équipe ouvre ces profils sans jamais voir un mot de passe, et que vous puissiez changer en une minute qui a accès quand quelqu’un arrive, part, ou qu’un client s’en va.

## D’abord, utilisez les outils d’accès des plateformes quand ils existent

Beaucoup de plateformes proposent de vraies façons de donner l’accès à une agence : gestionnaires d’entreprise, accès partenaire, places d’équipe, rôles délégués. Quand une plateforme le propose, utilisez-le. C’est l’organisation la plus propre, le client garde le contrôle et vous respectez les règles de la plateforme.

PassKeel aide pour tout le reste : les outils et comptes qui n’ont qu’un seul accès, le client qui préfère que vous vous connectiez à son propre compte, l’outil de planification à une seule place. Il ne change les règles d’aucune plateforme et n’est pas un moyen de les contourner. Si une plateforme limite le nombre de comptes qu’une personne peut gérer, respectez cette limite.

## Un profil par client

Un profil PassKeel est un navigateur séparé avec ses propres cookies, identifiants enregistrés, historique et extensions, et sa propre [empreinte](/fr/blog/fingerprint-consistency). Se connecter aux comptes d’un client dans le profil de ce client les garde séparés de tous les autres clients. Vous ne vous déconnectez jamais d’un client pour vous connecter au suivant, et la session d’un client ne déborde jamais sur celle d’un autre.

Une organisation simple qui convient à la plupart des agences :

- **Un profil par client**, au nom du client. Si un client a plusieurs marques ou régions, un profil par marque.
- **Des groupes** selon votre façon de travailler : « Contrats récurrents », « Projets », « En pause ». Les groupes comptent pour le partage, comme vous le verrez plus bas.
- **Des tags et des notes** pour ce que l’équipe doit savoir : quels comptes sont connectés, qui est le contact chez le client, les jours de publication.
- **Des pages de démarrage**, pour que le profil s’ouvre directement sur le tableau de bord, la boîte mail et l’outil de planification du client.
- **Un proxy** quand c’est utile, par exemple pour un client dans un autre pays dont les comptes attendent une connexion depuis ce pays. Voir [Accorder un profil à son proxy](/fr/blog/matching-profile-to-proxy).

Si vous configurez beaucoup de clients similaires, préparez un profil comme vous l’aimez et utilisez-le comme modèle. Un modèle conserve le groupe, les tags, les notes, le proxy, les pages de démarrage et les réglages modifiés à la main, et chaque nouveau profil reçoit quand même sa propre empreinte.

## Mettez les profils clients dans un espace d’équipe

PassKeel range les profils dans des **espaces de travail**. **My profiles** est le vôtre ; un **espace d’équipe** est partagé avec les personnes avec qui vous travaillez. Créez-en un dans **Team** avec **New team**, puis sélectionnez vos profils clients et choisissez **Move to another workspace**.

Une équipe a sa propre clé, créée sur cet ordinateur et remise à chaque membre chiffrée pour son compte. Les profils de l’équipe sont chiffrés avec la clé de l’équipe et synchronisés : ils se trouvent sur les ordinateurs des membres autorisés à les ouvrir, et nulle part ailleurs.

## Donnez à chacun le plus petit rôle qui lui permet de travailler

Chaque membre de l’équipe a un rôle :

| Rôle | Ce qu’il permet |
|---|---|
| **Owner** | Tout, y compris la facturation et la cession de l’équipe |
| **Admin** | Tous les profils ; invitations, rôles et retraits (pas les autres admins) |
| **Manager** | Tous les profils ; crée et partage des profils |
| **Member** | Seulement les profils partagés avec lui, avec les permissions données |
| **Viewer** | Voit les noms et qui a un profil ouvert ; ne peut pas ouvrir de profils |

Pour une agence, cela signifie souvent : vous êtes owner ; un responsable des opérations est admin ; les chargés de clientèle sont managers ; community managers, graphistes et freelances sont members, avec seulement les profils de leurs clients partagés.

Invitez des personnes depuis **Members** avec **Invite people**, leur adresse e-mail et un rôle. Il leur faut un compte PassKeel pour rejoindre l’équipe, et les invitations expirent après 7 jours.

## Partagez des clients, pas des mots de passe

C’est ce qui remplace le tableur « Accès clients ». Vous vous connectez une fois aux comptes du client, dans le profil du client. Puis vous partagez le **profil**, pas le mot de passe. Le membre de l’équipe ouvre le profil et il est déjà connecté. Il ne voit ni ne saisit jamais le mot de passe, et rien ne doit être copié dans une discussion.

Chaque partage a des permissions :

- **Open** : ouvrir et utiliser le profil. Les nouveaux partages n’ont que celle-ci.
- **Edit settings** : modifier les réglages du profil, le choix du proxy, les tags et les notes.
- **See proxy password** : voir le mot de passe du proxy.
- **Export data and automate** : exporter les cookies et connecter des outils d’automatisation. Sans elle, le profil n’a pas de connexion d’automatisation et s’ouvre sans outils de développement.

Pour un community manager, **Open** suffit généralement.

Pour gagner du temps, partagez un **groupe** plutôt que des profils un par un : chaque profil d’équipe du groupe est partagé avec le coéquipier, y compris les profils qui rejoignent le groupe plus tard. Partagez le groupe « Contrats récurrents » avec votre chargé de clientèle, et chaque nouveau client ajouté au groupe est partagé automatiquement. Les partages de groupe utilisent des préréglages simples : **Can open**, **Can edit** et **Full access**.

Gardez en tête une limite que PassKeel énonce clairement : quiconque peut ouvrir un profil peut, avec un peu d’effort, copier ses cookies. Ne partagez qu’avec des personnes de confiance. Les permissions évitent les erreurs et ferment l’export et l’automatisation de l’application, mais elles ne peuvent pas arrêter une personne déterminée qui a déjà les données sur son ordinateur. Partagez avec des personnes à qui vous confieriez aussi le travail du client.

## Freelances et clients hors de votre équipe

Tout le monde n’a pas besoin d’une place. **Share with any PassKeel account** permet de partager un profil avec quelqu’un hors de l’équipe, comme une monteuse vidéo freelance ou la personne marketing du client. Il lui faut un compte PassKeel gratuit ; le profil ne compte que dans votre offre.

## Quand les personnes ou les clients changent

Les agences changent sans cesse, et c’est là que l’approche par profils est la plus utile.

**Quelqu’un part.** Dans **Members**, choisissez **Remove**. Son accès prend fin immédiatement et chaque clé qu’il avait est remplacée. Ses ordinateurs suppriment leurs copies des profils de l’équipe au prochain contrôle, environ une minute plus tard. Comme il n’a jamais eu les mots de passe, vous n’avez pas à changer tous les mots de passe clients l’après-midi même. S’il pouvait ouvrir un profil, il reste de bonne pratique de déconnecter les comptes des autres sessions et de changer les mots de passe des plus sensibles, comme l’indique l’avertissement de PassKeel.

**Quelqu’un passe à d’autres clients.** Arrêtez de partager un groupe et partagez-en un autre. Retirer un partage remplace la clé du profil, de sorte que ce qui est enregistré ensuite n’est plus lisible pour lui.

**Un client internalise son travail.** **Transfer…** donne définitivement le profil au compte PassKeel du client, avec toutes les connexions. Il l’accepte dans **Team > Transfers**, et le profil quitte votre compte.

## Savoir qui a fait quoi

Owners et admins voient **Team > Audit log** : invitations, arrivées et départs, changements de rôle, profils partagés ou non, changements de permissions, transferts. Vous pouvez le rechercher ou l’exporter avec **Export as CSV**. Sur chaque ordinateur, **Settings > Activity log** liste ce qui y a été fait, y compris les profils ouverts par l’application ou par un script.

Quand un client demande « qui avait accès à notre compte en mars ? », vous répondez à partir du journal plutôt que de mémoire.

## Quelle offre

Les espaces d’équipe existent dans toutes les offres avec synchronisation ; la différence, ce sont les places. Solo a une place (vous), Pro en a 3, Team 10 et Scale 30 (les places supplémentaires coûtent 2 $ par mois chacune sur Team, jusqu’à 100 au total, et 2,50 $ par mois chacune sur Scale, jusqu’à 200 au total). Les places comptent des personnes, pas des ordinateurs : chacun peut utiliser PassKeel sur autant de ses ordinateurs qu’il le souhaite. Les offres et les prix actuels sont sur la [page des tarifs](/fr/pricing).

## Pour commencer

1. [Obtenez PassKeel dans le Microsoft Store](/fr/download) et créez un compte.
2. Créez un profil par client, connectez-vous à ses comptes dans ce profil, et ajoutez pages de démarrage et notes.
3. Créez une équipe, déplacez-y les profils clients et invitez votre équipe avec le plus petit rôle adapté.
4. Partagez des groupes de clients, pas des mots de passe.

Pour les détails, voir [Espaces de travail, rôles et invitations](/fr/docs/teams/workspaces), [Partage, permissions et transferts](/fr/docs/teams/sharing) et notre article précédent sur [les équipes, rôles, partages et transferts](/fr/blog/teams-roles-sharing-transfers).
