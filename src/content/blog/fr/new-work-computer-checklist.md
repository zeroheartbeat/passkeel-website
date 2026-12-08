---
title: "Check-list : installer PassKeel sur un nouvel ordinateur de travail"
description: "Nouveau PC au bureau, ordinateur en plus à la maison ou vieux portable à retirer ? Ce qui suit tout seul, ce qu’il faut refaire sur chaque poste et comment laisser l’ancien propre."
date: 2026-12-06
tags: ['guides', 'synchronisation', 'plusieurs ordinateurs']
---

Les nouveaux ordinateurs arrivent rarement au bon moment : un PC de remplacement au bureau, un portable pour le télétravail, un second poste chez un client. Grâce à la synchronisation cloud, l’essentiel de votre configuration PassKeel vous suit tout seul. Quelques éléments restent volontairement propres à chaque ordinateur, et un ancien ordinateur doit être laissé propre. Voici la check-list que nous suivrions.

## Sur le nouvel ordinateur

**1. Installez PassKeel.** [Téléchargez-le depuis le Microsoft Store](/download) (ou avec winget). Il inclut le moteur du navigateur Keel : rien d’autre à récupérer. Le [guide d’installation](/docs/getting-started/install) donne les détails.

**2. Connectez-vous avec votre compte habituel.** Pas avec un nouveau : chaque profil appartient à un seul compte, et seuls les profils de ce compte vous suivent. Si vous avez activé la connexion en deux étapes, gardez votre application d’authentification à portée de main.

**3. Laissez vos profils arriver.** La synchronisation est activée par défaut tant que vous êtes connecté. Vos profils apparaissent en une minute environ ; si vous êtes pressé, **⋯ > Check for new profiles** les récupère immédiatement. Chacun affiche **In the cloud** jusqu’à sa première ouverture, puis se télécharge : vous ne téléchargez donc que les profils que vous utilisez vraiment sur cet ordinateur.

**4. Vérifiez que votre PIN fonctionne.** Le PIN de votre compte est le même sur tous vos ordinateurs, et les profils verrouillés ou masqués le restent ici aussi. Ouvrez un profil verrouillé pour vérifier, et utilisez **⋯ > Show hidden profiles…** si vous avez besoin des profils masqués. Voir [profils verrouillés par PIN et profils masqués](/docs/profiles/protection).

**5. Ajoutez à nouveau vos extensions.** La bibliothèque d’extensions, et le choix des extensions utilisées par chaque profil, sont propres à chaque ordinateur : installez-les donc ici et attribuez-les aux profils qui en ont besoin. Les données des extensions elles-mêmes (leurs réglages dans chaque profil) sont, elles, synchronisées. Voir [extensions](/docs/profiles/extensions).

**6. Recréez ce qui est propre à chaque ordinateur.** Les modèles, les enregistrements et planifications d’automatisation, les clés d’API locales et les réglages de l’application ne sont pas synchronisés. Si vous utilisez l’API locale depuis des scripts sur cet ordinateur, créez-y une nouvelle clé d’API plutôt que d’en copier une.

**7. Vérifiez l’écran et la carte graphique.** Un profil conserve sa taille d’écran et la carte graphique qu’il annonce, quel que soit l’ordinateur où il s’ouvre. Si vous utiliserez surtout un profil sur cet ordinateur et que son écran n’a pas la même taille, **Fit this monitor** dans l’onglet Fingerprint du profil adopte cet écran sans rien changer d’autre. Sur un portable doté de deux cartes graphiques, réglez **Settings > Browser > Graphics processor** comme sur votre autre ordinateur. [Profils sur d’autres ordinateurs](/docs/profiles/other-computers) explique pourquoi.

**8. Activez « Close when idle » pour les profils sensibles** que vous utiliserez à ce poste : un profil resté ouvert devant un bureau vide se ferme alors et, s’il est verrouillé, se verrouille à nouveau. Pour en savoir plus : [verrouiller, masquer, se déconnecter](/blog/lock-and-hide-profiles-on-shared-computers).

## Votre premier jour avec deux ordinateurs

Si vous ouvrez un profil sur le nouvel ordinateur alors qu’il est encore ouvert sur l’ancien, PassKeel vous le signale et propose **Ask to close it there**. Entre ordinateurs de votre propre compte, l’autre poste enregistre le profil, l’envoie et vous le passe aussitôt. Ensuite, la routine est simple : fermez vos profils en quittant un ordinateur et ouvrez-les sur l’autre. Le [guide bureau et maison](/blog/office-and-home-profiles-everywhere) détaille tout cela, y compris ce qui se passe si un profil se retrouve avec deux versions.

## Laisser l’ancien ordinateur propre

Si l’ancien ordinateur retourne au service informatique, passe à un collègue ou part au recyclage :

**1. Fermez vos profils** sur cet ordinateur, pour que leurs dernières modifications soient envoyées.

**2. Vérifiez que tout est synchronisé.** Les profils que vous avez laissés en **Only on this computer** ne sont pas dans le cloud. Activez **Sync this profile** dans leur boîte de dialogue **Sync…** si vous voulez les conserver.

**3. Déconnectez-vous et supprimez vos profils.** Choisissez **Sign out** et cochez **Also remove this account's profiles from this computer**. PassKeel vous avertit si un profil n’a jamais été synchronisé, car il serait perdu, et termine les envois en attente avant de vous déconnecter. Les profils synchronisés reviennent sur n’importe quel ordinateur où vous vous connectez.

**4. Vous l’avez déjà donné ?** Depuis n’importe quel autre ordinateur, **Account > Computers** liste les ordinateurs connectés à votre compte. **Sign out** à côté de l’ancien met fin à ses sessions et libère les profils qui y étaient ouverts.

## Entretien

- Un coup d’œil de temps en temps à **Account > Computers** est utile : déconnectez tout ce que vous ne reconnaissez pas ou n’utilisez plus, et changez votre mot de passe en cas de doute.
- Les ordinateurs ne sont pas décomptés de votre formule : inutile d’en retirer un pour en ajouter un autre.
- Vérifiez la taille de vos synchronisations si le nouvel ordinateur a une connexion lente : [alléger la synchronisation des profils](/blog/keeping-profile-sync-small) explique ce qui est exclu et comment en exclure davantage.
