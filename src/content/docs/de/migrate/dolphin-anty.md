---
title: 'Von Dolphin Anty zu PassKeel wechseln'
nav: 'Von Dolphin Anty'
slug: migrate/dolphin-anty
description: 'So migrieren Sie von Dolphin Anty zu PassKeel: Cookies gesammelt exportieren, Profile und Proxys mitnehmen und in PassKeel importieren.'
keywords: 'migrate from dolphin anty dolphin anty alternative switch export cookies profiles proxies mass import template von dolphin anty wechseln alternative cookies exportieren profile proxys massenimport vorlage umzug'
---

Dolphin Anty exportiert Cookies gesammelt, und Ihre Profile können als Tabelle umziehen (die Vorlage für den Massenimport, die Sie vielleicht schon ausgefüllt haben) oder, wenn Sie die API von Dolphin nutzen, als deren Profilliste. Fingerprints ziehen nicht um: Jedes Profil erhält eine neue, stimmige PassKeel-Identität (siehe [warum](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Aus Dolphin Anty exportieren

### Cookies

Haken Sie in der Profilliste die Profile an und wählen Sie **Export cookies**. Die Dateien werden als JSON in Ihrem Download-Ordner gespeichert. Siehe Dolphins [Anleitung zur Profilverwaltung](https://dolphin-anty.com/blog/en/profile-management-in-dolphin-anty/).

### Profile

Dolphin Anty bietet keinen Export der Profilliste als Tabelle. Sie haben drei Möglichkeiten:

- **Die Vorlage für den Massenimport, die Sie schon genutzt haben.** Haben Sie Profile in Dolphin aus dessen Excel-Vorlage angelegt (**Profiles › + › Mass import › Download the template**), importieren Sie dieselbe Datei in PassKeel. Ihre Spalten (Name, Cookies, Proxy-Typ, Proxy, User-Agent, Notizen) werden nach Namen zugeordnet.
- **Die Profilliste aus Dolphins API** (für technisch versierte Nutzer, in Tarifen mit API): Speichern Sie die Antwort von `GET https://dolphin-anty-api.com/browser_profiles` als `.json`-Datei. PassKeel 2.1.3 und neuer liest daraus `name`, `tags`, `notes` und `proxy` (Typ, Host, Port, Login, Passwort).
- **Eine einfache Tabelle**, die Sie selbst erstellen, mit Spalten wie `Name`, `Group`, `Notes`, `Tags`, `Proxy`.

### Proxys

Kopieren Sie Ihre Proxys in eine Textdatei, einen pro Zeile, in einer beliebigen gängigen Form: `host:port`, `host:port:login:password`, `login:password@host:port`, mit oder ohne Typ wie `socks5://`.

## 2. In PassKeel importieren

1. Wählen Sie unter **Browser profiles** (Browserprofile) **Import**, dann **From a file** (Aus einer Datei), und wählen Sie die Tabelle, die JSON- oder die Proxy-Datei.
2. Wählen Sie **Preview**. Prüfen Sie bei jeder Spalte, als was sie importiert wird (**Imported as**); wählen Sie ein Feld für jede Spalte, die nicht erkannt wurde.
3. Wählen Sie Ihre Optionen für **Groups** (Gruppen) und **Proxies** (Proxys) und optional **Add a tag to every profile** (Jedem Profil einen Tag hinzufügen, zum Beispiel `from-dolphin`).
4. Wählen Sie **Import**.
5. Getrennt exportierte Cookies importieren Sie für jedes Profil auf dessen Tab **Cookies** (**Import…**), oder Sie importieren die Cookie-Datei über **Browser profiles › Import**, um damit ein neues Profil anzulegen. Siehe [Cookies](/docs/profiles/cookies).

## Was umzieht

| Aus Dolphin Anty | In PassKeel |
|---|---|
| Name, Notizen, Tags | Name, Notizen, Tags |
| Proxy (HTTP, HTTPS, SOCKS5) | Proxy, einmal zu Ihrer Bibliothek hinzugefügt |
| Cookies (JSON) | Cookies |
| User-Agent und andere Fingerprint-Einstellungen | Nicht übernommen: von PassKeel neu erzeugt |
| SSH-Proxys | Nicht unterstützt: Die Zeile zeigt einen Fehler; importieren Sie sie mit einer anderen Proxy-Option |
| Dolphins Links zum IP-Wechsel, Proxy-Namen, lokaler Speicher, Erweiterungen | Ziehen nicht um |

## 3. Ergebnis prüfen

Öffnen Sie einige Profile, prüfen Sie jeden Proxy in der Liste (dort wird sein Land angezeigt) und ob Ihre Websites Sie noch erkennen. Prüfen Sie den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Proxy passen. Löschen Sie dann die Exportdateien: Sie enthalten Cookies und Proxy-Passwörter im Klartext.

[PassKeel herunterladen](/download) · [Preise](/pricing) · [Alle Umzugsanleitungen](/docs/migrate)
