---
title: 'Checkliste: PassKeel auf einem neuen Arbeitscomputer einrichten'
description: 'Neuer Büro-PC, zusätzlicher Heimcomputer oder alter Laptop, der gehen soll? Was von selbst mitkommt, was Sie pro Computer neu einrichten und wie Sie den alten sauber hinterlassen.'
date: 2026-12-06
tags: ['Anleitungen', 'Sync', 'mehrere Computer']
---

Neue Computer kommen selten zum passenden Zeitpunkt: ein Ersatz für den Büro-PC, ein Laptop fürs Homeoffice, ein zweiter Arbeitsplatz beim Kunden. Mit dem Cloud-Sync kommt der Großteil Ihrer PassKeel-Einrichtung von selbst mit. Einige Dinge bleiben bewusst pro Computer, und einen alten Computer sollten Sie sauber hinterlassen. Hier ist die Checkliste, an die wir uns halten würden.

## Auf dem neuen Computer

**1. Installieren Sie PassKeel.** [Laden Sie es aus dem Microsoft Store](/download) (oder per winget). Die Keel-Browser-Engine ist enthalten, Sie müssen also nichts weiter herunterladen. Details finden Sie in der [Installationsanleitung](/docs/getting-started/install).

**2. Melden Sie sich mit Ihrem gewohnten Konto an.** Nicht mit einem neuen: Jedes Profil gehört zu genau einem Konto, und nur die Profile dieses Kontos kommen mit. Wenn Sie die Anmeldung in zwei Schritten aktiviert haben, halten Sie Ihre Authenticator-App bereit.

**3. Lassen Sie Ihre Profile ankommen.** Der Sync ist standardmäßig aktiv, solange Sie angemeldet sind. Nach etwa einer Minute erscheinen Ihre Profile; wenn Sie nicht warten möchten, holt **⋯ > Check for new profiles** sie sofort. Jedes Profil zeigt **In the cloud**, bis Sie es zum ersten Mal öffnen; erst dann wird es heruntergeladen. So laden Sie nur die Profile herunter, die Sie auf diesem Computer tatsächlich nutzen.

**4. Prüfen Sie, ob Ihre PIN funktioniert.** Ihre Konto-PIN ist auf jedem Computer dieselbe, und gesperrte und ausgeblendete Profile bleiben auch hier gesperrt und ausgeblendet. Öffnen Sie zur Kontrolle ein gesperrtes Profil, und nutzen Sie **⋯ > Show hidden profiles…**, wenn Sie die ausgeblendeten brauchen. Siehe [Profile mit PIN-Sperre und ausgeblendete Profile](/docs/profiles/protection).

**5. Fügen Sie Ihre Erweiterungen erneut hinzu.** Die Erweiterungsbibliothek und die Zuordnung, welches Profil welche Erweiterung nutzt, bleiben pro Computer. Installieren Sie die Erweiterungen also hier und weisen Sie sie den Profilen zu, die sie brauchen. Die Daten der Erweiterungen selbst (ihre Einstellungen innerhalb jedes Profils) werden dagegen synchronisiert. Siehe [Erweiterungen](/docs/profiles/extensions).

**6. Legen Sie neu an, was pro Computer gilt.** Vorlagen, Automatisierungsaufzeichnungen und Zeitpläne, lokale API-Schlüssel und App-Einstellungen werden nicht synchronisiert. Wenn Sie die lokale API aus Skripten auf diesem Computer nutzen, erstellen Sie hier einen neuen API-Schlüssel, statt einen zu kopieren.

**7. Prüfen Sie Bildschirm und Grafik.** Ein Profil behält seine Bildschirmgröße und die gemeldete Grafikkarte, wo immer es geöffnet wird. Wenn Sie ein Profil überwiegend auf diesem Computer nutzen und der Monitor eine andere Größe hat, übernimmt **Fit this monitor** auf dem Tab „Fingerprint“ des Profils diesen Monitor und ändert sonst nichts. Auf einem Laptop mit zwei Grafikkarten stellen Sie **Settings > Browser > Graphics processor** genauso ein wie auf Ihrem anderen Computer. [Profile auf anderen Computern](/docs/profiles/other-computers) erklärt, warum.

**8. Aktivieren Sie „Close when idle“ für sensible Profile**, die Sie an diesem Arbeitsplatz nutzen. Ein Profil, das an einem verlassenen Schreibtisch offen bleibt, wird dann geschlossen und – falls es gesperrt ist – wieder gesperrt. Mehr dazu in [Sperren, ausblenden, abmelden](/blog/lock-and-hide-profiles-on-shared-computers).

## Ihr erster Tag mit zwei Computern

Öffnen Sie ein Profil auf dem neuen Computer, während es auf dem alten noch offen ist, weist PassKeel Sie darauf hin und bietet **Ask to close it there** an. Zwischen Computern Ihres eigenen Kontos speichert der andere das Profil sofort, lädt es hoch und übergibt es. Danach ist die Routine einfach: Profile schließen, wenn Sie einen Computer verlassen, und am anderen öffnen. Der [Leitfaden für Büro und Zuhause](/blog/office-and-home-profiles-everywhere) geht das Schritt für Schritt durch – auch, was passiert, wenn ein Profil am Ende zwei Versionen hat.

## Den alten Computer sauber hinterlassen

Wenn der alte Computer an die IT, an Kollegen oder ins Recycling geht:

**1. Schließen Sie Ihre Profile** darauf, damit ihre letzten Änderungen hochgeladen werden.

**2. Prüfen Sie, ob alles synchronisiert ist.** Profile, die Sie auf **Only on this computer** belassen haben, sind nicht in der Cloud. Aktivieren Sie im Dialog **Sync…** die Option **Sync this profile**, wenn Sie sie behalten möchten.

**3. Melden Sie sich ab und entfernen Sie Ihre Profile.** Wählen Sie **Sign out** und setzen Sie den Haken bei **Also remove this account's profiles from this computer**. PassKeel warnt Sie, wenn ein Profil nie synchronisiert wurde, denn dieses ginge verloren, und schließt anstehende Uploads ab, bevor es Sie abmeldet. Synchronisierte Profile kommen auf jedem Computer zurück, an dem Sie sich anmelden.

**4. Schon weitergegeben?** Auf jedem anderen Computer listet **Account > Computers** die Computer auf, die mit Ihrem Konto angemeldet sind. **Sign out** neben dem alten Computer beendet dessen Sitzungen und gibt die Profile frei, die dort geöffnet waren.

## Aufräumen

- Ein gelegentlicher Blick auf **Account > Computers** lohnt sich. Melden Sie alles ab, was Sie nicht erkennen oder nicht mehr nutzen, und ändern Sie im Zweifel Ihr Passwort.
- Computer zählen nicht zu Ihrem Tarif. Sie müssen also keinen ausmustern, um einen weiteren hinzuzufügen.
- Prüfen Sie die Sync-Größen, wenn der neue Computer eine langsame Verbindung hat: [Profil-Sync schlank halten](/blog/keeping-profile-sync-small) erklärt, was ausgelassen wird und wie Sie mehr auslassen.
