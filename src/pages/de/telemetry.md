---
layout: ../../layouts/LegalLayout.astro
title: Telemetrie
description: Der eine Start-Ping, den PassKeel sendet, was er enthält, was er nie enthält und wie Sie ihn abschalten.
updated: 7. Dezember 2026
---

PassKeel sendet **beim Start eine einzige kleine Nachricht**, damit wir Installationen zählen und sehen können, welche App- und Windows-Versionen im Einsatz sind. Das ist die gesamte Telemetrie der App.

## Was der Start-Ping enthält

| Feld | Beispiel | Wozu |
|---|---|---|
| Installations-ID | eine zufällige Kennung, die bei der Installation von PassKeel erzeugt wird | Installationen zählen, ohne zu wissen, wer Sie sind |
| App-Version | `2.1.1` | Wissen, welche Versionen im Einsatz sind und wann eine alte eingestellt werden kann |
| Windows-Version | `Windows 11 23H2` | Wissen, welche Windows-Versionen wir testen und unterstützen sollten |

Die Installations-ID ist zufällig. Sie wird weder aus Ihrer Hardware noch aus Ihrem Konto oder Ihrer E-Mail-Adresse abgeleitet und durch die Telemetrie nicht mit Ihrem Konto verknüpft.

## Was er nie enthält

- Profilnamen, Notizen oder Einstellungen
- Websites, die Sie besuchen, Seitenadressen oder irgendetwas, das Sie eingeben
- Cookies, gespeicherte Anmeldedaten oder sonstige Profildaten
- Proxys, ihre Adressen oder Zugangsdaten
- Sitzungsdauern, Heartbeats oder Zählungen dessen, was Sie in der App tun

## So schalten Sie sie ab

- In der App: **Settings**, den Telemetrie-Schalter ausschalten.
- Oder setzen Sie die Umgebungsvariable **`PASSKEEL_NO_TELEMETRY=1`** für Ihren Windows-Benutzer, bevor Sie PassKeel starten (nützlich für verwaltete oder automatisierte Installationen).

Das Abschalten der Telemetrie ändert sonst nichts an PassKeel.

## Keel Browser

Keel Browser kommt aus dem Microsoft Store, und der Keel aus dem Store sendet keinen Installations-Ping (der Store zählt seine Installationen selbst). Der Browser sendet nichts dieser Art, während Sie surfen.

Das frühere **Setup-Programm** des Keel Browser, das wir nicht mehr anbieten, sendete nach einer erfolgreichen Installation eine Nachricht: eine zufällige Installations-ID (abgelegt in `%LOCALAPPDATA%\Keel\install-id`, damit eine Neuinstallation nicht doppelt gezählt wurde), die Keel-Version und die Windows-Version. Sie ließ sich mit **`/NOTELEMETRY`** oder **`KEEL_NO_TELEMETRY=1`** abschalten.

## Was keine Telemetrie ist

Manches sendet PassKeel, weil es für den von Ihnen gewünschten Dienst nötig ist; dafür gilt die [Datenschutzerklärung](/privacy), nicht diese Seite: Anmeldung, Lizenzprüfungen, verschlüsselter Sync, Team-Aktionen und die dort beschriebenen Sicherheitsdaten. Absturzberichte werden niemals ohne Ihre Einwilligung gesendet. Support-Pakete werden nur gesendet, wenn Sie sie selbst an eine Nachricht anhängen.
