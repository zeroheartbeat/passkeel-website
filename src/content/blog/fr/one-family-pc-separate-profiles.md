---
title: 'Un PC familial : que les comptes de chacun restent les siens'
description: 'Comment un foyer qui partage un PC Windows garde les connexions de chacun séparées avec PassKeel : comptes personnels, verrou par PIN, profils masqués et déconnexion.'
date: 2026-12-16
tags: ['security', 'guides']
---

Dans beaucoup de foyers, il y a un ordinateur que tout le monde utilise. Une conjointe y paie les factures, un fils adulte y consulte sa banque et sa messagerie de l’université, un colocataire y gère le soir une petite boutique en ligne. Chacun reste connecté à ses propres sites, et tôt ou tard quelqu’un ouvre le navigateur et tombe dans la boîte de réception d’un autre.

Cet article s’adresse à ces foyers. Il montre comment configurer PassKeel pour que les connexions de chacun restent les siennes sur un PC partagé, quelle protection utiliser contre quel risque, et où se trouvent les limites. Il ne s’agit pas de surveiller ou de contrôler les autres, mais de donner à chacun son propre espace sur un ordinateur commun.

## Commencez par Windows, si possible

La séparation la plus solide sur un PC familial vient de Windows lui-même : **un compte Windows par personne**. PassKeel s’installe pour votre utilisateur Windows uniquement, ne demande pas de droits d’administrateur et garde ses données dans le dossier propre à cet utilisateur. Si chacun ouvre sa session Windows et installe PassKeel depuis le Microsoft Store, chacun a donc un PassKeel entièrement séparé, avec ses propres profils, réglages et identifiants.

Si votre foyer peut le faire, faites-le. Ne donnez les droits d’administrateur qu’aux personnes qui s’occupent de l’ordinateur, et verrouillez Windows quand vous vous absentez (touche Windows + L). Tout ce qui suit reste utile, mais s’appuie sur cette base.

Beaucoup de familles partagent pourtant une seule session Windows. La suite de cet article s’adresse surtout à elles.

## Un compte PassKeel par personne

Toute personne qui utilise PassKeel a un compte PassKeel, et le forfait Free ne demande pas de carte. Il comprend jusqu’à **5 profils** par compte, avec les proxys, les extensions et le verrouillage par PIN ; la synchronisation chiffrée commence avec Solo. Pour la plupart des gens à la maison, cinq profils séparés (banque, e-mail, achats, travail et un de réserve) suffisent largement.

La règle est donc simple : **chaque personne crée son propre compte** dans l’application, avec **Create a free account** sur la page de connexion, et se connecte avec sa propre adresse e-mail et son propre mot de passe.

Pourquoi des comptes séparés plutôt qu’un compte commun ? Parce que PassKeel tient les comptes à part pour vous. Quand vous choisissez **Sign out** en bas du menu, l’application l’explique ainsi : vos profils restent sur cet ordinateur mais sont masqués jusqu’à votre prochaine connexion, et quiconque se connecte ici avec un autre compte ne peut pas les voir. Chaque profil appartient à un seul compte. Quand votre conjoint se connecte à son compte sur le même PC, il voit ses profils, pas les vôtres.

La déconnexion ferme aussi vos profils ouverts après les avoir enregistrés (**Close and sign out**), pour ne pas laisser de session en cours à la personne suivante.

Activez aussi **Two-step sign-in** (dans **Account**, sous **Security**). Même quelqu’un qui vous a vu taper votre mot de passe ne pourra pas se connecter à votre compte sur un autre ordinateur sans le code de votre téléphone.

## Pourquoi un compte commun ne sépare pas les personnes

Il est tentant de créer un seul compte PassKeel pour toute la famille et de donner un profil à chacun. C’est pratique, mais cela ne sépare pas les personnes.

Les protections de PassKeel reposent sur **un seul PIN de compte** : un PIN à 6 chiffres qui, selon l’application, ouvre chaque profil verrouillé et affiche les profils masqués, sur tous vos ordinateurs. Dans un même compte, quiconque connaît ce PIN peut ouvrir tous les profils verrouillés. Il n’y a pas un PIN pour maman et un autre pour papa. Si les comptes de chacun doivent rester les siens, chaque personne a besoin de son propre compte PassKeel et de son propre PIN.

Un compte commun au foyer peut quand même être utile pour ce qui est vraiment partagé, comme un service de streaming commun. Gardez-le pour cela, et gardez les connexions personnelles dans des comptes personnels.

## Lock with PIN pour les profils qui comptent

Dans votre propre compte, certains profils comptent plus que d’autres. Votre banque ou l’administration de votre boutique ne devraient pas s’ouvrir simplement parce que quelqu’un a cliqué dessus.

Ouvrez l’éditeur du profil, allez dans l’onglet **Security** et activez **Lock with PIN**. Ses cookies et identifiants enregistrés sont chiffrés, et son ouverture demande votre PIN. PassKeel vous invite à **Create your PIN** la première fois ; vous pouvez aussi le définir ou le changer dans **Settings > Security**. Le PIN est vérifié sur votre ordinateur et n’est jamais envoyé aux serveurs de PassKeel.

Une fois saisi, PassKeel ne le redemande pas pendant **5 minutes**, ce qui permet d’ouvrir plusieurs profils verrouillés à la suite. Ce délai prend fin plus tôt si vous verrouillez Windows, vous déconnectez ou fermez la fenêtre de PassKeel.

Deviner ne mène pas loin non plus. À partir du 5e PIN erroné d’affilée, il faut attendre avant l’essai suivant, jusqu’à 5 minutes, et après 10 essais erronés le PIN est désactivé sur cet ordinateur jusqu’à sa réinitialisation avec le mot de passe du compte. Si vous l’oubliez vous-même, **Forgot PIN?** et votre mot de passe de compte en définissent un nouveau, sans rien perdre.

## Hide pour les profils au nom privé

Parfois, le nom d’un profil en dit plus que vous ne le voudriez : une recherche d’emploi, un portail médical, une surprise en préparation. Dans le même onglet **Security**, activez **Hide**. Le profil quitte la liste, la recherche et l’API jusqu’à ce que vous affichiez les profils masqués.

Pour les voir, choisissez **⋯ > Show hidden profiles…** et saisissez votre PIN. Ils disparaissent d’eux-mêmes quand Windows se verrouille, après 10 minutes sans utilisation, à la déconnexion et à la fermeture de PassKeel. Si vous passez l’ordinateur à quelqu’un, **Hide hidden profiles now** dans **Settings > Security** les masque immédiatement.

L’application est honnête sur la limite, et nous aussi : masquer n’est pas chiffrer, cela garde seulement le profil hors de vue. Verrouillez-le avec votre PIN pour protéger ses données. Pour tout ce qui est privé, utilisez les deux.

## Close when idle, pour les fois où l’on oublie

Tout le monde quitte l’ordinateur en vitesse un jour ou l’autre. Un profil verrouillé encore ouvert est ouvert. **Close when idle**, aussi dans l’onglet **Security**, ferme un profil que personne n’utilise après 5, 15 (par défaut), 30 ou 60 minutes, ou un délai de votre choix. Une minute avant, un avis propose **Keep open**. Avec un verrou, le profil redemandera votre PIN la fois suivante.

## Partager quelque chose volontairement

Parfois, vous voulez vraiment qu’un membre de la famille utilise l’un de vos profils, par exemple le compte du fournisseur d’électricité du foyer. Plutôt que de donner le mot de passe, vous pouvez partager le profil avec son compte PassKeel : choisissez **Share…**, ajoutez son adresse e-mail et laissez la permission sur **Open**. Le profil doit être synchronisé pour être partagé, ce qui demande Solo ou une formule supérieure. L’autre personne l’ouvre alors depuis son propre compte, et vous pouvez arrêter le partage plus tard.

L’application prévient à juste titre : quiconque peut ouvrir un profil peut, avec un peu d’effort, copier ses cookies. Ne partagez qu’avec des personnes de confiance. En famille, c’est généralement le cas, mais il vaut mieux le savoir. Le [guide du partage](/docs/teams/sharing) donne les détails.

## Ce que cette configuration ne fait pas

Pour être clair sur les limites :

- **Ce n’est pas un contrôle parental.** PassKeel ne filtre pas les sites et ne limite pas le temps d’écran. Utilisez pour cela les outils de Windows et de votre box.
- **Une même session Windows est un mur plus faible.** Si tout le monde utilise un seul compte Windows, tout ce qui tourne sous cet utilisateur peut atteindre les mêmes fichiers et clés. Les verrous protègent contre une personne au clavier, pas contre un logiciel malveillant. Des comptes Windows séparés sont préférables.
- **Un profil ouvert devant un bureau vide est ouvert.** Verrouillez Windows quand vous vous éloignez.
- **Ce n’est pas un VPN** et cela ne rend personne anonyme. Cela sépare les cookies et les connexions.

## Une configuration pour un PC familial partagé

1. Si possible, donnez à chaque personne son propre compte Windows. Sinon, partagez-en un et suivez les étapes ci-dessous.
2. Chaque personne crée son propre compte PassKeel et active la connexion en deux étapes.
3. Chaque personne définit son PIN dans **Settings > Security**.
4. Verrouillez les profils liés à de l’argent ou à du courrier privé ; masquez ceux dont le nom est privé, et verrouillez-les aussi.
5. Activez **Close when idle** pour les profils verrouillés.
6. Quand vous avez fini, choisissez **Sign out**, ou au moins verrouillez Windows.

Pour en savoir plus sur ces protections, voir [verrouiller, masquer et se déconnecter sur un ordinateur partagé](/blog/lock-and-hide-profiles-on-shared-computers), [séparer travail et vie privée sur un seul portable](/blog/work-and-personal-on-one-laptop) et la documentation sur les [profils verrouillés par PIN et masqués](/docs/profiles/protection).

## Pour commencer

PassKeel est gratuit pour démarrer, et le forfait Free inclut 5 profils. [Téléchargez-le depuis le Microsoft Store](/download), créez votre compte et votre premier profil. Montrez ensuite aux autres membres du foyer comment faire, pour que chacun ait son propre espace.
