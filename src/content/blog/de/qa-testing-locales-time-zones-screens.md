---
title: 'QA und Web-Tests: Sprachen, Zeitzonen und Bildschirmgrößen in getrennten Profilen'
description: 'Bauen Sie eine Testmatrix aus Browserprofilen mit eigener Sprache, Zeitzone, eigenem Bildschirm und Standort, und steuern Sie sie aus Ihren Testskripten über die lokale API von PassKeel.'
date: 2026-12-13
tags: ['automation', 'developers', 'guides']
---

Ein Fehler, der nur bei deutschen Nutzern auf einem Laptop mit 1366×768 um 23:30 Uhr Tokioter Zeit auftritt, ist ein echter Fehler. Und einer, der leicht übersehen wird, wenn alle Tester denselben Browser auf derselben Art Monitor in derselben Bürozeitzone nutzen.

Dieser Beitrag richtet sich an QA-Ingenieure, Entwickler und Agenturen, die Web-Apps für Nutzer in mehreren Ländern testen. Er zeigt, wie Sie pro Testumgebung ein PassKeel-Profil führen, jedes mit eigener Sprache, Zeitzone, eigenem Bildschirm und bei Bedarf eigenem Standort, und wie Sie diese Profile über die lokale API von PassKeel aus Playwright, Puppeteer oder Selenium steuern.

## Warum getrennte Profile beim Testen helfen

Die meisten Lokalisierungsfehler stecken in den Lücken zwischen Einstellungen: ein Datumsformat, das der Sprache folgt, aber nicht der Zeitzone; ein Layout, das bei einem Skalierungsfaktor bricht, den im Büro niemand nutzt; ein Cookie-Banner, das nur aus einem Land erscheint.

Manches davon lässt sich im Test-Framework simulieren, etwa indem man für einen Browserkontext eine Sprache oder einen Viewport setzt. Das ist nützlich, ändert aber einen einzelnen Wert, während der Rest des Browsers weiterhin Ihren eigenen Rechner beschreibt. Ein PassKeel-Profil ist ein ganzer Browser mit stimmigen Werten:

- **Zeitzone, Sprachen und Gebietsschema**: die Uhrzeit, die Websites sehen, die `Accept-Language`-Liste, `navigator.languages` und die Oberflächensprache des Browsers.
- **Bildschirm und Skalierung**: Breite, Höhe, die verfügbare Fläche ohne Taskleiste und das Gerätepixelverhältnis (die Windows-Anzeigeskalierung).
- **Standort**: die Position, die eine Website erhält, wenn sie danach fragt und Sie es erlauben.
- **Cookies und Speicher**: Jedes Profil hat eigene, sodass ein Testnutzer in einer Umgebung angemeldet bleibt und nirgendwo sonst.

Diese Werte werden in der Browser-Engine angewendet, bevor die erste Seite lädt, in jeder Seite, jedem Frame und jedem Worker, und sie bleiben bei jedem Öffnen gleich. Ein Test, der gestern lief, sieht heute denselben Browser.

## Die Testmatrix aufbauen

Legen Sie zuerst fest, was Sie wirklich abdecken müssen. Eine kleine Matrix ist eine, die auch genutzt wird. Zum Beispiel:

| Profil | Sprache | Zeitzone | Bildschirm |
|---|---|---|---|
| QA de-DE Laptop | Deutsch | Europe/Berlin | 1366×768, 100 % |
| QA ja-JP Desktop | Japanisch | Asia/Tokyo | 1920×1080, 125 % |
| QA pt-BR Desktop | Portugiesisch (Brasilien) | America/Sao_Paulo | 1536×864, 125 % |
| QA en-US groß | Englisch (USA) | America/Los_Angeles | 2560×1440, 150 % |

Legen Sie jedes Profil in der App mit **New browser profile** an oder per Skript. Versehen Sie sie mit Tags, zum Beispiel `qa` und `locale`, damit Skripte alle mit einer Abfrage finden. Für viele ähnliche Profile kann eine Vorlage bis zu 1.000 auf einmal anlegen.

### Zeitzone und Sprache festlegen

Am einfachsten: Geben Sie einem Profil einen Proxy im zu testenden Land. PassKeel setzt dann Zeitzone, Sprachen, Standort und WebRTC nach dem Ausgangsstandort des Proxys. Ein deutscher Proxy ergibt eine deutsche Zeitzone und Deutsch an erster Stelle der Sprachliste.

Ohne Proxy, oder wenn Sie eine Kombination wollen, die nicht dem Standort folgt (etwa eine französischsprachige Person in Deutschland), setzen Sie die Werte selbst. Öffnen Sie in der App den Editor des Profils, dann **⋯ > Edit as JSON…**. Der Editor prüft das Dokument während der Eingabe und sperrt **Save**, solange es Fehler gibt.

Eine Zeitzone oder Sprache, die nicht zum Proxy passt, ist eine **Warnung**, kein Fehler. Für ein Testprofil ist das oft genau gewollt; behalten Sie sie also bewusst. Siehe [Standortabgleich](/de/docs/proxies/location).

### Den Bildschirm festlegen

Auf dem Tab **Fingerprint** setzt **Fit this monitor** den Bildschirm auf Ihren eigenen Monitor. Für andere Größen bearbeiten Sie den Bildschirm im JSON-Editor. PassKeel prüft, dass die Skalierung eine ist, die Windows anbietet (100 %, 125 %, 150 % usw.), und dass die verfügbare Fläche in den Bildschirm passt. Ein Bildschirm, der größer als Ihr Monitor ist, ist erlaubt und wird als Warnung angezeigt.

## Aus Ihren Tests steuern

Der Hintergrunddienst von PassKeel betreibt eine HTTP-API auf Ihrem eigenen Computer, standardmäßig unter `http://127.0.0.1:50325`. Erstellen Sie unter **Settings** im Abschnitt **API keys** einen Schlüssel, geben Sie ihm eine Bezeichnung wie `qa-scripts` und kopieren Sie ihn: Er wird nur einmal angezeigt.

Um die Einstellungen eines Profils per Skript zu ändern, lesen Sie das Profil, ändern die benötigten Werte und senden das ganze Einstellungsdokument zurück. Die API prüft es genauso wie der Editor, und `POST /v1/settings/validate` prüft ein Dokument, ohne es zu speichern.

```python
import os, requests

API = "http://127.0.0.1:50325"
H = {"X-Api-Key": os.environ["PASSKEEL_API_KEY"]}

p = requests.get(f"{API}/v1/profiles/<id>", headers=H).json()
s = p["settings"]
s["timezone"] = "Asia/Tokyo"
s["locale"] = "ja-JP"
s["languages"] = ["ja-JP", "ja", "en-US", "en"]
requests.patch(f"{API}/v1/profiles/<id>", headers=H, json={"settings": s}).raise_for_status()
```

Die Änderungen gelten beim nächsten Öffnen des Profils.

Dann führen Sie denselben Test in jedem Profil der Matrix aus. Mit dem Python-SDK und Playwright sieht das so aus, vier Profile gleichzeitig:

```python
from concurrent.futures import ThreadPoolExecutor
from passkeel import PassKeel
from playwright.sync_api import sync_playwright

pk = PassKeel()

def check_checkout(profile_id):
    with pk.session(profile_id, headless=True) as s, sync_playwright() as p:
        b = p.chromium.connect_over_cdp(**s.playwright_connect_args())
        page = b.contexts[0].new_page()
        page.goto("https://staging.example.com/checkout")
        page.screenshot(path=f"checkout-{profile_id}.png", full_page=True)
        b.close()
        return profile_id

ids = pk.list_profiles(tag="qa", view="ids")["ids"]
with ThreadPoolExecutor(max_workers=4) as ex:
    for pid in ex.map(check_checkout, ids):
        print("done", pid)
```

Ein paar Dinge, die Zeit sparen:

- **Den Kontext des Profils nutzen.** `browser.contexts[0]` hat die Cookies des Profils; ein neuer Kontext beginnt leer.
- **Über PassKeel schließen.** Der Session-Helfer des SDK schließt das Profil mit `POST /v1/profiles/{id}/close`, auch nach einem Fehler, damit es richtig gespeichert wird.
- **Headless behält die Identität.** `headless: true` öffnet ohne Fenster, mit allen Einstellungen wie mit Fenster. Nutzen Sie ein Fenster, während Sie den Test schreiben, und headless für geplante Läufe.
- **Speicher einplanen.** Jedes geöffnete Profil ist ein vollständiger Browser; rechnen Sie mit etwa 600 MB pro Profil. `GET /v1/resources` zeigt, was jedes verbraucht.

Selenium funktioniert ebenfalls: Die Öffnen-Anfrage liefert eine `webDriverUrl`, und PassKeel startet den chromedriver, der zur Browserversion des Profils passt. Siehe [Puppeteer, Playwright oder Selenium verbinden](/de/docs/automation/connect).

## Die Matrix mit dem Team teilen

Steht die Matrix einmal, sollte sie niemand neu bauen müssen. Legen Sie die QA-Profile in einen Team-Arbeitsbereich und teilen Sie sie mit den Testern. Alle öffnen dieselben Profile mit denselben Einstellungen, und ein synchronisiertes Profil ist jeweils auf einem Computer geöffnet, sodass zwei Personen nicht gleichzeitig dasselbe Testkonto benutzen. Unser Beitrag über [Teams, Rollen, Teilen und Übertragungen](/de/blog/teams-roles-sharing-transfers) erklärt die Berechtigungen.

Im Team entscheidet die Berechtigung **Export data and automate**, wer eine Automatisierungsverbindung zu einem geteilten Profil bekommt. Geben Sie sie den Personen, die Skripte ausführen.

## Was ein Profil nicht ersetzt

- **Echte Geräte.** Ein Profil gibt Windows oder macOS an und läuft als Desktop-Browser. Es ist kein Smartphone-Emulator; testen Sie mobile Layouts auf echten Geräten oder mit der Geräteemulation Ihres Frameworks.
- **Andere Browser-Engines.** Jedes Profil läuft in Keel Engine, unserem Build von Chromium 160, und tritt als Chrome oder Edge auf. Safari und Firefox brauchen eigene Testläufe.
- **Das Netzwerk.** Inhalte, die von der IP-Adresse abhängen (Preise nach Land, regionale Sperren), folgen der IP, nicht der Zeitzone. Nutzen Sie einen Proxy in diesem Land von einem Anbieter, dessen Bedingungen das erlauben, und testen Sie nur Websites, die Sie testen dürfen.

## Erste Schritte

PassKeel ist für 5 Profile kostenlos; die lokale API, die SDKs sowie Verbindungen mit Puppeteer, Playwright und Selenium sind ab Solo enthalten (7 $ im Monat für 50 Profile). Installieren Sie es über die [Download-Seite](/de/download) aus dem Microsoft Store, legen Sie Ihr erstes Testprofil an und lesen Sie dann die [Anleitung zur lokalen API](/de/docs/local-api) und [Profile mit der lokalen API automatisieren](/de/blog/automation-with-the-local-api), um es in Ihre Tests einzubinden.
