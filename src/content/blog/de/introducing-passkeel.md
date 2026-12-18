---
title: 'PassKeel stellt sich vor: viele Browserprofile, jedes ein eigenes Gerät'
description: 'PassKeel führt viele isolierte Browserprofile unter Windows aus, auf Keel, unserem Chromium-Browser. Was die App heute kann und was wir nicht versprechen.'
date: 2026-11-05
tags: ['Ankündigungen', 'Produkt']
---

Heute öffnen wir PassKeel für alle: eine Windows-App, mit der Sie viele Browserprofile nebeneinander betreiben. Wer mehrere Onlineshops, Social-Media-Konten von Kunden, Anzeigenprüfungen in verschiedenen Regionen oder Testmatrizen betreut, kennt das Problem: Anmeldungen und Cookies geraten zwischen Konten durcheinander, und Browser, Container und Proxys von Hand zu wechseln ist langsam und fehleranfällig.

PassKeel gibt jedem Konto ein eigenes **Profil**: eigenen Speicher, eigene Cookies, eigenen Cache, eigene Erweiterungen und einen eigenen Proxy – dazu eine eigene, stimmige Geräteidentität. Ein Klick öffnet das Profil, und es läuft in seinem eigenen Browserfenster.

## Auf unserer eigenen Engine gebaut

Jedes Profil läuft in **Keel**, einem Chromium-basierten Browser, den wir selbst bauen (derzeit auf Basis von Chromium 160). Das ist aus einem Grund wichtig: Die Einstellungen, die ein Profil nach außen zeigt (User-Agent, Client Hints, Bildschirm, GPU, Schriften, Zeitzone, Sprachen und mehr), werden *in der Engine selbst* angewendet – bevor die erste Seite lädt, in jedem Frame und jedem Worker. Sie werden nicht nachträglich per Erweiterung oder DevTools-Override eingeschleust, und wenn Sie Ihre Automatisierungsskripte verbinden, ändert sich daran nichts.

## Was Sie heute bekommen

- **Browserprofile** mit Gruppen, Tags, Notizen, Vorlagen, Massenaktionen, einem Papierkorb für 30 Tage und Import aus CSV, Excel oder dem Export einer anderen App.
- **Fingerprints**, die als ein zusammenhängendes Gerät erzeugt werden, zur Browserversion passen und bei jedem Start und auf jedem Computer gleich bleiben.
- **Proxys**: HTTP, HTTPS und SOCKS5, mit Namen, Prüfungen (Ausgangs-IP, Standort, Provider, Latenz) sowie Zeitzone, Sprache und Geoposition, die sich nach dem Proxy richten.
- **Verschlüsselter Sync** zwischen Ihren Computern, standardmäßig aktiv, solange Sie angemeldet sind, mit automatischer Übergabe: Öffnen Sie ein Profil auf dem Laptop, wird es zuerst auf dem Desktop-PC gespeichert und geschlossen.
- **Teams**: Rollen, Plätze, Rechte pro Profil, Freigabe an andere Konten und Übertragungen.
- **Automatisierung**: eine lokale API mit SDKs für Python und Node.js, Anbindung von Puppeteer, Playwright und Selenium, ein No-Code-Recorder mit Zeitplänen und ein Fenster-Synchronizer.

Der Tarif Free enthält 5 Profile mit dem Anti-Detect-Browser, Proxys, Erweiterungen und Mails. Kostenpflichtige Tarife beginnen bei 7 $ im Monat für 50 Profile, mit verschlüsselter Synchronisierung und lokaler API; siehe [Preise](/pricing).

## Was wir nicht versprechen

Wir behaupten nicht, dass PassKeel irgendjemanden „unerkennbar“ macht, und wir versprechen nicht, dass Websites Ihre Profile nicht sperren. Was wir tun: Profile sauber voneinander trennen und dafür sorgen, dass jedes ein einziges, gewöhnliches, stimmiges Gerät zeigt. Wie Sie mehrere Konten nutzen, regeln die Bedingungen der jeweiligen Website und unsere [Nutzungsrichtlinie](/aup). Sie verbietet Betrug, Kontoübernahmen, Spam, Belästigung und das Umgehen von Sperren zu diesen Zwecken.

## Jetzt ausprobieren

[Laden Sie PassKeel für Windows](/download) aus dem Microsoft Store, erstellen Sie in der App ein kostenloses Konto und folgen Sie der Anleitung [Erste Schritte](/docs/getting-started). Fragen oder Probleme? [Schreiben Sie uns](/contact). Wir lesen jede Nachricht.
