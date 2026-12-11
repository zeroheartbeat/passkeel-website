---
title: "Verrouiller, masquer, se déconnecter : protéger ses profils sur un ordinateur partagé"
description: "Vos profils sont au bureau et à la maison : qui peut les ouvrir ? Ce que protègent le PIN, le masquage, la fermeture après inactivité et la déconnexion."
date: 2026-12-06
tags: ['sécurité', 'guides', 'plusieurs ordinateurs']
---

Emporter vos profils [entre le bureau et la maison](/blog/office-and-home-profiles-everywhere) est pratique, mais cela signifie qu’ils se trouvent sur plus d’un ordinateur. À la maison, c’est généralement sans conséquence. Au bureau, un collègue peut s’asseoir à votre place pendant une réunion, le PC peut être partagé avec l’équipe suivante, ou le service informatique peut confier votre machine à quelqu’un d’autre l’an prochain.

PassKeel propose quelques protections précisément pour ces situations, et ce sont des outils différents pour des risques différents. Cet article explique chacun d’eux simplement, y compris ce contre quoi il ne protège pas.

## Un seul PIN pour votre compte

Le verrouillage et le masquage utilisent tous deux votre **PIN de compte** : un PIN à 6 chiffres qui, comme l’explique l’application, ouvre tous les profils verrouillés et affiche les profils masqués, sur tous vos ordinateurs. Vous ne le définissez qu’une seule fois.

PassKeel vous invite à le créer (**Create your PIN**) la première fois que vous verrouillez ou masquez un profil ; vous pouvez aussi le définir ou le modifier dans **Settings > Security**. Le même PIN fonctionne sur votre PC de bureau et sur celui de la maison. Il est vérifié sur votre ordinateur et n’est jamais envoyé aux serveurs de PassKeel.

## Lock with PIN : pour les profils dont un inconnu pourrait abuser

Ouvrez l’éditeur d’un profil, allez dans l’onglet **Security** et activez **Lock with PIN**. Les cookies et identifiants enregistrés du profil sont chiffrés, et son ouverture demande votre PIN, sur chaque ordinateur.

Quelques points à connaître :

- Après la saisie de votre PIN, PassKeel ne le redemande pas pendant **5 minutes** (depuis PassKeel 2.1.4) : les profils verrouillés s’ouvrent, les verrous se modifient et les profils masqués s’affichent sans nouvelle demande. Les 5 minutes partent de votre PIN et ne sont pas prolongées par l’utilisation. Elles prennent fin plus tôt si vous choisissez **Hide hidden profiles now**, verrouillez Windows, vous déconnectez ou fermez la fenêtre de PassKeel, et quand le PIN est modifié ou réinitialisé. Le PIN n’est jamais enregistré sur le disque.
- Le verrouillage se synchronise : un profil verrouillé à la maison l’est aussi au bureau.
- Les profils verrouillés affichent un cadenas dans la liste. Retirer le verrouillage nécessite le PIN.
- Les scripts qui ouvrent un profil verrouillé via l’API locale doivent envoyer le PIN à chaque ouverture.

Utilisez-le pour les profils qui comptent : comptes de paiement et d’administration, comptes clients avec de l’argent, tout ce que vous ne voudriez pas voir ouvert par la première personne assise à votre bureau.

**Les erreurs sont limitées.** Les quatre premiers PIN erronés d’affilée ne coûtent rien ; du 5e au 9e, vous devez patienter avant la tentative suivante (30 secondes, puis davantage, jusqu’à 5 minutes). Après 10 erreurs, le PIN est désactivé sur cet ordinateur jusqu’à sa réinitialisation avec le mot de passe de votre compte. Vous l’avez oublié ? **Forgot PIN?** et le mot de passe de votre compte permettent d’en définir un nouveau, sans rien perdre : vos profils verrouillés s’ouvrent avec le nouveau PIN.

## Hide : garder un profil hors de vue

Dans ce même onglet **Security**, activez **Hide** : le profil disparaît de la liste, de la recherche et de l’API jusqu’à ce que vous affichiez les profils masqués. Les profils masqués disparaissent aussi des groupes, des compteurs et de l’automatisation, et l’état masqué se synchronise sur vos autres ordinateurs.

Pour les voir, choisissez **⋯ > Show hidden profiles…** et saisissez votre PIN. Ils redisparaissent d’eux-mêmes quand Windows se verrouille, après 10 minutes d’inutilisation, quand vous vous déconnectez et quand vous fermez PassKeel. Vous pouvez aussi les masquer immédiatement avec **Hide hidden profiles now** dans **Settings > Security**, un bon réflexe avant de quitter votre bureau.

L’application est claire sur cette limite, et nous aussi : masquer n’est pas chiffrer, cela garde seulement le profil hors de vue ; pour protéger ses données, verrouillez-le avec votre PIN. Le masquage empêche un collègue qui jette un œil à votre liste de voir le nom d’un profil. Le verrouillage l’empêche de l’ouvrir. Pour les profils qui doivent rester privés, utilisez les deux.

## Close when idle : ne pas laisser un profil ouvert devant un bureau vide

Un verrou ne protège qu’un profil fermé. Si vous laissez un profil verrouillé ouvert et que vous vous éloignez, il est ouvert. **Close when idle**, également dans l’onglet **Security**, ferme un profil que personne n’utilise : après 5, 15 (par défaut), 30 ou 60 minutes, ou un délai personnalisé. PassKeel tient compte de l’utilisation de la souris et du clavier dans la fenêtre du profil, et les profils qui exécutent une automatisation restent ouverts. Une minute avant, une notification propose **Keep open**.

Combiné à **Lock with PIN**, cela signifie qu’un profil oublié au bureau se reverrouille de lui-même au bout d’un moment.

<a id="signing-out-of-a-shared-or-office-pc"></a>

## Se déconnecter d’un PC partagé ou de bureau

Choisissez **Sign out** en bas du menu. Vos profils restent sur l’ordinateur mais, comme l’indique l’application, ils sont masqués jusqu’à votre prochaine connexion, et une personne qui se connecte ici avec un autre compte ne peut pas les voir. Chaque profil appartient à un seul compte : une autre personne qui se connecte à PassKeel sur le même PC ne voit que ses propres profils.

Sur un ordinateur que vous partagez ou que vous allez rendre, cochez **Also remove this account's profiles from this computer**. Cette option est prévue pour les ordinateurs partagés : les profils synchronisés restent dans votre compte et reviennent quand vous vous connectez sur n’importe quel ordinateur. PassKeel vous prévient d’abord si un profil n’a jamais été synchronisé, car il serait perdu, et confirme avec **Remove and sign out**.

Avant la fin de la session, la déconnexion ferme vos profils ouverts (**Close and sign out**) et termine les envois en attente : vous ne laissez donc pas vos dernières modifications sur le PC du bureau.

**Portable perdu, ou PC du bureau resté connecté ?** Depuis n’importe quel autre ordinateur, ouvrez **Account > Computers** et choisissez **Sign out** à côté de l’appareil concerné. Cela met fin à ses sessions et libère les profils qui y sont ouverts. Si vous activez la connexion en deux étapes (**Account**, rubrique **Security**), quelqu’un qui découvrirait votre mot de passe ne pourrait toujours pas se connecter sur un nouvel ordinateur sans votre téléphone.

## Delete forever : disparu de votre compte

Parfois, la bonne réponse est de se débarrasser complètement d’un profil. Le placer dans la **Trash** le garde restaurable pendant 30 jours. **Delete forever** (ou **Empty trash**) l’efface, et depuis la version 2.1.3 cela inclut le cloud : selon la confirmation, les cookies, connexions et données de navigation du profil sont effacés de cet ordinateur et du cloud de votre compte, afin qu’il ne revienne pas sur vos autres ordinateurs.

Ce qui se passe sur vos autres ordinateurs : en une minute environ, ils constatent que le profil a disparu de votre cloud. Une copie qui y était seulement listée disparaît ; une copie dont les fichiers avaient été téléchargés passe dans la corbeille de cet ordinateur, synchronisation désactivée. Si vous supprimez un profil sensible à la maison, pensez donc à vider aussi la corbeille du PC de bureau. Pour en savoir plus : [supprimer un profil pour de bon](/blog/deleting-a-profile-everywhere).

## Ce que ces protections ne peuvent pas faire

Soyons clairs sur les limites :

- Masquer n’est pas chiffrer. Verrouiller, si.
- Un verrou protège un profil fermé. Un profil ouvert sur un poste non verrouillé et laissé sans surveillance est ouvert ; verrouillez Windows quand vous vous éloignez (cela masque aussi les profils masqués).
- Un logiciel qui s’exécute sous votre propre utilisateur Windows peut accéder aux mêmes clés que PassKeel. Le PIN protège contre une personne au clavier et contre des fichiers copiés, pas contre un logiciel malveillant installé sur votre session.
- Si quelqu’un a déjà copié des données depuis un profil ouvert, aucun réglage ne peut les récupérer. Changez les mots de passe des sites concernés.

## Une configuration raisonnable pour le bureau et la maison

1. Créez votre PIN une fois pour toutes dans **Settings > Security**.
2. Verrouillez les profils qui donnent accès à de l’argent, à des droits d’administration ou à des données clients.
3. Masquez ceux dont vous préférez que personne ne voie même le nom, et verrouillez-les aussi.
4. Activez **Close when idle** pour les profils verrouillés que vous utilisez au bureau.
5. Verrouillez Windows quand vous quittez votre poste, et utilisez **Hide hidden profiles now** si vous aviez affiché les profils masqués.
6. Sur un PC partagé, déconnectez-vous avec **Also remove this account's profiles from this computer**.

La documentation détaille chaque étape : [profils verrouillés par PIN et profils masqués](/docs/profiles/protection) et [sécurité du compte](/docs/account/security). Pour le volet synchronisation de cette même routine, lisez [bureau et maison : les mêmes profils sur chaque ordinateur](/blog/office-and-home-profiles-everywhere).
