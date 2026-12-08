---
title: "Comment fonctionnent la synchronisation chiffrée et le passage de relais"
description: "Comment PassKeel garde vos profils identiques sur tous vos ordinateurs : ce qui est chiffré, notre compromis sur la récupération, un ordinateur à la fois et les conflits de versions."
date: 2026-11-18
tags: ['synchronisation', 'sécurité', 'explications']
---

Un profil de navigateur, c’est beaucoup d’état : cookies et connexions, stockage local et IndexedDB, onglets ouverts, réglages des extensions, proxy, identité d’appareil. Déplacer cet état d’un ordinateur à l’autre en toute sécurité est plus difficile qu’il n’y paraît. Copiez un dossier de profil pendant que le navigateur tourne, et vous obtenez une copie corrompue. Ouvrez le même profil sur deux ordinateurs à la fois, et une série de modifications l’emporte pendant que l’autre est perdue. Envoyez-le en clair, et quiconque contrôle le serveur détient vos sessions.

La synchronisation cloud de PassKeel repose sur trois réponses : chiffrer sur l’ordinateur, n’ouvrir un profil qu’à un seul endroit à la fois, et ne jamais jeter une version en silence. Cet article les passe en revue, y compris le compromis que nous avons fait sciemment.

## Ce qui est synchronisé

Un profil synchronisé emporte tout ce qui fait de lui *ce* profil :

- son nom, ses notes, ses étiquettes et son groupe ;
- chaque paramètre d’empreinte, ses pages de démarrage et ce qui se passe à son ouverture ;
- son proxy, mot de passe compris ;
- les cookies, le stockage local, IndexedDB, les service workers et les données de site en cache ;
- les identifiants enregistrés ainsi que les fenêtres et onglets ouverts, pour que « Reprendre là où je m’étais arrêté » fonctionne sur n’importe quel ordinateur ;
- les données des extensions, comme leurs réglages.

Certains éléments restent sur chaque ordinateur : la bibliothèque d’extensions elle-même (chaque ordinateur installe ses extensions), les modèles, les enregistrements et planifications d’automatisation, les clés d’API, les réglages de l’application et les caches du navigateur. Quelques très grosses applications web conservent d’importantes bases de données hors ligne ; elles ne sont pas synchronisées, pour que les envois restent légers, mais leurs cookies et leur stockage le sont, vous restez donc connecté.

## Chiffré avant de partir

Chaque profil est chiffré sur votre ordinateur, en AES-256-GCM, **avant** d’être envoyé, et transite via TLS. Les serveurs de PassKeel stockent le résultat chiffré. Votre mot de passe ne quitte jamais votre ordinateur non plus : il déverrouille localement la clé de votre compte, et la connexion prouve que vous le connaissez sans l’envoyer.

Les envois sont incrémentiels. Après le premier envoi, seules les parties modifiées d’un profil sont transmises : la plupart des synchronisations sont donc légères. Vos données sont stockées dans l’UE, en Allemagne.

## Le compromis que nous avons choisi

Voici le point sur lequel nous voulons être parfaitement clairs. Si les profils étaient chiffrés uniquement avec une clé dérivée de votre mot de passe, un mot de passe oublié signifierait la perte définitive de tous vos profils synchronisés. D’après notre expérience, c’est pour la plupart des gens un préjudice bien plus probable que le risque dont cela protège.

PassKeel conserve donc aussi une **copie de récupération scellée** de la clé de votre compte, qui vous permet de réinitialiser un mot de passe oublié par e-mail et de garder vos profils. La clé qui l’ouvre est conservée à l’écart de notre base de données et de ses sauvegardes, et ne sert qu’aux réinitialisations de mot de passe. Conséquence : **PassKeel pourrait techniquement déchiffrer les profils synchronisés.** La synchronisation est chiffrée, mais pas de bout en bout vis-à-vis de nous, et nous ne prétendons pas le contraire.

Si un profil ne doit jamais quitter votre ordinateur, désactivez **Sync this profile** dans sa boîte de dialogue Sync. Son statut devient **Only on this computer**, et rien ne réactive la synchronisation de soi-même.

## Quand les envois ont lieu

Vous n’avez rien à faire. Un nouveau profil est envoyé quelques secondes après sa création. Un profil ouvert est envoyé lorsqu’il **se ferme proprement**, car c’est à ce moment que ses fichiers sont complets et cohérents. Tout ce qui reste en attente est retenté environ une fois par minute, un profil à la fois, le plus récemment utilisé en premier. Les profils de vos autres ordinateurs arrivent eux aussi environ une fois par minute, même fenêtre PassKeel fermée ; leurs fichiers se téléchargent à la première ouverture.

Si un profil ne se ferme pas proprement (plantage, coupure de courant), ses modifications sont envoyées à la prochaine fermeture propre ou lorsque vous choisissez **Sync now**. Si le serveur est injoignable, les envois patientent et se relancent d’eux-mêmes.

## Un ordinateur à la fois

Le problème le plus difficile de la synchronisation de profils n’est pas le chiffrement, mais la simultanéité. Les données d’un navigateur ne peuvent pas être fusionnées fichier par fichier : deux copies d’une base de cookies modifiées chacune de leur côté ne peuvent pas être combinées en une seule qui soit correcte. Un profil synchronisé n’est donc ouvert que sur **un seul ordinateur à la fois**.

Lorsque vous ouvrez un profil, PassKeel pose un verrou dessus. Tant qu’il est ouvert, l’ordinateur se signale toutes les minutes. Si vous ouvrez ensuite le même profil sur un autre ordinateur, PassKeel vous indique qu’il est ouvert ailleurs, nomme l’ordinateur et propose **Ask to close it there**. La suite dépend de l’ordinateur concerné :

- **Vos propres ordinateurs passent le relais immédiatement.** L’autre ordinateur ferme le profil, l’enregistre, envoie ses modifications, et le profil s’ouvre là où vous êtes, généralement en moins d’une minute. Laissez-le ouvert sur votre ordinateur de bureau, ouvrez-le le soir sur votre portable : il vous suit.
- **L’ordinateur d’un coéquipier attend que le profil soit inactif.** Nous ne retirons pas un profil à quelqu’un qui travaille dedans. Par défaut, après 10 minutes sans saisie dans cette fenêtre, il se ferme, s’enregistre et passe le relais. Le coéquipier voit la demande et peut choisir **Keep it open** ou **Close and hand over** ; chaque ordinateur règle son propre délai d’attente, ou désactive le passage de relais automatique.

Un script d’automatisation connecté compte comme une activité : une tâche en cours n’est donc jamais interrompue par une demande de passage de relais.

## Quand un ordinateur disparaît

Il arrive que l’ordinateur qui détient un profil cesse tout simplement de répondre : il a été éteint avec le profil ouvert, ou a perdu sa connexion. Après 10 minutes sans signal, le verrou est considéré comme périmé et PassKeel propose **Take over**. Le profil s’ouvre alors à partir de sa dernière version envoyée. Dans une équipe, seuls les owners et les admins peuvent reprendre un profil ; dans votre espace de travail personnel, vous le pouvez toujours.

Les modifications non synchronisées de l’ordinateur disparu ne sont pas jetées. Quand il revient, elles sont conservées sous forme de **version en conflit**.

## Deux versions, toutes deux conservées

Les conflits surviennent lorsque le même profil a été modifié à deux endroits sans que l’un voie les modifications de l’autre : après une reprise, ou après que quelqu’un a choisi **Open offline** alors qu’un autre ordinateur détenait le profil. PassKeel ne désigne jamais de gagnant en silence. Le profil affiche **Two versions**, et sa boîte de dialogue Sync indique « This profile was changed on two computers. We kept both » (le profil a été modifié sur deux ordinateurs et les deux versions ont été conservées), avec un bouton pour utiliser l’autre version à la place. Celle que vous ne choisissez pas reste dans la liste des versions.

Par ailleurs, chaque envoi devient une version. Free conserve une version antérieure, les formules payantes en conservent cinq, et toutes les formules conservent en plus jusqu’à cinq versions en conflit. **Restore** fait d’une version antérieure la version actuelle partout, et enregistre d’abord vos modifications non synchronisées comme une version : une restauration peut donc elle-même être annulée.

## Hors ligne

PassKeel fonctionne hors ligne avec les profils déjà présents sur votre ordinateur, à condition d’avoir joint son service au cours des 72 dernières heures. L’ouverture d’un profil synchronisé vérifie normalement le verrou auprès du serveur ; si celui-ci est injoignable, **Open offline** est disponible, avec un avertissement : ne l’utilisez que si aucun autre ordinateur ne détient le profil.

## Se déconnecter

Chaque profil appartient à un seul compte. Si quelqu’un d’autre se connecte sur le même ordinateur, il ne voit pas vos profils. Quand vous vous déconnectez, vos profils restent sur l’ordinateur, mais masqués ; sur un ordinateur partagé, vous pouvez les supprimer au moment de vous déconnecter, et les profils synchronisés reviendront là où vous vous connecterez ensuite. Pour libérer les profils d’un portable perdu, déconnectez-le depuis **Account > Computers** sur n’importe quel autre ordinateur.

## Pour aller plus loin

La documentation détaille chaque aspect : [fonctionnement de la synchronisation](/docs/sync/how-it-works), [passage de relais entre ordinateurs](/docs/sync/hand-over) et [versions et conflits](/docs/sync/versions). Côté sécurité, y compris le signalement d’une vulnérabilité, consultez la [page Sécurité](/security).
