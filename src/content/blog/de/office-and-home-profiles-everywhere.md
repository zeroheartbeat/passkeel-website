---
title: 'Büro und Zuhause: dieselben Profile auf jedem Computer'
description: 'Büro-PC und Heim-PC? So nehmen Sie Ihre PassKeel-Profile mit: Anmeldung am zweiten Computer, automatischer Sync, sicheres Abmelden und Versionskonflikte.'
date: 2026-12-06
tags: ['Sync', 'Anleitungen', 'mehrere Computer']
---

Viele, die mehrere Browserprofile betreiben, sitzen nicht immer am selben Schreibtisch. Sie arbeiten drei Tage pro Woche im Büro und zwei von zu Hause. Oder Sie haben einen Desktop-PC im Büro und einen Laptop, den Sie überallhin mitnehmen. So oder so möchten Sie an beiden Orten dieselben Profile: bei denselben Konten angemeldet, mit denselben Tabs, demselben Proxy und derselben Geräteidentität – ohne Ordner auf einem USB-Stick hin- und herzukopieren.

Genau dafür gibt es den Cloud-Sync von PassKeel. Dieser Beitrag geht die Routine zwischen Büro und Zuhause vom ersten Tag an durch und erklärt die Details, die sie sicher machen: was passiert, wenn Sie sich an einem zweiten Computer anmelden, wann Uploads laufen, warum ein Profil auf dem Computer, der es zuletzt genutzt hat, nicht erneut heruntergeladen wird, warum das Abmelden auf Uploads wartet und was PassKeel tut, wenn dasselbe Profil an beiden Orten genutzt wurde.

## Tag eins: Anmeldung am zweiten Computer

Installieren Sie PassKeel auf Ihrem Heim-PC und melden Sie sich mit demselben Konto an wie im Büro. Es gibt nichts zu exportieren oder zu importieren und nichts einzuschalten: Der Sync ist **standardmäßig aktiv**, solange Sie angemeldet sind – ab Solo in jedem Tarif (in Free bleiben Profile auf einem Computer).

Nach etwa einer Minute erscheinen Ihre Profile aus dem Büro in der Liste. Namen, Gruppen, Tags, Notizen, Einstellungen und Proxys kommen sofort mit. Die Dateien der Profile (Cookies, Speicher, Anmeldungen usw.) werden nicht alle auf einmal heruntergeladen: Jedes Profil zeigt **In the cloud**, bis Sie es öffnen, und wird beim ersten Öffnen heruntergeladen. Ein Heimcomputer, der nur drei Ihrer dreißig Profile jemals öffnet, lädt auch nur diese drei herunter.

Jede Person kann PassKeel auf beliebig vielen eigenen Computern nutzen; Computer zählen nicht zu Ihrem Tarif.

## Was mit einem Profil mitreist

Ein synchronisiertes Profil enthält alles, was es ausmacht: Cookies, lokalen Speicher und IndexedDB, gespeicherte Anmeldungen, offene Fenster und Tabs (damit „Dort weitermachen, wo ich aufgehört habe“ an beiden Orten funktioniert), Daten von Erweiterungen, seinen Proxy samt Passwort und jede Fingerprint-Einstellung. Auch seine **PIN-Sperre** und sein **Ausblendstatus** reisen mit – wichtig für die [zweite Hälfte dieser Geschichte](/blog/lock-and-hide-profiles-on-shared-computers).

Die Geräteidentität bleibt auf beiden Computern gleich, einschließlich der Grafikkarte, die ein Profil meldet – auch wenn Ihr Heim-PC andere Hardware hat als der im Büro. Die Seite [Profile auf anderen Computern](/docs/profiles/other-computers) erklärt, was sich auf anderer Hardware ändert und was nicht.

Manches bleibt auf jedem Computer: die Erweiterungsbibliothek (jeder Computer installiert Erweiterungen), Vorlagen, Automatisierungsaufzeichnungen und Zeitpläne, API-Schlüssel und App-Einstellungen. Die vollständige Tabelle finden Sie unter [So funktioniert der Cloud-Sync](/docs/sync/how-it-works#what-is-synced).

## Die tägliche Routine: nichts zu drücken

Sie drücken keine Sync-Schaltfläche. PassKeel lädt hoch:

- ein neues Profil wenige Sekunden nach dem Anlegen;
- ein geöffnetes Profil, **wenn es sauber geschlossen wird**, denn dann sind seine Dateien vollständig;
- alles, was noch wartet, etwa einmal pro Minute, das zuletzt genutzte zuerst.

Nach dem ersten Upload werden nur die geänderten Teile eines Profils übertragen, die meisten Synchronisierungen sind also klein. Profile, die Sie auf Ihrem anderen Computer geändert haben, kommen etwa einmal pro Minute an, auch wenn das PassKeel-Fenster geschlossen ist.

Die Routine ist also schlicht: im Büro arbeiten, Profile schließen, wenn Sie fertig sind, nach Hause gehen, sie dort öffnen. Jeder Upload wird auf Ihrem Computer verschlüsselt, bevor er ihn verlässt; [wie verschlüsselter Sync funktioniert](/blog/encrypted-sync-and-hand-over) erklärt das, einschließlich unseres bewussten Kompromisses bei der Wiederherstellung.

## Ein Profil im Büro nicht geschlossen?

Das kommt vor. Sie kommen nach Hause, öffnen ein Profil, und PassKeel meldet, dass es auf einem anderen Computer geöffnet ist, und nennt ihn. Ein synchronisiertes Profil ist immer nur auf einem Computer geöffnet, weil sich zwei Kopien einer Cookie-Datenbank nicht sicher zusammenführen lassen.

Wählen Sie **Ask to close it there**. Weil beide Computer Ihnen gehören, schließt der Büro-PC das Profil sofort, speichert es, lädt die Änderungen hoch, und das Profil öffnet sich zu Hause – meist innerhalb einer Minute. Im Büro muss niemand etwas tun, solange der PC eingeschaltet und online ist.

Wurde der Büro-PC mit noch offenem Profil ausgeschaltet, kann er nicht antworten. Nach 10 Minuten ohne Rückmeldung bietet PassKeel **Take over** an, und das Profil öffnet sich aus seiner zuletzt hochgeladenen Version. Änderungen, die der Büro-PC nie hochgeladen hat, werden nicht verworfen; mehr dazu weiter unten. Details stehen in der [Anleitung zur Übergabe](/docs/sync/hand-over).

## Nichts herunterladen, was schon da ist

Ein Detail, das bei großen Profilen Zeit spart: Öffnen Sie ein Profil auf dem Computer, der es zuletzt synchronisiert hat, und wurde seitdem nirgendwo etwas Neueres hochgeladen, öffnet PassKeel es sofort. Es lädt die Cloud-Kopie nicht über eine Kopie, die bereits vorhanden ist.

PassKeel prüft das anhand seiner eigenen Aufzeichnung darüber, was dieser Computer zuletzt hoch- oder heruntergeladen hat. Das gilt also auch, nachdem Sie sich ab- und wieder angemeldet haben. Hat Ihr Heim-PC in der Zwischenzeit etwas Neueres hochgeladen, lädt der Büro-PC beim Öffnen des Profils diese neuere Version herunter – genau so, wie es sein soll.

## Das Abmelden wartet auf Uploads

Angenommen, Sie schließen am Ende des Tages ein paar Profile und melden sich sofort von PassKeel ab. Die Uploads dieser Profile laufen vielleicht noch oder warten, bis sie an der Reihe sind.

Das Abmelden kümmert sich darum. Offene Profile werden zuerst geschlossen und gespeichert (die Schaltfläche heißt **Close and sign out**), dann schließt PassKeel die anstehenden Uploads der geschlossenen Profile ab, bevor es die Sitzung beendet – insgesamt wartet es bis zu zwei Minuten. Die Änderungen aus dem Büro sind in der Cloud, wenn Sie nach Hause kommen.

Wenn Sie sich an einem Computer abmelden, der Ihnen nicht gehört, lesen Sie unter [Abmelden an einem gemeinsam genutzten PC oder Büro-PC](/blog/lock-and-hide-profiles-on-shared-computers#signing-out-of-a-shared-or-office-pc), mit welcher Option Sie Ihre Profile davon entfernen.

## Wenn ein Profil an beiden Orten genutzt wurde

Die Übergabe hält ein Profil immer nur an einem Ort geöffnet, deshalb sehen die meisten Menschen nie einen Konflikt. Er kann trotzdem entstehen, wenn sich dasselbe Profil auf zwei Computern geändert hat, ohne dass einer die Änderungen des anderen gesehen hat. Die zwei üblichen Wege dahin:

- Sie haben zu Hause **Open offline** gewählt (der Sync-Server war nicht erreichbar), während der Büro-PC das Profil noch hatte;
- Sie haben zu Hause **Take over** genutzt, und später ist der Büro-PC mit nicht synchronisierten Änderungen wieder online gegangen.

PassKeel bestimmt nie stillschweigend einen Gewinner. Der Status des Profils wird **Two versions**, und sein Dialog **Sync…** meldet „This profile was changed on two computers. We kept both“ (das Profil wurde auf zwei Computern geändert, beide Fassungen wurden behalten) und zeigt, welche Version in Gebrauch ist. Wählen Sie **Use this computer's version instead** oder **Use the other version instead**. Die gewählte Version wird auf jedem Computer zur aktuellen; die andere bleibt in der Versionsliste, sodass Sie zurückwechseln können. Nicht sicher, welche die richtige ist? Öffnen Sie das Profil und prüfen Sie, worauf es ankommt: Sind Sie angemeldet, sind die richtigen Tabs da?

Unabhängig davon wird jeder Upload zu einer Version, die Sie im selben Dialog mit **Restore** wiederherstellen können. Siehe [Versionen und Konflikte](/docs/sync/versions).

## Ein paar hilfreiche Gewohnheiten

- **Schließen Sie Profile, bevor Sie gehen.** Dank der Übergabe ist das nicht nötig, aber so findet der Upload statt, während Sie noch an diesem Computer sind.
- **Nutzen Sie Open offline nur, wenn Sie sicher sind**, dass kein anderer Computer das Profil hat. Die Option ist für Internetausfälle gedacht und der häufigste Weg zu zwei Versionen.
- **Lassen Sie den Büro-PC online**, wenn Sie dort oft Profile offen lassen, damit er auf eine Übergabeanfrage antworten kann.
- **Behalten Sie ein Profil auf einem Computer**, wenn es ihn nie verlassen darf: Schalten Sie im Dialog **Sync…** die Option **Sync this profile** aus, und sein Status wird **Only on this computer**.

PassKeel funktioniert auch offline mit Profilen, die bereits auf einem Computer liegen, solange es seinen Dienst in den letzten 72 Stunden erreicht hat.

## Wie es weitergeht

Profile überall dabeizuhaben bedeutet auch, dass sie auf mehr Computern liegen – und ein Büro-PC ist nicht immer privat. Der Begleitbeitrag behandelt diese Seite: [Sperren, ausblenden und abmelden](/blog/lock-and-hide-profiles-on-shared-computers). Sie richten einen neuen Rechner ein? Dafür gibt es eine [Checkliste für einen neuen Arbeitscomputer](/blog/new-work-computer-checklist).
