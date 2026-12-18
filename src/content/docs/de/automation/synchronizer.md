---
title: 'Fenster-Synchronizer'
slug: automation/synchronizer
description: 'Spiegeln Sie, was Sie im Fenster eines Profils tun, in viele andere: Klicks, Eingaben, Scrollen, Seiten und Tabs. Einrichtung, Optionen, unterschiedlicher Text pro Fenster und das Anordnen von Fenstern.'
keywords: 'window synchronizer mirror actions across windows leader main window follower broadcast input sync windows arrange tile cascade type text per window fenster-synchronizer spiegeln hauptfenster fenster anordnen kacheln überlappend text pro fenster'
---

Der Fenster-Synchronizer wiederholt, was Sie im Fenster eines Profils tun, in den Fenstern anderer Profile. In der App heißt er **Mirror actions across windows** (Aktionen in allen Fenstern spiegeln): „Do something in one window and it happens in the others.“ (Tun Sie etwas in einem Fenster, und es geschieht in den anderen.)

Er nutzt die eigene Eingabeerfassung und -wiedergabe des Keel-Browsers. Die Folgefenster erhalten also echte Eingaben mit geringer Verzögerung, keine per Skript erzeugten Ereignisse.

## Spiegeln starten

1. Wählen Sie in der Liste zwei oder mehr Profile aus.
2. Wählen Sie in der Leiste für Massenaktionen **⋯ > Mirror actions across windows…**.
3. Wählen Sie das **Main window** (Hauptfenster); die anderen **Follow** (folgen) ihm. Geschlossene Profile werden zuerst geöffnet.
4. Legen Sie die Optionen fest (siehe unten) und wählen Sie **Start mirroring** (Spiegeln starten).

Bis zu 50 Fenster können einem Hauptfenster folgen.

![Der Synchronizer-Dialog mit drei ausgewählten Profilen, eines davon als Hauptfenster gewählt, und den Optionen fürs Spiegeln.](../../../../assets/shots/app/synchronizer-setup-detail.webp)

„What you do in the main window (clicks, scrolling, typing, pages and tabs) happens in the other windows too. The address bar, menus and pop-ups stay in the main window.“ (Was Sie im Hauptfenster tun – Klicks, Scrollen, Eingaben, Seiten und Tabs –, geschieht auch in den anderen Fenstern. Adressleiste, Menüs und Pop-ups bleiben im Hauptfenster.) Um in allen Fenstern eine Adresse aufzurufen, nutzen Sie einen Link oder das Suchfeld einer Seite, oder schalten Sie das Spiegeln von Seiten ein und navigieren Sie im Hauptfenster.

## Optionen

| Option | Wirkung |
|---|---|
| **Make the other windows the same size as the main one** (Andere Fenster so groß wie das Hauptfenster machen) | Passt die Größe der Folgefenster beim Start an, damit die Positionen übereinstimmen |
| **Adjust clicks to each window's size (when sizes differ)** (Klicks an die Größe jedes Fensters anpassen, wenn sie sich unterscheiden) | Skaliert Klickpositionen für jedes Fenster |
| **Go to the same pages as the main window** (Dieselben Seiten wie das Hauptfenster aufrufen) | Folgefenster navigieren, wenn das Hauptfenster navigiert |
| **Open, close and switch tabs like the main window** (Tabs wie das Hauptfenster öffnen, schließen und wechseln) | Spiegelt Tab-Aktionen |
| **Typing delay per window** (Tippverzögerung pro Fenster) | Jede Taste erreicht jedes Fenster mit einer zufälligen Verzögerung zwischen der kürzesten und der längsten Verzögerung (0 bis 5.000 ms) |

Ändern Sie sie während des Spiegelns mit **Settings** in der Spiegelungsleiste und dann **Save settings** (Einstellungen speichern).

## Während des Spiegelns

Eine Leiste oben zeigt „Mirroring *Shop DE 01* to 3 windows“ (*Shop DE 01* wird in 3 Fenster gespiegelt), mit der Verzögerung vom Hauptfenster zu den anderen, und:

- **Pause** und **Resume** (Fortsetzen): Während der Pause bleibt, was Sie tun, im Hauptfenster.
- **Type text…** (Text eingeben …): ein anderer Text in jedem Fenster (siehe unten).
- **Settings** (Einstellungen) und **Stop** (Beenden).

Das Spiegeln endet, wenn Sie **Stop** wählen, wenn das Hauptfenster geschlossen wird oder wenn kein Folgefenster mehr übrig ist. Ein Folgefenster, das geschlossen wird, verlässt die Sitzung („*name* stopped mirroring (closed)“, *Name* spiegelt nicht mehr, geschlossen).

![Die Liste „Browser profiles“ mit einer Synchronizer-Leiste: ein Profil wird in drei Fenster gespiegelt, mit Pause, Text pro Fenster, Einstellungen und Beenden.](../../../../assets/shots/app/synchronizer-running.webp)

## Ein anderer Text in jedem Fenster

Gespiegeltes Tippen schreibt überall denselben Text. Um unterschiedliche Werte einzutragen (Namen, Adressen, Kommentare), klicken Sie in jedem Fenster in das Feld und wählen Sie dann **Type text…**:

- Geben Sie einen Text pro Zeile ein. „Each window types one into its selected field: the main window the first, the others the next ones, in order or at random.“ (Jedes Fenster tippt einen davon in sein ausgewähltes Feld: das Hauptfenster den ersten, die anderen die nächsten, der Reihe nach oder zufällig.)
- **Order** (Reihenfolge): **In order** (der Reihe nach) oder **At random** (zufällig). Setzen Sie das Häkchen bei **The main window types one too** (Auch das Hauptfenster tippt einen), wenn es mitmachen soll.
- **Delay between characters (ms)** (Verzögerung zwischen Zeichen) tippt ein Zeichen nach dem anderen.
- Wählen Sie **Type in windows** (In Fenstern tippen).

## Fenster anordnen

Wählen Sie Profile aus und dann **⋯ > Arrange windows…** (Fenster anordnen …), um ihre Fenster auf einem Monitor zu ordnen:

- **Tile** (Kacheln): ein Raster im Arbeitsbereich des Monitors (wählen Sie Spalten, Zeilen und Abstand),
- **Cascade** (Überlappend): versetzt gestapelt,
- **Resize** (Größe ändern): gleiche Größe für alle, Positionen bleiben.

PassKeel warnt, wenn ein Fenster außerhalb des Bildschirms läge, den sein Profil meldet – das können Websites bemerken –, und hält normale Fenster innerhalb dieses Bildschirms.

## Tipps

- Fenster, die vollständig von anderen Fenstern verdeckt sind, können Eingaben verpassen, wenn sie vor dem Start des Spiegelns geöffnet wurden; PassKeel sagt Ihnen, welche. Schließen Sie sie und starten Sie neu, damit PassKeel sie bereit fürs Spiegeln öffnet.
- Websites sehen in jedem Fenster echte Eingaben. Trotzdem sind viele identische Aktionen über mehrere Konten im selben Moment ein Muster; fügen Sie eine Tippverzögerung hinzu und variieren Sie, was Sie tun.

## Tarife

Der Synchronizer ist in jedem Tarif enthalten, auch in Free, mit bis zu 50 Folgefenstern.

Aus Skripten: `/v1/synchronizer/start`, `/pause`, `/resume`, `/text` und `/stop` sowie `POST /v1/windows/arrange`. Siehe die [Endpunkt-Referenz](/docs/reference/api#window-synchronizer).
