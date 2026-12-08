---
title: 'Browser-Fingerprints: warum Stimmigkeit mehr bringt als Zufall'
description: 'Was ein Browser-Fingerprint ist, warum zufällige Werte ein Profil auffällig machen und wie PassKeel jedes Profil als ein glaubwürdiges, stimmiges Gerät aufbaut.'
date: 2026-11-10
tags: ['Fingerprints', 'Hintergrund']
---

Jedes Mal, wenn eine Seite lädt, kann sie dem Browser eine lange Liste von Fragen stellen. Welcher Browser ist das, und in welcher Version? Wie groß ist der Bildschirm, und wie viel davon ist frei? Welche Grafikkarte zeichnet die Seite? Welche Schriften sind installiert? Wie spät ist es am Standort des Geräts, und welche Sprachen liest sein Nutzer? Keine dieser Antworten identifiziert für sich allein eine Person. Zusammen beschreiben sie ein Gerät, und diese Beschreibung nennt man **Browser-Fingerprint** (Fingerabdruck).

Fingerprints werden für viele gewöhnliche Dinge genutzt: um eine gestohlene Sitzung zu erkennen, wenn eine Anmeldung plötzlich von einem ganz anderen Gerät kommt, um Bots von Registrierungsformularen fernzuhalten, um Werbung zu messen. Wenn Sie aus legitimen Gründen mehrere Konten verwalten – etwa eine Handvoll Shops oder die Social-Media-Konten von Kunden in einer Agentur –, sind sie aus einem einfacheren Grund wichtig: Zwei Konten, die vom selben Gerät aus geöffnet werden, wirken verbunden, weil sie es sind.

Dieser Beitrag erklärt, wie wir in PassKeel über Fingerprints denken und warum die wichtigste Eigenschaft eines guten Profils nicht ist, wie *ungewöhnlich* seine Werte sind, sondern wie gut sie *zusammenpassen*.

## Was eine Website sehen kann

Grob lassen sich die Signale in einige Gruppen einteilen:

- **Der Browser selbst.** Der User-Agent-String, Client Hints (Marke, vollständige Version, Plattform, Architektur) und welche Webfunktionen der Browser unterstützt. Die Funktionsunterstützung ist der Grund, warum ein Browser nicht einfach jede beliebige Version angeben kann: Eine Website kann auf eine Funktion testen, die in Version 160 hinzukam, und die Antwort mit der angegebenen Version vergleichen.
- **Bildschirm und Fenster.** Breite und Höhe des Bildschirms, die verfügbare Fläche ohne Taskleiste, die Farbtiefe und das Gerätepixelverhältnis, das sich aus der Anzeigeskalierung von Windows ergibt.
- **Grafik.** Hersteller- und Renderer-Bezeichnungen der Grafikkarte über WebGL und WebGPU sowie die kleinen Unterschiede, wie eine bestimmte Karte ein Bild zeichnet.
- **Schriften und Text.** Welche Schriften installiert sind und wie Text vermessen wird.
- **Standort und Sprache.** Die Zeitzone, der Header `Accept-Language` und `navigator.languages`, das Gebietsschema der Oberfläche und – wenn Sie es erlauben – die Position aus der Geolocation-API.
- **Das Netzwerk.** Die IP-Adresse und was sie darüber verrät, wo Sie sind und in welcher Art von Netz; wie WebRTC lokale und öffentliche Adressen preisgibt.
- **Hardware-Hinweise.** Die Zahl der Prozessorkerne, der ungefähre Arbeitsspeicher, ob das Gerät einen Touchscreen hat und so weiter.

Ein Fingerprinting-Skript sammelt Dutzende davon und kombiniert sie. Daraus folgen zwei wichtige Konsequenzen.

## Zufällige Werte fallen auf

Die naheliegende Idee, zwei Konten auseinanderzuhalten, ist, ihre Fingerprints unterschiedlich zu machen – und der einfachste Weg dahin ist Zufall. Die Canvas-Ausgabe bei jedem Seitenaufruf leicht verändern, eine Bildschirmgröße aus einer Liste wählen, eine zufällige Zahl von Kernen angeben, ein paar zufällige Schriften hinzufügen.

Das Problem: Echte Geräte sind nicht zufällig. Ein Laptop mit Intel-Grafikchip meldet normalerweise keine NVIDIA-Desktop-Karte. Ein Computer in Berlin mit deutscher Tastatur hat in der Regel eine deutsche Zeitzone. Ein Windows-Bildschirm mit 125 % Skalierung hat ein Gerätepixelverhältnis von 1,25, nicht 1,3. Ein Browser, der sagt, er sei Version 160, unterstützt, was Version 160 unterstützt. Werden Werte unabhängig voneinander gewählt, brechen diese Zusammenhänge – und gebrochene Zusammenhänge fallen viel leichter auf als jeder einzelne ungewöhnliche Wert.

Anders gesagt: Ein seltener Wert, der zu allem anderen passt, fällt weit weniger auf als ein häufiger Wert, der dem Rest widerspricht. Ein Profil, dessen Canvas-Ausgabe sich bei jedem Seitenaufruf ändert, ist auf eine Weise ungewöhnlich, wie es kein echter Computer ist.

## Ein Gerät statt einer Liste von Werten

Deshalb erzeugt PassKeel Werte nicht einzeln. Es erzeugt ein **Gerät**: einen vollständigen Satz von Einstellungen, die gemeinsam gewählt werden, so wie man sie auf einem echten Computer vorfinden würde – und behält ihn dann bei.

Wenn Sie ein Profil anlegen:

- **Das Betriebssystem** wird zuerst gewählt und lässt sich später nicht ändern. Zu viel hängt davon ab, von Schriften und Scrollbalkenbreiten bis zu Plattformangaben.
- **Die Browserversion** ist immer die Version von Keel, die das Profil tatsächlich ausführt. Als Browsername kommen Google Chrome oder Microsoft Edge in Frage; die Version lässt sich nicht fälschen, weil die Funktionen sie verraten würden.
- **Der Bildschirm** ist zunächst der eigene Monitor Ihres Computers in dessen eigener Skalierung, mit seinem echten Arbeitsbereich. Ein maximiertes Fenster füllt also den Bildschirm aus, den es angibt – wie auf einem echten Computer.
- **Die Grafikkarte** ist eine Karte aus derselben Familie wie Ihre. Nur die Bezeichnungen ändern sich; gezeichnet wird weiterhin mit Ihrer echten Karte, sodass das, was Websites messen, zu dem passt, was ihnen gesagt wird.
- **Zeitzone, Sprachen und Geoposition** richten sich nach dem Ausgangsstandort des Proxys: Ein deutscher Proxy ergibt eine deutsche Zeitzone, Deutsch an erster Stelle der Sprachliste und eine Position nahe der Stadt des Proxys.
- **WebRTC** ist auf den Proxy beschränkt und gibt Ihre eigenen Adressen nicht preis.

Diese Werte **bleiben dann gleich**, bei jedem Öffnen des Profils und auf jedem Ihrer Computer, bis Sie sie ändern. Ein wiederkehrender Besucher, dessen Gerät sich bei jedem Besuch ändert, ist seltsamer als einer, dessen Gerät sich nie ändert.

## In der Engine angewendet

Wie die Werte angewendet werden, ist ebenso wichtig wie die Frage, welche Werte gewählt werden. Erweiterungen und eingeschleuste Skripte können ändern, was JavaScript auf der Hauptseite sieht, übersehen aber gern Stellen: einen Worker, ein früh erzeugtes iframe, ein Pop-up, die Netzwerk-Header, die Werte, die der GPU-Prozess meldet. Eine Website, die dieselbe Frage an zwei Stellen stellt und zwei Antworten bekommt, hat etwas gelernt.

Jedes PassKeel-Profil läuft in Keel Engine, unserem eigenen Chromium-Build. Die Einstellungen eines Profils erreichen Browser-, Netzwerk-, GPU- und Seitenprozesse, **bevor die erste Seite lädt**, und gelten in jedem Frame, Pop-up und Worker. Es gibt keine Erweiterung, die sich entdecken ließe, und kein Skript, das sich ein Wettrennen mit der Seite liefert. Wenn Sie Puppeteer, Playwright oder Selenium über PassKeel verbinden, zeigt sich das Profil genauso; `navigator.webdriver` bleibt false.

Die Engine lehnt außerdem Einstellungen ab, die sich widersprechen. Gibt ein von Hand bearbeitetes Profil ein Gerätepixelverhältnis an, das Windows nicht anbietet, oder eine verfügbare Bildschirmfläche, die größer ist als der Bildschirm, öffnet sich das Profil nicht mit einer halb echten Identität. Es stoppt mit einer klaren Fehlermeldung, und **Fix it for me** in PassKeel bringt es in Ordnung.

## Zwischen Computern wechseln

Profile werden zwischen Ihren Computern synchronisiert. Ein Profil, das auf einem Desktop-PC mit NVIDIA-Karte angelegt wurde, öffnet sich also vielleicht später auf einem Laptop mit Intel-Grafik. Ein echtes Gerät wechselt nicht seine Grafikkarte, wenn Sie sich woanders anmelden – deshalb gibt das Profil auf jedem Computer weiterhin die Karte an, mit der es angelegt wurde. Gezeichnet wird mit dem eigenen Chip des Laptops, und Schriften, Emoji und Formularelemente sind die des Laptops. Für die meisten Websites ist das ein gewöhnlicher Unterschied und weit weniger verdächtig als ein Gerät, das seine Identität wechselt.

Der Bildschirm ist der eine Wert, den Sie beim Wechsel vielleicht ändern möchten: Ist der Monitor des Laptops kleiner als der Bildschirm des Profils, setzt **Fit this monitor** auf dem Tab „Fingerprint“ den Bildschirm auf den aktuellen Monitor und lässt alles andere unverändert.

## Was wir nicht versprechen

Wir wollen bei den Grenzen klar sein. Kein Werkzeug kann garantieren, dass keine Website jemals zwei Konten miteinander in Verbindung bringt. Websites schauen auf viel mehr als den Fingerprint: Ihr Verhalten, die Reputation Ihrer IP-Adresse, Zahlungsdaten, Kontaktlisten, die Zeiten, zu denen Sie aktiv sind. Ein vollkommen stimmiges Gerät, das über einen Proxy mit schlechtem Ruf genutzt wird oder von einer Person, die zwanzig Konten im exakt gleichen Rhythmus betreibt, ist trotzdem erkennbar.

PassKeel entfernt die unbeabsichtigten Verbindungen: gemeinsame Cookies und gemeinsamen Speicher, ein gemeinsames Gerät, eine gemeinsame IP-Adresse, unpassende Zeitzonen. Der Rest ist, wie Sie die Konten nutzen, und unsere [Nutzungsrichtlinie](/aup) ist da eindeutig: PassKeel ist für Konten gedacht, die Sie nutzen dürfen – nicht für Betrug, Spam, das Umgehen von Sperren oder Verstöße gegen die Bedingungen einer Website.

## Praktische Tipps

- **Lassen Sie die erzeugten Einstellungen in Ruhe**, sofern Sie keinen Grund haben. Die meisten Menschen ändern nie eine davon.
- **Geben Sie jedem Profil einen eigenen Proxy**, an dem Ort, zu dem das Konto gehört, und lassen Sie Zeitzone und Sprachen ihm folgen.
- **Ändern Sie Werte aus einem Grund**, etwa für eine Französin, die in Deutschland lebt: Sprachreihenfolge ändern, Zeitzone beibehalten.
- **Erzeugen Sie den Fingerprint eines funktionierenden Profils nicht grundlos neu.** Ein Gerät, das sich plötzlich ändert, ist genau das, was Sie vermeiden wollen.
- **Nutzen Sie jedes Profil für ein Konto** oder eine Gruppe eng zusammengehöriger Konten.

Die vollständige Liste der Einstellungen – was jede bedeutet und wann Sie sie ändern sollten – finden Sie im [Leitfaden zu Fingerprint-Einstellungen](/docs/profiles/fingerprint). Wenn Sie bei null anfangen, [legen Sie Ihr erstes Profil an](/docs/getting-started/first-profile) und sehen Sie sich die einzeilige Zusammenfassung oben auf dem Tab „Fingerprint“ an: Das ist das Gerät, das das Profil zeigen wird – jedes Mal.
