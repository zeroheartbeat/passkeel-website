---
title: 'Cookies'
slug: profiles/cookies
description: 'Exportieren und importieren Sie die Cookies eines Profils im JSON-Format (Cookie-Editor, EditThisCookie) oder als Netscape-cookies.txt, und verwalten Sie Standortberechtigungen.'
keywords: 'cookies import export json netscape cookies.txt cookie-editor editthiscookie merge replace location permission geolocation cookies importieren exportieren zusammenführen ersetzen standortberechtigung'
---

Jedes Profil hat seine eigenen Cookies. Der Tab **Cookies** im Profil-Editor exportiert und importiert sie, egal ob das Profil geöffnet oder geschlossen ist.

## Formate

| Format | Genutzt von |
|---|---|
| **JSON** („Cookie-Editor or EditThisCookie“) | Den Erweiterungen Cookie-Editor und EditThisCookie sowie den meisten Multi-Profil-Apps |
| **Netscape cookies.txt** | `curl`, `wget`, `yt-dlp` und vielen Skripten |

Beim Import erkennt **Detect** (Erkennen) das Format von selbst.

## Cookies exportieren

1. Öffnen Sie den Editor des Profils und wählen Sie den Tab **Cookies**.
2. Wählen Sie unter **Export** das Format.
3. Wählen Sie **Save file** (Datei speichern; `cookies-<profile name>.json` oder `.txt`) oder **Copy** (Kopieren).

<div class="pk-note pk-warning">

Exportierte Cookies sind so gut wie eine Anmeldung: Jeder, der die Datei hat, kann die darin enthaltenen Sitzungen nutzen. Halten Sie Exporte vertraulich und löschen Sie sie, wenn Sie fertig sind.

</div>

## Cookies importieren

1. Wählen Sie auf dem Tab **Cookies** **Import…**.
2. Nutzen Sie **Choose a file…** (Datei wählen …; .json oder .txt), oder fügen Sie die Cookies unter **Or paste cookies here** (Oder Cookies hier einfügen) ein.
3. Legen Sie fest, was mit den **Existing cookies** (vorhandenen Cookies) des Profils geschieht:
   - **Keep (merge)** (Behalten, zusammenführen): Importierte Cookies werden hinzugefügt und ersetzen solche mit gleichem Namen, gleicher Domain und gleichem Pfad.
   - **Delete first (replace)** (Zuerst löschen, ersetzen): Alle Cookies des Profils werden gelöscht, dann werden diese importiert. PassKeel bittet Sie um Bestätigung.
4. Lassen Sie **Skip cookies the browser would reject** (Cookies überspringen, die der Browser ablehnen würde) angehakt, um ungültige Cookies auszulassen.
5. Wählen Sie **Import**. Das Ergebnis lautet zum Beispiel „214 cookies imported, 3 expired skipped“ (214 Cookies importiert, 3 abgelaufene übersprungen).

## Gut zu wissen

- Die Cookies eines **geschlossenen** synchronisierten Profils werden in seiner lokalen Kopie geändert; wird das Profil gerade noch synchronisiert, wartet PassKeel zuerst, bis das abgeschlossen ist (bis zu zwei Minuten).
- Ein [mit Ihrer PIN gesperrtes](/docs/profiles/protection) Profil hat verschlüsselte Cookies; öffnen Sie es, um damit zu arbeiten.
- Um Cookies für **viele Profile auf einmal** zu importieren, nutzen Sie den [Import-Assistenten](/docs/profiles/create#import-profiles): eine Tabelle mit einer Cookie-Spalte oder eine Cookie-Datei pro Profil.
- Aus Skripten: `GET` und `POST /v1/profiles/{id}/cookies` (JSON oder Netscape). Siehe die [Endpunkt-Referenz](/docs/reference/api#profiles).
- In einem Team braucht der Export von Cookies eines geteilten Profils das Recht **Export data and automate** (Daten exportieren und automatisieren).

## Standortberechtigung <span id="location-permission"></span>

Der Abschnitt **Location permission** (Standortberechtigung) auf demselben Tab listet Websites auf, die den Standort, den das Profil angibt, ohne Nachfrage lesen dürfen: „Sites allowed to read the location the profile claims, without asking.“

- Fügen Sie eine Website über ihren Ursprung hinzu (zum Beispiel `https://example.com`) und wählen Sie **Allow** (Erlauben) oder **Block** (Blockieren); **Remove** (Entfernen) löscht den Eintrag.
- Diese Einträge werden geändert, während das Profil geschlossen ist. Bei geöffnetem Profil sehen Sie „Close the profile to change site permissions.“ (Schließen Sie das Profil, um Website-Berechtigungen zu ändern.)

Welchen Standort das Profil angibt, ist unter [Fingerprint-Einstellungen](/docs/profiles/fingerprint#geolocation) beschrieben.
