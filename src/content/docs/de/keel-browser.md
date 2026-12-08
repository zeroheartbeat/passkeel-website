---
title: 'Keel Browser'
slug: keel-browser
description: 'Keel ist unser Chromium-basierter Browser: eigenständig installieren, was er gegenüber Chromium ändert, Memory Saver und wie die Keel Engine jedes PassKeel-Profil ausführt.'
keywords: 'keel browser chromium 160 install microsoft store winget 9NKLMVT3PPZK update uninstall memory saver sleeping tabs widevine engine keel engine managed mode installieren aktualisieren deinstallieren schlafende tabs verwalteter modus'
---

Keel ist unser eigener Browser, gebaut aus Chromium 160. Es gibt ihn in zwei Builds aus demselben Code:

- **Keel Browser**, ein Browser, den Sie eigenständig installieren und nutzen können, kostenlos.
- **Keel Engine**, der Build, den PassKeel für jedes Profil startet. Sie installieren ihn nicht separat: Er kommt mit PassKeel.

![Die Seite „Neuer Tab“ von Keel mit Tableiste, Symbolleiste, einem Suchfeld und einer Schaltfläche „Customize Keel“.](../../../assets/shots/keel/keel-new-tab.webp)

## Keel Browser installieren

Keel Browser ist im Microsoft Store erhältlich (Windows 10 ab Version 2004 oder Windows 11, 64 Bit). Wählen Sie auf der [Download-Seite](/download#keel) das Abzeichen **Download from the Microsoft Store** und im Store dann **Get** (Herunterladen) oder **Install** (Installieren), oder suchen Sie in der Store-App nach **Keel Browser**. In einem Terminal (PowerShell oder Eingabeaufforderung) nutzen Sie winget:

```powershell
winget install --id 9NKLMVT3PPZK --source msstore
```

Keel wird für Ihren Windows-Benutzer ohne Administratorrechte installiert und erscheint im Startmenü. Microsoft signiert ihn, daher installiert Windows ihn ohne Warnungen.

Keel macht sich nicht selbst zum Standardbrowser und fügt keine Dienste oder geplanten Aufgaben hinzu. Um ihn zu Ihrem Standardbrowser zu machen, wählen Sie ihn in Windows unter **Einstellungen > Apps > Standard-Apps**.

### Updates

Der Microsoft Store aktualisiert Keel automatisch. Um sofort zu aktualisieren, öffnen Sie den Store, gehen Sie zu **Bibliothek** (oder **Downloads**) und wählen Sie **Updates abrufen**, oder führen Sie `winget upgrade --id 9NKLMVT3PPZK` aus.

### Deinstallieren

Nutzen Sie **Einstellungen > Apps > Installierte Apps > Keel Browser > Deinstallieren** oder `winget uninstall --id 9NKLMVT3PPZK`. Wie bei anderen Store-Apps entfernt die Deinstallation auch die Browserdaten von Keel auf diesem Computer (Lesezeichen, Verlauf, gespeicherte Passwörter, Einstellungen). Um Ihre Lesezeichen zu behalten, exportieren Sie sie vorher: **Bookmarks > Bookmark manager > Export bookmarks** (Lesezeichen > Lesezeichen-Manager > Lesezeichen exportieren).

### Umstieg von der Setup-Version <span id="moving-from-the-setup-version"></span>

Bevor Keel Browser im Microsoft Store erhältlich war, gab es ein Setup-Programm. Diese Version aktualisiert sich nicht selbst auf die Store-Version. So steigen Sie um:

1. Schließen Sie jedes Keel-Fenster.
2. Deinstallieren Sie die Setup-Version unter **Einstellungen > Apps > Installierte Apps > Keel**. Ihre Browserdaten in `%LOCALAPPDATA%\Keel\User Data` bleiben dabei erhalten.
3. Installieren Sie Keel Browser aus dem Microsoft Store (siehe oben). Er öffnet sich mit den Browserdaten, die die Setup-Version hinterlassen hat.

Behalten Sie nicht beide installiert: Die beiden teilen keine Änderungen, die Sie nach dem Umstieg vornehmen.

## Was Keel ändert

Darunter steckt Chromium, daher funktionieren Websites wie in Chrome, und Erweiterungen aus dem Chrome Web Store, DevTools, der PDF-Viewer, Drucken, Rechtschreibprüfung und Safe Browsing sind alle vorhanden. Was sich ändert, ist das, was standardmäßig läuft:

- **Aus dem Build entfernt:** Gemini-Ressourcen und der Dienst für KI-Modelle auf dem Gerät, VR und AR, der Host für Chrome Remote Desktop, Cast, Live Caption, Lens, der Hintergrundmodus und Family Link.
- **Ausgeschaltet:** Gemini in Chrome, Privacy Sandbox Topics und Attribution Reporting, Hinweise und Modell-Downloads von Optimization Guide, Journeys und Shopping-Funktionen.
- **Die Google-Anmeldung** ist standardmäßig aus, und es gibt keine Nutzungsstatistiken oder Absturzberichte, es sei denn, Sie schalten sie ein.
- **Medien:** Die Wiedergabe von H.264, AAC und MP3 ist enthalten. Widevine (für geschützte Videos) wird einige Minuten nach dem ersten Start von selbst heruntergeladen; Schutz auf Hardwareebene ist nicht verfügbar.

Funktionen, die die API-Schlüssel von Google brauchen (Google-Anmeldung und -Sync, Übersetzer, serverseitige Spracherkennung, Netzwerkstandort), funktionieren in Keel nicht.

## Memory Saver

Memory Saver ist **ab dem ersten Start aktiv** und auf **Maximum** gestellt: Tabs, die Sie eine Weile nicht genutzt haben (etwa zwei Stunden), werden verworfen, um ihren Arbeitsspeicher freizugeben, und laden neu, wenn Sie darauf klicken.

- Schlafende Tabs sind leicht zu erkennen: ein abgeblendeter Titel und ein graues, verblasstes Symbol.
- Feed-Websites (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) warten länger, bevor sie schlafen gehen.
- Wacht ein Tab auf, stellt Keel auf den meisten Websites die Scrollposition wieder her.
- Ändern Sie das unter **Settings > Performance** (Einstellungen > Leistung), oder schalten Sie es aus.

![Die Tableiste von Keel mit zwei abgeblendeten, schlafenden Tabs neben aktiven Tabs.](../../../assets/shots/keel/keel-sleeping-tabs.webp)

![Die Leistungseinstellungen von Keel mit eingeschaltetem Memory Saver auf „Maximum“.](../../../assets/shots/keel/keel-settings-performance.webp)

## Mehrere Monitore

Bei Monitoren im erweiterten Modus konnte Chromium Menüs, Sprechblasen und Pop-ups auf dem falschen Monitor öffnen, wenn die Anzeigeskalierung erzwungen war. Keel behebt das im Anzeigecode, sodass Menüs, Sprechblasen, Pop-ups und Fensterpositionen alle auf dem richtigen Bildschirm landen.

## Die Engine in PassKeel <span id="the-engine-inside-passkeel"></span>

Jedes PassKeel-Profil läuft in der **Keel Engine**. Sie gibt sich als reines Chromium aus, sodass ein Profil stimmig als Chrome oder Edge auftreten kann, und ergänzt einen verwalteten Modus, der für Profilmanager gemacht ist:

- Die Einstellungen eines Profils erreichen Browser-, Netzwerk-, GPU- und Seitenprozesse, **bevor die erste Seite lädt**, in jedem Frame, Pop-up und Worker. Keine Erweiterung, kein eingeschleustes Skript, keine DevTools-Overrides. Siehe [Fingerprint-Einstellungen](/docs/profiles/fingerprint).
- Proxy-Passwörter und der Speicherschlüssel des Profils erreichen die Engine über eine private Pipe, nie in einer Datei oder auf der Befehlszeile.
- Die Engine verweigert Remote-Debugging-Ports; Ihre Werkzeuge verbinden sich über die tokengeschützte Brücke von PassKeel (siehe [Puppeteer, Playwright oder Selenium verbinden](/docs/automation/connect)).
- Ist ein Proxy gesetzt, weicht nichts auf eine direkte Verbindung aus, Hostnamen werden über den Proxy aufgelöst, und UDP, das sich nicht über den Proxy leiten lässt, wird blockiert.
- Einstellungen, die sich widersprechen, werden mit einem klaren Fehler abgelehnt, statt eine halb echte Identität zu erzeugen.
- Der [Fenster-Synchronizer](/docs/automation/synchronizer) nutzt die eigene Eingabeerfassung und -wiedergabe der Engine.
- Ein Profil behält die Grafikkarte, die es angibt, wenn es auf einem Computer mit anderer Hardware geöffnet wird. Gezeichnet wird weiterhin mit der GPU dieses Computers, und Schriften, Emoji und Formularelemente bleiben die des Computers.

Die Keel Engine behält den normalen Funktionsumfang von Chrome (sie entfernt keine Google-Funktionen, da sich ein Profil, das sich als Chrome ausgibt, wie Chrome verhalten muss). Ihr Memory Saver ist auf **Balanced** (Ausgewogen; etwa vier Stunden) gestellt.

PassKeel installiert und aktualisiert die Engine selbst; Keel Browser zu installieren, ist nicht nötig und wirkt sich nicht auf sie aus.

## Plattformen

Derzeit nur Windows 10 und 11 (64 Bit). macOS und Linux sind geplant.

<div class="pk-note pk-planned">

Automatische Updates für den eigenständigen Browser sowie Builds für macOS und Linux.

</div>

Siehe die [Produktseite von Keel Browser](/products/keel-browser) und die [Versionshinweise](/release-notes#keel).
