---
title: 'Saisissez votre PIN une fois, travaillez 5 minutes : PassKeel 2.1.4'
description: 'PassKeel 2.1.4 ne demande plus votre PIN à chaque clic. Ce que couvrent les 5 minutes, ce qui les termine plus tôt, et pourquoi vos profils verrouillés restent protégés.'
date: 2026-12-11
tags: ['security', 'product']
---

Si vous gardez quelques profils PassKeel verrouillés (votre banque, le compte publicitaire d’un client, l’accès administrateur de votre boutique), vous avez sans doute vu la demande de PIN plus souvent que vous ne l’auriez voulu. Ouvrir un profil : PIN. Ouvrir le suivant : encore le PIN. Afficher vos profils masqués, puis en déverrouiller un : PIN, PIN.

C’était voulu. Les versions précédentes ne gardaient aucun état « déverrouillé pour un moment », donc chaque action le demandait. C’était sûr, et c’était fatigant. PassKeel 2.1.4, disponible dans le Microsoft Store, change cela d’une petite façon que vous remarquerez tous les jours :

**Après la saisie de votre PIN, PassKeel ne le redemande pas pendant 5 minutes.**

Cet article explique ce que couvrent ces 5 minutes, ce qui y met fin plus tôt, et pourquoi ce changement n’affaiblit pas la protection de vos profils verrouillés. Il s’adresse à toute personne qui utilise PassKeel sur son propre ordinateur ; si vous utilisez l’automatisation, une courte section vous est réservée vers la fin.

## Petit rappel : ce que protège le PIN

PassKeel a un **PIN à 6 chiffres** pour tout votre compte. Il ouvre chaque profil verrouillé et affiche les profils masqués, sur tous vos ordinateurs. Vous ne le définissez qu’une fois.

Vous l’utilisez à deux endroits :

- **Lock with PIN** (onglet **Security** du profil) chiffre les cookies et les identifiants enregistrés du profil. Sans votre PIN, le profil ne peut s’ouvrir sur aucun ordinateur.
- **Hide** retire un profil de la liste, de la recherche et de l’API jusqu’à ce que vous choisissiez **Show hidden profiles…** et saisissiez votre PIN. Comme le dit l’application, masquer n’est pas chiffrer : cela garde seulement le profil hors de vue. Utilisez les deux pour les profils qui doivent rester privés.

Votre PIN est vérifié sur votre ordinateur et n’est jamais envoyé aux serveurs de PassKeel. Nous expliquons comment choisir entre ces protections dans [Verrouiller, masquer et se déconnecter](/fr/blog/lock-and-hide-profiles-on-shared-computers).

## Ce qui change dans la 2.1.4

Quand vous saisissez le bon PIN dans l’application PassKeel, une fenêtre de 5 minutes commence. Pendant celle-ci :

- **Les profils verrouillés s’ouvrent sans demande.** Ouvrez votre profil bancaire, fermez-le, ouvrez celui de votre client : un seul PIN pour les deux.
- **Les verrous se modifient sans demande.** Activer ou désactiver **Lock with PIN** pour un autre profil ne redemande rien.
- **Les profils masqués s’affichent sans demande.** Affichez-les, trouvez celui qu’il vous faut et ouvrez-le, avec le même PIN.
- **Ouvrir plusieurs profils verrouillés à la fois ne demande qu’une fois.** Sélectionnez cinq profils verrouillés et lancez-les ensemble : vous saisissez le PIN pour le premier, les autres suivent.

La demande le dit désormais elle-même : « This profile is locked. Enter your PIN to open it. PassKeel won’t ask again for 5 minutes. »

Les 5 minutes partent du moment où vous avez saisi votre PIN. Utiliser PassKeel ne les prolonge pas. Ensuite, le prochain profil verrouillé redemande le PIN, et 5 nouvelles minutes commencent.

## Ce qui met fin aux 5 minutes plus tôt

La fenêtre est pensée pour « je suis à mon bureau et je travaille », donc tout ce qui suggère que vous vous êtes éloigné la ferme aussitôt :

- **Vous verrouillez Windows** (touche Windows + L, ou l’écran se verrouille tout seul).
- **Vous choisissez Hide hidden profiles now** dans **Settings > Security**. Utilisez-le quand quelqu’un s’approche de votre bureau.
- **Vous vous déconnectez de PassKeel.**
- **Vous fermez la fenêtre de PassKeel.**
- **Votre PIN est modifié ou réinitialisé**, ou désactivé après trop d’essais erronés.

Les mêmes événements masquent aussi à nouveau vos profils masqués, donc les deux fonctionnent ensemble : vous vous éloignez, vous verrouillez Windows, et à votre retour vos profils masqués sont hors de vue et le prochain profil verrouillé demande votre PIN.

## Pourquoi c’est toujours sûr

Question légitime : si PassKeel ne demande plus, quelque chose ne reste-t-il pas déverrouillé ?

**La protection sur le disque ne change pas.** Les cookies et identifiants enregistrés d’un profil verrouillé restent chiffrés sur votre ordinateur, et dans le cloud si vous le synchronisez. Les 5 minutes ne déchiffrent rien à l’avance ; elles signifient seulement que PassKeel peut ouvrir le profil suivant pour vous sans nouvelle demande.

**Rien n’est écrit.** PassKeel garde les 5 minutes en mémoire uniquement. Elles ne sont jamais enregistrées sur le disque ni envoyées nulle part, donc elles ne survivent ni à la fermeture de la fenêtre, ni à la déconnexion, ni au redémarrage de l’ordinateur.

**Seul vous, dans l’application, bénéficiez des 5 minutes.** Les scripts et les clés d’API, non. Voir plus bas.

**Les essais erronés restent limités.** À partir du 5e PIN erroné, PassKeel vous fait attendre avant l’essai suivant (30 secondes d’abord, jusqu’à 5 minutes). Après 10 essais erronés, le PIN est désactivé sur cet ordinateur jusqu’à ce que vous le réinitialisiez avec le mot de passe de votre compte.

En bref, les 5 minutes protègent contre la même chose qu’avant (quelqu’un qui ne connaît pas votre PIN) et suppriment seulement les demandes qui vous protégeaient de vous-même.

## Quelques exemples du quotidien

**La routine du matin.** Vous ouvrez vos trois profils clients verrouillés pour vérifier les commandes de la nuit. Avant la 2.1.4, cela faisait trois PIN ; maintenant, un seul.

**Retrouver un profil masqué.** Vous gardez quelques profils masqués sur un PC familial. Vous les affichez avec votre PIN, ouvrez celui qu’il vous faut, et rien ne vous est redemandé. Quand vous verrouillez Windows pour vous absenter, ils sont de nouveau masqués.

**Quelqu’un passe à votre bureau.** Choisissez **Hide hidden profiles now** dans **Settings > Security**, ou verrouillez simplement Windows. Les deux mettent fin aux 5 minutes immédiatement.

Si vous utilisez PassKeel [au bureau et à la maison](/fr/blog/office-and-home-profiles-everywhere), les mêmes règles s’appliquent sur chaque ordinateur, et les 5 minutes de l’un ne valent pas sur l’autre.

## Si vous utilisez la Local API ou l’automatisation

Rien ne change pour l’automatisation. Un script qui ouvre un profil verrouillé via la [Local API](/fr/docs/local-api) envoie toujours le PIN avec chaque requête d’ouverture, et les clés d’API n’obtiennent jamais la fenêtre de 5 minutes, même juste après la saisie de votre PIN dans l’application. C’est voulu : un script qui tourne sans surveillance ne doit pas hériter d’un déverrouillage fait à la main. Voir [L’automatisation avec la Local API](/fr/blog/automation-with-the-local-api) pour la façon dont les scripts ouvrent les profils.

## Pour commencer

PassKeel 2.1.4 est disponible dans le Microsoft Store, et le Store met PassKeel à jour tout seul. Si vous l’avez déjà installé depuis le Store, vous recevrez la 2.1.4 automatiquement ; vous pouvez aussi ouvrir **Library** dans le Store et choisir **Get updates** pour mettre à jour tout de suite.

Nouveau sur PassKeel ? [Obtenez-le dans le Microsoft Store](/fr/download), créez votre premier profil et définissez votre PIN la première fois que vous verrouillez ou masquez un profil. Tous les détails sont dans [Profils verrouillés par PIN et profils masqués](/fr/docs/profiles/protection).
