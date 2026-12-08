---
title: 'Warum wir unseren eigenen Browser gebaut haben'
description: 'Warum PassKeel auf Keel läuft, unserem eigenen Chromium-Build, statt auf einem Standardbrowser mit Erweiterung oder Patches – und was Keel auch beim Surfen im Alltag ändert.'
date: 2026-11-28
tags: ['Keel', 'Technik']
---

PassKeel hätte eine App werden können, die Chrome mit einem anderen Benutzerdatenordner startet und eine Erweiterung mitbringt, die ein paar Werte umschreibt. Viele Werkzeuge haben so angefangen. Wir haben früh entschieden, dass PassKeel das nicht sein würde und dass jedes PassKeel-Profil in einem Browser läuft, den wir selbst bauen. Dieser Browser ist **Keel**, gebaut aus Chromium 160. Dieser Beitrag erklärt, warum, was dafür nötig war und warum wir Keel am Ende auch als eigenständigen Browser veröffentlicht haben.

## Was ein Profilmanager von einem Browser braucht

Ein Profilmanager verlangt von einem Browser Dinge, für die Browser nicht gemacht sind:

1. **Ein anderes Gerät in jedem Profil.** Jedes Profil zeigt seinen eigenen Bildschirm, seine eigene Grafikkarte, Zeitzone, Sprachen und mehr – und das muss überall gelten: auf der Seite, in iframes, in Workern, in Netzwerk-Headern und in dem, was der GPU-Prozess meldet.
2. **Vor dem ersten Byte.** Die Werte müssen gesetzt sein, bevor irgendein Seitencode läuft. Ein Skript, das Werte erst nach dem Start einer Seite umschreibt, liefert sich ein Wettrennen mit der Seite – und verliert es manchmal.
3. **Geheimnisse, die geheim bleiben.** Proxy-Passwörter und der Schlüssel, der die Daten eines Profils verschlüsselt, gehören nicht in eine Datei oder auf eine Kommandozeile, wo jeder Prozess sie lesen kann.
4. **Automatisierung ohne verräterische Spuren.** Puppeteer, Playwright und Selenium verbinden sich normalerweise über einen Remote-Debugging-Port, und ein Browser, der für Automatisierung gestartet wird, verhält sich anders.
5. **Keine stillen Fehler.** Fällt ein Proxy aus, darf das Profil nicht auf Ihre echte Verbindung zurückfallen.

Manches davon lässt sich von außen annähern – mit Erweiterungen, eingeschleusten Skripten und DevTools-Overrides. Jeder dieser Ansätze hinterlässt Lücken, und genau nach Lücken sucht Fingerprinting: Ein Wert, der auf der Seite stimmt und in einem Worker nicht, ist schlimmer als gar keine Änderung.

## In der Engine statt von außen

Also haben wir die Arbeit nach innen verlegt. Keel Engine, der Build, den PassKeel startet, hat einen verwalteten Modus, der für Profilmanager gemacht ist:

- **Einstellungen werden nativ angewendet.** Die Einstellungen eines Profils erreichen Browser-, Netzwerk-, GPU- und Seitenprozesse vor der ersten Navigation, in jedem Frame, Pop-up und Worker. Es gibt keine Erweiterung, kein eingeschleustes Skript und keinen DevTools-Override, den eine Seite finden könnte.
- **Geheimnisse reisen durch eine Pipe.** Proxy-Passwörter und der Speicherschlüssel des Profils erreichen die Engine über eine private Pipe, nie über eine Datei oder die Kommandozeile.
- **Kein Debugging-Port.** Im verwalteten Modus verweigert die Engine Remote-Debugging-Ports. Automatisierungswerkzeuge verbinden sich über die tokengeschützte Brücke von PassKeel, die über denselben privaten Kanal mit dem Browser spricht. Am Start ändert sich nichts, wenn sich ein Werkzeug verbindet.
- **Striktes Proxy-Routing.** Ist ein Proxy gesetzt, fällt nichts auf eine direkte Verbindung zurück, Hostnamen werden über den Proxy aufgelöst, und UDP-Verkehr, der sich nicht über den Proxy leiten lässt, wird blockiert.
- **Stimmigkeitsprüfungen.** Einstellungen, die sich widersprechen, werden mit einer klaren Fehlermeldung abgelehnt, statt eine halb echte Identität zu erzeugen.
- **Native Eingabe.** Der Fenster-Synchronizer nutzt die engine-eigene Erfassung und Wiedergabe von Eingaben – schneller und zuverlässiger als per Skript erzeugte Ereignisse.

Keel Engine gibt sich als gewöhnliches Chromium aus. Ein Profil kann sich also stimmig als Chrome oder Edge ausgeben, und die Engine behält den normalen Funktionsumfang von Chrome: Ein Profil, das behauptet, Chrome zu sein, muss sich auch wie Chrome verhalten.

## Ein Gerät, das mitreist

Weil die Engine uns gehört, konnten wir auch ein Problem lösen, an dem Ansätze von außen scheitern. Profile werden zwischen Computern synchronisiert, und Computer haben unterschiedliche Grafikhardware. Ein Profil, das auf einem Desktop-PC mit Grafik eines Herstellers angelegt wurde, müsste auf einem Laptop mit Grafik eines anderen Herstellers entweder seine Identität ändern oder den Start verweigern. Seit Engine-Release r4 behält ein Profil die GPU, die es angibt, auf jedem Computer. Gezeichnet wird weiterhin mit dem echten Grafikchip des Computers, und Schriften, Emoji und Formularelemente bleiben die des Computers – aber die Identität, die das Profil zeigt, ist die, mit der es angelegt wurde.

## Was es kostet

Einen Chromium-Fork zu pflegen ist echte Arbeit. Chromium ist riesig und entwickelt sich schnell, und ein Fork, der zurückfällt, wird zum Sicherheitsproblem. Unser Ansatz: die Änderungen klein und klar abgegrenzt halten, sie als Patches führen, die wir auf neue Chromium-Versionen übertragen, und jeden Build gegen die Websites und Prüfungen testen, auf die unsere Nutzer angewiesen sind. Die Browserversion eines Profils entspricht immer dem Keel, das tatsächlich läuft – denn ein Browser, der eine Version angibt und die Funktionen einer anderen unterstützt, ist leicht zu ertappen.

Wir sagen auch offen, was nicht funktioniert. Funktionen, die Google-API-Schlüssel brauchen, etwa die Google-Anmeldung und der Google-Sync, Übersetzen, serverseitige Spracherkennung und netzwerkbasierte Standortbestimmung, funktionieren in Keel nicht. Und vorerst läuft Keel nur unter Windows 10 und 11; macOS und Linux sind geplant.

## Warum auch als eigener Browser

Sobald wir einen Browser hatten, dem wir vertrauten, war die tägliche Nutzung der naheliegende Test. Dabei stellte sich heraus, dass einige Änderungen, die wir für Profile gemacht hatten, genau das waren, was wir uns auch von einem Alltagsbrowser wünschten. Deshalb gibt es Keel auch als **Keel Browser**, einen kostenlosen Browser, den Sie eigenständig installieren können.

Die Unterschiede betreffen vor allem, was standardmäßig läuft:

- **Memory Saver ist von Anfang an aktiv.** Inaktive Tabs werden verworfen und laden neu, wenn Sie darauf klicken. Schlafende Tabs erscheinen in der Tableiste abgedunkelt, Feed-Websites warten länger, bevor sie schlafen gehen, und auf den meisten Websites stellt Keel die Scrollposition wieder her. In unserem eigenen Test mit Hintergrund-Tabs sank der private Arbeitsspeicher innerhalb von 12 Minuten von etwa 2,6 GB auf etwa 590 MB, während Tabs verworfen wurden; die Wartezeit bis zum Verwerfen war für den Test verkürzt.
- **Weniger im Hintergrund.** Gemini-Ressourcen, der Dienst für KI-Modelle auf dem Gerät, VR und AR, der Remote-Desktop-Host, Cast und Live Caption sind aus dem Build entfernt. Gemini in Chrome, Privacy Sandbox Topics und Attribution Reporting, die Modell-Downloads von Optimization Guide, Shopping-Funktionen und Lens sind abgeschaltet. Die Google-Anmeldung ist standardmäßig aus, und Nutzungsstatistiken oder Absturzberichte gibt es nur, wenn Sie sie einschalten.
- **Menüs auf dem richtigen Monitor.** Bei Monitoren im erweiterten Modus und erzwungener Anzeigeskalierung konnte Chromium Menüs, Infofelder und Pop-ups auf dem falschen Bildschirm öffnen. Wir haben die Ursache im Anzeigecode gefunden und dort behoben, sodass Menüs, Infofelder, Pop-ups und Fensterpositionen jetzt korrekt landen.

Alles andere ist Chromium: Erweiterungen aus dem Chrome Web Store, DevTools, der PDF-Viewer, Drucken, Rechtschreibprüfung und Safe Browsing funktionieren, und die Wiedergabe von H.264, AAC und MP3 ist enthalten. Widevine für geschützte Videos lädt sich wenige Minuten nach dem ersten Start von selbst herunter.

Keel Browser kommt aus dem Microsoft Store, wird pro Benutzer ohne Administratorrechte installiert, macht sich nicht selbst zum Standardbrowser und richtet keine Dienste oder geplanten Aufgaben ein; der Store hält ihn aktuell.

## Zwei Builds, eine Codebasis

Zusammengefasst: Keel ist eine Codebasis mit zwei Builds. **Keel Engine** führt jedes PassKeel-Profil aus, behält den Funktionsumfang von Chrome und ergänzt den verwalteten Modus. **Keel Browser** ist der Alltagsbrowser, standardmäßig ruhiger. Die Installation des einen beeinflusst den anderen nicht, und PassKeel bringt immer seine eigene Engine mit.

Mehr dazu auf der [Seite zu Keel Browser](/products/keel-browser), in der [Keel-Dokumentation](/docs/keel-browser) und in den [Versionshinweisen](/release-notes#keel), wo jeder Engine- und Browser-Build aufgeführt ist.
