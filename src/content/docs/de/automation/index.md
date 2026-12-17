---
title: 'Recorder, Ausführungen und Zeitpläne'
nav: 'Recorder, Ausführungen, Zeitpläne'
slug: automation
description: 'Zeichnen Sie auf, was Sie in einem Profil tun, bearbeiten Sie die Schritte, führen Sie sie mit CSV-Variablen in vielen Profilen aus und planen Sie Ausführungen, ganz ohne Code.'
keywords: 'automation no-code recorder recording steps run runs csv variables schedule cron rpa repeat loop screenshot extract concurrency human-like automatisierung aufzeichnung schritte ausführung zeitplan variablen wiederholen bildschirmfoto parallel menschenähnlich'
---

Der Bildschirm **Automation** (Automatisierung, <kbd>Ctrl</kbd>+<kbd>4</kbd>) automatisiert wiederkehrende Arbeit im Browser ohne Code: Zeichnen Sie sie einmal in einem Profil auf und führen Sie sie dann in vielen aus. Er hat drei Tabs: **Recordings** (Aufzeichnungen), **Runs** (Ausführungen) und **Schedules** (Zeitpläne).

Wenn Sie lieber mit Code arbeiten: Alles hier gibt es auch in der [lokalen API](/docs/local-api), und Sie können Profile mit [Puppeteer, Playwright oder Selenium](/docs/automation/connect) steuern.

## Aufzeichnen

1. Wählen Sie **Record in a profile** (In einem Profil aufzeichnen).
2. Wählen Sie das **Profile** (Profil). Ein geschlossenes Profil wird zuerst geöffnet („PassKeel opens it, then starts recording“, PassKeel öffnet es und beginnt dann mit der Aufzeichnung).
3. Geben Sie der Aufzeichnung einen **Name**, zum Beispiel „Tägliche Bestellprüfung“.
4. Optional: Setzen Sie das Häkchen bei **Record pauses as waits** (Pausen als Wartezeiten aufzeichnen), um Ihre Bedenkzeit als Warteschritte zu behalten.
5. Wählen Sie **Open and record** (Öffnen und aufzeichnen) oder bei einem geöffneten Profil **Start recording** (Aufzeichnung starten).
6. Arbeiten Sie wie gewohnt im Fenster des Profils: „Clicks, typing, keys, scrolling and tabs become steps.“ (Klicks, Eingaben, Tasten, Scrollen und Tabs werden zu Schritten.) Die Aufzeichnungsleiste zeigt jeden Schritt, sobald er erfasst ist.
7. Wählen Sie **Stop and save** (Beenden und speichern) oder **Discard** (Verwerfen).

![Die Seite „Automation“ mit einer Aufzeichnungsleiste, die live in einem geöffneten Profil erfasste Schritte zeigt.](../../../../assets/shots/app/automation-recorder.webp)

## Schritte bearbeiten

Wählen Sie bei einer Aufzeichnung **Edit** (Bearbeiten), um den Schritt-Editor zu öffnen. Jeder Schritt liest sich wie ein Satz, zum Beispiel *Go to* `shop.example.com/login`, *Type* „{{email}}“ in „Email“, *Click* „Sign in“.

- Ändern Sie die Felder eines Schritts, indem Sie ihn auswählen; verschieben Sie Schritte nach oben oder unten; löschen Sie sie.
- **Add step** (Schritt hinzufügen) fügt einen neuen ein. Markieren Sie einen Schritt als **Optional**, damit ein Fehler die Ausführung nicht stoppt.
- **Edit as JSON** (Als JSON bearbeiten) zeigt die ganze Aufzeichnung als JSON; PassKeel prüft sie beim Speichern. **Back to steps** (Zurück zu den Schritten) führt zurück zum Formular.

Verfügbare Schritte:

| Schritt | Funktion |
|---|---|
| **Go to** | Öffnet eine Adresse im aktuellen Tab |
| **Open a new tab** | Öffnet einen Tab, optional mit einer Adresse |
| **Click** | Klickt auf ein Element (per CSS-Selektor) oder eine Position; Doppelklick mit „Clicks: 2“ |
| **Type** | Tippt Text in ein Element |
| **Press a key** | Drückt eine Taste, auch mit gehaltenen Tasten (zum Beispiel Ctrl+A) |
| **Wait** | Wartet eine Anzahl Millisekunden |
| **Wait for an element** | Wartet, bis ein Element erscheint oder verschwindet |
| **Wait for the page** | Wartet, bis eine Navigation abgeschlossen ist |
| **Scroll** | Scrollt die Seite oder ein Element |
| **Choose an option** | Wählt eine Option in einer Dropdown-Liste |
| **Switch tab** | Wechselt nach Tab-Nummer oder nach einem Teil der Adresse |
| **Close the tab** | Schließt den aktuellen Tab |
| **Take a screenshot** | Speichert ein Bildschirmfoto zur Ausführung |
| **Read text** | Liest den Text eines Elements in eine Variable |
| **If an element exists** | Führt eine Liste von Schritten aus, wenn es existiert, eine andere, wenn nicht |
| **Repeat** | Wiederholt Schritte eine bestimmte Anzahl Male oder für jede CSV-Zeile |

![Der Schritt-Editor mit Schritten wie dem Aufruf der Anmeldeseite, dem Eintippen der E-Mail-Variablen, dem Klick auf „Sign in“ und einem Bildschirmfoto.](../../../../assets/shots/app/automation-steps.webp)

### Variablen

Schreiben Sie `{{name}}` in den Text oder die Adresse eines Schritts, um den Wert bei der Ausführung einzusetzen, zum Beispiel `{{email}}` oder `https://shop.example.com/orders/{{orderId}}`. Die Werte stammen aus einer CSV-Datei, wenn Sie die Aufzeichnung ausführen. Schritte vom Typ **Read text** speichern Werte ebenfalls in Variablen für spätere Schritte.

## In mehreren Profilen ausführen

Wählen Sie bei einer Aufzeichnung **Run** (Ausführen). Der Dialog hat zwei Schritte.

**1. Profile.** Filtern Sie nach Gruppe oder Tag, suchen Sie und wählen Sie die Profile aus (**Select all shown**, Alle angezeigten auswählen, hilft dabei). Oder lassen Sie die CSV-Datei die Profile bestimmen (siehe unten).

**2. Daten und Optionen.**

- **Variables (CSV)** (Variablen): Fügen Sie die Daten ein oder nutzen Sie **Load a file** (Datei laden). „First line: column names. Row 1 goes to the first profile, row 2 to the second…“ (Erste Zeile: Spaltennamen. Zeile 1 geht an das erste Profil, Zeile 2 an das zweite …) **Match rows** (Zeilen zuordnen): **In order** (der Reihe nach) oder **By the "profile" column (name or id)** (über die Spalte „profile“, Name oder ID). PassKeel warnt, wenn die Aufzeichnung eine Variable nutzt, die in der CSV-Datei fehlt.
- **At the same time** (Gleichzeitig): wie viele Profile parallel laufen (Ihr Tarif legt das Maximum fest; siehe unten).
- **Waits** (Wartezeiten): eine zufällige Zeit zwischen zwei Werten, **Wait between profiles** (zwischen Profilen), **Wait between steps** (zwischen Schritten) und **Wait between keys** (zwischen Tasten), in Millisekunden.
- **Move the mouse like a person** (Maus wie ein Mensch bewegen), **Open closed profiles** (Geschlossene Profile öffnen), **Close the profiles it opened** (Selbst geöffnete Profile wieder schließen), **Screenshot when a step fails** (Bildschirmfoto, wenn ein Schritt fehlschlägt).

Wählen Sie **Start run** (Ausführung starten). Ausführungen nutzen echte, vertrauenswürdige Browsereingaben mit menschenähnlichem Timing, in einem Tab pro Profil.

## Ausführungen

Der Tab **Runs** listet Ausführungen mit ihrem **Status** (Waiting, Running, Finished, Failed, Cancelled – wartend, laufend, abgeschlossen, fehlgeschlagen, abgebrochen) und Ergebnis („4 done, 1 failed, 0 skipped of 5“, 4 erledigt, 1 fehlgeschlagen, 0 übersprungen von 5). Öffnen Sie eine Ausführung, um das Ergebnis jedes Profils zu sehen, den Schritt, an dem es fehlschlug, und den Fehler, dazu **Show log** für das Schrittprotokoll und **Screenshots**. **Cancel run** (Ausführung abbrechen) stoppt die Profile bei ihrem nächsten Schritt; **Delete run** (Ausführung löschen) entfernt eine abgeschlossene Ausführung mit ihren Protokollen und Bildschirmfotos.

![Details einer Ausführung: vier Profile abgeschlossen und eines fehlgeschlagen, mit dem Fehler des fehlgeschlagenen Schritts und einem Protokoll.](../../../../assets/shots/app/automation-run-result.webp)

## Zeitpläne

Ein Zeitplan führt eine Aufzeichnung zu festgelegten Zeiten aus, „while PassKeel is running“ (solange PassKeel läuft). Wählen Sie **New schedule** (Neuer Zeitplan) und dann:

- **When** (Wann): **At an interval** (in einem Intervall, alle *n* Minuten, Stunden oder Tage) oder **Custom times** (eigene Zeiten: ein Cron-Ausdruck aus Minute, Stunde, Tag, Monat, Wochentag, in Ortszeit).
- Die Profile und Optionen, wie bei einer Ausführung.
- **If PassKeel wasn't running** (Falls PassKeel nicht lief) zur geplanten Zeit: **Run once when it starts (within a day)** (Einmal beim Start ausführen, innerhalb eines Tages) oder **Skip the missed time** (Verpassten Termin überspringen).

Der Tab **Schedules** zeigt für jeden Zeitplan die nächste und letzte Ausführung, einen Schalter **On** (Ein), **Run now** (Jetzt ausführen; der nächste Termin bleibt wie geplant), **Edit…** und Löschen. Wenn Sie eine Aufzeichnung löschen, werden ihre Zeitpläne gelöscht; deren frühere Ausführungen bleiben in der Liste.

<div class="pk-note pk-tip">

Zeitpläne laufen im Hintergrunddienst von PassKeel, der weiterläuft, wenn Sie das Fenster schließen. Lassen Sie den Hintergrunddienst mit Windows starten (in Windows **Einstellungen > Apps > Autostart**, **PassKeel background service**, standardmäßig aktiv), damit Zeitpläne einen Neustart überstehen.

</div>

## Tarifgrenzen

Recorder, Ausführungen und Zeitpläne gibt es in Pro, Team und Scale (in Free und Solo zeigt PassKeel, was sie tun und welcher Tarif sie hat). Die Grenzen sind in diesen Tarifen gleich:

| | Pro, Team und Scale |
|---|---|
| Gleichzeitige Profile in einer Ausführung | Bis zu 50 |
| Zeitpläne | Bis zu 200 |

Eingerichtete Zeitpläne bleiben nach einem Wechsel in einen Tarif ohne sie gespeichert, laufen aber nicht und sagen, warum. Die lokale API mit API-Schlüssel (und damit Puppeteer, Playwright, Selenium und die SDKs) gibt es ab Solo; den Fenster-Synchronizer in jedem Tarif.

Die Profile einer Ausführung zählen wie alle anderen zur Profilgrenze Ihres Tarifs. Siehe [Tarife und Grenzen](/docs/account/plans).

## Bewährte Praxis

- Beginnen Sie mit einer Ausführung auf zwei oder drei Profilen, bevor Sie sie auf Hunderten ausführen.
- Nutzen Sie lieber **Wait for an element** als feste Wartezeiten: Seiten laden über verschiedene Proxys unterschiedlich schnell.
- Automatisierung muss die Regeln jeder Website und unsere [Nutzungsrichtlinie](/aup) einhalten. PassKeel löst keine CAPTCHAs und liefert keine Skripte zum massenhaften Anlegen von Konten.
