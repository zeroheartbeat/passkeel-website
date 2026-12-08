---
title: "Corbeille, Delete forever et Delete from the cloud : supprimer un profil partout"
description: "Avec des profils sur plusieurs ordinateurs, « supprimer » peut vouloir dire plusieurs choses. Ce que font la corbeille, Delete forever, Delete from the cloud et Only on this computer."
date: 2026-12-06
tags: ['synchronisation', 'sécurité', 'guides']
---

Quand vos profils se trouvent sur [un PC de bureau et un PC à la maison](/blog/office-and-home-profiles-everywhere), en supprimer un soulève une question légitime : supprimé *où* ? Sur cet ordinateur, sur l’autre, dans le cloud ? PassKeel propose quatre actions différentes, chacune pour un usage précis. Cet article les passe en revue.

## Placer dans la corbeille : pour pouvoir changer d’avis

Sélectionnez un profil et choisissez **Move to trash** (ou appuyez sur <kbd>Delete</kbd>). Il quitte votre liste et attend 30 jours dans **Trash**, avec tout son contenu : **Restore** le ramène tel quel. La notification qui s’affiche ensuite propose **Undo**.

La corbeille appartient à l’ordinateur sur lequel elle se trouve. Placer un profil dans la corbeille sur un ordinateur ne le supprime ni du cloud ni de vos autres ordinateurs. Les profils dans la corbeille comptent toujours dans la limite de profils de votre formule.

## Delete forever : disparu de votre compte

Dans la corbeille, **Delete forever** efface immédiatement un profil, et **Empty trash** fait de même pour tout son contenu. Les profils restés 30 jours dans la corbeille sont supprimés de la même façon.

Depuis la version 2.1.3, cette suppression atteint le cloud. La confirmation l’indique clairement : les cookies, connexions et données de navigation du profil sont effacés de cet ordinateur et du cloud de votre compte, afin qu’il ne revienne pas sur vos autres ordinateurs ; l’opération est irréversible. La copie cloud disparaît avec toutes ses versions.

Ce que font vos autres ordinateurs, environ une minute après l’avoir constaté :

- un profil qui y était seulement listé (ses fichiers n’ont jamais été téléchargés) disparaît ;
- un profil dont les fichiers y ont été téléchargés passe dans la corbeille de cet ordinateur, synchronisation désactivée, pour qu’il ne soit plus jamais envoyé de lui-même.

Ce second point compte pour la confidentialité. Si vous supprimez un profil sensible à la maison, la copie du PC de bureau se retrouve dans sa corbeille, où elle pourrait encore être restaurée. Pour qu’elle disparaisse aussi de cet ordinateur, videz également la corbeille là-bas.

Si le profil est ouvert sur un autre ordinateur à ce moment-là, ou si vous êtes hors ligne, PassKeel garde la suppression en mémoire et la termine dès que possible. Quelques cas fonctionnent volontairement autrement :

- **Les profils d’équipe et les profils partagés avec vous** ne sont pas supprimés pour tout le monde par votre Delete forever. Ils quittent seulement votre ordinateur ; l’équipe les conserve. Pour supprimer un profil d’équipe pour toute l’équipe, il faut passer explicitement par **Delete from the cloud**, présenté plus bas.
- **Une personne avec qui vous avez partagé un profil** conserve la copie locale qu’elle possède déjà, même si celle-ci n’est plus synchronisée. C’est la limite du [partage](/blog/teams-roles-sharing-transfers) : des données qui ont atteint un autre ordinateur ne peuvent pas être rappelées.

## Delete from the cloud : le garder ici, le supprimer partout ailleurs

Parfois, vous voulez l’inverse : conserver un profil uniquement sur cet ordinateur et le retirer du cloud et de vos autres ordinateurs. Fermez-le partout, ouvrez sa boîte de dialogue **Sync…** et choisissez **⋯ > Delete from the cloud…**.

Cet ordinateur conserve sa copie, synchronisation désactivée. La copie cloud et ses versions sont supprimées, et vos autres ordinateurs abandonnent la leur lors de leur prochaine consultation du cloud : les copies avec fichiers vont dans leur corbeille, d’où elles peuvent être restaurées pendant 30 jours. Si vous réactivez la synchronisation plus tard, le profil est envoyé à nouveau depuis zéro.

## Only on this computer : ne jamais l’envoyer

Si un profil ne doit tout simplement jamais quitter un ordinateur, désactivez **Sync this profile** dans sa boîte de dialogue **Sync…**. Son statut devient **Only on this computer** et rien ne réactive la synchronisation de soi-même. Une copie déjà présente dans le cloud y reste jusqu’à ce que vous utilisiez **Delete from the cloud…**.

## Se déconnecter avec « retirer » n’est pas supprimer

**Also remove this account's profiles from this computer**, lorsque vous vous déconnectez d’un PC partagé, retire vos profils de cet ordinateur uniquement. Les profils synchronisés restent dans votre compte et reviennent là où vous vous connecterez la prochaine fois. C’est voulu : cette option sert à laisser un ordinateur propre, pas à supprimer quoi que ce soit. Pour en savoir plus : [verrouiller, masquer, se déconnecter](/blog/lock-and-hide-profiles-on-shared-computers).

## Laquelle choisir ?

| Vous voulez… | Utilisez |
|---|---|
| Faire du rangement, avec retour possible | **Move to trash** |
| Effacer définitivement un profil de votre compte | **Delete forever** (puis videz la corbeille sur vos autres ordinateurs) |
| Le garder ici, le retirer du cloud et des autres ordinateurs | **Sync… > Delete from the cloud…** |
| Ne jamais l’envoyer | Désactivez **Sync this profile** |
| Laisser un ordinateur partagé propre | **Sign out** avec **Also remove this account's profiles from this computer** |

La documentation détaille chaque action : [corbeille et restauration](/docs/profiles/trash) et [versions et suppression du cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).
