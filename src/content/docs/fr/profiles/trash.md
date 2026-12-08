---
title: 'Corbeille et restauration'
slug: profiles/trash
description: 'Les profils supprimés restent 30 jours dans la corbeille. Restaurez-les, supprimez-les définitivement ou videz la corbeille.'
keywords: 'corbeille supprimer restaurer récupérer vider la corbeille profils supprimés 30 jours annuler trash delete restore recover empty trash deleted profiles 30 days undo'
---

## Supprimer un profil

Sélectionnez un ou plusieurs profils et choisissez **Move to trash** (placer dans la corbeille), ou appuyez sur <kbd>Delete</kbd>. PassKeel demande « Move *n* profiles to the trash? » (placer *n* profils dans la corbeille ?) et rappelle « They can be restored from the trash for 30 days. » (ils peuvent être restaurés depuis la corbeille pendant 30 jours). L’avis qui suit propose **Undo** (annuler).

Les profils ouverts sont d’abord fermés.

## La corbeille

Choisissez **Trash** (corbeille) sous Profiles dans le menu. La liste fonctionne comme d’habitude, avec une colonne **Deleted** (supprimé) au lieu de **Changed** (modifié).

- **Restore** (restaurer) remet en place les profils sélectionnés, avec toutes leurs données.
- **Delete forever** (supprimer définitivement) les efface immédiatement : « Their cookies, logins and browsing data are erased from this computer and from your account's cloud, so they don't come back on your other computers. This can't be undone. » (leurs cookies, identifiants et données de navigation sont effacés de cet ordinateur et du cloud de votre compte, et ne reviennent donc pas sur vos autres ordinateurs ; cette action est irréversible).
- **Empty trash** (vider la corbeille) supprime définitivement tout le contenu de la corbeille, y compris du cloud de votre compte.
- **Back to profiles** (retour aux profils) revient à la liste.

Les profils de la corbeille sont supprimés définitivement 30 jours après y avoir été placés.

<div class="pk-note pk-info">

Les profils de la corbeille comptent toujours dans la limite de profils de votre formule. Si vous atteignez la limite, videz la corbeille (ou supprimez définitivement les profils dont vous n’avez pas besoin).

</div>

## Profils synchronisés

La corbeille appartient à cet ordinateur. Placer un profil synchronisé dans la corbeille ne supprime pas sa **copie dans le cloud**, et vos autres ordinateurs conservent la leur.

**Delete forever** et **Empty trash** (ainsi que le nettoyage au bout de 30 jours) effacent aussi le profil du cloud de votre compte, avec ses versions, pour qu’il ne revienne pas sur vos autres ordinateurs (PassKeel 2.1.3 et versions ultérieures). Ces ordinateurs abandonnent leur copie la prochaine fois qu’ils consultent le cloud ; une copie dont les fichiers y avaient été téléchargés va dans la corbeille de cet ordinateur, avec la synchronisation désactivée. Si le profil est ouvert ailleurs ou si vous êtes hors ligne, la suppression dans le cloud a lieu à la prochaine occasion. Un profil d’équipe, ou un profil partagé avec vous, ne quitte que cet ordinateur ; l’équipe le conserve.

Pour retirer un profil du cloud et de vos autres ordinateurs tout en le gardant ici, utilisez **Sync… > Delete from the cloud…** (supprimer du cloud) dans le menu de sa ligne. Cet ordinateur conserve sa copie (avec la synchronisation désactivée) ; vos autres ordinateurs placent leurs copies dans leur corbeille la prochaine fois qu’ils consultent le cloud : elles peuvent donc encore y être restaurées pendant 30 jours. Voir [Supprimer un profil du cloud](/docs/sync/versions#delete-a-profile-from-the-cloud).

## Depuis des scripts

`DELETE /v1/profiles/{id}` place un profil dans la corbeille ; `POST /v1/profiles/{id}/restore` le restaure ; `DELETE /v1/trash/{id}` en supprime un définitivement et `POST /v1/trash/empty` vide la corbeille. Listez la corbeille avec `GET /v1/profiles?trash=true`.
