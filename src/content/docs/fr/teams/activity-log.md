---
title: 'Journal d’audit d’équipe et journal d’activité'
nav: 'Journaux d’audit et d’activité'
slug: teams/activity-log
description: 'Le journal d’audit d’équipe indique qui a invité, partagé, transféré et changé des rôles. Le journal d’activité indique ce qui a été fait sur cet ordinateur, y compris par des scripts.'
keywords: 'journal d’audit journal d’activité historique qui a fait quoi exporter csv json équipe événements journal de sécurité audit log activity log history who did what export csv json team events security log'
---

PassKeel tient deux journaux.

## Le journal d’audit d’équipe

**Team > Audit log** (journal d’audit) liste ce qui s’est passé dans une équipe. Seuls les **owners et admins** peuvent le consulter.

Chaque entrée indique **What** (ce qui s’est passé), sur quel **Computer** (ordinateur) et **When** (quand). Il enregistre :

- la création ou le changement de nom de l’équipe,
- les invitations envoyées, annulées ou refusées ; les membres qui rejoignent, quittent ou sont retirés ; les changements de rôle,
- les clés d’équipe remises aux membres et remplacées,
- la cession de l’équipe à un nouveau propriétaire,
- les profils et groupes partagés ou dont le partage a cessé, et les modifications de droits,
- les transferts proposés, reçus ou envoyés, et les profils entrés dans l’équipe ou sortis de celle-ci.

Faites une recherche dans le journal, ou utilisez **Export as CSV** (exporter en CSV) pour en conserver une copie ou l’analyser ailleurs. L’application affiche les 200 entrées les plus récentes.

Nos serveurs enregistrent aussi, pour l’équipe, quel ordinateur et quelle adresse réseau ont pris et libéré le verrou de chaque profil : les propriétaires peuvent ainsi répondre avec l’assistance aux questions du type « qui l’avait ouvert ? ».

![Le journal d’audit de l’équipe indiquant qui a partagé un profil, changé un rôle, invité quelqu’un et créé l’équipe, avec les heures et les ordinateurs.](../../../../assets/shots/app/team-audit.webp)

## Le journal d’activité sur cet ordinateur

**Settings > Activity log** (journal d’activité) liste « what was done on this computer » (ce qui a été fait sur cet ordinateur) : profils ouverts et fermés (par vous dans l’application ou par un script via l’API), cookies exportés, clés d’API créées ou supprimées, réglages modifiés, paquets de diagnostic créés, et plus encore. Filtrez par domaine et par période.

- Il n’est conservé que sur cet ordinateur ; il n’est ni synchronisé ni envoyé.
- « The list shows the newest 5,000 entries; older ones stay in the log file. » (la liste affiche les 5 000 entrées les plus récentes ; les plus anciennes restent dans le fichier journal).
- Exportez-le au format CSV ou JSON.

<div class="pk-note pk-tip">

Le journal d’activité indique si une action provient de l’application ou d’un script. Si plusieurs scripts utilisent l’API locale, donnez à chacun sa propre [clé d’API](/docs/local-api#clés-dapi) avec un libellé clair : vous pourrez ainsi révoquer un outil sans arrêter les autres.

</div>

![Le journal d’activité listant des événements récents, comme des profils ouverts par l’application ou par un script, des cookies exportés et une clé d’API créée.](../../../../assets/shots/app/activity-log.webp)
