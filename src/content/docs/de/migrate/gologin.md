---
title: 'Von GoLogin zu PassKeel wechseln'
nav: 'Von GoLogin'
slug: migrate/gologin
description: 'So migrieren Sie von GoLogin zu PassKeel: Exportieren Sie Ihre GoLogin-Profile, Proxys und Cookies, importieren Sie sie in PassKeel und erfahren Sie, was mit ihnen umzieht.'
keywords: 'migrate from gologin gologin alternative switch from gologin export gologin profiles csv cookies proxies import von gologin wechseln gologin alternative profile exportieren importieren umzug'
---

GoLogin erlaubt den Export von Profilen als CSV-Datei und von Cookies pro Profil, und Proxys können Sie als Text kopieren. PassKeel 2.1.3 und neuer liest alle drei. Fingerprints ziehen nicht um: Jedes Profil erhält eine neue, stimmige PassKeel-Identität (siehe [warum](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Aus GoLogin exportieren

### Profile (CSV)

Wählen Sie auf der GoLogin-Seite **All profiles** die Profile aus, wählen Sie **Export profiles** und speichern Sie die CSV-Datei. GoLogin beschreibt das unter [Profile export and import](https://gologin.com/docs/profile-export-and-import).

Die CSV-Datei von GoLogin enthält Profilnamen, Notizen, Proxy-Einstellungen mit Login und Passwort, Cookies und Start-URLs (sowie Fingerprint-Einstellungen, die PassKeel nicht übernimmt). Laut GoLogin sind Ordner und Tags nicht enthalten. Stellen Sie diese in PassKeel daher mit **Groups** (Gruppen) und **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen) wieder her, oder importieren Sie einen Ordner nach dem anderen.

**Sie nutzen die API von GoLogin?** Deren Profilliste (`GET https://api.gologin.com/browser/v2`), als `.json`-Datei gespeichert, lässt sich ebenfalls importieren, samt Ordnern und Tags: PassKeel erkennt sie als GoLogin und ordnet `name`, `notes`, `folders`, `tags` und die `proxy`-Einstellungen zu. Die API liefert 30 Profile pro Seite; speichern Sie jede Seite als eigene Datei.

### Cookies (pro Profil)

Öffnen Sie bei einem Profil sein Menü **⋯**, wählen Sie **Cookies** und dann **Export**. GoLogin exportiert ein Profil nach dem anderen; siehe [Cookies import and export](https://gologin.com/docs/browser-profiles/profile-features/browser-cookies/cookies-import-and-export). Wenn Sie eine Cookie-Datei in PassKeel importieren, entsteht ein Profil mit diesen Cookies.

### Proxys

GoLogin dokumentiert keinen Proxy-Export (in der Profil-CSV reisen die Proxys aber mit). Um Proxys einzeln zu importieren, kopieren Sie Ihre Proxy-Zeilen von dort, wo Sie sie aufbewahren (oder von Ihrem Proxy-Anbieter), in eine Textdatei, eine pro Zeile. PassKeel liest die Formen, die GoLogin nutzt, auch mit einem Namen am Ende:

```
203.0.113.1:8000:login:password
socks5://login:password@203.0.113.2:8000:Office
socks5://login:password@203.0.113.3:8000[https://change-ip.example]:Mobile
```

Der Link zum IP-Wechsel und der Name werden weggelassen. Eine Form muss vorher bearbeitet werden: `http://host:port:login:password:name` (mit einem Namen nach dem Passwort), denn ein Passwort kann `:` enthalten; entfernen Sie den Teil `:name`.

Die eingebauten Proxys von GoLogin lassen sich nicht übernehmen: Ihre Adresse und Ihr Login bleiben bei GoLogin. Zeilen, die einen davon nutzen, zeigen in der Prüfansicht einen Fehler; wählen Sie **Proxies from the library, in turn** (Proxys aus der Bibliothek, der Reihe nach) oder **No proxy** (Kein Proxy) und geben Sie diesen Profilen dann einen eigenen Proxy.

## 2. In PassKeel importieren

1. Wählen Sie unter **Browser profiles** (Browserprofile) **Import**, dann **From a file** (Aus einer Datei), und wählen Sie die CSV-, JSON-, Cookie- oder Proxy-Datei.
2. Wählen Sie **Preview**. Prüfen Sie die Spalten: Jede zeigt, als was sie importiert wird (**Imported as**). Wurde eine GoLogin-Spalte nicht erkannt, wählen Sie ihr Feld in der Liste.
3. Wählen Sie Ihre Optionen für **Groups** und **Proxies** und optional **Add a tag to every profile** (zum Beispiel `from-gologin`).
4. Wählen Sie **Import**.

Eine Proxy-Liste legt ein Profil pro Proxy an; Sie können die Profile danach umbenennen oder die Proxys aus der [Proxy-Bibliothek](/docs/proxies/add#assign-proxies-to-profiles) importierten Profilen zuweisen.

## Was umzieht

| Aus GoLogin | In PassKeel |
|---|---|
| Profilname, Notizen | Name, Notizen |
| Ordner (nur API-Liste; der erste Ordner) | Gruppe |
| Tags (nur API-Liste) | Tags |
| Proxy (HTTP, HTTPS, SOCKS5 mit Login und Passwort) | Proxy, einmal zu Ihrer Bibliothek hinzugefügt |
| Cookies (JSON oder Netscape) | Cookies |
| Start-URL | Startseiten |
| User-Agent, Betriebssystem, WebGL, Canvas, Schriften, Auflösung, Zeitzone, Sprache, Geolocation, WebRTC | Nicht übernommen: von PassKeel neu erzeugt |
| Eingebaute Proxys, Lesezeichen und Erweiterungen von GoLogin | Ziehen nicht um; installieren Sie Erweiterungen im Profil neu |

## 3. Ergebnis prüfen

Öffnen Sie einige Profile, prüfen Sie, ob jeder Proxy funktioniert (sein Land wird in der Profilliste angezeigt) und ob Ihre Websites Sie noch erkennen. Prüfen Sie den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Proxy passen. Löschen Sie dann die Exportdateien: Sie enthalten Proxy-Passwörter und Cookies im Klartext.

Sie vergleichen Tarife? Siehe [PassKeel vs GoLogin](/blog/passkeel-vs-gologin) und [Preise](/pricing). [PassKeel herunterladen](/download).
