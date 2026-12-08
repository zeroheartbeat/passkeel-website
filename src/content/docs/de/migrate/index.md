---
title: 'Von einem anderen Antidetect-Browser zu PassKeel wechseln'
nav: 'Überblick'
slug: migrate
description: 'Wechseln Sie von AdsPower, GoLogin, Multilogin, Dolphin Anty oder Octo Browser zu PassKeel: was Sie exportieren, wie der Import funktioniert und was mit Ihren Profilen umzieht.'
keywords: 'migrate move switch import adspower alternative gologin alternative multilogin dolphin anty octo browser export profiles cookies proxies transfer umzug wechseln migration importieren exportieren alternative profile übernehmen'
---

Der Umzug von einem anderen Multi-Profil-Browser erfolgt in drei Schritten: aus dem alten Werkzeug exportieren, in PassKeel importieren, dann einige Profile prüfen. Ihre Profilnamen, Gruppen, Tags, Notizen, Proxys und Cookies ziehen mit um. Fingerprints nicht: Jedes importierte Profil erhält eine neue, stimmige PassKeel-Identität, die für Ihren Computer erzeugt wird.

Wählen Sie Ihr bisheriges Werkzeug:

| Sie kommen von | Was Sie mitnehmen können |
|---|---|
| [AdsPower](/docs/migrate/adspower) | Profile aus dem TXT- oder Excel-Export, mit Gruppen, Notizen, Proxys und Cookies |
| [GoLogin](/docs/migrate/gologin) | Die Profil-CSV (Spalten werden nach Namen zugeordnet), Cookies pro Profil, Proxys |
| [Multilogin](/docs/migrate/multilogin) | Cookies pro Profil (JSON oder Netscape), Proxys, Profilnamen aus einer Tabelle |
| [Dolphin Anty](/docs/migrate/dolphin-anty) | Die Tabelle für den Massenimport (Mass import), Cookies (JSON), Proxys |
| [Octo Browser](/docs/migrate/octo-browser) | Die Tabelle für Bulk Create, Cookies (JSON), Proxys |


## Der Import in Kürze

Wählen Sie im Bildschirm **Profiles** (Profile) **Import**. Der Assistent **Import profiles** (Profile importieren) öffnet sich mit zwei Quellen:

- **From a file** (Aus einer Datei): CSV, TSV, XLSX, AdsPower TXT, JSON, Cookies (JSON oder Netscape-`cookies.txt`) oder eine Proxy-Liste. Bis zu 24 MB und 5.000 Zeilen auf einmal.
- **From a Chrome or Chromium folder** (Aus einem Chrome- oder Chromium-Ordner): Fügen Sie den Pfad eines Chrome-Ordners `User Data` oder eines einzelnen Profilordners darin ein.

Wählen Sie **Preview**. Noch ändert sich nichts: Die Prüfansicht zeigt das erkannte Format, jede Spalte und als was sie importiert wird (**Imported as**), sowie jede Zeile mit ihren Problemen. Wurde eine Spalte nicht erkannt, wählen Sie ihr Feld in der Liste **Imported as**, und die Prüfansicht aktualisiert sich. Legen Sie dann fest, wie **Groups** (Gruppen) und **Proxies** (Proxys) behandelt werden, nutzen Sie optional **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen, zum Beispiel `from-adspower`) und wählen Sie **Import**.

Die vollständige Referenz finden Sie unter [Anlegen, Klonen, Vorlagen und Import](/docs/profiles/create#import-profiles).

## Was umzieht und was nicht

| Zieht zu PassKeel um | Bleibt zurück |
|---|---|
| Profilnamen | Die Fingerprint-Einstellungen des anderen Werkzeugs (User-Agent, Betriebssystem, Bildschirm, WebGL, Canvas, Schriften, Zeitzone, Sprache, CPU, Arbeitsspeicher) |
| Gruppen oder Ordner | Website-Anmeldungen, Passwörter und 2FA-Geheimnisse, die im anderen Werkzeug eingetragen sind |
| Tags und Notizen | Die Profil-IDs und Datumsangaben des anderen Werkzeugs |
| Proxys (HTTP, HTTPS, SOCKS5), jeweils einmal Ihrer Proxy-Bibliothek hinzugefügt | SOCKS4-, SSH- und Tor-Proxys (nicht unterstützt) |
| Cookies (JSON oder Netscape), damit Sie angemeldet bleiben, soweit die Cookies das erlauben | Erweiterungen: Installieren Sie sie im Profil neu, siehe [Erweiterungen](/docs/profiles/extensions) |
| Startseiten | Lokaler Speicher, Verlauf und gespeicherte Passwörter in den Profilen des anderen Werkzeugs |

### Warum Fingerprints nicht übernommen werden <span id="why-fingerprints-arent-copied"></span>

Ein Fingerprint funktioniert nur, wenn alle seine Teile zusammenpassen: die Browserversion, der User-Agent, die Grafikkarte, der Bildschirm und der Standort des Proxys. Werte, die für die Browser-Engine eines anderen Werkzeugs auf einem anderen Computer erzeugt wurden, passen selten zu dem Browser, den PassKeel tatsächlich ausführt. Eine Website, die das eine mit dem anderen abgleicht, sieht den Widerspruch, und ein Widerspruch ist verdächtiger als ein gewöhnliches Gerät.

Deshalb durchläuft jedes importierte Profil denselben Generator wie ein neues Profil: ein glaubwürdiges Gerät, aufgebaut auf der echten Grafikfamilie Ihres Computers und der echten Browserversion von Keel, mit Zeitzone, Sprache und Standort aus dem eigenen Proxy des Profils. Mehr dazu unter [Fingerprint-Einstellungen](/docs/profiles/fingerprint) und [Browser-Fingerprints: Warum Stimmigkeit mehr bringt als Zufall](/blog/fingerprint-consistency).

<div class="pk-note pk-info">

Websites bemerken eventuell, dass sich ein Konto nun von einem anderen Gerät aus anmeldet, so wie nach dem Kauf eines neuen Laptops. Cookies helfen, angemeldet zu bleiben; bei wichtigen Konten melden Sie sich im neuen Profil einmal von Hand an und nutzen es weiter über denselben Proxy.

</div>

## Platz im Tarif

Der gesamte Import muss in Ihren Tarif passen. Passt er nicht, sagt der Assistent, wie viele Profile passen, und bietet an, nur die ersten zu importieren. Free umfasst 5 Profile, Solo 50, Pro 200; siehe [Preise](/pricing). Jeder Tarif bietet jede Funktion, auch den Import.

## Nach dem Import

1. Öffnen Sie zwei oder drei importierte Profile und prüfen Sie, ob der Proxy funktioniert (die Profilliste zeigt das Land des Proxys) und ob Sie bei Ihren Websites noch angemeldet sind.
2. Prüfen Sie den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite Ihrer Wahl: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Proxy passen.
3. Behalten Sie die Exportdatei des alten Werkzeugs, bis Sie alles geprüft haben, und löschen Sie sie dann: Sie enthält Proxy-Passwörter und Cookies im Klartext.

Neu bei PassKeel? Beginnen Sie mit dem [Schnellstart](/docs/getting-started) und [laden Sie PassKeel herunter](/download).
