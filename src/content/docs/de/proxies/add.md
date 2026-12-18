---
title: 'Proxys hinzufügen und verwalten'
nav: 'Hinzufügen und verwalten'
slug: proxies/add
description: 'Fügen Sie Proxys einzeln oder als eingefügte Liste hinzu: jedes Format, das PassKeel akzeptiert, Benennen, Bearbeiten, Prüfen, Löschen und das Zuweisen von Proxys an Profile.'
keywords: 'proxy add paste list import format host port user pass socks5 http https ipv6 name edit delete export csv assign bulk round robin library proxy hinzufügen liste einfügen importieren format benennen bearbeiten löschen exportieren zuweisen reihum proxy-bibliothek'
---

PassKeel hält Ihre Proxys in einer Bibliothek im Bildschirm **Proxies** (Proxys, <kbd>Ctrl</kbd>+<kbd>2</kbd>). Ein Profil nutzt einen Proxy; mehrere Profile können sich einen teilen. PassKeel verkauft keine Proxys: Bringen Sie sie von einem beliebigen Anbieter mit.

## Unterstützte Typen

| Typ | Hinweise |
|---|---|
| **HTTP** | Einfacher HTTP-Proxy (CONNECT für HTTPS-Websites). Benutzername und Passwort per Basic-Authentifizierung. |
| **HTTPS** | Ein HTTP-Proxy, der über TLS erreicht wird: Die Verbindung zum Proxy selbst ist verschlüsselt. |
| **SOCKS5** | Mit oder ohne Benutzername und Passwort. `socks5h://` wird akzeptiert und genauso behandelt. |

**Nicht unterstützt:** SOCKS4 und SOCKS4a (sie lösen Websitenamen auf Ihrem Computer auf, was Ihre DNS-Abfragen preisgeben würde), SSH-Tunnel und Tor als Proxy-Typ.

## Einen Proxy hinzufügen

1. Wählen Sie **Add proxy > One proxy…** (Proxy hinzufügen > Ein Proxy …).
2. Fügen Sie den Proxy unter **Paste a proxy (optional)** (Proxy einfügen, optional) ein, zum Beispiel `user:pass@203.0.113.7:1080`. Die Felder darunter füllen sich. Oder tragen Sie **Type** (Typ), **Address** (Adresse; IP-Adresse oder Hostname), **Port**, **User name** (Benutzername) und **Password** (Passwort) selbst ein.
3. Geben Sie ihm einen **Name (optional)**, zum Beispiel `London` oder `Client A – DE 1`. Der Name steht überall vor der Adresse (bis zu 64 Zeichen).
4. Lassen Sie **Check it after adding** (Nach dem Hinzufügen prüfen) angehakt und wählen Sie **Add proxy**.

## Eine Liste einfügen

1. Wählen Sie **Add proxy > Paste a list…** (Liste einfügen …).
2. Fügen Sie einen Proxy pro Zeile ein, in einem der unten genannten Formate. Zeilen, die mit `#` beginnen, werden übersprungen.
3. Legen Sie **Type for lines without one** (Typ für Zeilen ohne Angabe) fest (standardmäßig HTTP). Das eigene Präfix einer Zeile, etwa `socks5://`, hat immer Vorrang.
4. Prüfen Sie die Vorabanzeige („40 proxy lines found…“, 40 Proxy-Zeilen gefunden …) und wählen Sie dann **Add 40 proxies** (40 Proxys hinzufügen).

Das Ergebnis lautet zum Beispiel „38 imported, 2 duplicates, 0 errors“ (38 importiert, 2 Duplikate, 0 Fehler), mit dem Grund für jede Zeile, die nicht hinzugefügt wurde. Ein Proxy, der schon in der Bibliothek ist (gleicher Typ, gleiche Adresse, gleicher Port und Benutzername), ist ein Duplikat und wird nicht doppelt hinzugefügt. Ein Einfügevorgang kann bis zu 4 MB Text enthalten.

Eingefügte Proxys haben keine Namen; benennen Sie die wichtigen anschließend um.

<div class="pk-note pk-info">

Die Vorabanzeige erkennt die gängigsten Formate. Einige seltenere, aber gültige Zeilen (Passwörter mit `:`, IPv6-Adressen, `host:port@user:pass`) erscheinen dort eventuell als „Not recognised“ (Nicht erkannt); PassKeel prüft sie beim Import erneut und fügt sie hinzu, wenn sie gültig sind.

</div>

## Akzeptierte Formate

| Format | Beispiel |
|---|---|
| `host:port` | `203.0.113.7:8080` |
| `host:port:user:password` | `203.0.113.7:8080:alice:s3cret` |
| `user:password@host:port` | `alice:s3cret@203.0.113.7:8080` |
| `host:port@user:password` | `203.0.113.7:8080@alice:s3cret` |
| `user:password:host:port` | `alice:s3cret:203.0.113.7:8080` (wenn es sich nicht anders lesen lässt) |
| URL-Form | `socks5://alice:s3cret@203.0.113.7:1080`, `https://alice:s3cret@proxy.example.com:443` |
| Typ-Präfix ohne Schrägstriche | `socks5:203.0.113.7:1080:alice:s3cret` |
| Sitzungs-Benutzernamen von Anbietern | `gate.provider.example:7000:user-country-de-session-abc:pw` |
| IPv6, in eckigen Klammern | `[2001:db8::1]:8080`, `socks5://alice:pw@[2001:db8::1]:1080` |

Regeln:

- Der Port liegt zwischen 1 und 65535. Benutzername und Passwort gehören zusammen (beide oder keines), jeweils bis zu 255 Byte.
- Ein Passwort darf `:` enthalten (und `@` in der Form `user:password@host:port`).
- In der URL-Form werden `%`-kodierte Zeichen in Benutzername und Passwort dekodiert (`u%40x` ist `u@x`).
- Ein HTTP- oder HTTPS-Benutzername darf kein `:` enthalten; ein SOCKS5-Benutzername schon.

<div class="pk-note pk-tip">

Nutzen Sie für die Adresse des Proxys lieber eine **IP-Adresse** als einen Hostnamen. Mit einem Hostnamen führt Ihr Computer beim Start des Profils eine DNS-Abfrage für den Namen des Proxys selbst durch. Websitenamen werden in jedem Fall über den Proxy aufgelöst.

</div>

## Weitere Stellen zum Hinzufügen von Proxys

- **New browser profile** und das Feld **Proxy** im Editor: **Paste a new proxy** (Neuen Proxy einfügen). Er wird zur Bibliothek hinzugefügt und geprüft; ist er schon vorhanden, wird er einfach ausgewählt.
- **Proxy** als Massenaktion für ausgewählte Profile: **A pasted list** (Eine eingefügte Liste) fügt die neuen Proxys ebenfalls zur Bibliothek hinzu.
- Der [Import-Assistent](/docs/profiles/create#import-profiles): Proxys aus der Datei werden zur Bibliothek hinzugefügt.

## Die Proxy-Liste

Spalten: **Location** (Standort), **Name and address** (Name und Adresse), **Status** (Working, Not working, Not checked, Checking… – funktioniert, funktioniert nicht, nicht geprüft, wird geprüft …), **IP address** (die Ausgangs-IP, die Websites sehen), **Network** (Netz, der Anbieter), **Profiles** (wie viele Profile ihn nutzen) und **Checked** (geprüft). Ein Schloss-Symbol bedeutet, dass der Proxy ein Passwort hat.

Zeilenaktionen: **Edit…** (Bearbeiten …), **Check** (Prüfen), **Copy address** (Adresse kopieren) und Löschen. **Check all** (Alle prüfen) prüft die ganze Bibliothek; siehe [Proxy prüfen](/docs/proxies/location#check-a-proxy).

## Proxy bearbeiten

Wählen Sie **Edit…** (oder klicken Sie auf die Zeile). Jedes Feld lässt sich ändern. Das Passwort wird als beibehalten angezeigt: Lassen Sie das Feld leer, um es zu behalten. Wenn Sie den Benutzernamen entfernen, wird auch das Passwort entfernt.

Ändern Sie Adresse oder Passwort, prüft PassKeel den Proxy im Hintergrund erneut. Hat sich der Standort geändert, erhalten Profile, die ihn nutzen, die neue Zeitzone, die neuen Sprachen und das neue Gebietsschema (von Hand gesetzte Werte bleiben).

Geöffnete Profile behalten den alten Proxy, bis Sie sie schließen und erneut öffnen; der Dialog sagt Ihnen, wie viele es sind.

## Proxy löschen

Wählen Sie ihn aus und löschen Sie ihn („Delete this proxy?“, Diesen Proxy löschen?). Ein Proxy, den Profile noch nutzen, lässt sich nicht löschen: „Profiles still use this proxy. Choose another proxy for them first.“ (Profile nutzen diesen Proxy noch. Wählen Sie zuerst einen anderen Proxy für sie.) Löschen Sie mehrere, bleiben die noch genutzten erhalten.

## Export

**Export as CSV** (Als CSV exportieren) speichert die Bibliothek in Ihrem Download-Ordner, mit Name, Adresse, Typ, Benutzername, Standort, letztem Ergebnis, Anzahl der Profile und Prüfzeitpunkt. Passwörter sind nicht enthalten.

## Proxys Profilen zuweisen <span id="assign-proxies-to-profiles"></span>

**Ein Profil:** im Editor der Tab **General** (Allgemein) oder **Proxy**, Feld **Proxy**. Wählen Sie **No proxy (uses your own internet)** (Kein Proxy, nutzt Ihr eigenes Internet), um ihn zu entfernen. Das Feld zeigt an, wenn der Proxy „Shared with *n* other profiles“ (mit *n* anderen Profilen geteilt) ist.

**Viele Profile:** Wählen Sie sie aus, wählen Sie in der Leiste für Massenaktionen **Proxy** und dann unter **How to assign** (Art der Zuweisung):

| Option | Was passiert |
|---|---|
| **One for all** (Einer für alle) | Jedes ausgewählte Profil nutzt denselben Proxy. |
| **One each from a list** (Je einer aus einer Liste) | Die Profile erhalten der Reihe nach Proxys aus **My proxies** (Meine Proxys; die Sie in dieser Reihenfolge auswählen) oder aus **A pasted list** (einer eingefügten Liste). Gibt es weniger Proxys als Profile, werden die Proxys reihum wiederverwendet. |
| **Remove proxy** (Proxy entfernen) | Die Profile nutzen die eigene Internetverbindung dieses Computers. |

Wenn Sie den Proxy eines Profils ändern, werden Zeitzone, Sprachen, Gebietsschema und Standort an den Standort des neuen Proxys angepasst, außer Werten, die Sie von Hand gesetzt haben. Geöffnete Profile erhalten den neuen Proxy beim nächsten Öffnen.

## Wo Proxy-Passwörter aufbewahrt werden

Proxy-Passwörter werden mit dem Windows-Datenschutz verschlüsselt, an Ihr Windows-Konto gebunden und dem Browser direkt übergeben, nie über eine Befehlszeile. Sie werden mit den Profilen synchronisiert, die sie nutzen, verschlüsselt wie der Rest des Profils. In einem Team sieht ein Teammitglied das Proxy-Passwort eines geteilten Profils nur mit dem Recht **See proxy password** (Proxy-Passwort sehen).

## Noch nicht verfügbar

<div class="pk-note pk-planned">

**Rotations-URLs („change IP“)** pro Proxy, aufrufbar aus der App und der API. Bis dahin nutzen Sie die Sitzungs-Benutzernamen Ihres Anbieters (zum Beispiel `user-session-abc`) oder dessen eigenes Kundenportal zum Rotieren.

</div>
