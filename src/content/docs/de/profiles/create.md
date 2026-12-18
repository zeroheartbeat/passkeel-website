---
title: 'Anlegen, Klonen, Vorlagen und Import'
nav: 'Anlegen und Import'
slug: profiles/create
description: 'Alle Wege, Profile anzulegen: einzeln, durch Klonen, viele auf einmal aus einer Vorlage oder per Import aus einer Tabelle, einer anderen App oder einem Chrome-Ordner.'
keywords: 'create profile clone duplicate template bulk create import csv excel xlsx adspower octo dolphin gologin multilogin morelogin chrome folder migrate export profil anlegen klonen duplizieren vorlage massenweise anlegen importieren tabelle chrome-ordner migrieren exportieren'
---

## Ein Profil

**New browser profile** (Neues Browserprofil, oder <kbd>N</kbd>) legt ein Profil an. Nur der Name ist Pflicht; alles andere lässt sich später festlegen. Siehe [Ihr erstes Profil](/docs/getting-started/first-profile).

Wenn sich ein neues Profil zum ersten Mal öffnet, zeigt es den [Fingerprint-Test von PassKeel](/fingerprint-check) (sofern Sie ihm keine Startseiten gegeben haben). So sehen Sie, was Websites sehen, bevor Sie sich irgendwo anmelden. Siehe [Das erste Öffnen eines neuen Profils](/docs/profiles/start-pages#the-first-open-of-a-new-profile).

## Profil klonen

Wählen Sie ein Profil aus und dann **Clone** (Klonen) im Zeilenmenü oder im Menü **⋯** der Massenaktionen, oder **Duplicate** (Duplizieren) im Menü **⋯** des Editors. Die Kopie heißt „*name* (copy)“.

| Wird kopiert | Wird nicht kopiert |
|---|---|
| Von Hand geänderte Einstellungen, Notizen, Tags, Gruppe, Proxy, Startseiten, Warnungen, die Sie bewusst behalten haben, und die eigenen Erweiterungen des Profils | Cookies, Verlauf, gespeicherte Anmeldungen und andere Browserdaten |

Der Klon ist ein **neues Gerät**: Er erhält einen eigenen Fingerprint-Seed und einen eigenen Speicherschlüssel, sodass Websites ihn als anderen Computer sehen, nicht als Kopie des ersten.

## Vorlagen <span id="templates"></span>

Eine Vorlage ist eine gespeicherte Profileinrichtung, aus der Sie beliebig viele Profile erzeugen können.

### Vorlage speichern

Wählen Sie ein Profil aus und dann **Save as template** (Als Vorlage speichern) im Zeilenmenü oder im Menü **⋯** der Massenaktionen. Geben Sie einen **Template name** (Vorlagennamen) ein und wählen Sie **Save template** (Vorlage speichern).

Eine Vorlage behält Gruppe, Tags, Notizen, Proxy und Startseiten des Profils sowie die Einstellungen, die Sie von Hand geändert haben. Der Dialog listet sie unter „Settings kept“ (Übernommene Einstellungen) auf. Jedes Profil aus einer Vorlage erhält trotzdem **einen eigenen Fingerprint**, sodass die Profile keine Geräteidentität teilen.

Vorlagen können auch [Erweiterungen und Browser-Richtlinien](/docs/profiles/extensions) enthalten (**Extensions and policies…** in der Vorlagenliste); neue Profile erhalten Kopien davon.

### Profile aus einer Vorlage anlegen

1. Wählen Sie **New browser profile ▾ > From template…** (Aus Vorlage …) oder **⋯ > Templates…**.
2. Wählen Sie die Vorlage.
3. Legen Sie **How many** (Wie viele; 1 bis 1.000, standardmäßig 10), den Namensanfang **Names start with** (die Profile werden nummeriert: „Shop 1“, „Shop 2“ …) und eine **Group** (Gruppe) fest.
4. Wählen Sie **Create *n* profiles** (*n* Profile anlegen).

Die Profile zählen wie gewohnt zur Profilgrenze Ihres Tarifs. Das Löschen einer Vorlage wirkt sich nicht auf die daraus erzeugten Profile aus. Vorlagen werden pro Computer geführt; sie werden nicht synchronisiert.

<div class="pk-note pk-tip">

Hat die Vorlage einen Proxy, teilen sich alle daraus erzeugten Profile diesen Proxy. Um jedem Profil einen eigenen zu geben, wählen Sie die neuen Profile anschließend aus und nutzen Sie **Proxy > One each from a list** (Je einer aus einer Liste; siehe [Proxys zuweisen](/docs/proxies/add#assign-proxies-to-profiles)).

</div>

## Profile importieren <span id="import-profiles"></span>

**Import** im Bildschirm „Browser profiles“ öffnet den Assistenten **Import profiles** (Profile importieren). Er liest, was andere Werkzeuge exportieren, und legt pro Zeile ein PassKeel-Profil an.

### Quellen

**From a file** (Aus einer Datei): CSV, TSV, XLSX, AdsPower TXT, JSON, Cookies (JSON oder Netscape-`cookies.txt`) oder eine Proxy-Liste. Bis zu 24 MB und 5.000 Zeilen pro Import. Passwortgeschützte Excel-Dateien können nicht gelesen werden.

**From a Chrome or Chromium folder** (Aus einem Chrome- oder Chromium-Ordner): Fügen Sie den Pfad des Chrome-Ordners `User Data` oder eines einzelnen Profilordners darin ein. **Schließen Sie Chrome vorher.** Optionen: **Copy bookmarks** (Lesezeichen kopieren; ein) und **Also copy browsing history** (Auch den Verlauf kopieren; aus). Cookies werden ebenfalls kopiert, außer den neuesten App-gebundenen Cookies von Google Chrome, die kein anderes Programm lesen kann; exportieren Sie diese mit einer Cookie-Erweiterung als JSON und importieren Sie stattdessen diese Datei.

### Andere Apps

| App | So wird gelesen |
|---|---|
| AdsPower | Das TXT-Massenformat und Tabellen, die dessen Spaltennamen nutzen |
| Octo Browser | Tabellenexport: Profilname, Beschreibung, Cookies, Proxy, Ordner |
| Dolphin Anty, MoreLogin, GoLogin | Deren CSV- oder Excel-Exporte, über die Spaltenzuordnung |
| Multilogin | Cookies (JSON oder Netscape) pro Profil; das eigene `.zip`-Archiv wird nicht unterstützt |

Schritt für Schritt für jede App: [Umzug zu PassKeel](/docs/migrate).

### Was importiert wird

| Wird importiert | Wird nie importiert |
|---|---|
| Name, Gruppe, Notizen, Tags, Proxy (als eine Zeichenkette oder in getrennten Spalten für Typ, Host, Port, Benutzer und Passwort), Cookies, Startseiten | Fingerprint-Spalten des anderen Werkzeugs (User-Agent, Betriebssystem, Bildschirm, Zeitzone, Sprache, WebGL, Canvas, CPU, Arbeitsspeicher, Standort), Kontonamen von Websites, Passwörter und 2FA-Geheimnisse, die IDs und Datumsangaben des anderen Werkzeugs |

<div class="pk-note pk-info">

Fingerprints werden nicht aus dem anderen Werkzeug übernommen. Jedes importierte Profil erhält PassKeel-Einstellungen, die für diesen Computer erzeugt werden und zu seinem Proxy passen. Die Werte eines anderen Werkzeugs zu übernehmen, ergäbe oft Kombinationen, die nicht zu dem Browser passen, den PassKeel tatsächlich ausführt – und genau das bemerken Websites.

</div>

Spaltennamen werden großzügig zugeordnet, auf Englisch und Chinesisch (zum Beispiel `proxy`, `代理`, `proxy_host`, `proxy_port`). Spalten, die PassKeel nicht nutzt, erscheinen in der Prüfansicht als „Not imported“ (Nicht importiert).

### Auswahlmöglichkeiten im Assistenten

- **Groups** (Gruppen): From the file (aus der Datei, fehlende Gruppen werden angelegt), All in one group (alle in eine Gruppe) oder No group (keine Gruppe).
- **Proxies** (Proxys): From the file (aus der Datei, zur Proxy-Bibliothek hinzugefügt), Proxies from the library, in turn (Proxys aus der Bibliothek, der Reihe nach) oder No proxy (kein Proxy). Ein Proxy, der schon in Ihrer Bibliothek ist, wird wiederverwendet, und sein gespeichertes Passwort wird nicht ersetzt.
- **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen): nützlich, um diesen Stapel später wiederzufinden (zum Beispiel `import-2026-12`).

Eine Zeile, deren Proxy nicht nutzbar ist (SOCKS4, SSH oder Tor, ein ungültiger Port), ist ein Fehler und wird nicht importiert, es sei denn, Sie wählen eine Proxy-Option, die die Proxys aus der Datei nicht nutzt. URLs zum IP-Wechsel („Change IP“) in AdsPower-Dateien werden ignoriert.

### Prüfansicht, Platz im Tarif und Ausführung

Die Prüfansicht zeigt das erkannte Format, die Spalten und Zeilen mit Problemen, zum Beispiel „no name: one is made up“ (kein Name: einer wird erfunden). Nichts ändert sich, bis Sie den Import starten.

Hat Ihr Tarif nicht für jede Zeile Platz, sagt der Assistent das („Your plan has room for 2 of these 40 profiles…“, Ihr Tarif hat Platz für 2 dieser 40 Profile …) und bietet **Import the first 2 only** (Nur die ersten 2 importieren) an. Es läuft immer nur ein Import gleichzeitig; Fortschritt und Ergebnis („38 imported, 2 failed“, 38 importiert, 2 fehlgeschlagen) erscheinen, wenn er abgeschlossen ist.

## Export

- **Die Profilliste**: **⋯ > Export the list as CSV** (Liste als CSV exportieren): Namen, Gruppen, Tags, Proxys, Status, Gerät, Notizen und Datumsangaben. Keine Cookies oder Passwörter.
- **Cookies** eines Profils: der Tab **Cookies** des Profils. Siehe [Cookies](/docs/profiles/cookies).
- Proxys: **Proxies > Export as CSV** (Als CSV exportieren; Passwörter sind nicht enthalten).

<div class="pk-note pk-planned">

Ein verschlüsselter Export eines ganzen Profils (alle Browserdaten in einer Datei) ist geplant. Nutzen Sie derzeit den [Cloud-Sync](/docs/sync/how-it-works) oder eine [Übertragung](/docs/teams/sharing#transfer-a-profile), um ein Profil mit seinen Daten zu verschieben.

</div>

## Aus Ihren eigenen Skripten

Alles auf dieser Seite gibt es auch in der [lokalen API](/docs/local-api): `POST /v1/profiles`, `POST /v1/profiles/{id}/clone`, `POST /v1/templates/{id}/profiles` und `POST /v1/import`. Siehe die [Endpunkt-Referenz](/docs/reference/api).
