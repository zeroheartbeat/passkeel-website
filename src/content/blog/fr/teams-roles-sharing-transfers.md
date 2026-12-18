---
title: "Les équipes dans PassKeel : rôles, partage et transferts"
description: "Espaces d’équipe, cinq rôles, droits par profil, partages par groupe et transferts : comment tout s’articule, et ce que le partage d’un profil peut protéger."
date: 2026-11-25
tags: ['équipes', 'partage', 'guides']
---

La plupart des personnes qui gèrent de nombreux profils de navigateur ne le font pas seules. Une agence compte des chargés de compte et un responsable d’équipe. Une entreprise d’e-commerce a quelques personnes qui s’occupent de boutiques dans différents pays. Une équipe QA se passe des profils de test. Les fonctionnalités d’équipe de PassKeel existent pour que ces personnes puissent utiliser les mêmes profils sans s’échanger des mots de passe par messagerie, et pour que la personne responsable puisse voir qui a fait quoi.

Cet article présente les éléments : espaces de travail, rôles, partage avec droits, partages par groupe, transferts et journaux. Il se termine par les limites du partage, car un profil de navigateur est un objet bien particulier à partager, et nous préférons que vous sachiez exactement ce que font les droits.

## Espaces de travail

Chaque compte dispose d’un espace de travail personnel, **My profiles**. Un **espace d’équipe** est un second emplacement pour les profils, partagé avec ses membres. Vous pouvez faire partie de plusieurs équipes, et **All profiles** affiche tout ce que vous pouvez voir dans une seule liste.

Une équipe possède sa propre clé de chiffrement, créée sur l’ordinateur qui a créé l’équipe et remise à chaque membre, chiffrée pour son compte. Les profils de l’équipe sont chiffrés avec la clé de l’équipe plutôt qu’avec la clé personnelle de quelqu’un. C’est ce qui permet à l’équipe de continuer à travailler quand une personne s’en va : son accès prend fin, et les clés qu’elle détenait sont remplacées.

Pour faire entrer des profils existants dans une équipe, sélectionnez-les et choisissez **Move to another workspace**. Le profil reçoit une nouvelle clé dans l’équipe et est décompté de la formule de l’équipe.

## Cinq rôles

Chaque membre a un seul rôle. L’application décrit chacun en une ligne :

- **Owner** : tout, y compris la facturation et la cession de l’équipe.
- **Admin** : tous les profils ; invitations, rôles et retraits de membres (sauf les autres admins).
- **Manager** : tous les profils ; crée et partage des profils.
- **Member** : uniquement les profils partagés avec lui, avec les droits accordés.
- **Viewer** : voit les noms et qui a un profil ouvert ; ne peut pas ouvrir de profils.

Une organisation typique en agence : un owner, un ou deux admins qui gèrent les personnes, des managers qui s’occupent de groupes de comptes clients et des members qui travaillent dans les profils partagés avec eux. Le rôle viewer convient à quelqu’un qui doit voir quels comptes sont utilisés sans y toucher.

Certaines actions sont volontairement restreintes. Seuls les owners et les admins peuvent transférer les profils d’une équipe vers l’extérieur, consulter le journal d’audit ou reprendre un profil sur un ordinateur qui ne répond plus. L’owner ne peut pas simplement partir : il cède d’abord l’équipe à un admin avec **Make owner…**.

## Inviter des personnes

**Invite people**, dans l’onglet Members, demande une adresse e-mail et un rôle, et le sélecteur de rôle explique ce que chaque rôle permet. La personne reçoit un e-mail et voit l’invitation dans PassKeel ; il lui faut un compte PassKeel pour rejoindre l’équipe. Les invitations expirent au bout de 7 jours.

Un **siège** correspond à une personne. Les sièges sont inclus dans votre formule (Pro 3, Team 10, Scale 30) et couvrent toutes les personnes de toutes les équipes dont l’owner est propriétaire, owner compris, ainsi que les invitations en attente. Les ordinateurs ne sont pas comptés : chaque personne peut utiliser PassKeel sur autant de ses propres ordinateurs qu’elle le souhaite.

## Partager un profil

Les managers et les rôles supérieurs voient tous les profils de l’équipe. Les members ne voient que ce qui est partagé avec eux : c’est donc par le partage que le travail se répartit. **Share…** sur un profil ajoute un coéquipier avec un ensemble de droits :

- **Open** : ouvrir et utiliser le profil. Les nouveaux partages n’ont que ce droit.
- **Edit settings** : modifier les paramètres du profil, le choix du proxy, les étiquettes et les notes.
- **See proxy password** : voir, et modifier, le mot de passe du proxy.
- **Export data and automate** : exporter les cookies et connecter Puppeteer, Playwright ou Selenium. Sans ce droit, le profil n’a pas de connexion d’automatisation et s’ouvre sans outils de développement.

Un profil doit être synchronisé pour être partagé, car le partage passe par la copie cloud.

Dans les grandes équipes, partager les profils un par un devient vite fastidieux. Les **Group shares** partagent avec un coéquipier tous les profils d’équipe d’un groupe, y compris ceux qui rejoindront le groupe plus tard, selon trois préréglages : **Can open**, **Can edit** et **Full access**. Placez un profil dans le groupe « Client A », et toutes les personnes qui travaillent sur le client A y ont accès.

## Partager en dehors de l’équipe

Parfois, la personne qui a besoin d’un profil ne fait pas partie de votre équipe : un client qui veut vérifier son propre compte, ou un prestataire pour une semaine. Dans toutes les formules avec synchronisation (à partir de Solo), **Share with any PassKeel account** partage un profil avec toute personne disposant d’un compte PassKeel, quelle que soit sa formule, Free comprise. Le profil reste décompté uniquement de votre formule.

## Transferts

Un partage vous laisse propriétaire du profil. Un **transfert** le cède définitivement : le profil passe à l’autre compte avec toutes ses versions et ses données, il est décompté de sa formule, et vous perdez l’accès dès que le destinataire accepte. C’est le bon outil quand un compte change de mains : un client reprend ses comptes en interne, ou un projet passe à une autre entreprise.

Les transferts sont proposés par adresse e-mail, attendent que le destinataire les accepte (**Accept**) ou les refuse (**Decline**), et expirent au bout de 14 jours. Ils sont disponibles dans toutes les formules avec synchronisation (à partir de Solo).

## Qui a fait quoi

Les équipes disposent de deux types de traces. Le **journal d’audit de l’équipe** (owners et admins) recense les invitations, arrivées et retraits, changements de rôle, changements de clé, partages et modifications de droits, transferts et déplacements, avec l’ordinateur et l’heure ; il peut être exporté en CSV. Chaque ordinateur tient aussi un **journal d’activité** de ce qui a été fait sur cet ordinateur, en précisant si une action venait de l’application ou d’un script.

En complément du partage, le [passage de relais](/blog/encrypted-sync-and-hand-over) évite que les membres d’une équipe se marchent sur les pieds : un profil n’est ouvert que sur un ordinateur à la fois, et l’ordinateur d’un coéquipier ne le cède qu’après un certain temps d’inactivité, pour que personne ne perde son travail en pleine session.

## Ce que les droits ne peuvent pas faire

Voici la partie honnête. Quand quelqu’un ouvre un profil, ses cookies et son stockage se trouvent sur son ordinateur, car c’est ainsi que fonctionne un navigateur. PassKeel applique le droit **Open** sur son serveur : sans lui, la personne ne peut pas du tout obtenir le profil. Les trois autres droits sont appliqués par son application PassKeel, qui garde fermées ses propres fonctions d’export, de mot de passe du proxy et d’automatisation. Cela évite les erreurs et garde les gens honnêtes honnêtes. Mais cela ne peut pas empêcher une personne déterminée, qui a déjà les données sur son ordinateur, de copier un cookie par d’autres moyens.

Il en va de même pour le retrait d’un accès. **Stop sharing** ou le retrait d’un membre remplace la clé du profil : la personne ne peut plus rien lire de ce qui est enregistré ensuite, et ses ordinateurs suppriment leurs copies à la prochaine synchronisation. Les copies déjà téléchargées ne peuvent pas être rappelées.

En résumé : partagez avec des personnes de confiance, donnez à chacun le rôle et les droits minimaux qui lui permettent de travailler, et si quelqu’un part en mauvais termes, déconnectez aussi les comptes concernés de leurs sites et changez leurs mots de passe.

## Bien démarrer

Une équipe de plusieurs personnes a besoin d’une formule avec des sièges pour chacune : Pro (3 sièges), Team (10) ou Scale (30). Les sièges supplémentaires coûtent 2 $ par mois chacun sur Team, jusqu’à 100 au total, et 2,50 $ par mois chacun sur Scale, jusqu’à 200 au total ; au-delà, contactez-nous. Les guides détaillent chaque étape : [espaces de travail, rôles et invitations](/docs/teams/workspaces), [partage, droits et transferts](/docs/teams/sharing) et [journaux d’audit et d’activité](/docs/teams/activity-log).
