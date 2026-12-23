---
title: 'Markt- und Preisrecherche in mehreren Regionen, ohne Cookies zu vermischen'
description: 'Wie Research- und Pricing-Teams eine Website so sehen, wie Käufer in jedem Land sie sehen: ein sauberes Profil pro Markt mit passendem Proxy.'
date: 2026-12-23
tags: ['proxies', 'guides']
---

Bitten Sie zwei Kollegen, den Preis eines Mitbewerbers für dasselbe Produkt zu prüfen, und Sie bekommen womöglich zwei verschiedene Antworten. Der eine hat die Seite im Büro geöffnet, die andere auf einem Laptop, der letzte Woche die deutsche Seite des Shops besucht hat und dessen Cookies noch gespeichert sind. Der Shop hat sich die Länderauswahl, die Währung und vielleicht eine Testgruppe gemerkt und beiden etwas anderes gezeigt. Keiner der beiden hat gesehen, was ein Erstbesucher in Frankreich sieht.

Dieser Beitrag richtet sich an Marktforscher, Pricing-Analysten, Produktmanager und E-Commerce-Teams, die Angebote, Preise und Seiten über Ländergrenzen hinweg vergleichen. Er zeigt, wie Sie ein PassKeel-Profil pro Markt einrichten, damit jede Ansicht sauber und wiederholbar bleibt, und er nennt die Regeln, mit denen diese Art von Recherche fair bleibt.

## Warum Ihr eigener Browser die falsche Antwort liefert

Viele Websites ändern, was sie zeigen, je nachdem, wen sie als Besucher vermuten. Die üblichen Faktoren sind:

- **Woher die Verbindung kommt.** Die IP-Adresse bestimmt das Land und oft auch Währung, Sprache und Versandoptionen.
- **Was der Browser über sich sagt.** Zeitzone, Sprachen und Standort werden mit der IP-Adresse verglichen. Ein Browser, der „Londoner Zeit, Englisch zuerst" meldet und von einer französischen IP-Adresse kommt, bekommt gemischte Ergebnisse.
- **Was sich die Website merkt.** Cookies speichern ein einmal gewähltes Land, einen Warenkorb, zuletzt angesehene Artikel, eine Einwilligung und manchmal, welche Version einer Seite Sie bekommen haben.

Ihr Alltagsbrowser trägt all das von jeder Website mit sich, die Sie je besucht haben. Vor jeder Prüfung von Hand Cookies zu löschen ist langsam, wird leicht vergessen und meldet Sie aus den Werkzeugen ab, mit denen Sie tatsächlich arbeiten. Getrennte Profile lösen das eleganter.

## Ein Profil pro Markt

Ein PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf und eigenem [Fingerprint](/de/blog/browser-fingerprint-in-plain-words). Nichts, was im Profil „Frankreich" gespeichert wird, erreicht das Profil „Deutschland", und keines von beiden berührt Ihren eigenen Browser.

Geben Sie jedem Profil einen Proxy in seinem Markt, und PassKeel stellt Zeitzone, Sprachen, Browser-Locale und Geolocation des Profils **nach dem Standort des Proxys** ein. Ein Profil mit französischem Proxy meldet Pariser Zeit und Französisch zuerst. [Ein Profil passend zum Proxy einrichten](/de/blog/matching-profile-to-proxy) erklärt, warum das wichtig ist.

PassKeel verkauft keine Proxys; bringen Sie sie von einem Anbieter Ihres Vertrauens mit. Welche Art von Proxy sich für Recherchen eignet, beschreibt [Rechenzentrums- oder Residential-Proxys?](/de/blog/datacenter-vs-residential-proxies)

## Einen Recherche-Arbeitsplatz einrichten

Ein Aufbau, der für die meisten Teams funktioniert:

1. **Fügen Sie die Proxys hinzu.** Wählen Sie auf dem Bildschirm **Proxies** **Add proxy > One proxy…** oder **Paste a list…** und benennen Sie sie so, dass jeder sie lesen kann, zum Beispiel `Research – FR 1`. Lassen Sie **Check it after adding** angehakt.
2. **Prüfen Sie, wo sie herauskommen.** Die Prüfung meldet **IP address**, **Location** und **Network**. Wenn ein Proxy nicht im gewünschten Land landet, korrigieren Sie das, bevor Sie Profile darauf aufbauen.
3. **Legen Sie ein Profil pro Markt an**, zum Beispiel „Preise – Frankreich", „Preise – Deutschland" und „Preise – Spanien", und wählen Sie im Feld **Proxy** den passenden Proxy.
4. **Fassen Sie sie in einer Gruppe zusammen**, etwa „Preisrecherche", und vergeben Sie Tags für das Land oder die beobachtete Kategorie (`fr`, `de`, `elektronik`). Die Farbe der Gruppe färbt auch das Browserfenster jedes Profils, was hilft, wenn mehrere gleichzeitig offen sind.
5. **Hinterlegen Sie die Seiten, die Sie prüfen.** Wählen Sie auf dem Tab **General** unter **When it opens** die Option **Open start pages** und tragen Sie die Produkt- oder Kategorieseiten ein, eine pro Zeile. Jedes Öffnen beginnt dann mit denselben Seiten, sodass die Prüfung dieser Woche mit der der letzten Woche vergleichbar ist.
6. **Speichern Sie eines als Vorlage.** Wählen Sie **Save as template** bei einem Profil, mit dem Sie zufrieden sind, und legen Sie die anderen Märkte mit **New browser profile ▾ > From template…** an. Jedes neue Profil behält Startseiten, Gruppe, Tags und Einstellungen und bekommt **einen eigenen Fingerprint**. Wählen Sie danach für jeden Markt seinen eigenen Proxy.

Beim ersten Öffnen zeigt ein neues Profil den PassKeel-Fingerprint-Check. So prüfen Sie Gerät, Standort, Zeitzone und Sprachen, bevor Sie sich einen Shop ansehen.

## Jede Ansicht sauber halten

Es gibt zwei Arten von Recherche, und sie brauchen unterschiedliche Gewohnheiten.

**„Was sieht ein wiederkehrender Käufer?"** Behalten Sie das Profil und seine Cookies. Die Website merkt sich die Einwilligung und das Land, wie beim Browser eines echten Stammbesuchers, und Ihre Prüfungen über Wochen bleiben einheitlich.

**„Was sieht ein Erstbesucher?"** Nutzen Sie ein Profil ohne Verlauf. **Clone** im Zeilenmenü eines Profils erstellt eine Kopie mit denselben Einstellungen, Notizen, Tags, Gruppe, Proxy und Startseiten, aber **ohne Cookies, Verlauf und gespeicherte Anmeldungen**. Klonen Sie Ihr Marktprofil, nutzen Sie die Kopie für die Prüfung und verschieben Sie sie danach in den Papierkorb. Ihr Hauptprofil bleibt unverändert.

Wenn Sie einem Kollegen genau zeigen müssen, in welchem Zustand ein Profil war, kann der Tab **Cookies** die Cookies per **Export** als JSON oder Netscape cookies.txt speichern. Behandeln Sie diese Datei vertraulich: Cookies einer angemeldeten Website sind so gut wie die Anmeldung selbst.

## Märkte nebeneinander vergleichen

Wer drei Länder nacheinander ansieht, übersieht kleine Unterschiede leicht. Zwei Werkzeuge helfen:

- **Arrange windows…** (Profile auswählen, dann das Massenmenü **⋯**) ordnet die Fenster in einem Raster auf einem Monitor an, sodass die französische, deutsche und spanische Seite nebeneinander stehen.
- **Mirror actions across windows…** wiederholt, was Sie in einem Hauptfenster tun, in den anderen: Scrollen, Klicks und, mit eingeschaltetem **Go to the same pages as the main window**, auch die Navigation. Scrollen Sie einmal zum Versandabschnitt, und alle drei Fenster folgen. Das klappt am besten, wenn die regionalen Seiten dasselbe Layout haben. Siehe [Fenster-Synchronizer](/de/docs/automation/synchronizer).

## Notieren Sie, was Sie gesehen haben, und wann

Preise ändern sich stündlich, und ein Screenshot ohne Datum ist wenig wert. Ein paar einfache Gewohnheiten:

- Benennen Sie jeden Screenshot mit Markt, Datum und Uhrzeit der Aufnahme.
- Nutzen Sie die Notizen jedes Profils für alles, was seine Ansicht erklärt, zum Beispiel „Abgemeldet, Einwilligung: alle abgelehnt".
- **⋯ > Export the list as CSV** liefert Namen, Gruppen, Tags, Proxys und Notizen aller Profile, ein praktisches Protokoll, wie eine Studie aufgebaut war. Die Datei enthält keine Cookies und keine Passwörter.

## Fair vorgehen

Öffentliche Seiten so anzusehen, wie ein Käufer in einem anderen Land es tut, ist gewöhnliche Recherche. Ein paar Regeln sorgen dafür, dass es so bleibt:

- **Halten Sie sich an die Bedingungen jeder Website.** Wenn eine Website automatischen Zugriff oder bestimmte Nutzungen ihrer Daten verbietet, respektieren Sie das. Recherche, die gegen die Bedingungen einer Website verstößt, wird nicht dadurch zulässig, dass sie aus einem sauberen Profil kommt.
- **Ansehen, nicht belasten.** Ein paar Dutzend Seiten von Hand zu prüfen ist normales Surfen. Tausende Anfragen pro Minute belasten die Website eines anderen. Wenn Sie Prüfungen über die [Local API](/de/docs/local-api) automatisieren, halten Sie sie langsam und auf Seiten beschränkt, die Sie erfassen dürfen.
- **Nur eigene Konten.** Manche Preise erscheinen nur nach der Anmeldung. Nutzen Sie Konten, die Ihnen nach den Regeln der Website zustehen; niemals die Anmeldung eines anderen, und legen Sie keine falschen Konten an, um Mitgliederpreise zu sehen.
- **Keine vorgetäuschten Käufe oder Bewertungen.** Etwas in den Warenkorb zu legen, um die Versandkosten zu sehen, ist in Ordnung; Bestellungen aufzugeben, die Sie stornieren, oder Bewertungen zu schreiben, ist keine Recherche.
- **Nutzen Sie Proxys, die Sie nutzen dürfen**, von Anbietern, die die Zustimmung der Menschen einholen, deren Verbindungen sie weiterleiten.

## Was PassKeel nicht tut

- **Es zeigt nicht „den" Preis.** Preise können auch von Gerät, Lagerbestand, Tageszeit und Experimenten einer Website abhängen. Ein Profil liefert Ihnen eine realistische Ansicht aus einem Markt, nicht jede Ansicht.
- **Es ist kein VPN.** Nur der Browser des Profils nutzt dessen Proxy; der Rest Ihres Computers verbindet sich wie gewohnt.
- **IP-Standorte sind nicht perfekt.** PassKeel schlägt den Standort jedes Proxys in einer Datenbank auf Ihrem Computer nach, und Mobilfunk- oder manche Residential-Adressen werden manchmal der falschen Stadt zugeordnet. Zeigt ein Profil eine Standortwarnung, nutzen Sie **Match the proxy**, oder behalten Sie mit **Keep** einen Wert bewusst, wenn Sie es besser wissen.
- **Es sammelt und analysiert keine Preise für Sie.** Es gibt Ihnen saubere, einheitliche Browser; die Tabelle bleibt Ihre Sache.

## Erste Schritte

1. Holen Sie sich PassKeel aus dem Microsoft Store: [Download](/de/download).
2. Fügen Sie einen Proxy in einem Markt hinzu, den Sie beobachten, und prüfen Sie, wo er herauskommt.
3. Legen Sie ein Profil mit diesem Proxy an, tragen Sie Ihre Produktseiten unter **Open start pages** ein und öffnen Sie es.
4. Speichern Sie es als Vorlage, fügen Sie den nächsten Markt hinzu und vergleichen Sie beide mit **Arrange windows…** nebeneinander.

Was einem Proxy folgt und wie Standortwarnungen funktionieren, steht in [Proxy-Prüfungen und Standortabgleich](/de/docs/proxies/location). Werbeteams, die Landingpages prüfen, finden vielleicht auch [PPC und Ad Operations](/de/blog/ppc-checking-ads-from-a-clients-country) hilfreich.
