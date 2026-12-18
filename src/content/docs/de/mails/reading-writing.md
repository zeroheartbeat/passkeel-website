---
title: 'E-Mails lesen und schreiben'
nav: 'Lesen und schreiben'
slug: mails/reading-writing
description: 'Die drei Bereiche von Mails, alle Posteingänge und Unterhaltungen, sicheres Lesen mit blockierten externen Bildern und Trackern, Schreiben im Editor, Vorlagen, später antworten, Senden rückgängig machen, später senden, Lesebestätigungen, Ordner, Suche und Tastenkürzel.'
keywords: 'mail all inboxes unified inbox conversations threads reply later reminders templates trackers look-alike read write compose reply forward attachment draft folder move archive delete flag search remote images tracking pixel html plain text signature shortcuts eml source undo send later schedule outbox read receipt gmail outlook keys e-mail alle posteingänge unterhaltungen später antworten erinnerungen vorlagen tracker lesen schreiben antworten weiterleiten anhang entwurf ordner verschieben archivieren löschen markieren suche externe bilder tracking-pixel nur text signatur tastenkürzel quelltext rückgängig später senden planen postausgang lesebestätigung'
---

**Mails** hat drei Bereiche: links Ihre E-Mail-Konten und deren Ordner, in der Mitte die Nachrichten und rechts die geöffnete Nachricht. Eine Zahl neben **Mails** im linken Menü zeigt Ihre ungelesenen E-Mails.

## Alle Posteingänge

Wenn Sie zwei oder mehr E-Mail-Konten haben, erscheint im linken Bereich darüber **All inboxes** (Alle Posteingänge). Dort stehen die Posteingänge aller Konten in einer Liste, die neuesten zuerst. Jede Nachricht zeigt die Farbe und den Namen ihres Kontos.

Wählen Sie eine Nachricht, um sie in ihrem eigenen Konto zu öffnen. Antworten und andere Aktionen nutzen dann dieses Konto. Ein E-Mail-Konto, das mit Ihrer PIN gesperrt ist, erscheint erst in der Liste, wenn Sie die PIN eingegeben haben.

## Ungelesene E-Mails <span id="unread-mail"></span>

Zahlen ungelesener E-Mails sind bei jedem Ordner, Alias und jeder Ansicht rot. **Unread** (Ungelesen) im linken Bereich zeigt alle ungelesenen Nachrichten aller Ihrer Konten in einer Liste, Newsletter eingeschlossen. Neue E-Mails erscheinen außerdem als kleiner roter Punkt auf dem PassKeel-Symbol in der Taskleiste; abschalten können Sie das unter **Settings › Notifications › Taskbar badge**. **More** (Mehr) im linken Bereich hält den Rest einen Klick entfernt: **Account health** (Kontostatus), **Contacts** (Kontakte), **Newsletters**, **Files** (Dateien) und **Trackers** (Tracker).

## Unterhaltungen

**Group conversations** (Unterhaltungen gruppieren, im Menü **Sort and view** der Liste) zeigt eine Nachricht und ihre Antworten als eine Unterhaltung, mit der Zahl ihrer Nachrichten. Schalten Sie es aus, um eine Nachricht pro Zeile zu sehen.

## Sicher lesen

- **Externe Bilder sind blockiert**, bis Sie **Show images** (Bilder anzeigen) wählen (oder sie für einen Absender erlauben). Oft sind es Tracker, die dem Absender verraten, wann und wo Sie die E-Mail geöffnet haben. Wenn Sie sie anzeigen, lädt PassKeel sie über den Proxy des Kontos.
- E-Mails werden **ohne Skripte, Formulare und andere aktive Inhalte** angezeigt, in einem Rahmen, der keinen Code ausführen kann.
- Links öffnen sich in Ihrem Standardbrowser, nie in PassKeel.
- **Tracker:** PassKeel sucht in jeder Nachricht nach Tracking-Pixeln und verfolgten Links und sagt, was es gefunden hat. Solange Bilder blockiert sind, erfahren sie nichts; bei angezeigten Bildern werden bekannte Tracking-Pixel trotzdem durch ein leeres Bild ersetzt. **Trackers** (Tracker, unter **More** im linken Bereich) zeigt pro Konto, wie viele Ihrer E-Mails sie enthalten und wer dahintersteckt.
- **Ähnlich aussehende Absender:** Wenn die Domain eines Absenders wie eine bekannte aussieht, es aber nicht ist, oder der Name des Absenders eine andere Firma nennt, weist die Nachricht darauf hin.
- **Attachments** (Anhänge) stehen unter der Nachricht; wählen Sie einen aus, um ihn zu speichern. **Save as .eml** (Als .eml speichern) und **View source** (Quelltext anzeigen) finden Sie im Menü **⋯** der Nachricht.

## Schreiben

Wählen Sie **New message** (Neue Nachricht), oder bei einer geöffneten Nachricht **Reply** (Antworten), **Reply all** (Allen antworten) oder **Forward** (Weiterleiten).

- **To** (An), **Cc** und **Bcc** schlagen Adressen vor, an die Sie schon geschrieben haben.
- Der Editor bietet Fett, Kursiv, Unterstrichen, Durchgestrichen, Listen, Links und Zitate. **Plain text** (Nur Text) sendet ohne Formatierung.
- **Attach** (Anhängen): Dateien bis insgesamt 25 MB.
- **High importance** (Hohe Wichtigkeit) und **Ask for a read receipt** (Lesebestätigung anfordern) stehen unter dem Text.
- Ihre **signature** (Signatur; Kontoeinstellungen, Tab **Writing**, Schreiben) wird automatisch eingefügt.
- **Save draft** (Entwurf speichern) legt die Nachricht im Ordner Drafts (Entwürfe) des Kontos auf dem Server ab. Öffnen Sie sie dort, um weiterzuschreiben.
- **Templates** (Vorlagen): Speichern Sie eine Nachricht als Vorlage und verwenden Sie sie wieder. Schreiben Sie `{name}` dorthin, wo der Name des Empfängers stehen soll. Vorlagen werden mit dem E-Mail-Konto synchronisiert, in dem Sie sie speichern.
- Antworten Sie von einem anderen Konto als dem, an das die Nachricht ging, fragt PassKeel zuerst nach.

Gesendete E-Mails werden im Ordner Sent (Gesendet) des Kontos gespeichert. Gmail und einige andere Anbieter tun das selbst; PassKeel weiß das und speichert sie nicht doppelt.

## Senden rückgängig machen

Nachdem Sie **Send** (Senden) gewählt haben, erscheint für einige Sekunden der Hinweis **Sending…** (Wird gesendet…) mit **Undo** (Rückgängig). Wählen Sie **Undo**, kommt die Nachricht zurück ins Schreibfenster. Dort können Sie sie ändern oder verwerfen.

Die Wartezeit beträgt 5 Sekunden, solange Sie nichts ändern. Sie stellen sie für jedes Konto ein: Kontoeinstellungen, Tab **Writing**, unter **Undo send** (Senden rückgängig machen). Zur Wahl stehen **Off** (Aus) oder 5, 10, 20 oder 30 Sekunden. Mit **Off** werden E-Mails sofort gesendet.

## Später senden

Das Menü neben **Send** sendet die Nachricht zu einem späteren Zeitpunkt:

- **Tomorrow morning (8:00)** (Morgen früh, 8:00)
- **Tomorrow afternoon (13:00)** (Morgen Nachmittag, 13:00)
- **Monday morning (8:00)** (Montag früh, 8:00)
- **Pick a date and time…** (Datum und Uhrzeit wählen…), bis zu einem Jahr im Voraus

Die Nachricht wartet im Postausgang des Kontos auf diesem Computer. PassKeel sendet sie zu diesem Zeitpunkt, wenn es läuft. War PassKeel da geschlossen, geht die Nachricht beim nächsten Start von PassKeel hinaus.

Bricht das Senden mittendrin ab (zum Beispiel, weil sich der Computer ausschaltet), wird die Nachricht als fehlgeschlagen markiert, und Sie sehen **A message couldn't be sent** (Eine Nachricht konnte nicht gesendet werden). PassKeel versucht es nicht von selbst noch einmal. So wird die Nachricht nie doppelt gesendet.

## Später antworten

**Reply later** (Später antworten) bei einer Nachricht setzt sie auf Ihre Liste **Reminders** (Erinnerungen): **In 2 hours** (In 2 Stunden), **This evening** (Heute Abend, vor 17:00), **Tomorrow morning (8:00)** (Morgen früh, 8:00), **Monday morning (8:00)** (Montag früh, 8:00) oder **In a week** (In einer Woche). Ist es so weit, erscheint sie unter **Reminders** mit **Due now** (Jetzt fällig).

Wenn Sie eine Nachricht schreiben, erinnert Sie **Remind me if nobody answers** (Erinnern, wenn niemand antwortet; nach einer Anzahl von Tagen), wenn keine Antwort gekommen ist: **No answer yet from …** (Noch keine Antwort von …).

Erinnerungen bleiben auf diesem Computer und setzen voraus, dass PassKeel läuft.

## Lesebestätigungen <span id="read-receipts"></span>

Manche Absender fordern eine Lesebestätigung an. Wenn Sie eine solche Nachricht öffnen, fragt PassKeel: **… asks for a read receipt.** (… fordert eine Lesebestätigung an.) Wählen Sie **Send receipt** (Bestätigung senden) oder **Don't send** (Nicht senden). PassKeel fragt für jede Nachricht nur einmal.

Die Bestätigung sagt dem Absender nur, dass die Nachricht auf Ihrem Bildschirm angezeigt wurde. Für Nachrichten, die Sie selbst gesendet haben, werden nie Bestätigungen gesendet.

Was geschieht, legen Sie in den Kontoeinstellungen fest, Tab **Sync and privacy** (Synchronisierung und Datenschutz), **Read receipts** (Lesebestätigungen):

| Auswahl | Was sie bewirkt |
|---|---|
| **Ask me (recommended)** (Fragen, empfohlen) | PassKeel fragt jedes Mal, wie oben beschrieben. |
| **Never send** (Nie senden) | Keine Bestätigungen und keine Frage. |
| **Always send** (Immer senden) | Eine Bestätigung wird ohne Frage gesendet. |

## Ordnen

- **Flag** (Markieren), **Mark as unread** (Als ungelesen markieren), **Move to** (Verschieben nach) in einen Ordner (oder Nachrichten auf ihn ziehen), **Archive** (Archivieren) und **Delete** (Löschen). Löschen verschiebt in den Papierkorb (Trash); im Papierkorb wird endgültig gelöscht.
- Wählen Sie mehrere Nachrichten mit <kbd>Ctrl</kbd> oder <kbd>Shift</kbd> aus, um sie gemeinsam zu bearbeiten.
- Eigene Ordner erstellen, umbenennen und löschen Sie in der Ordnerliste. Inbox, Sent, Drafts, Trash und die anderen Standardordner lassen sich nicht umbenennen oder löschen.
- **Search** (Suche) oben in der Liste findet E-Mails nach Absender, Betreff und Text in der Offline-Kopie des Ordners.

Regeln, blockierte Absender, die automatische Antwort und Kontakte finden Sie unter [Regeln, automatische Antwort und Kontakte](/docs/mails/rules-contacts). Anmeldecodes, die Absenderprüfung, angeheftete und zurückgelegte E-Mails, Newsletter und Dateien finden Sie unter [Anmeldecodes, Absenderprüfung und Fokus](/docs/mails/focus).

## Tastenkürzel <span id="keyboard-shortcuts"></span>

<kbd>Ctrl</kbd>+<kbd>6</kbd> öffnet Mails. In Mails können Sie die Tasten von PassKeel nutzen oder die Tasten, die Sie von Gmail oder Outlook kennen. Wählen Sie sie unter **Settings › General › Keyboard shortcuts in Mails** (Einstellungen › Allgemein › Tastenkürzel in Mails): **PassKeel**, **Like Gmail** (Wie Gmail) oder **Like Outlook** (Wie Outlook). Die Auswahl gilt für diesen Computer.

In jeder Auswahl gehen <kbd>↓</kbd> / <kbd>↑</kbd> zur nächsten / vorherigen Nachricht, <kbd>Delete</kbd> löscht (verschiebt in den Papierkorb) und <kbd>Shift</kbd>+<kbd>Delete</kbd> löscht endgültig.

| Aktion | PassKeel | Wie Gmail | Wie Outlook |
|---|---|---|---|
| Nächste / vorherige Nachricht | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>J</kbd> / <kbd>K</kbd> | <kbd>↓</kbd> / <kbd>↑</kbd> |
| Antworten | <kbd>R</kbd> | <kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Allen antworten | <kbd>A</kbd> | <kbd>A</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Weiterleiten | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Ctrl</kbd>+<kbd>F</kbd> |
| Neue Nachricht | <kbd>N</kbd> oder <kbd>C</kbd> | <kbd>C</kbd> | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Archivieren | <kbd>E</kbd> | <kbd>E</kbd> | <kbd>Backspace</kbd> |
| Markieren | <kbd>S</kbd> | <kbd>S</kbd> | <kbd>Insert</kbd> |
| Als gelesen markieren | – | <kbd>Shift</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>Q</kbd> |
| Als ungelesen markieren | <kbd>U</kbd> | <kbd>Shift</kbd>+<kbd>U</kbd> | <kbd>Ctrl</kbd>+<kbd>U</kbd> |
| Suchen | <kbd>/</kbd> | <kbd>/</kbd> | <kbd>Ctrl</kbd>+<kbd>E</kbd> |
| Löschen (in den Papierkorb) | <kbd>Delete</kbd> | <kbd>Delete</kbd> oder <kbd>#</kbd> | <kbd>Delete</kbd> |
| Endgültig löschen | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> | <kbd>Shift</kbd>+<kbd>Delete</kbd> |
| Erledigt / Anheften / Zurücklegen / Stummschalten | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>E</kbd> / <kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> / <kbd>H</kbd> / <kbd>M</kbd> für Anheften / Zurücklegen / Stummschalten |

## Skripte

Die [lokale API](/docs/local-api) bietet dieselben E-Mail-Funktionen unter `/v1/mail/…`, zum Beispiel, um einen Anmeldecode zu lesen, der per E-Mail ankommt. Sie nutzt dieselben API-Schlüssel und Berechtigungen wie der Rest der API.
