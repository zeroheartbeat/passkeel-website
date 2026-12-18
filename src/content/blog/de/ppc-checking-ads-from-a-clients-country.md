---
title: 'PPC und Ad Operations: Anzeigen so sehen, wie die Kunden Ihres Kunden sie sehen'
description: 'Wie Werbeteams Landingpages, Suchergebnisse und Anzeigen aus dem Land eines Kunden prüfen, mit einem Profil passend zum Proxy und im Rahmen der Regeln der Werbenetzwerke.'
date: 2026-12-15
tags: ['proxies', 'teams', 'guides']
---

Wenn Sie Such- oder Social-Kampagnen für Kunden in anderen Ländern betreuen, kennen Sie dieses Gespräch. Der Kunde in Madrid sagt, die Landingpage zeige die falschen Preise. Jemand in Ihrem Büro in Hamburg öffnet die Seite, und alles sieht richtig aus. Beide haben recht: Die Seite, die Suchergebnisse und die Anzeigen ändern sich damit, wo sich der Besucher zu befinden scheint.

Dieser Beitrag richtet sich an PPC-Spezialisten, Ad-Operations-Teams und Agenturleitungen. Er zeigt, wie Sie PassKeel-Profile einrichten, die das Web aus dem Markt eines Kunden betrachten, damit Sie Landingpages, lokale Angebote und das Umfeld Ihrer Anzeigen prüfen können. Er zeigt auch, wo die Grenze liegt: was die Werbenetzwerke selbst dafür anbieten und was Sie mit Ihren eigenen Anzeigen nie tun sollten.

## Beginnen Sie mit den Werkzeugen der Werbenetzwerke

Die meisten Werbeplattformen bieten eine Möglichkeit, zu sehen, wie eine Anzeige für einen gewählten Ort und eine Sprache erscheinen würde, ohne eine echte Suche auszuführen: ein Vorschauwerkzeug für Anzeigen, eine Diagnoseseite oder eine Vorschau im Kampagneneditor. Nutzen Sie diese zuerst. Sie zählen nicht als Impressionen, sie belasten das Budget Ihres Kunden nicht, und sie sind die eigene Antwort der Plattform auf die Frage, ob Ihre Anzeige dort erscheinen würde.

Was sie weniger gut zeigen, ist alles rund um die Anzeige:

- die Landingpage so, wie ein Besucher aus diesem Land sie bekommt, mit lokaler Währung, Sprache, Cookie-Banner und Versandregeln;
- Weiterleitungen, die Besucher aus einem Land auf eine andere Version der Website schicken;
- die organischen Ergebnisse und Mitbewerber rund um Ihren Eintrag auf einer normalen Ergebnisseite;
- Formulare, Zahlungsarten und Telefonnummern, die sich je nach Region ändern.

Hier hilft ein Profil, das sich wirklich aus dem Land des Kunden verbindet.

## Was ein passendes Profil ist

Ein PassKeel-Profil ist ein eigener Browser mit eigenen Cookies, eigenem Verlauf und eigenem [Fingerprint](/de/blog/browser-fingerprint-in-plain-words). Geben Sie ihm einen Proxy im Land des Kunden, und PassKeel stellt Zeitzone, Sprachen, Browser-Gebietsschema und Standort des Profils **nach dem Standort des Proxys** ein. Ein Profil mit spanischem Proxy nennt also Madrider Zeit und Spanisch an erster Stelle, statt sich aus Spanien zu verbinden und dabei zu behaupten, es sei in Hamburg mit Deutsch an erster Stelle.

Das ist wichtig, weil Websites vergleichen, was ein Browser über sich sagt, mit dem Ort seiner IP-Adresse. Ein Widerspruch kann ändern, was eine Website zeigt, oder dazu führen, dass sie den Besuch als ungewöhnlich behandelt. [Ein Profil passend zu seinem Proxy einrichten](/de/blog/matching-profile-to-proxy) erklärt die Einzelheiten.

PassKeel verkauft keine Proxys. Bringen Sie sie von einem Anbieter Ihrer Wahl mit, und wählen Sie die Art, die zur Aufgabe passt: [Rechenzentrums- oder Residential-Proxys?](/de/blog/datacenter-vs-residential-proxies) vergleicht beide.

## Einrichtung für einen Kunden

Eine Aufteilung, die für die meisten Werbeteams funktioniert:

1. **Fügen Sie die Proxys des Kunden hinzu.** Wählen Sie auf dem Bildschirm **Proxies** **Add proxy > One proxy…** oder **Paste a list…**. Benennen Sie sie so, dass jeder sie lesen kann, zum Beispiel `Kunde A – ES 1`. Lassen Sie **Check it after adding** angehakt.
2. **Prüfen Sie den Standort.** Die Prüfung meldet die **IP address** des Ausgangs, ihre **Location** und das **Network**. Liegt der Standort nicht dort, wo Sie ihn brauchen, korrigieren Sie den Proxy, bevor Sie etwas darauf aufbauen.
3. **Legen Sie ein Profil pro Kunde und Markt an.** Zum Beispiel „Kunde A – Spanien" und „Kunde A – Mexiko". Wählen Sie den Proxy im Feld **Proxy**. Zeitzone, Sprachen und Standort folgen ihm.
4. **Nutzen Sie eine Gruppe pro Kunde** und Tags für Markt oder Kanal (`es`, `search`, `social`). Die Farbe einer Gruppe färbt auch den Rahmen des Browserfensters, was hilft, wenn drei Märkte nebeneinander geöffnet sind.
5. **Legen Sie Startseiten fest.** Wählen Sie auf dem Reiter **General** unter **When it opens** die Option **Open start pages** und tragen Sie die Landingpages ein, die Sie am häufigsten prüfen. Jedes Öffnen beginnt dann auf denselben Seiten, und Ihre Prüfungen werden wiederholbar.
6. **Speichern Sie eines als Vorlage.** Wenn das erste Profil so ist, wie Sie es möchten, wählen Sie **Save as template** und legen die anderen Märkte mit **New browser profile ▾ > From template…** an, jeweils mit eigenem Proxy.

## Die Warnungen lesen

Passen die Einstellungen eines Profils nicht zu seinem Proxy, zeigt seine Zeile ein Warndreieck („Location doesn't match the proxy"), und der Editor listet **Location warnings** auf, etwa „Time zone doesn't match the proxy." Für die Prüfung von Anzeigen wählen Sie fast immer **Match the proxy**.

Es gibt gute Gründe, stattdessen **Keep** *Wert* zu wählen, zum Beispiel wenn Sie eine spanischsprachige Seite aus den USA sehen müssen, weil der Kunde dort Spanischsprechende anspricht. Ein beibehaltener Wert wird als „Kept on purpose" vermerkt, damit eine Kollegin, die das Profil später öffnet, weiß, dass es kein Versehen war.

Zwei weitere Punkte:

- Ist die letzte erfolgreiche Prüfung eines Proxys älter als fünf Minuten, prüft PassKeel ihn vor dem Öffnen des Profils erneut. Schlägt die Prüfung fehl, öffnet sich das Profil nicht. So sehen Sie nicht versehentlich Ihr eigenes Land.
- Manche Anbieter wechseln die Ausgänge über Ländergrenzen hinweg. Die Liste **Proxies** zeigt den letzten Standort jedes Proxys; **Check all** aktualisiert die ganze Bibliothek vor einer Prüfrunde.

## Regeln, die Sie und Ihren Kunden schützen

Zu prüfen, wie eine Seite aussieht, ist in Ordnung. Mit echten Anzeigen umzugehen, als wären Sie ein Kunde, ist es nicht. Ein paar Regeln für die Checkliste Ihres Teams:

- **Klicken Sie nie auf Ihre eigenen Anzeigen oder die Ihres Kunden, um sie zu „prüfen".** Klicks kosten Geld, und Werbenetzwerke behandeln wiederholte Klicks, die nicht von echten Interessenten stammen, als ungültige Zugriffe. Nutzen Sie die Vorschauwerkzeuge der Plattform für die Anzeige, und öffnen Sie die Landingpage direkt über ihre Adresse.
- **Führen Sie keine wiederholten Suchen nach den Keywords Ihres Kunden aus, nur um die Anzeige zu sehen.** Das erzeugt Impressionen ohne echtes Interesse und kann die Zahlen des Kunden verfälschen. Ein Blick zur Bestätigung des Umfelds genügt; den Rest decken die Vorschauwerkzeuge ab.
- **Halten Sie sich an die Kontoregeln jeder Plattform.** Wenn Sie Werbekonten von Kunden verwalten, nutzen Sie den Agentur- oder Manager-Zugang der Plattform, wo es ihn gibt. PassKeel-Profile halten Arbeit getrennt; sie sind kein Weg um die Grenzen einer Plattform herum.
- **Nutzen Sie Proxys, die Sie nutzen dürfen**, von Anbietern, die die Einwilligung der Menschen einholen, deren Verbindungen sie weiterleiten.

## Im Team arbeiten

Die meisten Werbeteams teilen sich diese Arbeit. In einem Team-Workspace können Sie die Gruppe eines Kunden teilen, damit alle, die sie brauchen, die richtigen Profile haben:

- **Can open** erlaubt einem Analysten, die Profile zu öffnen und Seiten zu prüfen.
- **Can edit** erlaubt zusätzlich, Einstellungen, die Proxy-Auswahl, Tags und Notizen zu ändern.
- **Full access** fügt **See proxy password**, Export und Automatisierung hinzu.

Die meisten brauchen nur **Can open**. Proxy-Passwörter bleiben verborgen, und wenn jemand geht, beenden Sie das Teilen, statt jedes Proxy-Passwort zu ändern. Siehe [Teilen, Berechtigungen und Übertragungen](/de/docs/teams/sharing).

## Was PassKeel nicht tut

- Es ist kein VPN für Ihren ganzen Computer. Nur der Browser des Profils nutzt seinen Proxy.
- Es zeigt Ihnen nicht „die" Anzeige. Anzeigen hängen von weit mehr ab als dem Standort: Gerät, Verlauf, Auktionen und Tageszeit. Ein Profil zeigt Ihnen eine realistische Sicht aus einem Markt, nicht jede Sicht.
- IP-Standortdatenbanken sind nicht perfekt. Mobile und manche Residential-Adressen werden manchmal der falschen Stadt zugeordnet. PassKeel schlägt Standorte in einer Datenbank auf Ihrem Computer nach und sagt, wo es den Proxy vermutet; wenn Sie es besser wissen, behalten Sie Ihre eigenen Werte.
- Es ersetzt nicht die Berichte der Plattformen. Nutzen Sie diese für das, was lief, wo und zu welchen Kosten.

## Erste Schritte

1. Laden Sie PassKeel aus dem Microsoft Store: [Download](/de/download).
2. Fügen Sie einen Proxy im Land Ihres Kunden hinzu und prüfen Sie ihn.
3. Legen Sie ein Profil mit diesem Proxy an, tragen Sie die Landingpages als Startseiten ein und öffnen Sie es.
4. Vergleichen Sie, was Sie sehen, mit der Anzeigenvorschau der Plattform für dasselbe Land und dieselbe Sprache.

Was alles einem Proxy folgt, lesen Sie unter [Proxy-Prüfungen und Standortabgleich](/de/docs/proxies/location).
