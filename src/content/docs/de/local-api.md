---
title: 'Lokale API'
nav: 'Leitfaden zur lokalen API'
slug: local-api
description: 'Die HTTP-API, die der Hintergrunddienst von PassKeel auf Ihrem Computer bereitstellt: sie finden, API-Schlüssel, ein erstes Skript, Fehler, Ereignisse und Grenzen.'
keywords: 'api key x-api-key bearer openapi endpoint port 50325 websocket events rest http curl lokale api api-schlüssel endpunkt ereignisse fehler grenzen skript'
---

Der Hintergrunddienst von PassKeel stellt auf Ihrem eigenen Computer eine HTTP-API bereit. Die Desktop-App nutzt dieselbe API; alles, was Sie in der App tun können, kann also auch ein Skript: Profile anlegen und ändern, öffnen und schließen, Proxys verwalten, Aufzeichnungen ausführen und Puppeteer, Playwright oder Selenium mit einem geöffneten Profil verbinden.

Diese Seite erklärt die Konzepte. Jeden Endpunkt mit seinen Parametern finden Sie in der [Endpunkt-Referenz](/docs/reference/api). Arbeiten Sie mit Python oder Node.js, nehmen Ihnen die [SDKs](/docs/sdks) all das ab.

## Wo die API lauscht

- **Adresse:** standardmäßig `http://127.0.0.1:50325`. Die API lauscht nur auf der Loopback-Adresse, daher können andere Computer in Ihrem Netzwerk sie nicht erreichen.
- **Den Port finden:** Öffnen Sie in der App **Settings** (Einstellungen). Der Abschnitt **API keys** (API-Schlüssel) zeigt die Adresse, zum Beispiel `Local API: http://127.0.0.1:50325`. Skripte können sie auch über `GET /v1/config` auslesen.
- **Wann sie verfügbar ist:** immer, wenn der Hintergrunddienst von PassKeel läuft. Der Dienst läuft weiter, wenn Sie das PassKeel-Fenster schließen; er stoppt, wenn Sie über das Tray-Symbol **Quit PassKeel completely** (PassKeel vollständig beenden) wählen.

<div class="pk-note pk-tip">

Laufen Ihre Skripte nach Zeitplan oder starten sie, bevor Sie die App öffnen, lassen Sie den Hintergrunddienst mit Windows starten: Das ist standardmäßig aktiv, in Windows unter **Einstellungen > Apps > Autostart** (**PassKeel background service**). Im Leerlauf braucht der Dienst wenig Arbeitsspeicher.

</div>

## API-Schlüssel <span id="api-keys"></span>

Jede Anfrage braucht einen API-Schlüssel.

1. Öffnen Sie **Settings** und suchen Sie **API keys** („For your scripts and automation tools (Puppeteer, Playwright, Selenium) on this computer“, für Ihre Skripte und Automatisierungswerkzeuge auf diesem Computer).
2. Wählen Sie **New key** (Neuer Schlüssel) und geben Sie ihm eine **Label** (Bezeichnung), die Sie wiedererkennen, etwa `scraper` oder `qa-scripts`.
3. Kopieren Sie den Schlüssel. Er wird einmal angezeigt: „Copy this key now. It is shown only once.“ (Kopieren Sie diesen Schlüssel jetzt. Er wird nur einmal angezeigt.)

Senden Sie den Schlüssel mit jeder Anfrage, in einem der beiden Header:

```bash
curl -H "X-Api-Key: $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
curl -H "Authorization: Bearer $PASSKEEL_API_KEY" http://127.0.0.1:50325/v1/profiles
```

Um einen Schlüssel zu widerrufen, wählen Sie daneben **Delete key** (Schlüssel löschen). Werkzeuge, die ihn nutzen, funktionieren sofort nicht mehr.

<div class="pk-note pk-warning">

Ein API-Schlüssel kann jedes Profil öffnen, ändern und löschen, das Ihr Konto auf diesem Computer erreicht. Halten Sie Schlüssel aus der Versionsverwaltung heraus, geben Sie jedem Werkzeug einen eigenen Schlüssel, damit Sie einen widerrufen können, ohne die anderen zu stören, und löschen Sie Schlüssel, die Sie nicht mehr nutzen. PassKeel speichert Schlüssel als Hash; ein verlorener Schlüssel lässt sich daher nicht erneut anzeigen: Erstellen Sie einen neuen.

</div>

Anfragen von Webseiten werden abgelehnt, sofern sie keinen gültigen Schlüssel enthalten, und Anfragen, deren `Host`-Header nicht `127.0.0.1:<port>` oder `localhost:<port>` lautet, ebenfalls. So können Websites, die Sie besuchen, nicht hinter Ihrem Rücken mit der API sprechen.

## Ein erstes Skript

Die vier Aufrufe unten listen Profile auf, legen eines an, öffnen es und schließen es wieder.

```bash
# 1. List profiles (search with ?q=, filter with ?status=open, ?groupId=, ?tag=)
curl -H "X-Api-Key: $KEY" "http://127.0.0.1:50325/v1/profiles?view=summary"

# 2. Create a profile. Only the name is required: PassKeel generates a consistent fingerprint.
curl -X POST -H "X-Api-Key: $KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop DE 0042", "tags": ["shop", "de"]}' \
  http://127.0.0.1:50325/v1/profiles

# 3. Open it
curl -X POST -H "X-Api-Key: $KEY" -H "Content-Type: application/json" \
  -d '{}' http://127.0.0.1:50325/v1/profiles/<id>/open

# 4. Close it (saved, then synced if sync is on)
curl -X POST -H "X-Api-Key: $KEY" http://127.0.0.1:50325/v1/profiles/<id>/close
```

## Ein Profil für die Automatisierung öffnen

`POST /v1/profiles/{id}/open` startet das Profil in seinem eigenen Browser und antwortet mit seiner Prozess-ID, etwaigen Warnungen, Zeitangaben und einem `automation`-Objekt:

```json
{
  "automation": {
    "browserWSEndpoint": "ws://127.0.0.1:50325/cdp/<session-token>/devtools/browser/<id>",
    "browserURL": "http://127.0.0.1:50325/cdp/<session-token>",
    "webDriverUrl": "http://127.0.0.1:50325/wd/<session-token>"
  }
}
```

| Feld | Nutzen Sie es mit |
|---|---|
| `browserWSEndpoint` | Puppeteer (`puppeteer.connect`) und Playwright (`chromium.connectOverCDP`) |
| `browserURL` | Anderen Clients für das Chrome DevTools Protocol. Es stellt `/json/version`, `/json/list`, `/json/protocol`, `/json/new`, `/json/activate/<id>` und `/json/close/<id>` bereit wie Chrome |
| `webDriverUrl` | Selenium Remote WebDriver. PassKeel startet für Sie den chromedriver, der zur Browserversion des Profils passt |

Solange das Profil geöffnet bleibt, liefert `GET /v1/profiles/{id}/automation` dasselbe Objekt. Schritt-für-Schritt-Beispiele für jedes Werkzeug finden Sie unter [Puppeteer, Playwright oder Selenium verbinden](/docs/automation/connect).

<div class="pk-note pk-warning">

Das Sitzungstoken in diesen URLs ist ein Zugangsnachweis: Wer die URL hat, kann das Profil steuern, bis es geschlossen wird. Behandeln Sie es wie den API-Schlüssel.

</div>

### Optionen zum Öffnen <span id="open-options"></span>

Senden Sie diese im JSON-Text der Anfrage zum Öffnen:

| Option | Funktion |
|---|---|
| `headless` | Öffnet ohne Fenster. Das Profil zeigt dieselben Einstellungen wie mit Fenster. |
| `skipProxyCheck` | Überspringt die Proxy-Prüfung, die normalerweise vor dem Öffnen läuft. |
| `offline` | Öffnet die Kopie auf diesem Computer, wenn der Sync-Server nicht erreichbar ist. Nutzen Sie das nur, wenn kein anderer Computer das Profil nutzt. |
| `keepVisibleWhenCovered` | Seiten werden weiter dargestellt, während das Fenster von anderen Fenstern verdeckt ist (der Fenster-Synchronizer nutzt das). |
| `pin` | Die 6-stellige Konto-PIN, erforderlich bei jedem Öffnen eines [Profils mit PIN-Sperre](/docs/profiles/protection). |

### Was die Automatisierungsbrücke erlaubt

Standardbefehle des Chrome DevTools Protocol für Seiten und Ziele funktionieren wie gewohnt. Befehle, die die Starteinstellungen eines Profils ändern oder den Browser an PassKeel vorbei schließen würden (etwa `Browser.close`), antworten mit „method not found“, so wie Chrome bei unbekannten Methoden. Schließen Sie Profile immer mit `POST /v1/profiles/{id}/close`, damit sie gespeichert und synchronisiert werden.

In einem Team erhält jemand ohne das Recht **Export data and automate** (Daten exportieren und automatisieren) für ein geteiltes Profil keine Automatisierungsverbindung dazu, und das Profil öffnet sich ohne Entwicklertools. Siehe [Teilen](/docs/teams/sharing).

## Fehler

Fehler antworten mit einem HTTP-Status und einem JSON-Text:

```json
{ "error": { "code": "already_open", "message": "The profile is already open." } }
```

| Status | Bedeutung | Häufige Codes |
|---|---|---|
| 400, 422 | Die Anfrage ist ungültig | `bad_request`; `422 keel_exited` bedeutet, dass der Browser beendet wurde, mit Exit-Code, Meldung und vorgeschlagener Lösung |
| 401 | Fehlender oder falscher API-Schlüssel | |
| 403 | Nicht erlaubt durch Ihren Tarif, Ihre Lizenz oder Ihre Team-Rolle, oder das Profil ist gesperrt | `plan_limit`, `profile_locked`, `wrong_pin`, `team_permission` |
| 404 | Nicht gefunden | |
| 409 | Konflikt mit dem aktuellen Zustand | `already_open`, `not_open`, `busy`, `sync_locked` (ein anderer Computer hat das Profil geöffnet) |
| 429 | Zu viele Anfragen | Nach der angegebenen Anzahl Sekunden erneut versuchen |
| 502 | Die Proxy-Prüfung vor dem Öffnen ist fehlgeschlagen | |
| 503 | Der Sync-Server war zum Öffnen eines synchronisierten Profils nicht erreichbar | `sync_unreachable` |

`GET /v1/exit-codes` listet jeden Exit-Code des Browsers mit Erklärung und Lösung auf. Die möglichen Codes jedes Endpunkts stehen in der [Endpunkt-Referenz](/docs/reference/api).

## Ereignisse <span id="events"></span>

`GET /v1/events` ist ein WebSocket, der pro Nachricht ein JSON-Ereignis sendet: Statusänderungen von Profilen, Proxy-Fehler und Prüffortschritt, Sync, Fortschritt von Synchronizer und Automatisierung, alle paar Sekunden den Ressourcenverbrauch und mehr. Die Bildschirme der App nutzen denselben Strom.

```
ws://127.0.0.1:50325/v1/events?key=<api key>
```

Browser können beim WebSocket-Handshake keine Header setzen, daher steht der Schlüssel im Abfrageparameter `key`. Nutzen Sie einen beliebigen WebSocket-Client (Node.js ab Version 22 hat einen eingebaut; in Python das Paket `websockets`).

## Grenzen

- **Ratenbegrenzung:** 3.000 Anfragen pro Minute und Schlüssel, mit Spitzen bis zu 200. Über der Grenze antworten Anfragen mit `429` und der Anzahl Sekunden, die zu warten sind.
- **Tarifgrenzen** gelten wie in der App: die Anzahl der Profile, gleichzeitige Automatisierungsausführungen, Zeitpläne (ab Pro) und der Fenster-Synchronizer. Siehe [Tarife und Grenzen](/docs/account/plans).
- Die lokale API mit API-Schlüssel, die SDKs und die Verbindungen für Puppeteer, Playwright und Selenium sind ab Solo enthalten; in Free antworten Anfragen mit API-Schlüssel mit `403 plan_not_allowed`. Die eigenen Aufrufe der PassKeel-App werden nie abgelehnt.

## Die OpenAPI-Beschreibung

Die API beschreibt sich selbst in OpenAPI 3 unter `http://127.0.0.1:50325/openapi.json`. Nutzen Sie sie, um einen Client in einer anderen Sprache zu erzeugen, oder importieren Sie sie in ein Werkzeug wie Postman oder Insomnia (fügen Sie den Header `X-Api-Key` hinzu). Die Beschreibung Ihrer installierten Version ist für diese Version immer die richtige; die [Endpunkt-Referenz](/docs/reference/api) auf dieser Website wird aus der aktuellen Version erzeugt.
