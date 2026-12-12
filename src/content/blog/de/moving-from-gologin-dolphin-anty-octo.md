---
title: 'Umzug von GoLogin, Dolphin Anty oder Octo Browser: was importiert wird und was Sie danach prüfen sollten'
description: 'Ein praktischer Plan für den Wechsel eines Teams zu PassKeel: was jedes Tool exportieren kann, was der Import übernimmt, was zurückbleibt und was Sie vor dem Abschalten des alten Tools prüfen.'
date: 2026-12-12
tags: ['migration', 'guides']
---

Den Browser zu wechseln, in dem Ihr Team jeden Tag arbeitet, macht niemand aus Spaß. Sie haben Hunderte Profile, jedes gehört zu einem Kunden, einem Shop oder einem Testkonto, und jedes hat einen Proxy und Anmeldungen, auf die sich Menschen verlassen. Wenn Sie überlegen, von GoLogin, Dolphin Anty oder Octo Browser zu PassKeel zu wechseln, ist dieser Beitrag für die Person, die den Umzug plant: eine Teamleitung, die Inhaberin oder den Inhaber einer Agentur oder die eine Person im Team, die sich „mit dem Browser-Kram auskennt“.

Kurz gesagt: Namen, Gruppen, Tags, Notizen, Proxys und Cookies kommen mit. Fingerprints nicht, und zwar mit Absicht. Und die Arbeit nach dem Import ist genauso wichtig wie der Import selbst.

## Was mitkommt und was zurückbleibt

Bevor Sie etwas exportieren, sollten Sie wissen, was PassKeel tatsächlich liest.

**Kommt mit:**

- Profilnamen, Notizen und Tags
- Gruppen (aus Ordnern, sofern der Export sie enthält)
- Proxys: HTTP, HTTPS und SOCKS5, mit Benutzername und Passwort. Jeder wird einmal in Ihre Proxy-Bibliothek übernommen und wiederverwendet, nicht doppelt angelegt.
- Cookies im JSON- oder Netscape-Format (`cookies.txt`), damit Sie angemeldet bleiben, soweit die Cookies das erlauben
- Startseiten

**Bleibt zurück:**

- Die Fingerprint-Einstellungen des anderen Tools: User-Agent, Betriebssystem, Bildschirm, WebGL, Canvas, Schriften, Zeitzone, Sprache, CPU und Arbeitsspeicher
- Passwörter und 2FA-Geheimnisse, die im anderen Tool eingetragen wurden
- Local Storage, Verlauf und gespeicherte Passwörter in den alten Profilen
- Erweiterungen (Sie installieren sie im Profil neu)
- SOCKS4-, SSH- und Tor-Proxys, die PassKeel nicht unterstützt

Der Punkt mit den Fingerprints überrascht viele, deshalb eine kurze Erklärung. Ein Fingerprint ist nur glaubwürdig, wenn alle Teile zusammenpassen: Browserversion, User-Agent, Grafikkarte, Bildschirm und der Standort des Proxys. Werte, die für die Browser-Engine eines anderen Tools erzeugt wurden, oft auf einem anderen Computer, passen selten zu dem Browser, den PassKeel tatsächlich ausführt. Eine Website, die ein Signal mit dem anderen vergleicht, sieht den Widerspruch, und ein Widerspruch wirkt seltsamer als ein gewöhnliches Gerät. Deshalb erhält jedes importierte Profil eine neue, stimmige Identität aus demselben Generator wie ein neues Profil: auf Basis der echten Grafikfamilie Ihres Computers, mit Zeitzone und Sprache aus dem Proxy des Profils. Mehr dazu in [Browser-Fingerprints: Warum Konsistenz besser ist als Zufall](/de/blog/fingerprint-consistency).

## Export aus jedem Tool

Jedes der drei Tools exportiert anders. Hier steht, was heute funktioniert; die vollständigen Anleitungen finden Sie unter [Umzug zu PassKeel](/de/docs/migrate).

### GoLogin

Wählen Sie auf GoLogins Seite **All profiles** die Profile aus und dann **Export profiles**, um eine CSV-Datei zu erhalten. Sie enthält Namen, Notizen, Proxy-Einstellungen mit Benutzername und Passwort, Cookies und Start-URLs. Laut GoLogin sind Ordner und Tags nicht in dieser CSV. Importieren Sie also jeweils einen Ordner und wählen Sie die Gruppe in PassKeel, oder nutzen Sie die Tag-Option weiter unten.

Wenn jemand in Ihrem Team GoLogins API nutzt: Die Profilliste, die sie liefert, als `.json`-Datei gespeichert, lässt sich ebenfalls importieren, und zwar mit Ordnern und Tags. Sie kommt mit 30 Profilen pro Seite; speichern Sie jede Seite als eigene Datei.

Eines kann nicht umziehen: GoLogins eingebaute Proxys. Deren Adresse und Zugangsdaten bleiben bei GoLogin. Zeilen, die einen davon verwenden, zeigen in der Vorschau einen Fehler; wählen Sie eine andere Proxy-Option und geben Sie diesen Profilen einen eigenen Proxy.

### Dolphin Anty

Dolphin Anty hat keinen Export der Profilliste als Tabelle, aber es gibt drei gute Wege:

- Wenn Sie Profile mit Dolphins Vorlage **Mass import** angelegt haben, importieren Sie dieselbe Datei. Ihre Spalten werden über den Namen zugeordnet.
- In Tarifen mit Dolphins API lässt sich die Profilliste als `.json` gespeichert importieren, mit Namen, Tags, Notizen und Proxys.
- Oder Sie legen eine einfache Tabelle an, mit Spalten wie `Name`, `Group`, `Notes`, `Tags` und `Proxy`.

Für Cookies markieren Sie die Profile in Dolphin und wählen **Export cookies**; die JSON-Dateien landen in Ihrem Download-Ordner.

### Octo Browser

Octos eigene `.octo`-Profildateien lassen sich nur in Octo Browser öffnen. Wenn Sie eine auswählen, weist PassKeel Sie darauf hin. Was funktioniert, ist Octos Tabelle **Bulk Create**: Wenn Sie Profile damit angelegt haben, importieren Sie dieselbe CSV-, TXT- oder XLSX-Datei, und PassKeel erkennt ihre Felder, einschließlich **Folder**. Cookies werden je laufendem Profil exportiert (Octos Symbol **Export cookies** oder <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>K</kbd>).

### Nur die Proxys

Bei allen drei Tools können Sie Proxys auch in eine Textdatei einfügen, einen pro Zeile, in den üblichen Formen (`host:port`, `host:port:login:password`, `login:password@host:port`, mit oder ohne `socks5://` davor). Eine Proxy-Liste legt ein Profil pro Proxy an; alternativ weisen Sie die Proxys später aus der Proxy-Bibliothek bestehenden Profilen zu.

## Der Import

Wählen Sie auf dem Bildschirm **Profiles** die Option **Import**. Der Assistent **Import profiles** liest CSV, TSV, XLSX, AdsPower-TXT, JSON, Cookie-Dateien und Proxy-Listen, bis zu 24 MB und 5.000 Zeilen auf einmal.

Wählen Sie zuerst **Preview**. Noch ändert sich nichts. Die Vorschau zeigt das erkannte Format, jede Spalte und als was sie übernommen wird (**Imported as**), sowie jede Zeile mit einem Problem. Wurde eine Spalte nicht erkannt, wählen Sie ihr Feld in der Liste, und die Vorschau aktualisiert sich.

Dann treffen Sie drei Entscheidungen:

- **Groups**: From the file (missing groups are created), All in one group oder No group.
- **Proxies**: From the file (added to the proxy library), Proxies from the library, in turn oder No proxy.
- **Add a tag to every profile**: zum Beispiel `from-gologin` oder `import-2026-12`. So finden Sie den Stapel am einfachsten wieder und können ihn später Profil für Profil prüfen.

Der Import muss in Ihren Tarif passen. Wenn nicht, sagt der Assistent, wie viele Profile passen, und bietet an, nur die ersten zu importieren. Free fasst 5 Profile, Solo 50, Pro 200 und Team 1.000; jeder Tarif enthält jede Funktion, auch den Import. Siehe [Preise](/de/pricing).

## Eine sinnvolle Reihenfolge für ein Team

Für ein Unternehmen ist ein schrittweiser Umzug sicherer als alles an einem Wochenende. Zum Beispiel:

1. **Mit einer Gruppe beginnen.** Importieren Sie zehn oder zwanzig Profile eines Kunden oder eines Shops, mit einem Tag. Lassen Sie die Personen, die sie nutzen, einige Tage in PassKeel arbeiten.
2. **Wo es wichtig ist, einmal von Hand anmelden.** Websites bemerken unter Umständen, dass sich ein Konto jetzt von einem anderen Gerät anmeldet, genau wie nach dem Kauf eines neuen Laptops. Cookies helfen, aber bei wichtigen Konten melden Sie sich im neuen Profil einmal selbst an und nutzen es danach über denselben Proxy.
3. **Den Rest Gruppe für Gruppe umziehen**, jede mit eigenem Tag.
4. **Zugriff einrichten.** Sobald Profile synchronisiert sind, teilen Sie sie mit Kolleginnen und Kollegen, oder teilen Sie eine ganze Gruppe, damit neue Profile darin automatisch dazugehören. Legen Sie fest, was jede Person darf: öffnen, Einstellungen bearbeiten, das Proxy-Passwort sehen, Daten exportieren und automatisieren. Siehe [Teilen, Berechtigungen und Übertragungen](/de/docs/teams/sharing).

Haben während des Tests mehrere Personen Profile in ihre eigenen Arbeitsbereiche importiert, verschiebt **Move to another workspace** sie ins Team.

## Was Sie danach prüfen sollten

Schalten Sie das alte Tool erst ab, wenn diese Prüfungen bestanden sind:

- **Proxys funktionieren.** Öffnen Sie einige Profile. Die Profilliste zeigt das Land jedes Proxys; prüfen Sie, ob es das erwartete ist.
- **Anmeldungen sind geblieben.** Besuchen Sie die wichtigen Websites und prüfen Sie, ob Sie noch erkannt werden, oder melden Sie sich von Hand an.
- **Der Fingerprint ist stimmig.** Öffnen Sie den [Fingerprint-Check](/de/fingerprint-check) in einem importierten Profil. Der User-Agent sollte Keels Chromium-Version nennen, Zeitzone und Sprache sollten zum Proxy passen.
- **Erweiterungen sind wieder da.** Installieren Sie die, die jedes Profil braucht.
- **Die Exportdateien sind gelöscht.** Exporte aus jedem dieser Tools enthalten Cookies und Proxy-Passwörter im Klartext. Wenn alles geprüft ist, löschen Sie sie, auch Kopien im Download-Ordner und in Chat-Verläufen.

## Was PassKeel nicht tut

Damit es klar ist: PassKeel kopiert keine Fingerprints anderer Tools und kann keine Proxys umziehen, die zum Dienst eines anderen Anbieters gehören. Es ist kein VPN, und ein Fingerprint allein macht niemanden anonym. Es ändert auch nicht die Regeln der Websites, die Sie nutzen: Wenn ein Marktplatz oder ein Werbenetzwerk begrenzt, wie viele Konten ein Unternehmen führen darf, halten Sie sich an diese Regeln. PassKeel hält legitime Konten getrennt und geordnet; es ist kein Weg um die Bedingungen einer Plattform herum.

## Erste Schritte

[Laden Sie PassKeel](/de/download) aus dem Microsoft Store herunter und beginnen Sie mit der Anleitung für Ihr bisheriges Tool: [GoLogin](/de/docs/migrate/gologin), [Dolphin Anty](/de/docs/migrate/dolphin-anty) oder [Octo Browser](/de/docs/migrate/octo-browser). Wenn Sie noch vergleichen, stellt [PassKeel vs GoLogin](/de/blog/passkeel-vs-gologin) beide gegenüber.
