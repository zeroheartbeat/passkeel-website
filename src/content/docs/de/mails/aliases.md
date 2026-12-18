---
title: 'Aliasse, Ansichten und Signaturen'
nav: 'Aliasse und Ansichten'
slug: mails/aliases
description: 'E-Mails an einen Alias wie sales@ oder support@ in einer eigenen Ansicht zeigen, vom Alias mit eigenem Namen und eigener Signatur antworten, die E-Mails im Postfach einsortieren und sie auf Wunsch in Ordner auf dem Server verschieben.'
keywords: 'alias aliases view views sales support shared address send as from address identity signature per alias sort existing mail delivered-to group distribution list folders labels gmail move undo aliasse ansicht ansichten gemeinsame adresse senden als absenderadresse identität signatur pro alias vorhandene e-mails einsortieren gruppe verteilerliste ordner labels verschieben rückgängig'
---

Viele Unternehmen haben ein Postfach, das auch E-Mails für andere Adressen erhält: **sales@**, **support@**, **billing@**. Das sind Aliasse (oder Gruppen), die in dasselbe Postfach zustellen. In PassKeel kann jeder Alias eine eigene **view** (Ansicht) haben: E-Mails an support@ erscheinen unter **Support** wie ein eigener Posteingang, bleiben aber auf dem Server im Posteingang des Postfachs. Auf dem Mailserver ändert sich nichts.

Im linken Bereich stehen die Ansichten unter dem **Inbox** (Posteingang) des Kontos, jede mit ihrer Farbe und der Zahl ungelesener E-Mails. Die Zahl des Kontos addiert seinen Posteingang und seine Ansichten.

## Ansichten einrichten

Öffnen Sie die Kontoeinstellungen und den Tab **Addresses and views** (Adressen und Ansichten). Er listet **the mailbox itself** (das Postfach selbst) und jeden Alias auf, einen pro Zeile:

| Spalte | Was sie bewirkt |
|---|---|
| **Address** (Adresse) | Der Alias. Wählen Sie **Add an alias** (Alias hinzufügen) und geben Sie seine vollständige Adresse ein. |
| **Shown as** (Angezeigt als) | Name und Farbe der Ansicht. **Don't show separately** (Nicht getrennt anzeigen) behält die Adresse nur als Absenderadresse für Antworten. |
| **In main Inbox** (Im Hauptposteingang) | **Only in the view** (Nur in der Ansicht, Standard) oder **Also in Inbox** (Auch im Posteingang). |
| **Signature** (Signatur) | Die Signatur für E-Mails, die von dieser Adresse gesendet werden. |
| **Alerts** (Benachrichtigungen) | **On** (Ein), **Off** (Aus) oder **Work hours** (Arbeitszeit; 9:00 bis 17:00, Montag bis Freitag, nach der Uhr dieses Computers). |

Wählen Sie eine Zeile, um **name** (Name), **colour** (Farbe) und **Name on mail from this address** (Name auf E-Mails von dieser Adresse) der Ansicht zu ändern. **Remove this address** (Diese Adresse entfernen) entfernt die Ansicht; die E-Mails an diese Adresse bleiben im Postfach.

**Vorschläge:** Erhält eine nicht aufgeführte Adresse Ihrer eigenen Domain immer wieder E-Mails, fragt PassKeel: *hello@… received 14 messages in the last 30 days. Show it separately?* (hello@… hat in den letzten 30 Tagen 14 Nachrichten erhalten. Getrennt anzeigen?) Wählen Sie **Add a view** (Ansicht hinzufügen) oder **Ignore** (Ignorieren).

Ansichten gehören zu den Einstellungen des Kontos. Sie kommen also mit dem Konto auf Ihre anderen Computer.

## Wie E-Mails einsortiert werden

Eine Nachricht erscheint in einer Ansicht, wenn die Adresse des Alias in den Kopfzeilen steht, die der empfangende Server hinzugefügt hat (*Delivered-To*, *X-Original-To*), in **To** (An) oder **Cc** oder in der neuesten Zeile *Received*. So werden auch Bcc und E-Mails über eine Gruppe oder Verteilerliste gefunden.

- Eine Nachricht an zwei Aliasse erscheint in beiden Ansichten. Es ist eine einzige Nachricht, also ist sie in beiden gelesen oder ungelesen.
- Mailinglisten werden nur nach der Adresse einsortiert, an die die Liste zugestellt hat.
- E-Mails, die keinen Alias nennen, bleiben im **Inbox**.
- Um eine Nachricht von Hand zu verschieben, nutzen Sie **Move to view** (In Ansicht verschieben) in der Symbolleiste oder im Rechtsklickmenü der Liste, oder ziehen Sie sie auf eine Ansicht. **Always put mail from this sender in…** (E-Mails von diesem Absender immer ablegen in…) fügt für diesen Absender eine Regel hinzu, an erster Stelle der Liste.
- Der Lesebereich zeigt bei einsortierten E-Mails eine Leiste: *Sent to support@… Replies go out from support@ with the Support signature.* (An support@… gesendet. Antworten gehen von support@ mit der Signatur von Support hinaus.) **Not for Support?** (Nicht für Support?) verschiebt sie.

Auch Regeln können Ansichten nutzen: die Bedingung **Sent to address** (Gesendet an Adresse) und die Aktion **Show in view** (In Ansicht zeigen). Siehe [Regeln](/docs/mails/rules-contacts#rules).

## Antworten kommen vom Alias

- **Reply** (Antworten) in einer Ansicht sendet von der Adresse dieser Ansicht, mit ihrem Namen und ihrer Signatur.
- **New mail** (Neue E-Mail), geschrieben, während eine Ansicht geöffnet ist, beginnt mit der Adresse der Ansicht in **From** (Von).
- **From** im Schreibfenster listet die Adresse des Postfachs und alle seine Aliasse.
- Jede Ansicht hat ihren eigenen Ordner **Sent** (Gesendet): die E-Mails, die von ihrer Adresse gesendet wurden. **Sent** des Kontos zeigt alles.

Ein Alias ohne eigene Signatur sendet ohne Signatur.

## E-Mails, die schon im Postfach liegen

Einen eigenen Schritt gibt es nicht: Wenn Sie die Ansichten speichern, sortiert PassKeel die E-Mails ein, die schon da sind.

- E-Mails, die auf diesem Computer gespeichert sind, werden sofort einsortiert.
- Ältere E-Mails auf dem Server werden mit einer Suche für jeden Alias gefunden, über das Netzwerk des Kontos. Nur die Kopfzeilen werden heruntergeladen; die Nachricht selbst wird heruntergeladen, wenn Sie sie öffnen.
- Der Fortschritt erscheint oben in der Ansicht (*Sorting existing mail… 1,240 of 3,906*, Vorhandene E-Mails werden einsortiert… 1.240 von 3.906) und im Feld **Existing mail** (Vorhandene E-Mails) des Tabs, das mit einer Zusammenfassung endet. **Check the sorting** (Einsortierung prüfen) listet die Nachrichten, die keinen Alias eindeutig nannten, damit Sie sie von Hand einsortieren können. **Sort again** (Erneut einsortieren) beginnt von vorn.

Das Einsortieren läuft im Hintergrund, blockiert nie das Lesen und geht weiter, nachdem der Computer im Ruhezustand oder offline war.

### Optional: in Ordner auf dem Server verschieben

Möchten Sie die Aufteilung auch auf Ihrem Smartphone und im Webmail sehen, kann PassKeel die einsortierten E-Mails einmalig in Ordner auf dem Server verschieben:

1. Wählen Sie unter **Existing mail** die Option **Also move them into folders on the server** (Auch in Ordner auf dem Server verschieben), prüfen Sie die Ordnernamen und die Anzahlen, die PassKeel zeigt, und wählen Sie dann **Move** (Verschieben).
2. PassKeel legt die Ordner an und verschiebt die Nachrichten, mit Fortschrittsanzeige. Wird es unterbrochen, macht es später weiter; keine Nachricht geht verloren oder wird verdoppelt.
3. **Undo the move** (Verschieben rückgängig machen) verschiebt sie zurück in den Posteingang, 30 Tage lang. Ordner, die PassKeel angelegt hat, werden entfernt, sobald sie leer sind.

Neue E-Mails werden dadurch nicht verschoben. Um das auch für neue E-Mails zu tun, haken Sie **Keep doing this for new mail** (Auch für neue E-Mails tun) an: Wo der Mailserver die Regeln von PassKeel übernimmt, verschiebt er neue E-Mails selbst, auch wenn PassKeel geschlossen ist; sonst verschiebt PassKeel sie, solange es läuft.

Gmail hat Labels statt Ordnern: PassKeel fügt stattdessen die Labels hinzu, wie es Gmails eigenes **Move to** (Verschieben nach) tut.

## Ansichten sind nicht privat

Wer das Postfach öffnen kann, kann alle seine E-Mails lesen, egal welche Ansicht er betrachtet. Wenn Sie ein E-Mail-Konto teilen, teilen Sie alle seine Ansichten. Um einer Teamkollegin oder einem Teamkollegen nur support@ zu geben, machen Sie daraus ein eigenes Postfach oder eine Gruppe, die an deren eigenes Konto zustellt. Siehe [E-Mail im Team](/docs/mails/team).

## Signaturen

Jedes E-Mail-Konto hat auf seinem Tab **Writing** (Schreiben) eine **Signature** (Signatur), die neuen E-Mails und Antworten von der eigenen Adresse des Postfachs hinzugefügt wird. Jeder Alias hat seine eigene Signatur auf dem Tab **Addresses and views**. Die Signatur folgt der Absenderadresse, von der Sie senden.
