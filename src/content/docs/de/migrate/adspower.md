---
title: 'Von AdsPower zu PassKeel wechseln'
nav: 'Von AdsPower'
slug: migrate/adspower
description: 'So migrieren Sie von AdsPower zu PassKeel: Exportieren Sie Ihre Profile aus AdsPower als TXT- oder Excel-Datei, importieren Sie sie in PassKeel mit Gruppen, Notizen, Proxys und Cookies und prüfen Sie das Ergebnis.'
keywords: 'migrate from adspower adspower alternative switch from adspower export adspower profiles import adspower txt excel cookies proxies von adspower wechseln adspower alternative adspower profile exportieren importieren umzug'
---

PassKeel liest das eigene Massendateiformat von AdsPower. Der Umzug besteht also aus einem Export und einem Import. Ihre Profilnamen, Notizen, Proxys, Cookies und Startseiten kommen mit. Fingerprints nicht: Jedes Profil erhält eine neue, stimmige PassKeel-Identität (siehe [warum](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Aus AdsPower exportieren

1. Öffnen Sie in AdsPower die Profilliste und haken Sie die Profile an, die umziehen sollen.
2. Wählen Sie in der Symbolleiste **Export** und dann **Export selected**. AdsPower exportiert bis zu 200 ausgewählte Profile auf einmal; um stattdessen eine gefilterte Liste zu exportieren, bietet AdsPower im selben Menü seine neuesten 2.000 Profile an.
3. Wählen Sie das Format. Nehmen Sie **Text (TXT)**, wenn Ihre Profile viele Cookies enthalten: AdsPower empfiehlt das selbst, wenn Cookies für eine Excel-Zelle zu lang sind. Excel funktioniert ebenfalls.

AdsPower beschreibt das in seinem Hilfecenter: [Update profiles in bulk](https://help.adspower.com/docs/Update-Profile-in-bulk).

Sie haben deutlich mehr Profile? Exportieren Sie sie in Paketen zu 200 (zum Beispiel eine Gruppe nach der anderen) und importieren Sie jede Datei. Sie können auch die TXT- oder Excel-Dateien importieren, die Sie einmal für **Bulk Create** in AdsPower genutzt haben: PassKeel liest dasselbe Format.

## 2. In PassKeel importieren

1. Öffnen Sie PassKeel, gehen Sie zu **Browser profiles** (Browserprofile) und wählen Sie **Import**.
2. Wählen Sie unter **Import profiles** (Profile importieren) **From a file** (Aus einer Datei) und die exportierte Datei.
3. Wählen Sie **Preview**. PassKeel nennt das Format (zum Beispiel „AdsPower TXT“) und listet jede Spalte mit dem, als was sie importiert wird (**Imported as**).
4. Wählen Sie unter **Groups** (Gruppen) **From the file (missing groups are created)** (Aus der Datei, fehlende Gruppen werden angelegt), um die Gruppierung zu behalten, oder legen Sie alles in eine Gruppe.
5. Behalten Sie unter **Proxies** (Proxys) **From the file (added to the proxy library)** (Aus der Datei, zur Proxy-Bibliothek hinzugefügt) bei. Jeder Proxy wird einmal hinzugefügt und von den Profilen gemeinsam genutzt, die ihn verwendet haben.
6. Füllen Sie optional **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen) aus, zum Beispiel `from-adspower`, um diesen Stapel später wiederzufinden.
7. Wählen Sie **Import**. Während des Imports wird der Fortschritt angezeigt; das Ergebnis listet alles auf, was fehlgeschlagen ist, und den Grund.

## Was umzieht

| AdsPower-Feld | In PassKeel |
|---|---|
| `name` | Profilname |
| `remark` | Notizen |
| Group | Gruppe (wird angelegt, falls sie fehlt) |
| `proxytype`, `proxy` (`host:port:user:pass` und die anderen gängigen Formen) | Proxy, zu Ihrer Proxy-Bibliothek hinzugefügt. `noproxy` bedeutet kein Proxy. |
| `cookie` (JSON, Netscape oder AdsPowers `name=value; ...` für die Plattform des Profils) | Cookies, damit Sie angemeldet bleiben, soweit die Cookies das erlauben |
| `tab` | Startseiten |
| `platform` (zum Beispiel `facebook.com`) | Dient als Domain von `name=value`-Cookies und als Startseite, wenn `tab` leer ist, so wie bei AdsPower |

## Was zurückbleibt und warum

- **Fingerprint-Einstellungen** (`ua`, Auflösung und der Rest): PassKeel erzeugt den Fingerprint jedes Profils für Ihren Computer und die echte Browserversion von Keel, mit Zeitzone und Sprache aus dem eigenen Proxy des Profils. Die Werte von AdsPower wurden für dessen Engine und Version erzeugt; übernommen, würden sie dem widersprechen, was der Browser tatsächlich ist.
- **Website-Konten** (`username`, `password`, `fakey`): PassKeel speichert keine Website-Passwörter oder 2FA-Geheimnisse. Melden Sie sich im neuen Profil einmal an oder nutzen Sie Ihren Passwortmanager.
- **Eigene IDs und Proxy-Extras von AdsPower**: `acc_id`, `id`, die URL zum IP-Wechsel (`proxyurl`), der IP-Prüfer und Standortcodes werden weggelassen.
- **Proxy-Typen, die PassKeel nicht unterstützt**: SOCKS4-, SSH- und Tor-Zeilen erscheinen in der Prüfansicht als Fehler. Wählen Sie **Proxies from the library, in turn** (Proxys aus der Bibliothek, der Reihe nach) oder **No proxy** (Kein Proxy), um sie trotzdem zu importieren, und legen Sie später einen Proxy fest.

Wurde eine Spalte nicht erkannt (der Excel-Export von AdsPower kann Spalten anders benennen als seine TXT-Schlüssel), wählen Sie das richtige Feld in der Liste **Imported as**; die Prüfansicht aktualisiert sich sofort.

## 3. Ergebnis prüfen

- Öffnen Sie einige Profile. Die Profilliste zeigt das Land jedes Proxys; eine rote Markierung bedeutet, dass der Proxy seine Prüfung nicht bestanden hat.
- Besuchen Sie Ihre üblichen Websites: Mit den importierten Cookies laufen die meisten Sitzungen weiter. Fordert eine Website eine erneute Anmeldung, melden Sie sich einmal an und nutzen Sie das Profil weiter über denselben Proxy.
- Prüfen Sie den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Standort des Proxys passen.
- Wenn alles stimmt, löschen Sie die Exportdatei. Sie enthält Proxy-Passwörter und Cookies im Klartext.

## Tarife

Free umfasst 5 Profile, Solo 50 und Pro 200, und den Import gibt es in jedem Tarif. Hat die Datei mehr Zeilen, als Ihr Tarif Platz bietet, sagt der Assistent das und bietet an, nur die ersten zu importieren. Siehe [Preise](/pricing) oder vergleichen Sie unter [PassKeel vs AdsPower](/blog/passkeel-vs-adspower).

[PassKeel herunterladen](/download) · [Alle Umzugsanleitungen](/docs/migrate)
