---
title: 'Versionen und Konflikte'
slug: sync/versions
description: 'Stellen Sie eine frühere Version eines synchronisierten Profils wieder her, lösen Sie Konflikte vom Typ „Two versions“ und löschen Sie ein Profil aus der Cloud.'
keywords: 'versions restore earlier version history backup conflict two versions use this computer''s version delete from the cloud rollback versionen wiederherstellen frühere version verlauf sicherung konflikt zwei versionen aus der cloud löschen zurücksetzen'
---

Jeder Upload eines synchronisierten Profils wird zu einer neuen **Version** in der Cloud. PassKeel bewahrt einige frühere Versionen auf, damit Sie nach einem Fehler zurückgehen können, etwa wenn Sie sich versehentlich bei einer Website abgemeldet haben oder eine Erweiterung die Daten eines Profils beschädigt hat.

## Aufbewahrte Versionen

| Tarif | Frühere Versionen pro Profil |
|---|---|
| Free | Keine (Free hat keinen Sync) |
| Solo, Pro, Team und Scale | 5 |

In jedem Tarif mit Sync werden zusätzlich bis zu 5 **Konfliktversionen** aufbewahrt. Versionen werden nach Anzahl aufbewahrt, nicht nach Alter: Jeder Upload verwirft die älteste Version, die über die Anzahl Ihres Tarifs hinausgeht.

## Version wiederherstellen

1. **Schließen Sie das Profil** („Close the profile to sync or restore it.“, Schließen Sie das Profil, um es zu synchronisieren oder wiederherzustellen.).
2. Öffnen Sie über das Zeilenmenü seinen Dialog **Sync…**.
3. Suchen Sie unter **Versions** (Versionen; „Earlier versions of this profile. Restoring one makes it the current version on every computer.“, Frühere Versionen dieses Profils. Eine wiederhergestellte Version wird auf jedem Computer zur aktuellen.) die Version nach Datum und Computer. Die neueste ist mit **Current** (Aktuell) gekennzeichnet.
4. Wählen Sie **Restore** (Wiederherstellen) und bestätigen Sie mit **Restore version *n*** (Version *n* wiederherstellen).

Die wiederhergestellte Version wird auf jedem Computer zur aktuellen. „Changes not synced yet are kept as a version first“ (Noch nicht synchronisierte Änderungen werden zuerst als Version aufbewahrt), daher lässt sich auch das Wiederherstellen rückgängig machen.

![Der Dialog für den Cloud-Sync mit eingeschaltetem Sync, dem Profil auf aktuellem Stand und früheren Versionen von zwei Computern, die sich wiederherstellen lassen.](../../../../assets/shots/app/sync-versions.webp)

Der Dialog zeigt außerdem, wann das Profil zuletzt synchronisiert wurde, die Größe jeder Version und wie viel Platz es in der Cloud belegt („Stored in the cloud“, in der Cloud gespeichert).

## Konflikte: „Two versions“ <span id="conflicts-two-versions"></span>

Ein Konflikt entsteht, wenn dasselbe Profil auf zwei Computern geändert wurde, ohne dass einer die Änderungen des anderen gesehen hat, zum Beispiel nach **Open offline** (Offline öffnen) oder wenn ein Computer, der nicht reagierte, nach einem **Take over** (Übernehmen) zurückkommt. Browserdaten lassen sich nicht Datei für Datei zusammenführen, daher **behält PassKeel beide** und ersetzt Ihre aktuelle Version nie von selbst.

Der Status des Profils wird zu **Two versions** (Zwei Versionen), und sein Dialog **Sync…** erklärt:

> This profile was changed on two computers. We kept both. Using: Office desktop's version.
>
> (Dieses Profil wurde auf zwei Computern geändert. Wir haben beide behalten. Verwendet wird: die Version von „Office desktop“.)

![Der Sync-Dialog erklärt, dass das Profil auf zwei Computern geändert wurde, welche Version verwendet wird, und bietet eine Schaltfläche zum Wechseln.](../../../../assets/shots/app/sync-conflict.webp)

Wählen Sie, welche Sie möchten:

- **Use this computer's version instead** (Stattdessen die Version dieses Computers verwenden) oder
- **Use the other version instead** (Stattdessen die andere Version verwenden).

Die gewählte Version wird auf jedem Computer zur aktuellen. Die andere bleibt in der Versionsliste, sodass Sie immer noch zurückwechseln können.

<div class="pk-note pk-tip">

Nicht sicher, welche Sie behalten sollen? Öffnen Sie das Profil mit der verwendeten Version und prüfen Sie, worauf es ankommt (Sind Sie angemeldet? Sind die richtigen Tabs da?). Fehlt etwas, wechseln Sie zur anderen Version.

</div>

## Profil aus der Cloud löschen <span id="delete-a-profile-from-the-cloud"></span>

So entfernen Sie die Cloud-Kopie eines Profils samt allen Versionen, behalten es aber auf diesem Computer:

1. Schließen Sie das Profil überall.
2. Öffnen Sie **Sync…** und wählen Sie **⋯ > Delete from the cloud…** (Aus der Cloud löschen …).
3. Bestätigen Sie. „This can't be undone.“ (Das lässt sich nicht rückgängig machen.)

Dieser Computer behält seine Kopie, mit ausgeschaltetem Sync. Ihre anderen Computer verwerfen ihre Kopie, wenn sie das nächste Mal die Cloud prüfen; Kopien, deren Dateien dort lagen, landen in ihrem [Papierkorb](/docs/profiles/trash), wo sie noch 30 Tage lang wiederhergestellt werden können.

Schalten Sie den Sync später wieder ein, wird das Profil neu hochgeladen.

## Aus Skripten

`GET /v1/profiles/{id}/sync` listet die Versionen auf; `POST /v1/profiles/{id}/sync/restore` stellt eine Version oder eine Konfliktversion wieder her; `DELETE /v1/profiles/{id}/sync` löscht die Cloud-Kopie. Siehe die [Endpunkt-Referenz](/docs/reference/api#account-and-cloud-sync).
