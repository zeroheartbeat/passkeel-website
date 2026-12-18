---
title: 'Von Multilogin zu PassKeel wechseln'
nav: 'Von Multilogin'
slug: migrate/multilogin
description: 'So migrieren Sie von Multilogin X (und Multilogin 6) zu PassKeel: Cookies jedes Profils exportieren, Proxys mitnehmen und in PassKeel importieren.'
keywords: 'migrate from multilogin multilogin alternative multilogin x multilogin 6 export cookies profiles proxies import switch von multilogin wechseln alternative cookies exportieren profile proxys importieren umzug'
---

Der eigene Profilexport von Multilogin ist ein verschlüsseltes `.zip`-Archiv, das nur Multilogin öffnen kann, und Multilogin bietet keinen Export der Profilliste als Tabelle. Was Sie zu PassKeel mitnehmen können, sind die **Cookies** jedes Profils und Ihre **Proxys**; Profilnamen ergeben sich aus den Namen der Cookie-Dateien oder aus einer einfachen Tabelle. Fingerprints ziehen nicht um: Jedes Profil erhält eine neue, stimmige PassKeel-Identität (siehe [warum](/docs/migrate#why-fingerprints-arent-copied)).

## 1. Aus Multilogin exportieren

### Cookies (Multilogin X)

1. Öffnen Sie in Multilogin **Profiles › Browser** und stoppen Sie die Profile, die umziehen sollen.
2. Wählen Sie sie aus, klicken Sie mit der rechten Maustaste, wählen Sie **Cookies**, dann **Export cookies**, und bestätigen Sie mit **Export**.

Multilogin speichert eine JSON-Datei pro Profil. Siehe [Cookie export](https://multilogin.com/help/cookies/cookie-export) bei Multilogin.

**Multilogin 6** oder eine Version ohne dieses Menü: Öffnen Sie jedes Profil und exportieren Sie seine Cookies mit einer Cookie-Erweiterung, die JSON oder Netscape-`cookies.txt` speichert (zum Beispiel EditThisCookie).

### Proxys

Multilogin dokumentiert keinen Proxy-Export. Kopieren Sie den Proxy jedes Profils in eine Textdatei, einen pro Zeile, zum Beispiel `203.0.113.7:8000:user:pass` oder `socks5://user:pass@203.0.113.7:1080`.

### Profilnamen (optional)

Um viele Profile in einem Durchgang mit Namen, Gruppen, Notizen und Proxys neu anzulegen, listen Sie sie in einer Tabelle mit Spalten wie `Name`, `Group`, `Notes`, `Tags` und `Proxy` auf, speichern Sie sie als CSV oder XLSX und importieren Sie diese Datei. PassKeel erkennt diese Spaltennamen.

<div class="pk-note pk-info">

Importieren Sie nicht den `.zip`-Profilexport von Multilogin: Er ist für Multilogin verschlüsselt. PassKeel 2.1.3 und neuer weist darauf hin und schlägt stattdessen die oben genannten Dateien vor.

</div>

## 2. In PassKeel importieren

1. Wählen Sie unter **Browser profiles** (Browserprofile) **Import** und dann **From a file** (Aus einer Datei).
2. Wählen Sie eine Cookie-Datei: Sie wird zu einem Profil, benannt nach der Datei, mit diesen Cookies. Wiederholen Sie das für jedes Profil. Oder wählen Sie Ihre Tabelle oder Proxy-Liste, um viele Profile auf einmal anzulegen.
3. Wählen Sie **Preview**, prüfen Sie, was gefunden wurde, und wählen Sie dann **Import**.
4. Geben Sie jedem Profil seinen Proxy: Öffnen Sie es im Editor, oder wählen Sie mehrere in der Liste aus und weisen Sie mit **Proxy** jedem einen aus der [Proxy-Bibliothek](/docs/proxies/add#assign-proxies-to-profiles) zu.

Um einem bestehenden Profil Cookies hinzuzufügen, nutzen Sie stattdessen den Cookie-Import des Profils; siehe [Cookies](/docs/profiles/cookies).

## Was umzieht

| Aus Multilogin | In PassKeel |
|---|---|
| Cookies (JSON oder Netscape) | Cookies, ein Profil pro Datei |
| Proxys, die Sie kopieren (HTTP, HTTPS, SOCKS5) | Proxys in Ihrer Bibliothek |
| Namen, Gruppen, Notizen und Tags, die Sie in einer Tabelle auflisten | Profilname, Gruppe, Notizen, Tags |
| Fingerprint-Einstellungen | Nicht übernommen: von PassKeel neu erzeugt |
| Das `.zip`-Profilarchiv, lokaler Speicher, Erweiterungen | Ziehen nicht um |

## 3. Ergebnis prüfen

Öffnen Sie einige Profile und besuchen Sie Ihre üblichen Websites: Mit den importierten Cookies laufen die meisten Sitzungen weiter. Prüfen Sie den Proxy jedes Profils in der Liste (dort wird sein Land angezeigt) und den Fingerprint Ihrer Profile auf einer Fingerprint-Testseite: Der User-Agent sollte die Chromium-Version von Keel nennen, und die Zeitzone sollte zum Proxy passen. Löschen Sie dann die exportierten Dateien; sie enthalten Cookies im Klartext.

[PassKeel herunterladen](/download) · [Preise](/pricing) · [Alle Umzugsanleitungen](/docs/migrate)
