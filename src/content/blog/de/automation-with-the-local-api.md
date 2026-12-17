---
title: 'Profile mit der lokalen API automatisieren'
description: 'Drei Wege, PassKeel-Profile zu automatisieren, vom No-Code-Recorder bis zu Playwright – und wie die lokale API die Identität jedes Profils dabei bewahrt.'
date: 2026-11-21
tags: ['Automatisierung', 'Entwickler', 'Anleitungen']
---

Sobald Sie mehr als eine Handvoll Profile haben, wiederholt sich die Arbeit darin. Jeden Morgen die Bestellungen in zwölf Shops prüfen. Dieselbe Ankündigung auf fünf Kundenkonten posten. Eine Testsuite von acht Standorten aus laufen lassen. PassKeel bietet Ihnen drei Wege, diese Arbeit zu automatisieren, und alle teilen einen Gedanken: Egal, was ein Profil steuert, das Profil bleibt es selbst. Derselbe Fingerprint, derselbe Proxy, dieselben Cookies, dieselben Erweiterungen.

Dieser Beitrag stellt die drei vor, beginnend mit dem, der ohne Code auskommt, und widmet sich dann ausführlich der lokalen API, denn auf ihr baut alles andere auf.

## Drei Wege

1. **Der Recorder.** Zeichnen Sie auf, was Sie in einem Profil tun, bearbeiten Sie die Schritte und führen Sie sie in vielen Profilen aus, auf Wunsch mit unterschiedlichen Werten aus einer CSV-Datei. Mit Zeitplänen wiederholen sich Ausführungen. Kein Code.
2. **Der Fenster-Synchronizer.** Arbeiten Sie im Fenster eines Profils, und jeder Klick, jeder Tastendruck, jedes Scrollen und jede Tab-Aktion geschieht gleichzeitig in bis zu 50 weiteren.
3. **Die lokale API.** Eine HTTP-API auf Ihrem eigenen Computer, mit SDKs für Python und Node.js und Anbindungen für Puppeteer, Playwright und Selenium.

Das sind keine getrennten Systeme. Die Desktop-App ist selbst ein Client der lokalen API: Jeder Bildschirm, durch den Sie klicken, ruft dieselben Endpunkte auf, die auch ein Skript aufrufen kann. Deshalb deckt die API alles ab, was die App kann, und deshalb listet die Referenz mehr als zweihundert Endpunkte.

## Der Recorder in Kürze

Öffnen Sie **Automation**, wählen Sie **Record in a profile**, wählen Sie das Profil und dann **Open and record**. Arbeiten Sie wie gewohnt: Klicks, Eingaben, Tasten, Scrollen und Tab-Wechsel werden zu Schritten, die live in der Aufzeichnungsleiste erscheinen. Mit **Stop and save** beenden Sie die Aufzeichnung.

Der Schritt-Editor zeigt jeden Schritt als Satz: *Go to* (eine Seite aufrufen), *Type* (Text in ein Feld eingeben), *Click* (auf eine Schaltfläche klicken), *Wait for an element*, *Take a screenshot*, *Read text* (Text in eine Variable lesen), *If an element exists*, *Repeat*. Schreiben Sie `{{email}}` oder `{{orderId}}` in einen Schritt, und der Wert kommt bei der Ausführung aus einer CSV-Spalte, eine Zeile pro Profil.

Wenn Sie **Run** wählen, bestimmen Sie die Profile, laden die CSV-Datei und legen fest, wie viele gleichzeitig laufen – mit zufälligen Wartezeiten zwischen Schritten und Tastendrücken und der Option, die Maus wie ein Mensch zu bewegen. Ausführungen nutzen echte Browsereingaben. Für jedes Profil werden Ergebnis, fehlgeschlagener Schritt, Protokoll und Screenshots aufbewahrt. Ein **Zeitplan** wiederholt eine Ausführung in einem Intervall oder zu Zeiten im Cron-Format, solange PassKeel läuft.

Der Recorder eignet sich für Aufgaben, die jedes Mal gleich sind und die auch jemand ändern können soll, der keinen Code schreibt.

## Die lokale API

Der Hintergrunddienst von PassKeel lauscht auf `http://127.0.0.1:50325`, nur auf der Loopback-Adresse – nichts anderes in Ihrem Netzwerk kann ihn erreichen. Jede Anfrage trägt einen API-Schlüssel, den Sie unter **Settings > API keys** erstellen. Er wird einmal angezeigt und erhält eine Bezeichnung, damit Sie wissen, welches Werkzeug ihn nutzt.

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

Die API beschreibt sich selbst in OpenAPI 3 unter `/openapi.json`. Sie können also in jeder Sprache einen Client erzeugen oder sie in Postman oder Insomnia importieren. Ein WebSocket unter `/v1/events` streamt, was passiert: Profile, die sich öffnen und schließen, Proxy-Prüfungen, Sync-Fortschritt, Fortschritt von Ausführungen, Ressourcenverbrauch.

Die API und die SDKs sind ab Solo in jedem Tarif enthalten, mit einem Limit von 3.000 Anfragen pro Minute und Schlüssel; Rekorder und Zeitpläne gibt es ab Pro.

## Ein Profil für Ihr Werkzeug öffnen

Der wichtige Aufruf ist `POST /v1/profiles/{id}/open`. Er startet das Profil in seinem eigenen Keel-Browser, mit eigenen Einstellungen, eigenem Proxy und eigenen Daten, und gibt ein `automation`-Objekt zurück:

- `browserWSEndpoint` für `connect` in Puppeteer und `connectOverCDP` in Playwright;
- `browserURL` für andere DevTools-Protocol-Clients;
- `webDriverUrl` für den Remote WebDriver von Selenium. PassKeel führt den chromedriver aus, der zur Browserversion des Profils passt, sodass Sie sich nicht um Treiber kümmern müssen.

Mit dem Python-SDK ist das Ganze ein Kontextmanager, der das Profil am Ende auch wieder schließt – selbst nach einem Fehler:

```python
from playwright.sync_api import sync_playwright
from passkeel import PassKeel

pk = PassKeel()  # reads PASSKEEL_API_KEY
with pk.session(profile_id) as opened, sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(**opened.playwright_connect_args())
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()  # disconnects; the session closes the profile
```

Zwei Details in diesem Snippet sind wichtig. Erstens: Nutzen Sie den **bestehenden** Browserkontext des Profils, `contexts[0]`. Ein neuer Kontext wäre ein leerer, temporärer Kontext ohne die Cookies des Profils. Zweitens: `browser.close()` trennt hier nur die Verbindung; geschlossen wird das Profil über die API – und erst das speichert es und lädt seine Änderungen hoch.

## Warum es eine Brücke gibt

Sie fragen sich vielleicht, warum die Endpunkte auf den Port von PassKeel zeigen statt auf einen Debugging-Port des Browsers. Das ist Absicht. Keel Engine verweigert Remote-Debugging-Ports vollständig, wenn es ein PassKeel-Profil ausführt. Ihr Werkzeug spricht mit einer **Brücke** im Dienst von PassKeel, über eine URL, die ein Sitzungstoken enthält, und die Brücke spricht über eine private Pipe mit dem Browser.

Die Brücke lässt Standardbefehle des DevTools Protocol für Seiten und Targets durch. Sie blockiert die wenigen, die die Starteinstellungen eines Profils ändern oder den Browser an PassKeel vorbei schließen würden, und antwortet darauf mit „method not found“, wie Chrome es bei unbekannten Methoden tut. So behält ein Profil auch unter Automatisierung seine Identität: Ihr Skript kann es nicht versehentlich mit anderen Einstellungen neu starten, und `navigator.webdriver` bleibt false, weil sich am Start nichts geändert hat.

Da das Token in der URL eine Zugangsberechtigung ist, behandeln Sie es wie den API-Schlüssel. In einem Team bekommt jemand ohne das Recht **Export data and automate** für ein freigegebenes Profil überhaupt keine Automatisierungsverbindung dafür.

## Viele Profile gleichzeitig

Paralleles Arbeiten ist einfach mehr vom Gleichen: mehrere Profile öffnen, mit jedem verbinden, jedes über die API schließen. Die praktischen Grenzen sind der Arbeitsspeicher Ihres Computers, denn jedes offene Profil ist ein vollständiger Browser (rechnen Sie mit etwa 600 MB pro Profil), und das Profillimit Ihres Tarifs. `GET /v1/resources` meldet, was jedes offene Profil verbraucht.

Das Öffnen kann aus Gründen fehlschlagen, die ein Skript behandeln sollte: Das Profil ist bereits offen (`409 already_open`; verbinden Sie sich stattdessen mit der bestehenden Sitzung), es ist auf einem Ihrer anderen Computer offen (`409 sync_locked`), der Proxy hat seine Prüfung nicht bestanden (`502`), oder es hat eine PIN-Sperre (`403`). Fehler kommen als JSON mit einem stabilen Code und einer lesbaren Meldung zurück, und die SDKs lösen dafür typisierte Exceptions aus.

## Headless, wenn niemand zusieht

Fügen Sie der Open-Anfrage `headless: true` hinzu, um ein Profil ohne Fenster zu starten. Keel wendet jede Einstellung genauso an wie mit Fenster, die Identität, die Seiten sehen, ändert sich also nicht. Entwickeln Sie mit Fenster, und lassen Sie unbeaufsichtigte Jobs headless laufen.

## Wofür die API nicht gedacht ist

Die API automatisiert Ihre eigene Arbeit in Ihren eigenen Profilen. Sie löst keine CAPTCHAs, und wir liefern keine Skripte, um massenhaft Konten anzulegen. Automatisierter Verkehr muss die Regeln jeder Website und unsere [Nutzungsrichtlinie](/aup) einhalten.

## Erste Schritte

- Erstellen Sie unter **Settings > API keys** einen Schlüssel und rufen Sie `GET /v1/profiles` auf.
- Lesen Sie den [Leitfaden zur lokalen API](/docs/local-api) zu Fehlern, Ereignissen und Limits.
- Kopieren Sie ein funktionierendes Beispiel für Ihr Werkzeug aus [Puppeteer, Playwright oder Selenium verbinden](/docs/automation/connect), in Node.js und Python.
- Durchsuchen Sie alle Endpunkte in der [API-Referenz](/docs/reference/api).

Die SDKs sind noch nicht auf npm oder PyPI verfügbar; die [Seite zu den SDKs](/docs/sdks) erklärt, wie Sie sie bis dahin bekommen. Wenn Sie lieber gar keinen Code schreiben möchten, decken [Recorder und Synchronizer](/docs/automation) erstaunlich viel ab.
