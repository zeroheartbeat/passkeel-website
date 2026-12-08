---
title: 'Fingerprint-Einstellungen'
slug: profiles/fingerprint
description: 'Was jede Fingerprint-Einstellung bewirkt, welche Stimmigkeitsregeln PassKeel durchsetzt, wann Sie eine Einstellung ändern sollten und wie „New fingerprint“, „Fix it for me“ und der JSON-Editor funktionieren.'
keywords: 'fingerprint user agent client hints screen resolution dpr gpu webgl webgpu canvas audio noise fonts hardware concurrency device memory time zone language locale geolocation webrtc dns doh edge chrome json editor regenerate new fingerprint fix it for me fingerabdruck bildschirmauflösung grafikkarte schriften zeitzone sprache standort stimmigkeit neu erzeugen'
---

Ein Browser-Fingerprint ist alles, was eine Website über einen Browser und den Computer darunter messen kann: den Browser und seine Version, den Bildschirm, die Grafikkarte, Schriften, Zeitzone, Sprachen und mehr. Websites setzen daraus das Bild eines Geräts zusammen.

PassKeel gibt jedem Profil einen eigenen Fingerprint, der so erzeugt wird, dass **alle Werte zusammenpassen**, wie auf einem echten Computer. Die Werte werden im Keel-Browser angewendet, bevor die erste Seite lädt, in jeder Seite, jedem Frame und jedem Worker, und sie bleiben bei jedem Öffnen des Profils gleich.

<div class="pk-note pk-info">

Die meisten Nutzer ändern nie eine Fingerprint-Einstellung. Stimmigkeit zählt mehr als jeder einzelne Wert: Ein „seltener“ Wert, der zum Rest des Geräts passt, fällt weit weniger auf als ein „häufiger“ Wert, der ihm widerspricht. Wenn Sie unsicher sind, lassen Sie die erzeugten Einstellungen, wie sie sind.

</div>

## Der Tab „Fingerprint“

Öffnen Sie den Editor eines Profils und wählen Sie **Fingerprint**. Oben beschreibt eine einzeilige Zusammenfassung das Gerät, zum Beispiel „Windows · Chrome 160 · 1920×1080 · Intel graphics · Time zone and language follow the proxy“ (Zeitzone und Sprache folgen dem Proxy).

- **New fingerprint** (Neuer Fingerprint) erzeugt die Einstellungen neu (siehe [unten](#new-fingerprint-and-fix-it-for-me)).
- **Fit this monitor** (An diesen Monitor anpassen) setzt den Bildschirm des Profils auf Größe und Skalierung des Monitors dieses Computers, sodass ein maximiertes Fenster ihn ausfüllt. Andere Einstellungen bleiben unverändert. (Für macOS-Profile nicht verfügbar.)
- **Browser**: **Google Chrome** (Standard) oder **Microsoft Edge**.
- **Show details** (Details anzeigen) listet die aktuellen Werte auf. Jeder Wert ist erzeugt, von diesem Computer übernommen (angezeigt als „This computer's“) oder von Ihnen festgelegt.

Alle anderen Werte bearbeiten Sie im JSON-Editor: **⋯ > Edit as JSON…** (Als JSON bearbeiten …) in der Kopfzeile des Editors.

Änderungen gelten beim nächsten Öffnen des Profils.

## Die Einstellungen im Einzelnen

### Betriebssystem (Device) <span id="operating-system-device"></span>

**Was es ist:** das System, das Websites sehen: Windows oder macOS. Es wird beim Anlegen des Profils gewählt und **lässt sich danach nicht ändern**, weil zu viele andere Werte (Schriften, Grafik, Scrollleisten, Plattformkennungen) davon abhängen.

Ein Profil öffnet sich nur auf einem Computer derselben Systemfamilie. Die Ausnahme: macOS-Profile können auf Windows-Computern geöffnet werden, wobei manche Websites trotzdem Windows-Schriften und -Grafik bemerken können.

### Browser und Version

**Was es ist:** Browsername und Version im User-Agent und in den Client Hints (Marken, vollständige Version, Plattform, Architektur).

- **Browser**: Google Chrome oder Microsoft Edge. Mit Edge sehen Websites Namen und Version von Edge. Einiges sieht weiterhin wie Chrome aus: die Liste der Sprachausgabestimmen, DRM (kein PlayReady), reine Edge-Funktionen und der Netzwerk-Handshake. Für die meisten Websites ist das normal.
- **Version**: immer die Version des Keel-Browsers, auf dem das Profil läuft. Ein Profil kann keine andere Version angeben, als es tatsächlich ausführt, denn Websites können Funktionen gegen die genannte Version testen.
- **Browser version** (Browserversion, unter „Show details“): **Always the newest (recommended)** (Immer die neueste, empfohlen) oder ein bestimmter installierter Build derselben Hauptversion, wenn eine Website ihn braucht.

Patch-Updates innerhalb einer Hauptversion werden von selbst angewendet. Eine neue Hauptversion wird nie automatisch auf bestehende Profile angewendet.

### Plattform

`navigator.platform` ist `Win32` bei Windows-Profilen und `MacIntel` bei macOS-Profilen und passt immer zum Betriebssystem.

### Bildschirm und Skalierung

**Was es ist:** Breite und Höhe des Bildschirms, der verfügbare Bereich (ohne Taskleiste), die Farbtiefe und das Gerätepixelverhältnis (die Anzeigeskalierung von Windows).

**Wird erzeugt als:** der Hauptmonitor dieses Computers mit seiner eigenen Skalierung und seinem echten Arbeitsbereich. So füllt ein maximiertes Fenster den Bildschirm, den es angibt – genau wie bei einem echten Computer.

**Regeln:** Die Skalierung muss eine sein, die Windows anbietet (100 %, 125 %, 150 % und so weiter); der verfügbare Bereich muss in den Bildschirm passen. Ein Bildschirm, der größer ist als Ihr Monitor, ist erlaubt, wird aber als Warnung angezeigt.

**Wann Sie es ändern sollten:** Wenn Sie ein Profil auf einen Computer mit einem anderen Monitor verlegen, nutzen Sie **Fit this monitor**.

### Zeitzone, Sprachen und Gebietsschema

**Was es ist:** die Zeitzone (und damit die Uhrzeit, die Websites sehen), die Liste `Accept-Language` und `navigator.languages` sowie das Gebietsschema der Browseroberfläche.

**Wird erzeugt aus:** dem Ausgangsstandort des Proxys. Ein deutscher Proxy ergibt eine deutsche Zeitzone und Deutsch an erster Stelle der Sprachliste. Ohne Proxy, oder solange der Standort noch nicht bekannt ist, sind es die eigenen Werte dieses Computers.

**Regeln:** Das Gebietsschema muss eine Sprache sein, die Chrome unterstützt; ein Gebietsschema, das nicht in der Sprachliste steht, ergibt eine Warnung.

**Wann Sie es ändern sollten:** wenn Sie wissen, dass der echte Nutzer des Kontos woanders ist, zum Beispiel eine französischsprachige Person in Deutschland. Ändern Sie die Reihenfolge der Sprachen und behalten Sie die Zeitzone. Siehe [Standortabgleich](/docs/proxies/location).

### Geolocation <span id="geolocation"></span>

**Was es ist:** die Position, die eine Website erhält, wenn sie nach Ihrem Standort fragt und Sie es erlauben.

**Wird erzeugt als:** ein Punkt innerhalb von etwa 5 km um die Stadt des Proxys, mit einer Genauigkeit von 20 bis 99 m. Sie können auch die echte Position dieses Computers wählen oder Standortanfragen ablehnen lassen.

Websites erhalten eine Position erst, nachdem Sie es erlaubt haben, wie in Chrome. Sie können Websites unter **Location permission** auf dem [Tab „Cookies“](/docs/profiles/cookies#location-permission) vorab freigeben. PassKeel fragt nie den Standortdienst von Google ab.

### WebRTC

**Was es ist:** wie WebRTC (genutzt von Videoanrufen und manchen Trackern) mit Ihren IP-Adressen umgeht.

**Wird erzeugt als:** **proxy only** (nur Proxy), wenn das Profil einen Proxy mit bekanntem Standort hat: WebRTC-Verkehr läuft über den Proxy, und Ihre lokale und öffentliche Adresse werden nicht preisgegeben. Weitere Optionen sind **disabled** (deaktiviert) und **real** (echt).

**Wann Sie es ändern sollten:** fast nie. **Disabled** kann Videoanrufe stören; **real** gibt Ihre eigene IP-Adresse preis.

### Grafik (GPU)

**Was es ist:** die Grafikkarte, die Websites über WebGL und WebGPU sehen (Hersteller- und Renderer-Kennungen).

**Wird erzeugt als:** eine Karte aus derselben Familie wie die dieses Computers (NVIDIA, AMD, Intel und so weiter), so wie Chrome sie unter Windows meldet. Nur die Namen ändern sich; das Zeichnen selbst übernimmt Ihre echte Grafikkarte, sodass das, was Websites messen, zu dem passt, was ihnen gesagt wird.

Auf Computern ohne Grafiktreiber (virtuelle Maschinen, Remotedesktop) wird das Profil als kleine virtuelle Maschine mit Software-Rendering eingerichtet.

Ein Profil behält seine Grafikidentität auch auf einem anderen Computer. Siehe [Profile auf anderen Computern](/docs/profiles/other-computers).

### Canvas, WebGL und Audio

**Was es ist:** Websites können außerhalb des Bildschirms ein Bild oder einen Ton erzeugen und das Ergebnis auslesen; winzige Unterschiede identifizieren ein Gerät.

**Wird erzeugt als:** **noise** (Rauschen): eine unsichtbare, stabile Abweichung, die für das Profil einzigartig ist, jedes Mal und in jedem Kontext gleich. Sie können jede davon stattdessen auf **real** setzen. Canvas und WebGL sollten denselben Modus nutzen; eine Mischung wird gekennzeichnet.

### Hardware: CPU-Kerne und Arbeitsspeicher

**Was es ist:** `navigator.hardwareConcurrency` (logische Prozessoren) und `navigator.deviceMemory`.

**Wird erzeugt als:** gängige Werte, gewichtet nach dem, was echte Computer melden: zum Beispiel 8, 12 oder 16 Kerne und 8 oder 16 GB. Der Gerätespeicher ist immer einer der Werte, die Chrome meldet: 2, 4, 8, 16 oder 32 GB.

### Schriften

**Was es ist:** die Liste der Schriften, die Websites erkennen können.

**Wird erzeugt als:** die Schriften, die die angegebene Windows-Version mitbringt und die auf diesem Computer installiert sind. Ein Profil kann keine Schrift angeben, die nicht installiert ist, denn Websites können messen, ob Text tatsächlich darin dargestellt wird. macOS-Profile unter Windows sind auf Schriften beschränkt, die beide Systeme gemeinsam haben.

### DNS-over-HTTPS

**Wird erzeugt als:** ein DNS-over-HTTPS-Anbieter, der im Land des Proxys verbreitet ist (zum Beispiel Cloudflare, Google oder Quad9), angesprochen über den Proxy. Schlägt er fehl, werden Namen trotzdem über den Proxy aufgelöst, nie über Ihr lokales DNS.

### Immer gesetzt

- `navigator.webdriver` ist immer `false`, auch wenn Automatisierungswerkzeuge verbunden sind.
- Der Umgang mit IPv6 lässt sich in JSON festlegen (automatisch, deaktiviert oder nur über den Proxy).

## Stimmigkeitsregeln

PassKeel prüft jede Änderung an den Einstellungen:

- **Fehler** verhindern das Speichern, und der Browser startet mit einem ungültigen Satz nicht. Beispiele: ein User-Agent, dessen Version nicht zum Browser passt, eine Plattform, die nicht zum System passt, ein Skalierungsfaktor, den Windows nicht kennt, eine Schrift, die nicht installiert ist.
- **Warnungen** können Sie bewusst behalten: eine Zeitzone oder Sprache, die nicht zum Proxy passt, ein Standort weit entfernt davon, ein Bildschirm, der größer ist als Ihr Monitor.

Standortwarnungen erscheinen oben im Editor mit **Match the proxy** (An den Proxy anpassen) und **Keep *value*** (*Wert* behalten). Siehe [Standortabgleich](/docs/proxies/location#location-warnings).

## „New fingerprint“ und „Fix it for me“ <span id="new-fingerprint-and-fix-it-for-me"></span>

**New fingerprint** (auf dem Tab „Fingerprint“) erzeugt die Einstellungen neu: „It is made again to match its proxy's location, and settings you changed by hand are replaced.“ (Er wird passend zum Standort des Proxys neu erzeugt, und von Hand geänderte Einstellungen werden ersetzt.) Nutzen Sie das nach größeren Änderungen, etwa einem Proxy in einem anderen Land, oder wenn Sie Einstellungen bearbeitet haben und zu einem sauberen, stimmigen Satz zurückkehren möchten. Das Ergebnis wird aus dem eigenen Seed des Profils erzeugt, sodass das Gerät erkennbar dasselbe Profil bleibt; es ist kein Weg, ein Profil in ein anderes Gerät zu verwandeln. Für ein wirklich neues Gerät legen Sie ein neues Profil an oder klonen eines.

**Fix it for me** (Für mich beheben) erscheint, wenn sich ein Profil nicht geöffnet hat, weil „one of its fingerprint settings isn't valid“ (eine seiner Fingerprint-Einstellungen ungültig ist). Es baut die Einstellungen neu auf und öffnet das Profil. Cookies, Proxy und Startseiten bleiben unverändert.

## Der JSON-Editor

**⋯ > Edit as JSON…** zeigt jede Fingerprint-Einstellung des Profils (Passwörter sind nicht enthalten) und prüft sie während der Eingabe: „Valid“ (gültig) oder die Anzahl der Fehler und Warnungen mit ihren Meldungen. **Save** (Speichern) ist gesperrt, solange Fehler bestehen.

Nutzen Sie ihn für Einstellungen ohne Formular, etwa WebRTC, die Modi für Canvas und Audio oder IPv6. Die [lokale API](/docs/local-api) akzeptiert dasselbe Dokument (`POST /v1/settings/validate` prüft eines, ohne zu speichern).

<div class="pk-note pk-warning">

Einstellungen, die hier nicht aufgeführt sind (Akku, Sprachausgabestimmen, Mediengeräte, Do Not Track), ändert PassKeel nicht: Sie entsprechen dem, was der Keel-Browser meldet, wie Chrome auch.

</div>
