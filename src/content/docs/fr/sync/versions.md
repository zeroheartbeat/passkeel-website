---
title: 'Versions et conflits'
slug: sync/versions
description: 'Restaurez une version antérieure d’un profil synchronisé, résolvez les conflits « Two versions » et supprimez un profil du cloud.'
keywords: 'versions restaurer version antérieure historique sauvegarde conflit deux versions supprimer du cloud retour arrière versions restore earlier version history backup conflict two versions use this computer''s version delete from the cloud rollback'
---

Chaque envoi d’un profil synchronisé devient une nouvelle **version** dans le cloud. PassKeel conserve quelques versions antérieures : vous pouvez ainsi revenir en arrière après une erreur, par exemple une déconnexion accidentelle d’un site ou une extension qui a abîmé les données d’un profil.

## Versions conservées

| Formule | Versions antérieures par profil |
|---|---|
| Free | Aucune (Free n’a pas de synchronisation) |
| Solo, Pro, Team et Scale | 5 |

Dans chaque formule avec synchronisation, jusqu’à 5 **versions de conflit** sont conservées en plus. Les versions sont conservées en nombre, et non selon leur ancienneté : chaque envoi supprime la plus ancienne au-delà du nombre prévu par votre formule.

## Restaurer une version

1. **Fermez le profil** (« Close the profile to sync or restore it. », fermez le profil pour le synchroniser ou le restaurer).
2. Ouvrez sa boîte de dialogue **Sync…** depuis le menu de la ligne.
3. Sous **Versions** (« Earlier versions of this profile. Restoring one makes it the current version on every computer. », versions antérieures de ce profil ; en restaurer une en fait la version actuelle sur chaque ordinateur), repérez la version d’après sa date et son ordinateur. La plus récente est marquée **Current** (actuelle).
4. Choisissez **Restore** (restaurer), puis **Restore version *n*** pour confirmer.

La version restaurée devient la version actuelle sur chaque ordinateur. « Changes not synced yet are kept as a version first » (les modifications pas encore synchronisées sont d’abord conservées comme version) : la restauration est donc elle-même réversible.

![La boîte de dialogue de synchronisation cloud avec la synchronisation activée, le profil à jour et des versions antérieures provenant de deux ordinateurs, prêtes à être restaurées.](../../../../assets/shots/app/sync-versions.webp)

La boîte de dialogue indique aussi la date de la dernière synchronisation du profil, la taille de chaque version et l’espace qu’il occupe dans le cloud (« Stored in the cloud »).

## Conflits : « Two versions »

Un conflit survient lorsque le même profil a été modifié sur deux ordinateurs sans que l’un ne voie les modifications de l’autre, par exemple après **Open offline**, ou lorsqu’un ordinateur qui ne répondait plus revient après un **Take over**. Les données de navigateur ne peuvent pas être fusionnées fichier par fichier : PassKeel **conserve donc les deux** et ne remplace jamais votre version actuelle de lui-même.

Le statut du profil devient **Two versions** (deux versions), et sa boîte de dialogue **Sync…** explique :

> This profile was changed on two computers. We kept both. Using: Office desktop's version.

(Ce profil a été modifié sur deux ordinateurs. Nous avons conservé les deux. Version utilisée : celle d’Office desktop.)

![La boîte de dialogue de synchronisation expliquant que le profil a été modifié sur deux ordinateurs, quelle version est utilisée, avec un bouton pour changer.](../../../../assets/shots/app/sync-conflict.webp)

Choisissez celle que vous voulez :

- **Use this computer's version instead** (utiliser plutôt la version de cet ordinateur), ou
- **Use the other version instead** (utiliser plutôt l’autre version).

Celle que vous choisissez devient la version actuelle sur chaque ordinateur. L’autre reste dans la liste des versions : vous pouvez donc toujours revenir en arrière.

<div class="pk-note pk-tip">

Vous ne savez pas laquelle garder ? Ouvrez le profil avec la version utilisée et vérifiez ce qui compte (êtes-vous connecté ? les bons onglets sont-ils là ?). S’il manque quelque chose, passez à l’autre version.

</div>

## Supprimer un profil du cloud <span id="delete-a-profile-from-the-cloud"></span>

Pour supprimer la copie cloud d’un profil, avec toutes ses versions, tout en le gardant sur cet ordinateur :

1. Fermez le profil partout.
2. Ouvrez **Sync…** et choisissez **⋯ > Delete from the cloud…** (supprimer du cloud).
3. Confirmez. « This can't be undone. » (cette action est irréversible).

Cet ordinateur conserve sa copie, avec la synchronisation désactivée. Vos autres ordinateurs abandonnent la leur la prochaine fois qu’ils consultent le cloud ; les copies dont les fichiers y avaient été téléchargés vont dans leur [corbeille](/docs/profiles/trash), où elles peuvent encore être restaurées pendant 30 jours.

Réactiver plus tard la synchronisation envoie de nouveau le profil depuis le début.

## Depuis des scripts

`GET /v1/profiles/{id}/sync` liste les versions ; `POST /v1/profiles/{id}/sync/restore` restaure une version ou une version de conflit ; `DELETE /v1/profiles/{id}/sync` supprime la copie cloud. Voir la [référence des points de terminaison](/docs/reference/api#compte-et-synchronisation-cloud).
