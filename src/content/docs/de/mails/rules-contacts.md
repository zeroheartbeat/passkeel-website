---
title: 'Regeln, automatische Antwort und Kontakte'
nav: 'Regeln und Kontakte'
slug: mails/rules-contacts
description: 'Neue E-Mails automatisch mit Regeln sortieren, erstellt per Rechtsklick auf eine Nachricht wie in Outlook oder im Regeleditor, in PassKeel oder auf dem Mailserver; unerwünschte Absender in den Junk-Ordner schicken, bei Abwesenheit automatisch antworten und Kontakte für jedes E-Mail-Konto führen.'
keywords: 'right-click create rule always move outlook sent to address show in view mail rules filter sort move flag forward delete blocked senders block junk spam contacts address book all inboxes unified inbox automatic reply out of office vacation away sieve managesieve server rules rechtsklick regel erstellen immer verschieben regeln filter sortieren verschieben markieren weiterleiten löschen blockierte absender blockieren kontakte adressbuch automatische antwort abwesenheitsnotiz urlaub serverregeln'
---

## Regeln <span id="rules"></span>

Regeln sortieren neue E-Mails für Sie.

### Aus einer Nachricht (Rechtsklick)

Klicken Sie mit der rechten Maustaste auf eine Nachricht in der Liste (oder drücken Sie dort <kbd>Shift</kbd>+<kbd>F10</kbd>) und wählen Sie **Rules ›** (Regeln), wie in Outlook. Das Menü **⋯** der geöffneten Nachricht hat ebenfalls **Rules ›**.

- **Always move messages from *sender*** (Nachrichten von *Absender* immer verschieben) fragt nach einem Ordner und speichert die Regel sofort.
- **Create rule…** (Regel erstellen…) öffnet einen kurzen Dialog, der aus der Nachricht ausgefüllt ist: **From** (Von) mit dem Absender, **Sent to** (Gesendet an) mit Ihrer Adresse, **Subject contains** (Betreff enthält) mit dem Betreff (ohne Re: oder Fwd:). Haken Sie die gewünschten Bedingungen an, dann eine Aktion: **Move to folder** (In Ordner verschieben), **Mark as read** (Als gelesen markieren), **Flag** (Markieren), **Delete** (Löschen) oder **Forward to** (Weiterleiten an). **OK** fügt die Regel nach den anderen Regeln des Kontos hinzu; **Advanced options…** (Erweiterte Optionen…) öffnet sie im vollständigen Regeleditor.
- **Manage rules** (Regeln verwalten) öffnet den Tab **Rules** des Kontos.

Personen, mit denen ein E-Mail-Konto geteilt ist, können nur dann Regeln erstellen, wenn sie das Konto bearbeiten dürfen.

### Im Regeleditor

Öffnen Sie die Kontoeinstellungen und den Tab **Rules** (Regeln), und wählen Sie **Add rule** (Regel hinzufügen).

Regeln laufen für neue E-Mails im Posteingang, von oben nach unten. Sind E-Mails angekommen, während PassKeel geschlossen war, laufen die Regeln beim nächsten Abruf nach dem Start von PassKeel.

Für die E-Mails, die schon im Posteingang liegen, wenn Sie das Konto hinzufügen, laufen keine Regeln.

Jede Regel hat:

- einen **Namen** und einen Schalter, mit dem Sie die Regel ein- oder ausschalten.
- **If** (Wenn): Wählen Sie **all of these are true** (alle diese Bedingungen sind erfüllt) oder **any of these is true** (eine davon ist erfüllt), und fügen Sie dann die Bedingungen hinzu.
- **Then** (Dann): die Aktionen, die ausgeführt werden.
- **Don't run the rules below when this one matches** (Die Regeln darunter nicht ausführen, wenn diese zutrifft): Haken Sie das an, um bei dieser Regel aufzuhören.

Mit den Pfeilen verschieben Sie eine Regel nach oben oder unten, mit dem Papierkorb-Symbol entfernen Sie sie. **Add condition** (Bedingung hinzufügen) und **Add action** (Aktion hinzufügen) fügen weitere Zeilen hinzu.

### Bedingungen

| Was prüfen | Wie |
|---|---|
| **From** (Von) | **contains** (enthält), **doesn't contain** (enthält nicht), **is** (ist) oder **ends with** (endet auf) einen Text |
| **To or Cc** (An oder Cc) | ebenso |
| **Sent to address** (Gesendet an Adresse) | ebenso; zählt auch Bcc und E-Mails, die über eine Gruppe oder einen Alias kamen |
| **Subject** (Betreff) | ebenso |
| **Message text** (Nachrichtentext) | ebenso |
| **Has an attachment** (Hat einen Anhang) | nichts weiter auszufüllen |
| **Size** (Größe) | **is larger than** (ist größer als) oder **is smaller than** (ist kleiner als) eine Größe in KB |

Zum Beispiel trifft **From** **ends with** `@example.com` auf alle E-Mails von dieser Domain zu.

### Aktionen

| Aktion | Was sie bewirkt |
|---|---|
| **Move to** (Verschieben nach) | Verschiebt die Nachricht in einen Ordner. |
| **Copy to** (Kopieren nach) | Legt eine Kopie in einem Ordner ab; die Nachricht bleibt im Posteingang. |
| **Flag** (Markieren) | Markiert die Nachricht. |
| **Mark as read** (Als gelesen markieren) | Markiert die Nachricht als gelesen. |
| **Delete** (Löschen) | Verschiebt die Nachricht in den Papierkorb (Trash). Hat das Konto keinen Papierkorb, wird die Nachricht endgültig gelöscht. |
| **Forward to** (Weiterleiten an) | Leitet die Nachricht an eine Adresse weiter. |
| **Show in view** (In Ansicht zeigen) | Zeigt die Nachricht in einer der [Alias-Ansichten](/docs/mails/aliases) des Kontos. Läuft nur in PassKeel. |

Regeln gehören zu den Einstellungen des Kontos. Sie kommen also mit dem Konto auf Ihre anderen Computer, außer das Konto ist auf **Only on this computer** (Nur auf diesem Computer) gestellt.

### Regeln auf dem Mailserver

Normalerweise führt PassKeel Ihre Regeln aus. Sie wirken also nur, solange PassKeel läuft. Schalten Sie **Run these rules on the mail server too** (Diese Regeln auch auf dem Mailserver ausführen) ein, um sie zusätzlich auf den Mailserver zu legen. Wo der Server das erlaubt (er unterstützt Filter namens Sieve, wie viele Hosting-Anbieter), wirken die Regeln dann auch, wenn PassKeel geschlossen ist.

- Regeln, die der Server nicht ausführen kann, etwa **Has an attachment**, bleiben in PassKeel. Der Tab listet sie auf: **Stay in PassKeel: …** (Bleiben in PassKeel: …)
- Regeln, die der Server ausführt, führt PassKeel nicht noch einmal aus. So wird nichts doppelt verschoben oder weitergeleitet.
- Der Tab zeigt, wo die Regeln laufen: **Runs on the mail server …, even while PassKeel is closed.** (Läuft auf dem Mailserver …, auch wenn PassKeel geschlossen ist.) oder **Runs in PassKeel while it's running.** (Läuft in PassKeel, solange es läuft.) **Check the server** (Server prüfen) fragt den Server erneut.

Gmail und Outlook.com bieten das nicht. Dort laufen die Regeln in PassKeel.

## Blockierte Absender <span id="blocked-senders"></span>

Um E-Mails von jemandem zu stoppen, öffnen Sie die Kontoeinstellungen, Tab **Sync and privacy** (Synchronisierung und Datenschutz), **Blocked senders** (Blockierte Absender). Geben Sie Adressen oder ganze Domains wie `@example.com` ein, eine pro Zeile.

Neue E-Mails von ihnen landen im Ordner **Junk** (im **Trash**, also im Papierkorb, wenn der Mailserver keinen Junk-Ordner hat). Auch die [Absenderprüfung](/docs/mails/focus#screener) kann einen neuen Absender mit einem Klick blockieren.

## Automatische Antwort

Eine automatische Antwort beantwortet neue E-Mails für Sie, zum Beispiel, während Sie weg sind. Öffnen Sie die Kontoeinstellungen und den Tab **Automatic reply** (Automatische Antwort):

| Einstellung | Was sie bewirkt |
|---|---|
| **Send an automatic reply** (Automatische Antwort senden) | Schaltet die Antwort ein oder aus. |
| **Subject** (Betreff) | Leer lassen, um „Re:“ und den Betreff des Absenders zu verwenden. |
| **Message** (Nachricht) | Der Text der Antwort. |
| **From** (Von) und **Until** (Bis) | Optionale Daten, zwischen denen die Antwort gesendet wird. |
| **Reply to the same person again after** (Derselben Person erneut antworten nach) | 1, 2, 4, 7, 14 oder 30 Tagen (4 Tage, solange Sie nichts ändern). Bis dahin bekommt derselbe Absender keine zweite Antwort. |

Die Antwort geht nie an Mailinglisten, Massen- oder automatische E-Mails, No-Reply-Adressen oder an Sie selbst.

### Wo die Antwort läuft

- Unterstützt der Mailserver Filter (Sieve, das viele Hosting-Anbieter bieten), legt PassKeel die Antwort auf den Server. Sie wirkt dann auch, wenn PassKeel geschlossen ist.
- Sonst, zum Beispiel bei Gmail und Outlook.com, sendet PassKeel die Antwort selbst, solange es läuft.

Der Tab zeigt, was zutrifft: **Runs on the mail server …, even while PassKeel is closed.** oder **Runs in PassKeel while it's running.** **Check the server** fragt den Server erneut.

Nutzen Sie auf dem Mailserver schon ein eigenes Filterskript, ersetzt PassKeel es nie. Die Antwort und die Regeln laufen dann stattdessen in PassKeel, und der Tab sagt das.

## Kontakte

Jedes E-Mail-Konto hat eigene **Contacts** (Kontakte), im linken Bereich unter seinen Ordnern.

- Personen, an die das Konto schreibt, werden automatisch hinzugefügt. Bei jeder steht, wie oft Sie ihr geschrieben haben und wann zuletzt.
- **Add contact** (Kontakt hinzufügen) fügt jemanden von Hand hinzu, mit Name und E-Mail-Adresse.
- Neben jedem Kontakt: **Write** (Schreiben) beginnt eine neue Nachricht an ihn, **Show mail from them** (E-Mails von ihm anzeigen) listet seine E-Mails, dazu **Change name** (Namen ändern) und **Remove contact** (Kontakt entfernen). Wenn Sie einen Kontakt entfernen, bleiben seine E-Mails erhalten.
- **Search contacts** (Kontakte durchsuchen) oben findet einen Kontakt.

Kontakte bleiben auf diesem Computer. Sie liegen in der verschlüsselten Kopie Ihrer E-Mails für dieses Konto und werden nicht mit Ihren anderen Computern synchronisiert.
