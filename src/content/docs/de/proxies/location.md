---
title: 'Proxy-Prüfungen und Standortabgleich'
nav: 'Prüfungen und Standort'
slug: proxies/location
description: 'Was eine Proxy-Prüfung meldet, die Offline-Standortdatenbank und wie Zeitzone, Sprachen und Standort eines Profils seinem Proxy folgen, einschließlich Standortwarnungen und Abgleich über eine VPN-Erweiterung.'
keywords: 'proxy check exit ip location database db-ip geolocation time zone timezone language locale match mismatch warning vpn extension browsec ip match proxy-prüfung ausgangs-ip standortdatenbank zeitzone sprache gebietsschema abgleich abweichung standortwarnung vpn-erweiterung'
---

Websites vergleichen, was ein Browser über sich selbst sagt, mit dem Ort seiner IP-Adresse. Ein Browser, der „Berliner Zeit, Deutsch zuerst“ meldet, aber über eine niederländische IP-Adresse verbunden ist, fällt auf. PassKeel stellt deshalb Zeitzone, Sprachen und Standort jedes Profils **anhand des Standorts seines Proxys** ein.

## Proxy prüfen <span id="check-a-proxy"></span>

Eine Prüfung verbindet sich über den Proxy mit einer öffentlichen „Wie ist meine IP“-Seite und meldet:

| Feld | Bedeutung |
|---|---|
| **IP address** (IP-Adresse) | Die Ausgangs-IP, die Websites sehen |
| **Location** (Standort) | Land, Region und Stadt dieser IP |
| **Network** (Netz) | Der Netzbetreiber (Internetanbieter oder Hosting-Firma) |
| **Speed** (Geschwindigkeit) | Zeit bis zum ersten Byte der Antwort, in ms |
| **Last checked** (Zuletzt geprüft) | Wann |

Starten Sie eine Prüfung mit **Check** (Prüfen) in der Zeile eines Proxys, mit **Check all** (Alle prüfen) für die Bibliothek oder mit **Check now** (Jetzt prüfen) auf dem Tab **Proxy** eines Profils. Neue Proxys werden beim Hinzufügen geprüft (es sei denn, Sie entfernen das Häkchen). Im Hintergrund laufen bis zu 16 Prüfungen gleichzeitig.

Nur die Adresse des Proxys selbst wird auf Ihrem Computer aufgelöst; den Namen der Testseite löst der Proxy auf, sodass die Prüfung selbst nichts am Proxy vorbei preisgibt.

Eine fehlgeschlagene Prüfung nennt den Grund, zum Beispiel „can't connect“ (keine Verbindung), „needs a password“ (Passwort nötig), „wrong password“ (falsches Passwort), „too slow“ (zu langsam), „address not found“ (Adresse nicht gefunden) oder „wrong type“ (falscher Typ). Siehe [Fehlerbehebung bei Proxys](/docs/proxies/troubleshooting).

### Bevor sich ein Profil öffnet

Liegt die letzte erfolgreiche Prüfung eines Proxys mehr als fünf Minuten zurück, prüft PassKeel ihn erneut, bevor ein Profil geöffnet wird, das ihn nutzt. Schlägt die Prüfung fehl, öffnet sich das Profil nicht. Siehe [Der Proxy funktioniert nicht](/docs/proxies/troubleshooting#the-proxy-isnt-working).

## Die Standortdatenbank

Standorte stammen aus einer Datenbank auf Ihrem Computer: den kostenlosen Datenbanken „IP to City Lite“ und „IP to ASN Lite“ von DB-IP. Abfragen verlassen Ihren Computer nie: „The country and city of each proxy come from a database on this computer. Nothing is sent anywhere.“ (Land und Stadt jedes Proxys stammen aus einer Datenbank auf diesem Computer. Nichts wird irgendwohin gesendet.)

- Sie wird von selbst heruntergeladen (etwa 140 MB), sobald Sie einen Proxy haben, und aktualisiert sich monatlich.
- Während des Downloads zeigt der Bildschirm „Proxies“ „Getting the location database. Locations appear when it's ready.“ (Die Standortdatenbank wird geladen. Standorte erscheinen, wenn sie bereit ist.) Bis dahin werden Standorte als „Unknown“ (Unbekannt) angezeigt.
- Zum manuellen Aktualisieren: **Settings > Data and storage > Proxy locations > Download update** (Einstellungen > Daten und Speicher > Proxy-Standorte > Update herunterladen).

IP Geolocation by [DB-IP](https://db-ip.com), licensed under CC BY 4.0.

<div class="pk-note pk-info">

Keine IP-Datenbank ist perfekt. Besonders Mobilfunk- und manche Residential-IPs werden gelegentlich der falschen Stadt oder Region zugeordnet. Wissen Sie es besser, behalten Sie Ihre eigenen Werte (siehe [Standortwarnungen](#location-warnings)).

</div>

## Was dem Proxy folgt

| Einstellung | Abgeleitet vom Ausgangsstandort |
|---|---|
| Zeitzone | Die Zeitzone der Region |
| Sprachen | Die Sprache des Landes zuerst |
| Gebietsschema des Browsers | Die erste Sprache, sofern Chrome sie unterstützt |
| Geolocation | Ein Punkt innerhalb von etwa 5 km um die Stadt |
| WebRTC | Auf den Proxy beschränkt |
| DNS-over-HTTPS | Ein in diesem Land verbreiteter Anbieter, über den Proxy |

Ohne Proxy, oder solange der Standort nicht bekannt ist, nutzt das Profil Zeitzone, Sprachen und Position dieses Computers.

### Wann es angewendet wird

- Wenn Sie ein Profil anlegen und wenn Sie seinen Proxy zuweisen oder ändern.
- Wenn Adresse oder Passwort eines Proxys bearbeitet werden und die neue Prüfung einen Standort findet.
- Bei Profilen, die noch nie einen Standort hatten, sobald eine Prüfung oder der Download der Datenbank einen liefert.

Der Browser liest seine Einstellungen beim Start, daher gelten Änderungen beim nächsten Öffnen.

Werte, die Sie von Hand gesetzt haben, werden durch diese Aktualisierungen nie überschrieben.

<div class="pk-note pk-warning">

Tritt **derselbe** Proxy später in einem anderen Land aus (manche Anbieter rotieren weiträumig), werden die Profile, die ihn nutzen, nicht von selbst aktualisiert. Der Editor zeigt dann eine Standortwarnung: Nutzen Sie **Match the proxy** (An den Proxy anpassen).

</div>

## Standortwarnungen <span id="location-warnings"></span>

Passen die Einstellungen eines Profils nicht zu seinem Proxy, zeigt seine Zeile ein Warndreieck („Location doesn't match the proxy“, Standort passt nicht zum Proxy), und der Editor zeigt oben auf jedem Tab **Location warnings** (Standortwarnungen): „Websites compare these with the proxy's IP. Keep a setting only on purpose.“ (Websites vergleichen diese Werte mit der IP des Proxys. Behalten Sie eine Einstellung nur bewusst.)

| Warnung | Beispiel |
|---|---|
| „Time zone doesn't match the proxy.“ (Zeitzone passt nicht zum Proxy.) | „The proxy is in Netherlands, but the profile says Europe/Berlin.“ (Der Proxy ist in den Niederlanden, aber das Profil meldet Europe/Berlin.) |
| „Language doesn't match the proxy.“ (Sprache passt nicht zum Proxy.) | „The proxy is in France, but the profile's languages are de-DE, en.“ (Der Proxy ist in Frankreich, aber die Sprachen des Profils sind de-DE, en.) |
| „Location is far from the proxy.“ (Standort ist weit vom Proxy entfernt.) | Die angegebene Position liegt mehr als 50 km von der Stadt des Proxys entfernt. |

Jede Warnung hat zwei Schaltflächen:

- **Match the proxy**: Bei einer Zeitzone ändert es nur die Zeitzone. Bei anderen Warnungen erzeugt es den Fingerprint passend zum Standort des Proxys neu (von Hand geänderte Einstellungen werden ersetzt; PassKeel fragt vorher).
- **Keep *value*** (*Wert* behalten): vermerkt, dass Sie diesen Wert wollen („Kept on purpose“, bewusst behalten), und die Warnung verschwindet.

<div class="pk-note pk-tip">

Behalten Sie einen Wert bewusst, wenn er die echte Person hinter dem Konto widerspiegelt: Eine spanischsprachige Person, die von Deutschland aus arbeitet, behält Spanisch an erster Stelle, mit der deutschen Zeitzone.

</div>

## An die IP-Adresse aus dem Profil heraus anpassen <span id="match-to-the-ip-address-from-inside-the-profile"></span>

Manche Einrichtungen ändern die IP-Adresse *innerhalb* des Browsers, zum Beispiel eine VPN-Erweiterung. Die Proxy-Prüfung kann das nicht sehen. Schalten Sie bei diesen Profilen auf dem Tab **Proxy** des Editors **Match time zone, language and location to the IP address** (Zeitzone, Sprache und Standort an die IP-Adresse anpassen) ein.

- PassKeel prüft die IP-Adresse, die Websites aus dem laufenden Profil heraus sehen, 8 Sekunden nach dem Öffnen und danach alle 3 Minuten.
- Ändert sie sich, stellt PassKeel Zeitzone, Sprachen, Gebietsschema und (sofern das Profil einen hat) Standort passend ein. Der Tab zeigt **IP address sites see** (IP-Adresse, die Websites sehen) und ob die Werte **Applied to this session** (in dieser Sitzung angewendet) sind oder **Applies at the next open** (beim nächsten Öffnen angewendet) werden; **Reopen to apply** (Zum Anwenden neu öffnen) startet das Profil neu.
- „VPN extensions start after the browser: the first pages may load before the VPN connects.“ (VPN-Erweiterungen starten nach dem Browser: Die ersten Seiten laden eventuell, bevor das VPN verbunden ist.) Öffnen Sie zuerst eine neutrale Seite und warten Sie die Prüfung ab, bevor Sie die wichtigen Websites besuchen.

## Aus Skripten

`POST /v1/proxies/{id}/check` prüft einen Proxy, `POST /v1/proxies/check` viele (der Fortschritt kommt als `proxyCheck`-Ereignisse), und `GET /v1/profiles/{id}` liefert die `locationWarnings` eines Profils. `GET /v1/geo` zeigt den Status der Datenbank.
