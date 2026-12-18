---
title: 'Von Octo Browser zu PassKeel wechseln'
nav: 'Von Octo Browser'
slug: migrate/octo-browser
description: 'So migrieren Sie von Octo Browser zu PassKeel: Bringen Sie Ihre Bulk-Create-Tabelle, Proxys und Cookies mit und importieren Sie sie in PassKeel.'
keywords: 'migrate from octo browser octo browser alternative switch export cookies bulk create template proxies import von octo browser wechseln alternative cookies exportieren vorlage proxys importieren umzug'
---

Der Profilexport von Octo Browser (`.octo`-Dateien) lässt sich nur in Octo Browser öffnen, aber seine **Bulk Create**-Tabelle, seine Proxy-Formate und sein Cookie-Export funktionieren alle mit PassKeel. Fingerprints ziehen nicht um: Jedes Profil erhält eine neue, stimmige PassKeel-Identität (siehe [warum](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Aus Octo Browser exportieren

### Profile: die Bulk-Create-Tabelle

Haben Sie Profile in Octo aus einer Tabelle angelegt (das **⋯** neben **Create Profile** › **Bulk Create**, Vorlage in der unteren linken Ecke des Fensters), importieren Sie dieselbe CSV-, TXT- oder XLSX-Datei in PassKeel. PassKeel erkennt die Felder von Octo: **Profile Name**, **Description**, **Cookies**, **Proxy**, **User Agent**, **OS** und **Folder**. Siehe [Profiles in bulk](https://docs.octobrowser.net/en/profiles/profiles-in-bulk/) bei Octo.

Sie haben keine? Octo bietet keinen Export der Profilliste als Tabelle; füllen Sie dieselbe Vorlage mit Namen, Ordnern und Proxys Ihrer Profile aus, oder erstellen Sie eine einfache Tabelle mit den Spalten `Name`, `Group`, `Notes`, `Proxy`.

<div class="pk-note pk-info">

Die `.octo`-Exportdateien von Octo sind nur für Octo Browser gepackt. PassKeel 2.1.3 und neuer weist darauf hin, wenn Sie eine davon wählen, und schlägt stattdessen die Dateien auf dieser Seite vor.

</div>

### Cookies

Wählen Sie in einem laufenden Octo-Profil oben rechts das Symbol **Export cookies** (oder drücken Sie <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>). Octo speichert die Cookies als JSON, ein Profil nach dem anderen. Siehe [Export cookies](https://docs.octobrowser.net/en/cookies/export-cookies/) bei Octo.

### Proxys

Kopieren Sie Ihre Proxys in eine Textdatei, einen pro Zeile. PassKeel liest jede Form, die Octo dokumentiert:

```
http://203.0.113.20:3128
socks5://login:password:203.0.113.21:1080
socks5://login:password@203.0.113.22:1080
http://203.0.113.23:3128:login:password
```

## 2. In PassKeel importieren

1. Wählen Sie unter **Browser profiles** (Browserprofile) **Import**, dann **From a file** (Aus einer Datei), und wählen Sie die Tabelle oder die Proxy-Liste.
2. Wählen Sie **Preview**. Eine Octo-Tabelle wird in der Prüfansicht als Octo Browser benannt. Prüfen Sie bei jeder Spalte, als was sie importiert wird (**Imported as**).
3. Wählen Sie unter **Groups** (Gruppen) **From the file (missing groups are created)** (Aus der Datei, fehlende Gruppen werden angelegt), um Octo-Ordner in Gruppen umzuwandeln. Wählen Sie Ihre Option für **Proxies** und optional **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen, zum Beispiel `from-octo`).
4. Wählen Sie **Import**.
5. Die Cookie-Datei jedes Profils importieren Sie auf dem Tab **Cookies** dieses Profils (**Import…**), oder Sie importieren sie über **Browser profiles › Import**, um damit ein neues Profil anzulegen. Siehe [Cookies](/docs/profiles/cookies).

## Was umzieht

| Aus Octo Browser | In PassKeel |
|---|---|
| Profile Name | Name |
| Description | Notizen |
| Folder | Gruppe |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, einmal zu Ihrer Bibliothek hinzugefügt |
| Cookies (JSON oder Netscape) | Cookies |
| User Agent, OS | Nicht übernommen: von PassKeel neu erzeugt |
| SSH-Proxys | Nicht unterstützt: Die Zeile zeigt einen Fehler; importieren Sie sie mit einer anderen Proxy-Option |
| `.octo`-Profildateien, Erweiterungen | Ziehen nicht um |

## 3. Ergebnis prüfen

Öffnen Sie einige Profile, prüfen Sie jeden Proxy in der Liste (dort wird sein Land angezeigt) und ob Ihre Websites Sie noch erkennen. Prüfen Sie den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Proxy passen. Löschen Sie dann die Exportdateien: Sie enthalten Cookies und Proxy-Passwörter im Klartext.

[PassKeel herunterladen](/download) · [Preise](/pricing) · [Alle Umzugsanleitungen](/docs/migrate)
