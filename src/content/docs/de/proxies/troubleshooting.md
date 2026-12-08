---
title: 'Fehlerbehebung bei Proxys'
slug: proxies/troubleshooting
description: 'Was Sie tun, wenn eine Proxy-Prüfung fehlschlägt oder sich ein Profil wegen seines Proxys nicht öffnet: jeder Fehlergrund erklärt, dazu „Open anyway“ und die Regel, nie auf die direkte Verbindung auszuweichen.'
keywords: 'proxy not working check failed can''t connect needs a password wrong password too slow address not found wrong type tunnel failed 407 open anyway kill switch proxy error proxy funktioniert nicht prüfung fehlgeschlagen keine verbindung passwort falsch zu langsam adresse nicht gefunden falscher typ trotzdem öffnen proxy-fehler'
---

## Der Proxy funktioniert nicht <span id="the-proxy-isnt-working"></span>

Besteht der Proxy eines Profils die Prüfung vor dem Öffnen nicht, **öffnet sich das Profil nicht**. Der Dialog sagt:

> **Shop DE 01 didn't open**
> The proxy isn't working (can't connect), so the profile wasn't opened, to keep your real IP address hidden.
>
> (Shop DE 01 wurde nicht geöffnet. Der Proxy funktioniert nicht – keine Verbindung –, daher wurde das Profil nicht geöffnet, damit Ihre echte IP-Adresse verborgen bleibt.)

Sie haben drei Möglichkeiten:

- **Edit proxy** (Proxy bearbeiten) öffnet den Editor des Profils, damit Sie den Proxy wählen oder korrigieren können.
- **Open anyway** (Trotzdem öffnen) öffnet das Profil ohne Prüfung. „The browser then stays offline if the proxy is down“ (Der Browser bleibt dann offline, wenn der Proxy ausgefallen ist): Er weicht nie auf Ihre eigene Verbindung aus.
- **Close** (Schließen).

**Details** zeigt den Proxy (`type://host:port`) und die genaue Meldung; **Show log** öffnet das Protokoll des Profils.

<div class="pk-note pk-info">

PassKeel leitet den Datenverkehr eines Profils nie an seinem Proxy vorbei. Fällt der Proxy aus, während das Profil geöffnet ist, laden Seiten nicht mehr; sie wechseln nicht auf Ihre eigene Verbindung.

</div>

## Fehlergründe

| Angezeigter Grund | Bedeutung | Was Sie versuchen können |
|---|---|---|
| **can't connect** (keine Verbindung) | Unter dieser Adresse und diesem Port hat nichts geantwortet. | Prüfen Sie Adresse und Port. Ist der Proxy online? Verlangt Ihr Anbieter, dass Sie Ihre eigene IP-Adresse freigeben (Allowlist)? Blockiert eine Firewall oder ein Virenschutz PassKeel? |
| **address not found** (Adresse nicht gefunden) | Der Hostname des Proxys ließ sich nicht auflösen. | Prüfen Sie die Schreibweise, oder nutzen Sie stattdessen die IP-Adresse des Proxys. |
| **too slow** (zu langsam) | Keine Antwort innerhalb von 20 Sekunden (oder keine Verbindung innerhalb von 8). | Der Proxy oder sein vorgelagertes Netz ist überlastet. Versuchen Sie es erneut, oder nutzen Sie einen anderen Proxy oder eine andere Region. |
| **needs a password** (Passwort nötig) | Der Proxy verlangt Benutzername und Passwort, und keine sind eingetragen. | Tragen Sie sie unter **Edit proxy** ein. |
| **wrong password** (falsches Passwort) | Der Proxy hat Benutzername oder Passwort abgelehnt. | Kopieren Sie sie erneut von Ihrem Anbieter. Viele Anbieter haben getrennte Passwörter für Proxys und das Kundenportal. |
| **wrong type** (falscher Typ) | Der Proxy spricht ein anderes Protokoll als das eingestellte, zum Beispiel ein HTTP-Proxy, der als SOCKS5 gespeichert ist. | Ändern Sie **Type** (Typ) unter **Edit proxy**. |
| tunnel failed (Tunnel fehlgeschlagen) | Der Proxy hat Sie angenommen, aber die Verbindung zur Testseite verweigert (zum Beispiel „not allowed by the proxy's rules“, nach den Regeln des Proxys nicht erlaubt). | Ihr Tarif beim Anbieter erlaubt eventuell keine HTTPS-Websites oder dieses Ziel. Fragen Sie den Anbieter. |
| tls | Die TLS-Verbindung zu einem **HTTPS**-Proxy ist fehlgeschlagen, zum Beispiel wegen eines nicht vertrauenswürdigen Zertifikats. | Prüfen Sie, ob der Proxy wirklich HTTPS ist, oder nutzen Sie HTTP oder SOCKS5. |
| echo failed (Echo fehlgeschlagen) | Die Verbindung hat funktioniert, aber die Testseite hat keine IP-Adresse zurückgegeben. | Meist vorübergehend; prüfen Sie erneut. |
| auth unsupported (Authentifizierung nicht unterstützt) | Der Proxy verlangt Digest- oder NTLM-Authentifizierung, die die Prüfung nicht beherrscht. | Nichts: Das verhindert das Öffnen nicht, denn der Browser selbst unterstützt diese Verfahren. |

## „The proxy rejected its credentials at start-up“

(Der Proxy hat seine Zugangsdaten beim Start abgelehnt.) Der Browser wurde mit Code 108 beendet: Der Proxy hat Benutzername oder Passwort beim Start des Profils abgelehnt. Korrigieren Sie sie unter **Proxies > Edit…** (Proxys > Bearbeiten …).

## Ein Proxy besteht die Prüfung, aber Websites laden nicht

- Der Proxy sperrt eventuell manche Websites oder Ports. Probieren Sie eine andere Website und fragen Sie dann Ihren Anbieter.
- Wurde der Proxy bearbeitet, während das Profil geöffnet war, nutzt das Profil den alten, bis Sie es schließen und erneut öffnen.
- Ist im Profil eine VPN-Erweiterung installiert, leitet sie den Datenverkehr eventuell anderswohin. Siehe [An die IP-Adresse aus dem Profil heraus anpassen](/docs/proxies/location#match-to-the-ip-address-from-inside-the-profile).

## Der Standort ist falsch oder „Unknown“

- **Unknown** (Unbekannt), während die Standortdatenbank heruntergeladen wird, ist normal; der Standort erscheint, wenn der Download abgeschlossen ist. Sehen Sie „Locations are unknown: the location database couldn't be downloaded.“ (Standorte sind unbekannt: Die Standortdatenbank konnte nicht heruntergeladen werden.), wählen Sie **Retry** (Erneut versuchen) und prüfen Sie, ob Ihre Firewall PassKeel den Zugriff auf `download.db-ip.com` erlaubt.
- Eine **falsche Stadt oder ein falsches Land** stammt aus der Datenbank. Behalten Sie Ihre eigenen Werte bewusst mit **Keep *value*** (*Wert* behalten) in den [Standortwarnungen](/docs/proxies/location#location-warnings) des Profils.

## Importfehler

Beim Einfügen oder Importieren zeigt jede abgelehnte Zeile ihren Grund, zum Beispiel:

- „port must be a number from 1 to 65535“ (Port muss eine Zahl von 1 bis 65535 sein)
- „user name and password go together“ (Benutzername und Passwort gehören zusammen)
- „socks4 is not supported … use socks5“ (socks4 wird nicht unterstützt … nutzen Sie socks5)
- „put an IPv6 address in brackets: [2001:db8::1]:8080“ (setzen Sie eine IPv6-Adresse in Klammern)
- „unrecognised format; use host:port, host:port:user:password or user:password@host:port“ (Format nicht erkannt)
- „already in the list“ (bereits in der Liste)

Fehlermeldungen wiederholen nie das Passwort. Korrigieren Sie die Zeilen und fügen Sie sie erneut ein; bereits hinzugefügte Zeilen werden als Duplikate gemeldet.

## Kommen Sie nicht weiter?

Prüfen Sie denselben Proxy außerhalb von PassKeel, zum Beispiel mit `curl -x socks5://user:pass@203.0.113.7:1080 https://api.ipify.org`. Schlägt es auch dort fehl, liegt das Problem beim Proxy; wenden Sie sich an Ihren Anbieter. Funktioniert es dort, aber nicht in PassKeel, [senden Sie uns ein Support-Paket](/docs/troubleshooting/support-bundle). Proxy-Adressen und Passwörter sind darin nie enthalten.
