---
title: 'Papierkorb und Wiederherstellen'
slug: profiles/trash
description: 'Gelöschte Profile bleiben 30 Tage im Papierkorb. Stellen Sie sie wieder her, löschen Sie sie endgültig oder leeren Sie den Papierkorb.'
keywords: 'trash delete restore recover empty trash deleted profiles 30 days undo papierkorb löschen wiederherstellen papierkorb leeren gelöschte profile 30 tage rückgängig'
---

## Profil löschen

Wählen Sie ein oder mehrere Profile aus und dann **Move to trash** (In den Papierkorb verschieben), oder drücken Sie <kbd>Delete</kbd>. PassKeel fragt „Move *n* profiles to the trash?“ (*n* Profile in den Papierkorb verschieben?) und erinnert Sie: „They can be restored from the trash for 30 days.“ (Sie lassen sich 30 Tage lang aus dem Papierkorb wiederherstellen.) Die anschließende Meldung bietet **Undo** (Rückgängig).

Geöffnete Profile werden zuerst geschlossen.

## Der Papierkorb

Wählen Sie im Menü unter Profiles **Trash** (Papierkorb). Die Liste funktioniert wie gewohnt, mit einer Spalte **Deleted** (Gelöscht) statt **Changed** (Geändert).

- **Restore** (Wiederherstellen) stellt die ausgewählten Profile mit allen Daten wieder her.
- **Delete forever** (Endgültig löschen) löscht sie sofort: „Their cookies, logins and browsing data are erased from this computer and from your account's cloud, so they don't come back on your other computers. This can't be undone.“ (Ihre Cookies, Anmeldungen und Browserdaten werden von diesem Computer und aus der Cloud Ihres Kontos gelöscht, sodass sie auf Ihren anderen Computern nicht zurückkommen. Das lässt sich nicht rückgängig machen.)
- **Empty trash** (Papierkorb leeren) löscht alles im Papierkorb endgültig, auch aus der Cloud Ihres Kontos.
- **Back to profiles** (Zurück zu den Profilen) führt zurück zur Liste.

Profile im Papierkorb werden 30 Tage nach dem Verschieben endgültig gelöscht.

<div class="pk-note pk-info">

Profile im Papierkorb zählen weiterhin zur Profilgrenze Ihres Tarifs. Erreichen Sie die Grenze, leeren Sie den Papierkorb (oder löschen Sie nicht benötigte Profile endgültig).

</div>

## Synchronisierte Profile

Der Papierkorb gehört zu diesem Computer. Wenn Sie ein synchronisiertes Profil in den Papierkorb verschieben, wird seine **Cloud-Kopie** nicht gelöscht, und Ihre anderen Computer behalten ihre Kopie.

**Delete forever** und **Empty trash** (sowie die Bereinigung nach 30 Tagen) löschen das Profil samt seinen Versionen auch aus der Cloud Ihres Kontos, sodass es auf Ihren anderen Computern nicht zurückkommt (PassKeel 2.1.3 und neuer). Diese Computer verwerfen ihre Kopie, wenn sie das nächste Mal die Cloud prüfen; eine Kopie, deren Dateien dort heruntergeladen wurden, landet im Papierkorb dieses Computers, mit ausgeschaltetem Sync. Ist das Profil anderswo geöffnet oder sind Sie offline, erfolgt die Löschung in der Cloud bei der nächsten Gelegenheit. Ein Team-Profil oder ein mit Ihnen geteiltes Profil verlässt nur diesen Computer; das Team behält es.

Um ein Profil aus der Cloud und von Ihren anderen Computern zu entfernen, es hier aber zu behalten, nutzen Sie im Zeilenmenü **Sync… > Delete from the cloud…** (Aus der Cloud löschen …). Dieser Computer behält seine Kopie (mit ausgeschaltetem Sync); Ihre anderen Computer verschieben ihre Kopien in ihren Papierkorb, wenn sie das nächste Mal die Cloud prüfen, sodass sie dort noch 30 Tage lang wiederhergestellt werden können. Siehe [Profil aus der Cloud löschen](/docs/sync/versions#delete-a-profile-from-the-cloud).

## Aus Skripten

`DELETE /v1/profiles/{id}` verschiebt ein Profil in den Papierkorb; `POST /v1/profiles/{id}/restore` stellt es wieder her; `DELETE /v1/trash/{id}` löscht eines endgültig, und `POST /v1/trash/empty` leert den Papierkorb. Den Papierkorb listen Sie mit `GET /v1/profiles?trash=true` auf.
