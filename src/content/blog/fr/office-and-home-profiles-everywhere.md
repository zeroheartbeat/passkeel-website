---
title: "Bureau et maison : les mêmes profils sur chaque ordinateur"
description: "Un PC au bureau, un autre à la maison ? Emportez vos profils PassKeel : second ordinateur, synchro automatique, déconnexion sûre et conflits de versions."
date: 2026-12-06
tags: ['synchronisation', 'guides', 'plusieurs ordinateurs']
---

Beaucoup de personnes qui gèrent plusieurs profils de navigateur ne travaillent pas à un seul bureau. Vous êtes au bureau trois jours par semaine et chez vous les deux autres. Ou vous avez un ordinateur fixe au travail et un portable que vous emportez partout. Dans tous les cas, vous voulez les mêmes profils aux deux endroits : connectés aux mêmes comptes, avec les mêmes onglets, le même proxy et la même identité d’appareil, sans copier de dossiers sur une clé USB.

C’est précisément le rôle de la synchronisation cloud de PassKeel. Cet article déroule la routine bureau-maison dès le premier jour, ainsi que les détails qui la rendent sûre : ce qui se passe quand vous vous connectez sur un second ordinateur, quand ont lieu les envois, pourquoi un profil n’est pas retéléchargé sur l’ordinateur qui l’a utilisé en dernier, pourquoi la déconnexion attend la fin des envois, et ce que fait PassKeel quand le même profil a été utilisé aux deux endroits.

## Premier jour : connexion sur le second ordinateur

Installez PassKeel sur votre PC personnel et connectez-vous avec le compte que vous utilisez au bureau. Rien à exporter ni à importer, rien à activer : la synchronisation est **activée par défaut** tant que vous êtes connecté, dans toutes les formules à partir de Solo (avec Free, les profils restent sur un seul ordinateur).

En une minute environ, vos profils du bureau apparaissent dans la liste. Leurs noms, groupes, étiquettes, notes, paramètres et proxys arrivent immédiatement. Les fichiers des profils (cookies, stockage, identifiants, etc.) ne se téléchargent pas tous d’un coup : chaque profil affiche **In the cloud** jusqu’à ce que vous l’ouvriez, et se télécharge à sa première ouverture. Un ordinateur personnel qui n’ouvre jamais que trois de vos trente profils ne télécharge que ces trois-là.

Chaque personne peut utiliser PassKeel sur autant de ses propres ordinateurs qu’elle le souhaite ; les ordinateurs ne sont pas décomptés de votre formule.

## Ce qui voyage avec un profil

Un profil synchronisé emporte tout ce qui fait de lui ce profil : cookies, stockage local et IndexedDB, identifiants enregistrés, fenêtres et onglets ouverts (pour que « Reprendre là où je m’étais arrêté » fonctionne aux deux endroits), données des extensions, son proxy mot de passe compris, et chaque paramètre d’empreinte. Son **verrouillage par PIN** et son état **masqué** voyagent aussi, ce qui compte pour la [seconde moitié de cette histoire](/blog/lock-and-hide-profiles-on-shared-computers).

L’identité d’appareil reste la même sur les deux ordinateurs, y compris la carte graphique annoncée par le profil, même si votre PC personnel n’a pas le même matériel que celui du bureau. La page [profils sur d’autres ordinateurs](/docs/profiles/other-computers) explique ce qui change, ou non, sur un matériel différent.

Certains éléments restent sur chaque ordinateur : la bibliothèque d’extensions (chaque ordinateur installe ses extensions), les modèles, les enregistrements et planifications d’automatisation, les clés d’API et les réglages de l’application. Le tableau complet se trouve dans [fonctionnement de la synchronisation cloud](/docs/sync/how-it-works#what-is-synced).

## La routine quotidienne : rien à faire

Vous n’appuyez sur aucun bouton de synchronisation. PassKeel envoie :

- un nouveau profil quelques secondes après sa création ;
- un profil ouvert **lorsqu’il se ferme proprement**, car c’est alors que ses fichiers sont complets ;
- tout ce qui reste en attente, environ une fois par minute, le plus récemment utilisé en premier.

Après le premier envoi, seules les parties modifiées d’un profil sont transmises : la plupart des synchronisations sont donc légères. Les profils modifiés sur votre autre ordinateur arrivent environ une fois par minute, même fenêtre PassKeel fermée.

La routine est donc simple : travaillez au bureau, fermez vos profils quand vous avez fini, rentrez chez vous, ouvrez-les. Chaque envoi est chiffré sur votre ordinateur avant de le quitter ; [le fonctionnement de la synchronisation chiffrée](/blog/encrypted-sync-and-hand-over) détaille ce point, y compris le compromis que nous avons choisi pour la récupération.

## Vous avez oublié de fermer un profil au bureau ?

Cela arrive. Vous rentrez, ouvrez un profil, et PassKeel indique qu’il est ouvert sur un autre ordinateur, en le nommant. Un profil synchronisé n’est ouvert que sur un ordinateur à la fois, car deux copies d’une base de cookies ne peuvent pas être fusionnées sans risque.

Choisissez **Ask to close it there**. Comme les deux ordinateurs vous appartiennent, le PC du bureau ferme aussitôt le profil, l’enregistre, envoie ses modifications, et le profil s’ouvre chez vous, généralement en moins d’une minute. Personne n’a besoin d’intervenir au bureau, du moment que ce PC est allumé et connecté.

Si le PC du bureau a été éteint avec le profil encore ouvert, il ne peut pas répondre. Après 10 minutes sans nouvelles de sa part, PassKeel propose **Take over**, et le profil s’ouvre à partir de sa dernière version envoyée. Les modifications que le PC du bureau n’a jamais envoyées ne sont pas perdues ; nous y revenons plus bas. Le [guide du passage de relais](/docs/sync/hand-over) donne tous les détails.

## Ne pas retélécharger ce que vous avez déjà

Voici un détail qui fait gagner du temps si vos profils sont volumineux. Quand vous ouvrez un profil sur l’ordinateur qui l’a synchronisé en dernier, et que rien de plus récent n’a été envoyé depuis ailleurs, PassKeel l’ouvre immédiatement. Il ne retélécharge pas la copie cloud par-dessus une copie qu’il possède déjà.

PassKeel s’appuie pour cela sur son propre registre de ce que cet ordinateur a envoyé ou téléchargé en dernier : cela reste valable même après une déconnexion et une reconnexion. Si votre PC personnel a entre-temps envoyé une version plus récente, le PC du bureau télécharge cette nouvelle version à l’ouverture du profil, ce qui est exactement ce que vous voulez.

## La déconnexion attend la fin des envois

Imaginons que vous fermiez quelques profils en fin de journée et que vous vous déconnectiez aussitôt de PassKeel. Les envois de ces profils sont peut-être encore en cours ou en attente de leur tour.

La déconnexion s’en charge pour vous. Les profils ouverts sont d’abord fermés et enregistrés (le bouton indique **Close and sign out**), puis PassKeel termine l’envoi des profils fermés en attente avant de mettre fin à la session, en patientant jusqu’à deux minutes au total. Les modifications faites au bureau sont dans le cloud quand vous rentrez.

Si vous vous déconnectez d’un ordinateur qui ne vous appartient pas, consultez [se déconnecter d’un PC partagé ou de bureau](/blog/lock-and-hide-profiles-on-shared-computers#signing-out-of-a-shared-or-office-pc) pour l’option qui en retire vos profils.

## Quand un profil a été utilisé aux deux endroits

Le passage de relais ne garde un profil ouvert qu’à un seul endroit à la fois : la plupart des gens ne voient donc jamais de conflit. Il peut toutefois survenir quand le même profil a été modifié sur deux ordinateurs sans que l’un voie les modifications de l’autre. Les deux cas habituels :

- vous avez choisi **Open offline** à la maison (le serveur de synchronisation était injoignable) alors que le PC du bureau détenait encore le profil ;
- vous avez utilisé **Take over** à la maison, puis le PC du bureau, qui avait des modifications non synchronisées, est revenu en ligne.

PassKeel ne désigne jamais de gagnant en silence. Le statut du profil devient **Two versions**, et sa boîte de dialogue **Sync…** indique « This profile was changed on two computers. We kept both » (le profil a été modifié sur deux ordinateurs et les deux versions ont été conservées), ainsi que la version utilisée. Choisissez **Use this computer's version instead** ou **Use the other version instead**. Celle que vous choisissez devient la version actuelle sur chaque ordinateur ; l’autre reste dans la liste des versions, pour que vous puissiez revenir en arrière. Vous ne savez pas laquelle est la bonne ? Ouvrez le profil et vérifiez ce qui compte : êtes-vous connecté, les bons onglets sont-ils là ?

Par ailleurs, chaque envoi devient une version que vous pouvez restaurer (**Restore**) depuis la même boîte de dialogue. Voir [versions et conflits](/docs/sync/versions).

## Quelques bonnes habitudes

- **Fermez vos profils avant de partir.** Ce n’est pas obligatoire grâce au passage de relais, mais l’envoi a ainsi lieu pendant que vous êtes encore devant cet ordinateur.
- **N’utilisez Open offline que si vous êtes sûr** qu’aucun autre ordinateur ne détient le profil. L’option est prévue pour les coupures d’internet, et c’est la principale façon de se retrouver avec deux versions.
- **Laissez le PC du bureau connecté** si vous avez tendance à y laisser des profils ouverts, pour qu’il puisse répondre à une demande de passage de relais.
- **Gardez un profil sur un seul ordinateur** s’il ne doit jamais le quitter : désactivez **Sync this profile** dans sa boîte de dialogue **Sync…**, et son statut devient **Only on this computer**.

PassKeel fonctionne aussi hors ligne avec les profils déjà présents sur un ordinateur, à condition d’avoir joint son service au cours des 72 dernières heures.

## Et ensuite

Emporter ses profils partout signifie aussi qu’ils se trouvent sur davantage d’ordinateurs, et un PC de bureau n’est pas toujours privé. L’article complémentaire traite de cet aspect : [verrouiller, masquer et se déconnecter](/blog/lock-and-hide-profiles-on-shared-computers). Vous installez une nouvelle machine ? Voici une [check-list pour un nouvel ordinateur de travail](/blog/new-work-computer-checklist).
