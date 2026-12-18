---
title: 'Ihr erstes Profil'
slug: getting-started/first-profile
description: 'Legen Sie ein Profil an, öffnen Sie es, arbeiten Sie darin und schließen Sie es. Was PassKeel für Sie einrichtet und was Sie prüfen, wenn sich ein Profil nicht öffnet.'
keywords: 'new profile create open close first profile window create and open device windows macos neues profil anlegen öffnen schließen erstes profil fenster gerät'
---

Ein **Profil** ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf, gespeicherten Anmeldungen, Erweiterungen, Proxy und eigener Geräteidentität. Was Sie in einem Profil tun, taucht nie in einem anderen auf.

## Profil anlegen

1. Wählen Sie unter **Browser profiles** (Browserprofile) **New browser profile** (Neues Browserprofil) oder drücken Sie <kbd>N</kbd>.
2. Füllen Sie den Dialog aus. Nur der Name ist Pflicht:

| Feld | Funktion |
|---|---|
| **Name** | So erscheint das Profil in der Liste und auf seinem Fenster. Nutzen Sie ein Schema, nach dem Sie suchen können, etwa `Shop DE 01`. |
| **Device** (Gerät) | **Windows** oder **macOS**: das Betriebssystem, das Websites sehen. Standard ist das System dieses Computers, und es **lässt sich später nicht ändern**. |
| **Proxy** | Ein Proxy aus Ihrer Bibliothek, oder **Paste a new proxy** (Neuen Proxy einfügen), um hier einen hinzuzufügen. „Time zone, language and location follow the proxy.“ (Zeitzone, Sprache und Standort folgen dem Proxy.) Ohne Proxy nutzt das Profil Ihre eigene Verbindung. |
| **Group** (Gruppe, optional) | Eine Gruppe pro Profil, zum Sortieren und Filtern. |
| **Tags** (optional) | So viele Sie möchten, zum Beispiel `amazon, vip`. |

3. Wählen Sie, wie Sie abschließen:
   - **Create and open** (Anlegen und öffnen, oder <kbd>Enter</kbd>) legt das Profil an und öffnet es.
   - **Create** (Anlegen, oder <kbd>Ctrl</kbd>+<kbd>S</kbd>) legt es an, ohne es zu öffnen.
   - **Create and edit settings** (Anlegen und Einstellungen bearbeiten) legt es an und öffnet den Editor.

<div class="pk-note pk-info">

Ein macOS-Profil funktioniert auch auf einem Windows-Computer, aber manche Websites können trotzdem Windows-Schriften und -Grafik erkennen. Das stimmigste Ergebnis erhalten Sie, wenn Sie Windows-Profile unter Windows anlegen.

</div>

## Was PassKeel für Sie einrichtet

Sie müssen keinen Fingerprint konfigurieren. Für jedes neue Profil erzeugt PassKeel einen stimmigen Satz Einstellungen, der wie ein echter Computer aussieht:

- eine Browseridentität (User-Agent und Client Hints), die zur Keel-Version passt, auf der das Profil läuft,
- die Bildschirmgröße und Skalierung dieses Computers, damit ein maximiertes Fenster Ihren Monitor ausfüllt,
- eine Grafikkarte aus derselben Familie wie Ihre, Anzahl der CPU-Kerne und Arbeitsspeichergröße,
- Schriften, die die angegebene Windows-Version mitbringt,
- Zeitzone, Sprachen und Standort passend zum Standort des Proxys sowie WebRTC, beschränkt auf den Proxy.

Die meisten Nutzer ändern daran nie etwas. Was jede Einstellung bewirkt: [Fingerprint-Einstellungen](/docs/profiles/fingerprint).

Passen die Einstellungen des Profils nicht zu seinem Proxy (zum Beispiel eine Zeitzone aus einem anderen Land), zeigt der Editor eine **Location warning** (Standortwarnung) mit **Match the proxy** (An den Proxy anpassen). Siehe [Standortabgleich](/docs/proxies/location).

## Profil öffnen

Wählen Sie in der Zeile des Profils **Open** (Öffnen), markieren Sie es und drücken Sie <kbd>O</kbd>, oder nutzen Sie das Zeilenmenü.

1. Wurde der Proxy in den letzten fünf Minuten nicht geprüft, prüft PassKeel ihn zuerst. Funktioniert er nicht, **öffnet sich das Profil nicht**, damit Ihre echte IP-Adresse nicht sichtbar wird. Siehe [Fehlerbehebung bei Proxys](/docs/proxies/troubleshooting).
2. Ist das Profil synchronisiert und auf einem Ihrer anderen Computer geöffnet, bittet PassKeel diesen Computer, es zuerst zu schließen. Siehe [Übergabe](/docs/sync/hand-over).
3. Das Browserfenster öffnet sich. Sein Titel zeigt den Namen des Profils in Klammern, und sein Rahmen trägt die Farbe der Gruppe, sodass Sie Fenster auseinanderhalten können.

Die Spalte **Status** zeigt **Opening…** (Wird geöffnet …), dann **Open · 2 min** (Geöffnet · 2 Min.) mit dem Arbeitsspeicher und der CPU, die das Profil nutzt.

## Im Profil arbeiten

Das Fenster ist ein normales Chromium-Browserfenster: Melden Sie sich bei Websites an, öffnen Sie Tabs, installieren Sie Erweiterungen aus dem Chrome Web Store, nutzen Sie die DevTools. Alles bleibt in diesem Profil.

<div class="pk-note pk-tip">

Um vielen Profilen dieselben Erweiterungen zu geben, fügen Sie sie einmal der Bibliothek **Extensions** hinzu und weisen Sie sie gesammelt zu, statt sie in jedem Fenster zu installieren. Siehe [Erweiterungen](/docs/profiles/extensions).

</div>

## Profil schließen

Schließen Sie das Browserfenster, wählen Sie in der Zeile **Close** (Schließen) oder drücken Sie erneut <kbd>O</kbd>. PassKeel fährt den Browser sauber herunter, speichert das Profil und lädt, wenn Sie angemeldet sind, seine Änderungen hoch.

Beim nächsten Öffnen **macht es dort weiter, wo Sie aufgehört haben**, mit denselben Fenstern und Tabs. Wie Sie stattdessen feste Seiten öffnen, lesen Sie unter [Startseiten](/docs/profiles/start-pages).

## Wenn sich ein Profil nicht öffnet

Die Zeile zeigt ein rotes Abzeichen **Didn't open** (Nicht geöffnet). Klicken Sie darauf, um den Grund und das weitere Vorgehen zu sehen:

- **The proxy isn't working** (Der Proxy funktioniert nicht): **Edit proxy** (Proxy bearbeiten) oder **Open anyway** (Trotzdem öffnen; der Browser bleibt dann offline, wenn der Proxy ausgefallen ist).
- **A fingerprint setting isn't valid** (Eine Fingerprint-Einstellung ist ungültig): **Fix it for me** (Für mich beheben) baut die Einstellungen neu auf und öffnet das Profil. Cookies, Proxy und Startseiten bleiben unverändert.
- **The browser closed while starting** (Der Browser wurde beim Start geschlossen): **Try again** (Erneut versuchen); **Show log** (Protokoll anzeigen) enthält die Details.

Alle Meldungen und Lösungen: [Fehlerbehebung](/docs/troubleshooting).

## Weiter

Lernen Sie [die Profilliste](/docs/getting-started/profile-list) kennen.
